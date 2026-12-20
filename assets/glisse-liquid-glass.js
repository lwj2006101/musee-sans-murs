/**
 * Glisse Liquid Glass runtime adapted for Musée Sans Murs (vanilla ESM + Three.js WebGL2).
 * Implements authentic Snell's-law squircle bezel refraction, RGB chromatic dispersion,
 * directional specular rim maps (iOS 26 / macOS Tahoe), and damped harmonic spring press physics
 * following https://github.com/0kzh/glisse/tree/main/skills/glisse.
 */

const SVG_NS = "http://www.w3.org/2000/svg";
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const prefersReducedMotion = () =>
  typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const prefersFlatGlass = () =>
  typeof matchMedia === "function" && matchMedia("(forced-colors: active)").matches;

// ---------------------------------------------------------------------------
// 1. Exact Damped Harmonic Spring Solver (from glisse/src/internal/spring.ts)
// ---------------------------------------------------------------------------
const activeSprings = new Set();
let springRaf = 0;
let springLast = 0;

function advanceSpring(s, dt) {
  const x = s.value - s.target;
  const v = s.velocity;
  const half = s.damping / 2;
  const disc = half * half - s.stiffness;

  if (Math.abs(disc) < 1e-4) {
    const decay = Math.exp(-half * dt);
    const b = v + half * x;
    s.value = s.target + decay * (x + b * dt);
    s.velocity = decay * (v - half * b * dt);
  } else if (disc > 0) {
    const root = Math.sqrt(disc);
    const r1 = -half + root;
    const r2 = -half - root;
    const a = (v - r2 * x) / (r1 - r2);
    const b = x - a;
    s.value = s.target + a * Math.exp(r1 * dt) + b * Math.exp(r2 * dt);
    s.velocity = a * r1 * Math.exp(r1 * dt) + b * r2 * Math.exp(r2 * dt);
  } else {
    const omega = Math.sqrt(-disc);
    const decay = Math.exp(-half * dt);
    const cos = Math.cos(omega * dt);
    const sin = Math.sin(omega * dt);
    s.value = s.target + decay * (x * cos + ((v + half * x) / omega) * sin);
    s.velocity = decay * (v * cos - ((half * v + s.stiffness * x) / omega) * sin);
  }
}

function tickSprings(now) {
  springRaf = 0;
  const dt = Math.min(0.08, Math.max(0, (now - springLast) / 1000));
  springLast = now;
  for (const s of activeSprings) {
    advanceSpring(s, dt);
    if (Math.abs(s.value - s.target) < 1e-4 && Math.abs(s.velocity) < 1e-3) {
      s.value = s.target;
      s.velocity = 0;
      activeSprings.delete(s);
    }
    s.paint(s.value);
  }
  if (activeSprings.size) springRaf = requestAnimationFrame(tickSprings);
}

function createSpring(initial, stiffness, damping, paint) {
  const s = { value: initial, target: initial, velocity: 0, stiffness, damping, paint };
  return {
    set(target, instant = false) {
      s.target = target;
      if (instant || document.hidden || prefersReducedMotion()) {
        s.value = target;
        s.velocity = 0;
        activeSprings.delete(s);
        paint(target);
        return;
      }
      activeSprings.add(s);
      if (!springRaf) {
        springLast = Number(document.timeline?.currentTime ?? performance.now());
        springRaf = requestAnimationFrame(tickSprings);
      }
    },
    tune(st, dp) {
      s.stiffness = st;
      s.damping = dp;
    },
    stop() {
      activeSprings.delete(s);
    },
  };
}

// ---------------------------------------------------------------------------
// 2. Superellipse / Squircle SDF & Snell's-Law Bezel LUT (from glisse lens.ts)
// ---------------------------------------------------------------------------
const BEZEL_LUT = (() => {
  const samples = new Float32Array(256);
  let peak = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = Math.max(0.004, i / (samples.length - 1));
    const surface = (1 - (1 - t) ** 4) ** 0.25;
    const incident = Math.atan((1 - t) ** 3 / surface ** 3);
    const refracted = Math.asin(Math.sin(incident) / 1.5);
    samples[i] = Math.tan(incident - refracted) * (0.6 + surface);
    if (samples[i] > peak) peak = samples[i];
  }
  for (let i = 0; i < samples.length; i++) samples[i] /= peak || 1;
  return samples;
})();

function sampleBezel(t) {
  const at = clamp(t, 0, 1) * (BEZEL_LUT.length - 1);
  const lo = Math.floor(at);
  const a = BEZEL_LUT[lo];
  const b = BEZEL_LUT[Math.min(lo + 1, BEZEL_LUT.length - 1)];
  return a + (b - a) * (at - lo);
}

function squarer(x, y, radius, exponent, edge) {
  const most = Math.max(x, y);
  const across = x / most;
  const down = y / most;
  const level = most * (across ** exponent + down ** exponent) ** (1 / exponent);
  const nx = across ** (exponent - 1);
  const ny = down ** (exponent - 1);
  const len = Math.hypot(nx, ny) || 1;
  const slope = len / (level / most) ** (exponent - 1);
  const depth = radius - level;
  const eased = depth > 0 ? slope + ((1 - slope) * depth) / radius : slope;
  edge.distance = -Math.min(radius, depth / eased);
  edge.x = nx / len;
  edge.y = ny / len;
}

function edgeOf(x, y, hw, hh, radius, exponent, edge) {
  const qx = Math.abs(x) - hw + radius;
  const qy = Math.abs(y) - hh + radius;
  if (qx > 0 && qy > 0) {
    if (exponent === 2 || radius <= 0) {
      const len = Math.hypot(qx, qy) || 1;
      edge.distance = len - radius;
      edge.x = qx / len;
      edge.y = qy / len;
    } else {
      squarer(qx, qy, radius, exponent, edge);
    }
  } else if (qx > qy) {
    edge.distance = qx - radius;
    edge.x = 1;
    edge.y = 0;
  } else {
    edge.distance = qy - radius;
    edge.x = 0;
    edge.y = 1;
  }
}

// ---------------------------------------------------------------------------
// 3. Directional Specular Rim Map (from glisse/src/internal/refraction.ts)
// ---------------------------------------------------------------------------
const RIM_WIDTH = 1.32;
const EDGE_WIDTH = 0.55;
const rimCache = new Map();
let scratchCanvas = null;
let scratchCtx = null;

function getScratch(w, h) {
  if (!scratchCanvas) {
    scratchCanvas = document.createElement("canvas");
    scratchCtx = scratchCanvas.getContext("2d", { willReadFrequently: true });
  }
  if (scratchCanvas.width !== w) scratchCanvas.width = w;
  if (scratchCanvas.height !== h) scratchCanvas.height = h;
  return scratchCtx;
}

function renderRimDataUrl(shape, shine, along, edgeRgba, density) {
  const key = `${Math.round(shape.width)}x${Math.round(shape.height)}r${Math.round(shape.radius)}e${shape.exponent}s${shine.toFixed(2)}a${along ? 1 : 0}d${density.toFixed(1)}`;
  const hit = rimCache.get(key);
  if (hit) return hit;

  const { width, height, radius, exponent } = shape;
  const cols = Math.max(2, Math.round(width * density));
  const rows = Math.max(2, Math.round(height * density));
  const data = new Uint8ClampedArray(cols * rows * 4);
  const hw = width / 2;
  const hh = height / 2;
  const corner = clamp(radius, 0, Math.min(hw, hh));
  const half = 0.5 / density;
  const at = { distance: 0, x: 0, y: 0 };
  const band = (along ? 7.5 : 2.6 * RIM_WIDTH) + 2 / density;

  for (let row = 0; row < rows; row++) {
    const y = ((row + 0.5) / rows) * height - hh;
    const down = hh - Math.abs(y);
    const inner = down > band ? hw - Math.max(band, down < corner ? corner : 0) : 0;
    const from = inner > 0 ? Math.ceil(((hw - inner) / width) * cols) : cols;
    const to = cols - from;
    for (let col = 0; col < cols; col++) {
      if (col === from && to > from) col = to;
      const x = ((col + 0.5) / cols) * width - hw;
      edgeOf(x, y, hw, hh, corner, exponent, at);
      const depth = -at.distance;
      if (depth < -half || depth > band) continue;

      const cover = clamp((depth + half) * density, 0, 1);
      const lined = clamp((Math.min(EDGE_WIDTH, depth + half) - Math.max(0, depth - half)) * density, 0, 1);
      let light = 0;

      if (along) {
        // macOS field / pill style: top and bottom lips catch warm museum skylight
        const vert = Math.abs(at.y) ** 1.65;
        const topBoost = y < 0 ? 1.15 : 0.72;
        const rimLine = depth >= 0 && depth < RIM_WIDTH ? (1 - (depth / RIM_WIDTH) ** 1.45) : 0;
        const innerGlow = depth >= 0 && depth < 7 ? 0.24 * Math.exp(-depth / 2.2) : 0;
        light = shine * topBoost * vert * Math.min(1, rimLine + innerGlow) * cover;
      } else {
        // iOS 26 directional top-left / bottom-right specular rim
        const nx = Math.sign(x) * at.x;
        const ny = Math.sign(y) * at.y;
        const facing = Math.abs(nx + ny);
        const alongRim = Math.max(0, depth) / (RIM_WIDTH * Math.sqrt(Math.max(1, facing)));
        light = alongRim < 1 ? shine * Math.min(1, facing) ** 1.45 * (1 - alongRim ** 1.45) * cover : 0;
      }

      const line = edgeRgba[3] * lined * (1 - light);
      const alpha = Math.min(1, light + line);
      if (alpha <= 0.002) continue;

      const idx = (row * cols + col) * 4;
      // Slightly warm ivory-gold tinted rim highlight to harmonize with Van Gogh & Monet galleries
      const hiR = 255;
      const hiG = 249;
      const hiB = 236;
      data[idx] = Math.round((hiR * light + edgeRgba[0] * line) / alpha);
      data[idx + 1] = Math.round((hiG * light + edgeRgba[1] * line) / alpha);
      data[idx + 2] = Math.round((hiB * light + edgeRgba[2] * line) / alpha);
      data[idx + 3] = Math.round(255 * alpha);
    }
  }

  const ctx = getScratch(cols, rows);
  if (!ctx) return "";
  const img = ctx.createImageData(cols, rows);
  img.data.set(data);
  ctx.putImageData(img, 0, 0);
  const url = `url("${scratchCanvas.toDataURL("image/png")}")`;
  if (rimCache.size > 90) rimCache.clear();
  rimCache.set(key, url);
  return url;
}

// ---------------------------------------------------------------------------
// 4. SVG Displacement & Chromatic Dispersion Filter (Chromium backdrop-filter)
// ---------------------------------------------------------------------------
const CHANNELS = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0",
];
const supportsSvgBackdrop = () =>
  typeof navigator !== "undefined" && /Chrom(?:e|ium)\//.test(navigator.userAgent);

let svgHost = null;
let filterCounter = 0;
const mapCache = new Map();

function ensureSvgHost() {
  if (svgHost && document.body.contains(svgHost)) return svgHost;
  const el = document.createElementNS(SVG_NS, "svg");
  el.setAttribute("aria-hidden", "true");
  el.setAttribute("data-glisse-svg", "");
  el.style.cssText = "position:fixed;width:0;height:0;overflow:hidden;pointer-events:none;";
  document.body.appendChild(el);
  svgHost = el;
  return el;
}

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

function buildBezelMaps(shape, bezelDepth) {
  const key = `${Math.round(shape.width)}x${Math.round(shape.height)}r${Math.round(shape.radius)}e${shape.exponent}b${Math.round(bezelDepth)}`;
  const cached = mapCache.get(key);
  if (cached) return cached;

  // Keep map compact for crisp, fast GPU sampling
  const scale = Math.min(1, 320 / Math.max(shape.width, shape.height, 1));
  const cols = Math.max(8, Math.round(shape.width * scale));
  const rows = Math.max(8, Math.round(shape.height * scale));
  const hw = shape.width / 2;
  const hh = shape.height / 2;
  const radius = clamp(shape.radius, 0, Math.min(hw, hh));
  const round = clamp(Math.max(radius, bezelDepth), 0, Math.min(hw, hh));
  const exp = shape.exponent;

  const across = new Uint8ClampedArray(cols * rows * 4);
  const down = new Uint8ClampedArray(cols * rows * 4);
  const at = { distance: 0, x: 0, y: 0 };

  for (let r = 0; r < rows; r++) {
    const y = ((r + 0.5) / rows) * shape.height - hh;
    for (let c = 0; c < cols; c++) {
      const x = ((c + 0.5) / cols) * shape.width - hw;
      const idx = (r * cols + c) * 4;
      edgeOf(x, y, hw, hh, radius, exp, at);
      const edge = at.distance;
      let px = 0;
      let py = 0;
      let amt = 0;
      if (edge < 0 && bezelDepth > 0 && -edge < bezelDepth) {
        const qx = Math.abs(x) - hw + round;
        const qy = Math.abs(y) - hh + round;
        if (qx > 0 && qy > 0) {
          const most = Math.max(qx, qy);
          const tx = exp === 2 ? qx : (qx / most) ** (exp - 1);
          const ty = exp === 2 ? qy : (qy / most) ** (exp - 1);
          const len = Math.hypot(tx, ty) || 1;
          px = (Math.sign(x) * tx) / len;
          py = (Math.sign(y) * ty) / len;
        } else if (qx > qy) {
          px = Math.sign(x);
        } else {
          py = Math.sign(y);
        }
        amt = sampleBezel(-edge / bezelDepth);
      }
      const gx = Math.round((0.5 - 0.5 * px * amt) * 255);
      const gy = Math.round((0.5 - 0.5 * py * amt) * 255);
      across[idx] = across[idx + 1] = across[idx + 2] = gx;
      across[idx + 3] = 255;
      down[idx] = down[idx + 1] = down[idx + 2] = gy;
      down[idx + 3] = 255;
    }
  }

  const ctx = getScratch(cols, rows);
  if (!ctx) return null;
  const img = ctx.createImageData(cols, rows);
  img.data.set(across);
  ctx.putImageData(img, 0, 0);
  const acrossUrl = scratchCanvas.toDataURL("image/png");
  img.data.set(down);
  ctx.putImageData(img, 0, 0);
  const downUrl = scratchCanvas.toDataURL("image/png");

  const res = { across: acrossUrl, down: downUrl };
  if (mapCache.size > 60) mapCache.clear();
  mapCache.set(key, res);
  return res;
}

function buildRefractionFilter(id, shape, bend, dispersion) {
  const depth = Math.min(34, 0.3 * Math.min(shape.width, shape.height));
  const maps = buildBezelMaps(shape, depth);
  if (!maps) return null;

  const strength = Math.max(0, bend * depth * 0.48);
  const spreadAmt = clamp(dispersion, 0, 1.4) * 0.11;
  const scales = [strength * (1 + spreadAmt), strength, strength * (1 - spreadAmt)];

  const filter = svgEl("filter", {
    id,
    x: 0,
    y: 0,
    width: Math.round(shape.width),
    height: Math.round(shape.height),
    filterUnits: "userSpaceOnUse",
    primitiveUnits: "userSpaceOnUse",
    "color-interpolation-filters": "sRGB",
  });

  filter.append(
    svgEl("feImage", {
      href: maps.across,
      x: 0,
      y: 0,
      width: Math.round(shape.width),
      height: Math.round(shape.height),
      preserveAspectRatio: "none",
      result: "ax",
    }),
    svgEl("feImage", {
      href: maps.down,
      x: 0,
      y: 0,
      width: Math.round(shape.width),
      height: Math.round(shape.height),
      preserveAspectRatio: "none",
      result: "ay",
    }),
  );

  for (const [src, out] of [["ax", "pullX"], ["ay", "pullY"]]) {
    const ct = svgEl("feComponentTransfer", { in: src, result: out });
    ct.append(svgEl("feFuncA", { type: "linear", slope: 0, intercept: 0.5 }));
    filter.append(ct);
  }

  for (let i = 0; i < 3; i++) {
    filter.append(
      svgEl("feDisplacementMap", {
        in: "SourceGraphic",
        in2: "pullX",
        scale: scales[i].toFixed(2),
        xChannelSelector: "R",
        yChannelSelector: "A",
        result: `rx${i}`,
      }),
      svgEl("feDisplacementMap", {
        in: `rx${i}`,
        in2: "pullY",
        scale: scales[i].toFixed(2),
        xChannelSelector: "A",
        yChannelSelector: "R",
        result: `ray${i}`,
      }),
      svgEl("feColorMatrix", {
        in: `ray${i}`,
        type: "matrix",
        values: `${CHANNELS[i]}  0 0 0 0.3334 0`,
        result: `ch${i}`,
      }),
    );
  }

  filter.append(
    svgEl("feComposite", { in: "ch0", in2: "ch1", operator: "arithmetic", k2: 1, k3: 1, result: "c01" }),
    svgEl("feComposite", { in: "c01", in2: "ch2", operator: "arithmetic", k2: 1, k3: 1, result: "c012" }),
    svgEl("feColorMatrix", {
      in: "c012",
      type: "matrix",
      values: "3 0 0 0 0  0 3 0 0 0  0 0 3 0 0  0 0 0 1 0",
      result: "out",
    }),
  );

  return filter;
}

// ---------------------------------------------------------------------------
// 5. Interactive Press Stretch & Squash (from glisse/src/internal/press.ts)
// ---------------------------------------------------------------------------
const POINTER_FEEL = { grow: 5, press: [417.6, 29.2], release: [230, 23.7] };
const TOUCH_FEEL = { grow: 12, press: [515, 27.3], release: [250, 12.2] };
const pressedAttached = new WeakSet();

function attachPress(el) {
  if (pressedAttached.has(el)) return;
  pressedAttached.add(el);

  const vals = [1, 1, 0, 0];
  const paint = () => {
    if (Math.abs(vals[0] - 1) < 1e-4 && Math.abs(vals[1] - 1) < 1e-4 && Math.abs(vals[2]) < 0.05 && Math.abs(vals[3]) < 0.05) {
      el.style.removeProperty("scale");
      el.style.removeProperty("translate");
    } else {
      el.style.scale = `${vals[0].toFixed(4)} ${vals[1].toFixed(4)}`;
      el.style.translate = `${vals[2].toFixed(2)}px ${vals[3].toFixed(2)}px`;
    }
  };
  const springs = vals.map((init, i) =>
    createSpring(init, POINTER_FEEL.release[0], POINTER_FEEL.release[1], (v) => {
      vals[i] = v;
      paint();
    }),
  );
  const setTargets = (next, [st, dp]) => {
    springs.forEach((sp, i) => {
      sp.tune(st, dp);
      sp.set(next[i]);
    });
  };

  let active = null;
  let cachedBox = null;
  let spotRaf = 0;
  let lastEv = null;

  const paintSpot = () => {
    spotRaf = 0;
    const ev = lastEv;
    const b = active?.box || cachedBox;
    if (!ev || !b || !b.width || !b.height) return;
    el.style.setProperty("--lg-x", `${clamp(((ev.clientX - b.left) / b.width) * 100, 0, 100).toFixed(1)}%`);
    el.style.setProperty("--lg-y", `${clamp(((ev.clientY - b.top) / b.height) * 100, 0, 100).toFixed(1)}%`);
  };

  const updateSpot = (ev, box) => {
    lastEv = ev;
    if (box) cachedBox = box;
    if (!spotRaf) spotRaf = requestAnimationFrame(paintSpot);
  };

  el.addEventListener("pointerenter", () => {
    cachedBox = el.getBoundingClientRect();
  }, { passive: true });
  el.addEventListener("pointerleave", () => {
    cachedBox = null;
  }, { passive: true });

  const track = (ev) => {
    if (!active) return;
    const { box, feel } = active;
    updateSpot(ev, box);
    const { width, height } = box;
    const base = 1 + feel.grow / Math.max(width, height, 36);
    const aspect = Math.max(0.25, width / Math.max(height, 1));
    const dx = (ev.clientX - active.x) / aspect;
    const dy = ev.clientY - active.y;
    const len = Math.hypot(dx, dy);
    if (!len || !active.stretches) {
      setTargets([base, base, 0, 0], feel.press);
      return;
    }
    const nx = dx / len;
    const ny = dy / len;
    const rubber = 1 - 1 / (1 + len / Math.max(height, 24) / (5 * aspect));
    const stretch = 1 + (5 / Math.max(height, 28)) * rubber * Math.abs(Math.abs(nx) - Math.abs(ny));
    const horiz = Math.abs(nx) > Math.abs(ny);
    setTargets(
      [
        base * (horiz ? stretch : 1 / stretch),
        base * (horiz ? 1 / stretch : stretch),
        nx * 6.5 * rubber,
        ny * 6.5 * rubber,
      ],
      feel.press,
    );
  };

  const onMove = (ev) => {
    if (active && ev.pointerId === active.id) track(ev);
  };
  const onEnd = (ev) => {
    if (ev && active && ev.pointerId !== active.id) return;
    const feel = active?.feel ?? POINTER_FEEL;
    active = null;
    delete el.dataset.pressed;
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onEnd);
    window.removeEventListener("pointercancel", onEnd);
    setTargets([1, 1, 0, 0], feel.release);
  };

  el.addEventListener("pointermove", (ev) => {
    if (!active && cachedBox) updateSpot(ev);
  }, { passive: true });

  el.addEventListener("pointerdown", (ev) => {
    if (!ev.isPrimary || ev.button !== 0 || active || el.matches(":disabled, [aria-disabled='true']")) return;
    const box = el.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const stretches = getComputedStyle(el).getPropertyValue("--lg-press-stretch").trim() !== "none";
    active = {
      id: ev.pointerId,
      x: ev.clientX,
      y: ev.clientY,
      box,
      feel: ev.pointerType === "mouse" ? POINTER_FEEL : TOUCH_FEEL,
      stretches,
    };
    el.dataset.pressed = "";
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
    track(ev);
  });
}

// ---------------------------------------------------------------------------
// 6. Per-Element Glass Surface Controller (Rim + Refraction + Lifecycle)
// ---------------------------------------------------------------------------
const glassRecords = new WeakMap();
const resizeObserver =
  typeof ResizeObserver === "function"
    ? new ResizeObserver((entries) => {
        for (const entry of entries) {
          const rec = glassRecords.get(entry.target);
          if (rec) scheduleUpdate(rec);
        }
      })
    : null;

const pendingUpdates = new Set();
let updateRaf = 0;

function scheduleUpdate(rec) {
  pendingUpdates.add(rec);
  if (!updateRaf) {
    updateRaf = requestAnimationFrame(() => {
      updateRaf = 0;
      const batch = [...pendingUpdates];
      pendingUpdates.clear();
      for (const item of batch) updateGlassElement(item);
    });
  }
}

function refractionAllowed(el) {
  if (!supportsSvgBackdrop() || prefersFlatGlass()) return false;
  let cur = el;
  while (cur) {
    const attr = cur.getAttribute?.("data-glisse-refraction");
    if (attr === "off") return false;
    if (attr === "on") return true;
    cur = cur.parentElement;
  }
  return true;
}

function updateGlassElement(rec) {
  const { el } = rec;
  if (!el.isConnected) {
    cleanupGlass(rec);
    return;
  }
  const rect = el.getBoundingClientRect();
  const width = Math.round(rect.width);
  const height = Math.round(rect.height);
  if (width < 12 || height < 12) return;

  const cs = getComputedStyle(el);
  if (cs.display === "none" || cs.visibility === "hidden") return;

  const rawRadius = parseFloat(cs.borderTopLeftRadius) || 0;
  const radius = clamp(rawRadius, 0, Math.min(width, height) / 2);
  const cornerShape = (cs.getPropertyValue("--lg-corner-shape") || "round").trim();
  const exponent = cornerShape === "squircle" ? 4 : 2;
  const shine = parseFloat(cs.getPropertyValue("--lg-rim-shine")) || 0.22;
  const along = cs.getPropertyValue("--lg-rim-lit").trim() === "along";
  const bend = parseFloat(cs.getPropertyValue("--lg-glass-bend")) || 1.4;
  const dispersion = parseFloat(cs.getPropertyValue("--lg-glass-dispersion")) || 0.55;
  const wantsRefract = el.hasAttribute("data-refract") && refractionAllowed(el) && width <= 960 && height <= 420;

  const sig = `${width}x${height}|${Math.round(radius)}|${exponent}|${shine.toFixed(2)}|${along}|${wantsRefract ? `${bend.toFixed(2)}:${dispersion.toFixed(2)}` : "no"}`;
  if (rec.sig === sig) return;
  rec.sig = sig;

  const shape = { width, height, radius, exponent };

  // 1) Paint Glisse specular rim map
  if (!prefersFlatGlass()) {
    const rimDensity = Math.min(window.devicePixelRatio || 1, width * height > 120000 ? 1 : 1.5);
    const rimUrl = renderRimDataUrl(shape, shine, along, [255, 246, 224, 0.14], rimDensity);
    if (rimUrl) {
      el.style.setProperty("--lg-rim", rimUrl);
      el.dataset.rim = "";
    }
  } else {
    el.style.removeProperty("--lg-rim");
    delete el.dataset.rim;
  }

  // 2) Attach SVG bezel refraction + chromatic dispersion filter in Chromium
  if (wantsRefract) {
    const host = ensureSvgHost();
    if (!rec.filterId) rec.filterId = `lg-refract-${++filterCounter}`;
    const nextFilter = buildRefractionFilter(rec.filterId, shape, bend, dispersion);
    if (nextFilter) {
      if (rec.filterEl && rec.filterEl.parentNode) rec.filterEl.replaceWith(nextFilter);
      else host.appendChild(nextFilter);
      rec.filterEl = nextFilter;
      el.style.setProperty("--lg-filter", `url(#${rec.filterId}) var(--lg-finish)`);
    }
  } else {
    if (rec.filterEl) {
      rec.filterEl.remove();
      rec.filterEl = null;
    }
    el.style.removeProperty("--lg-filter");
  }
}

function cleanupGlass(rec) {
  if (rec.filterEl) {
    rec.filterEl.remove();
    rec.filterEl = null;
  }
  if (resizeObserver) resizeObserver.unobserve(rec.el);
  glassRecords.delete(rec.el);
}

function registerGlass(el, opts = {}) {
  if (!el) return;
  if (!el.classList.contains("lg-glass")) el.classList.add("lg-glass");
  if (opts.variant && el.dataset.variant !== opts.variant) el.dataset.variant = opts.variant;
  if (opts.interactive) {
    if (!el.hasAttribute("data-interactive")) el.dataset.interactive = "";
    attachPress(el);
  }
  if (opts.refract && !el.hasAttribute("data-refract")) el.setAttribute("data-refract", "");
  if (opts.along && el.style.getPropertyValue("--lg-rim-lit") !== "along") {
    el.style.setProperty("--lg-rim-lit", "along");
  }

  let rec = glassRecords.get(el);
  if (!rec) {
    rec = { el, sig: "", filterId: "", filterEl: null };
    glassRecords.set(el, rec);
    if (resizeObserver) resizeObserver.observe(el);
  }
  scheduleUpdate(rec);
}

// ---------------------------------------------------------------------------
// 7. Sliding Liquid Glass Indicator for Segmented Navigation (.main-nav)
// ---------------------------------------------------------------------------
function initSegmentedNav(nav) {
  if (!nav || nav.dataset.lgSegmentedInit) return;
  nav.dataset.lgSegmentedInit = "1";

  const pill = document.createElement("span");
  pill.className = "lg-seg-thumb";
  pill.setAttribute("aria-hidden", "true");
  nav.prepend(pill);

  const sync = () => {
    const active = nav.querySelector(".nav-item.active") || nav.querySelector(".nav-item");
    if (!active) return;
    const navRect = nav.getBoundingClientRect();
    const btnRect = active.getBoundingClientRect();
    if (!btnRect.width) return;
    pill.style.width = `${btnRect.width}px`;
    pill.style.transform = `translate3d(${btnRect.left - navRect.left}px, 0, 0)`;
    pill.style.opacity = "1";
  };

  const mo = new MutationObserver(sync);
  mo.observe(nav, { subtree: true, attributes: true, attributeFilter: ["class"] });
  if (typeof ResizeObserver === "function") {
    const ro = new ResizeObserver(sync);
    ro.observe(nav);
  }
  window.addEventListener("resize", sync);
  requestAnimationFrame(() => requestAnimationFrame(sync));
  setTimeout(sync, 350);
  setTimeout(sync, 1200);
}

// ---------------------------------------------------------------------------
// 8. Auto-Wire All Museum Surfaces to Authentic Glisse Liquid Glass
// ---------------------------------------------------------------------------
const SURFACE_RULES = [
  // Welcome gate entrance button (clear liquid glass refracting dark chiaroscuro backdrop)
  { sel: "#welcome-enter", variant: "clear", interactive: true, refract: true, along: true },
  // Header chrome (toolbar & segmented pills — never double-wrapped!)
  { sel: "#brand", variant: "clear", interactive: true, refract: true, along: true },
  { sel: ".main-nav", variant: "clear", interactive: false, refract: true, along: true },
  { sel: ".header-tools", variant: "clear", interactive: false, refract: true, along: true },
  // Gallery primary CTA & floating HUD controls
  { sel: "#begin-button", variant: "clear", interactive: true, refract: false, along: true },
  { sel: ".artwork-dock", variant: "clear", interactive: false, refract: true, along: true },
  { sel: "#hall-switch", variant: "clear", interactive: false, refract: true, along: true },
  { sel: "#lobby-walk", variant: "clear", interactive: true, refract: true, along: true },
  { sel: ".piano-invite", variant: "clear", interactive: true, refract: true, along: true },
  { sel: "#preview-panel", variant: "regular", interactive: false, refract: true },
  { sel: "#discovery-panel", variant: "regular", interactive: false, refract: true },
  { sel: "#world-controls .glass-button, #world-controls .glass-icon", variant: "clear", interactive: true, refract: true, along: true },
  { sel: "#back-button, #explore-exit, #zen-exit", variant: "clear", interactive: true, refract: true, along: true },
  { sel: "#global-player", variant: "regular", interactive: false, refract: true, along: true },
  { sel: "#piano-panel", variant: "regular", interactive: false, refract: false },
  { sel: "#director-control button", variant: "clear", interactive: true, refract: true, along: true },
  { sel: "#hover-label, #toast", variant: "regular", interactive: false, refract: false, along: true },
  // Modals & dialogs (frosted dark obsidian Liquid Glass with directional rim)
  { sel: "dialog.collection-dialog, dialog.about-dialog, dialog.music-dialog, dialog.piano-suggest-dialog, dialog.detail-dialog, dialog.keymap-dialog", variant: "regular", interactive: false, refract: false },
  // Interactive glass buttons inside dialogs/preview panels
  { sel: "#preview-panel .primary-button, #preview-panel .small-button, .piano-suggest-actions .primary-button, .piano-suggest-actions .small-button", variant: "clear", interactive: true, refract: false, along: true },
];

function enhanceTree() {
  // Rule 1 of Glisse: mark backdrop behind glass with data-glisse-backdrop
  const stageCanvas = document.querySelector("#stage canvas");
  if (stageCanvas && !stageCanvas.hasAttribute("data-glisse-backdrop")) {
    stageCanvas.setAttribute("data-glisse-backdrop", "");
  }
  const welcomeNight = document.querySelector(".welcome-night");
  if (welcomeNight && !welcomeNight.hasAttribute("data-glisse-backdrop")) {
    welcomeNight.setAttribute("data-glisse-backdrop", "");
  }

  for (const rule of SURFACE_RULES) {
    document.querySelectorAll(rule.sel).forEach((el) => registerGlass(el, rule));
  }

  const nav = document.querySelector(".main-nav");
  if (nav) initSegmentedNav(nav);
}

let scanScheduled = false;
function scheduleScan() {
  if (scanScheduled) return;
  scanScheduled = true;
  requestAnimationFrame(() => {
    scanScheduled = false;
    enhanceTree();
  });
}

function bootGlisse() {
  // Force dark theme cleanly via data-theme (Glisse styling rule)
  if (!document.documentElement.hasAttribute("data-theme")) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
  // Allow opting into live SVG bending via ?refract=1; default keeps 60fps over WebGL2
  try {
    const q = new URLSearchParams(location.search).get("refract");
    if (q === "1") document.documentElement.setAttribute("data-glisse-refraction", "on");
    else if (q === "0") document.documentElement.setAttribute("data-glisse-refraction", "off");
  } catch {}
  enhanceTree();

  const mo = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "childList" && m.addedNodes.length) {
        scheduleScan();
        return;
      }
      if (m.type === "attributes" && (m.attributeName === "hidden" || m.attributeName === "open" || m.attributeName === "data-mode")) {
        const rec = glassRecords.get(m.target);
        if (rec) scheduleUpdate(rec);
        scheduleScan();
        return;
      }
    }
  });
  mo.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["hidden", "open", "data-mode"],
  });

  function refreshAll() {
    enhanceTree();
    document.querySelectorAll(".lg-glass").forEach((el) => {
      const rec = glassRecords.get(el);
      if (rec) scheduleUpdate(rec);
    });
  }

  window.addEventListener("resize", refreshAll);
  window.addEventListener("load", refreshAll);
  document.addEventListener("animationend", scheduleScan, true);
  setTimeout(refreshAll, 250);
  setTimeout(refreshAll, 1200);

  window.__glisse = {
    refresh: refreshAll,
    get stats() {
      return {
        surfaces: document.querySelectorAll(".lg-glass").length,
        rims: document.querySelectorAll(".lg-glass[data-rim]").length,
        filters: document.querySelectorAll("[data-glisse-svg] filter").length,
        backdrops: document.querySelectorAll("[data-glisse-backdrop]").length,
      };
    },
  };
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootGlisse, { once: true });
} else {
  bootGlisse();
}
