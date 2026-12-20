const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/starry-night-W8rF1lkd.js","assets/three-WDu9lCLB.js","assets/almond-blossom-BKmL1CIM.js","assets/starry-night-over-the-rhone-D5z1S8XU.js","assets/wheatfield-with-crows-OYoJx-Zw.js","assets/sunflowers-CCO_7EZd.js","assets/cafe-terrace-at-night-wvDUZmzN.js","assets/impression-sunrise-DOxiep4O.js","assets/poppy-field-argenteuil-D5vH9xpF.js","assets/garden-vetheuil-B1C2yPlD.js","assets/cliff-walk-pourville-Ch2Nqca9.js","assets/low-tide-pourville-C7985OIZ.js","assets/tulip-fields-windmill-BvFi8u2m.js","assets/ice-floes-morning-mist-B8GO8nh6.js","assets/music-library-Ob8ayhqR.js","assets/music-library-ChXkEasv.css","assets/fantasy-studio-BwNFxvs-.js","assets/fantasy-studio-D6BqwFF5.css","assets/fantasy-Ciex_Jmj.js"])))=>i.map(i=>d[i]);
import{M as lo,O as Jm,B as ur,F as nl,S as _i,U as Rc,V as Ln,W as qi,H as Ui,N as l5,C as c5,a as Yi,b as F,A as al,c as Pi,R as u5,d as f5,e as p5,L as d5,f as h5,g as m5,h as e2,i as v5,j as g5,k as y5,l as Zp,m as u0,n as ro,o as t2,P as x5,I as b5,p as w5,q as M5,r as Ye,s as q0,t as Cu,u as L5,v as A5,w as Ks,x as Na,y as Qp,G as Fn,z as dp,D as o2,E as hp,J as k5,K as mp,Q as S5,T as z5,X as P5,Y as pn,Z as Xr,_ as Ti,$ as Hl,a0 as tf,a1 as T5,a2 as C5,a3 as li,a4 as I5,a5 as F5,a6 as E5,a7 as N5,a8 as Jp,a9 as Yo,aa as Z1,ab as $5,ac as n2,ad as R5,ae as _5,af as D5,ag as W5,ah as G5,ai as V5}from"./three-WDu9lCLB.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const O5="modulepreload",q5=function(e){return"./"+e},Q1={},hn=function(t,o,n){let a=Promise.resolve();if(o&&o.length>0){let s=function(u){return Promise.all(u.map(c=>Promise.resolve(c).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),l=(r==null?void 0:r.nonce)||(r==null?void 0:r.getAttribute("nonce"));a=s(o.map(u=>{if(u=q5(u),u in Q1)return;Q1[u]=!0;const c=u.endsWith(".css"),f=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${f}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":O5,c||(h.as="script"),h.crossOrigin="",h.href=u,l&&h.setAttribute("nonce",l),document.head.appendChild(h),c)return new Promise((m,d)=>{h.addEventListener("load",m),h.addEventListener("error",()=>d(new Error(`Unable to preload CSS for ${u}`)))})}))}function i(s){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=s,window.dispatchEvent(r),!r.defaultPrevented)throw s}return a.then(s=>{for(const r of s||[])r.status==="rejected"&&i(r.reason);return t().catch(i)})},yc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ar{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const U5=new Jm(-1,1,1,-1,0,1);class B5 extends ur{constructor(){super(),this.setAttribute("position",new nl([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nl([0,2,0,0,2,0],2))}}const H5=new B5;class e1{constructor(t){this._mesh=new lo(H5,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,U5)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Iu extends Ar{constructor(t,o="tDiffuse"){super(),this.textureID=o,this.uniforms=null,this.material=null,t instanceof _i?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Rc.clone(t.uniforms),this.material=new _i({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new e1(this.material)}render(t,o,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class J1 extends Ar{constructor(t,o){super(),this.scene=t,this.camera=o,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,o,n){const a=t.getContext(),i=t.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let s,r;this.inverse?(s=0,r=1):(s=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,s,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(o),this.clear&&t.clear(),t.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}}class j5 extends Ar{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class K5{constructor(t,o){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),o===void 0){const n=t.getSize(new Ln);this._width=n.width,this._height=n.height,o=new qi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ui}),o.texture.name="EffectComposer.rt1"}else this._width=o.width,this._height=o.height;this.renderTarget1=o,this.renderTarget2=o.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Iu(yc),this.copyPass.material.blending=l5,this.clock=new c5}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,o){this.passes.splice(o,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const o=this.passes.indexOf(t);o!==-1&&this.passes.splice(o,1)}isLastEnabledPass(t){for(let o=t+1;o<this.passes.length;o++)if(this.passes[o].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const o=this.renderer.getRenderTarget();let n=!1;for(let a=0,i=this.passes.length;a<i;a++){const s=this.passes[a];if(s.enabled!==!1){if(s.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),s.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),s.needsSwap){if(n){const r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}J1!==void 0&&(s instanceof J1?n=!0:s instanceof j5&&(n=!1))}}this.renderer.setRenderTarget(o)}reset(t){if(t===void 0){const o=this.renderer.getSize(new Ln);this._pixelRatio=this.renderer.getPixelRatio(),this._width=o.width,this._height=o.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,o){this._width=t,this._height=o;const n=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(n,a),this.renderTarget2.setSize(n,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(n,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Y5 extends Ar{constructor(t,o,n=null,a=null,i=null){super(),this.scene=t,this.camera=o,this.overrideMaterial=n,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Yi}render(t,o,n){const a=t.autoClear;t.autoClear=!1;let i,s;this.overrideMaterial!==null&&(s=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(i=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=s),t.autoClear=a}}const X5={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yi(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class fr extends Ar{constructor(t,o=1,n,a){super(),this.strength=o,this.radius=n,this.threshold=a,this.resolution=t!==void 0?new Ln(t.x,t.y):new Ln(256,256),this.clearColor=new Yi(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.max(16,Math.round(this.resolution.x/3)),s=Math.max(16,Math.round(this.resolution.y/3));this.renderTargetBright=new qi(i,s,{type:Ui}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const f=new qi(i,s,{type:Ui});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const h=new qi(i,s,{type:Ui});h.texture.name="UnrealBloomPass.v"+c,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),i=Math.round(i/2),s=Math.round(s/2)}const r=X5;this.highPassUniforms=Rc.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _i({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];i=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ln(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=o,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Rc.clone(yc.uniforms),this.blendMaterial=new _i({uniforms:this.copyUniforms,vertexShader:yc.vertexShader,fragmentShader:yc.fragmentShader,blending:al,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yi,this._oldClearAlpha=1,this._basic=new Pi,this._fsQuad=new e1(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,o){let n=Math.max(16,Math.round(t/3)),a=Math.max(16,Math.round(o/3));this.renderTargetBright.setSize(n,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(n,a),this.renderTargetsVertical[i].setSize(n,a),this.separableBlurMaterials[i].uniforms.invSize.value=new Ln(1/n,1/a),n=Math.round(n/2),a=Math.round(a/2)}render(t,o,n,a,i){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),i&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=fr.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=fr.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=s}_getSeparableBlurMaterial(t){const o=[];for(let n=0;n<t;n++)o.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new _i({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Ln(.5,.5)},direction:{value:new Ln(.5,.5)},gaussianCoefficients:{value:o}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new _i({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}fr.BlurDirectionX=new Ln(1,0);fr.BlurDirectionY=new Ln(0,1);const h0=0,Fl=-6,Ys=Object.freeze({x0:-24,x1:24,z0:2,z1:26,height:16}),No=Object.freeze({x0:-36,x1:36,z0:-48,z1:-2,height:20}),a2=Object.freeze({x0:-10,x1:10,height:13}),pr=Object.freeze({x0:-40,x1:40,z0:-52,z1:26.5,y0:-.6,y1:24}),ps=Math.PI/2,_c=Object.freeze({"starry-night":{position:[-18,5.6,-47.8],rotation:0},"almond-blossom":{position:[-29.5,5.2,-47.8],rotation:0},sunflowers:{position:[-6.5,5.2,-47.8],rotation:0},"starry-night-over-the-rhone":{position:[-35.8,5.2,-37],rotation:ps},"wheatfield-with-crows":{position:[-35.8,5.2,-25],rotation:ps},"cafe-terrace-at-night":{position:[-35.8,5.2,-13],rotation:ps},fantasy:{position:[-22,5.2,-2.2],rotation:Math.PI},"impression-sunrise":{position:[18,5.6,-47.8],rotation:0},"tulip-fields-windmill":{position:[29.5,5.2,-47.8],rotation:0},"ice-floes-morning-mist":{position:[6.5,5.2,-47.8],rotation:0},"cliff-walk-pourville":{position:[35.8,5.2,-37],rotation:-ps},"low-tide-pourville":{position:[35.8,5.2,-25],rotation:-ps},"poppy-field-argenteuil":{position:[35.8,5.2,-13],rotation:-ps},"garden-vetheuil":{position:[22,5.2,-2.2],rotation:Math.PI}}),Z5=Object.freeze({depth:10,extraWidth:3,height:9,maxObjectHeight:1}),Dc=Object.freeze({position:[0,.11,-24],clearRadius:5}),ss=Object.freeze({footprint:{x0:-118,x1:118,z0:-88,z1:74},podium:{x0:-108,x1:108,z0:-78,z1:50},stairs:{x0:-46,x1:46,z0:50,z1:70},body:{x0:-92,x1:92,z0:-66,z1:30,cornice:31,crown:42,maxH:52},portico:{x0:-36,x1:36,z0:30,z1:46,columnZ:43,columnXs:[-33,-27,-21,-15,-9,-3,3,9,15,21,27,33],columnH:25,columnR:1.05}}),Oo=Object.freeze({xs:[-12,0,12],w:4.6,h:9,z0:26,z1:30,split:26.5}),Sa=Object.freeze({rIn:230,rOut:760,rSky:1500,gap:15}),Q5=Object.freeze({band:12}),Fu=Object.freeze({type:"circle",center:[0,0],radius:980}),Zr=Object.freeze({albedo:[.8,.8,.79],radiance:.78}),J5=e=>{const t=Math.hypot(e[0],e[1],e[2]);return e.map(o=>o/t)},xc=Object.freeze({dir:J5([.42,.58,.7]),color:[1,.955,.885],intensity:1.55}),Qr=Object.freeze({zenith:[.36,.52,.76],horizon:[.9,.905,.91],ground:[.78,.78,.77],ambient:.62}),m0=Object.freeze({color:[.9,.905,.91],density:62e-5,heightFalloff:.012}),Bi=Object.freeze({inside:1.05,outside:.85}),bc=Object.freeze([.12,.5,1.2]),Wc=2600,Pa=Object.freeze({home:{position:[0,6.4,-6],target:[0,5,-48],fov:56},vangogh:{position:[-8,6,-8],target:[-28,4.8,-36],fov:60},monet:{position:[8,6,-8],target:[28,4.8,-36],fov:60},outside:{position:[0,15,178],target:[0,17,0],fov:50},entrance:{position:[0,4.2,18],target:[0,5.5,-30],fov:58}}),ml=Object.freeze({position:[0,1.6,-8],target:[0,2.4,-30]}),vp=Object.freeze({position:[0,Fl+1.6,120],target:[0,8,0]}),e3=Object.freeze({exterior:{tris:6e5,draws:110},interior:{tris:8e5,draws:220},whiteland:{tris:8e4,draws:20},ringVangogh:{tris:45e4,draws:70},ringMonet:{tris:45e4,draws:70}}),i2=(e,t)=>Math.atan2(e,t)*180/Math.PI,t3=(e,t)=>Math.hypot(e,t),Gc=(e,t,o)=>t>=e.x0&&t<=e.x1&&o>=e.z0&&o<=e.z1,Eu=(e,t)=>Gc(pr,e,t),s2=(e,t)=>Gc(ss.footprint,e,t);function dr(e,t){if(Eu(e,t))return"interior";if(s2(e,t))return"exterior";if(Math.hypot(e,t)<Sa.rIn)return"whiteland";const n=i2(e,t),a=Sa.gap;return Math.abs(n)<=a||Math.abs(n)>=180-a?"whiteland":n<0?"ringVangogh":"ringMonet"}function Nu(e,t){const o=Math.hypot(e,t);let n=Math.abs(o-Sa.rIn);for(const a of[Sa.gap,-Sa.gap,180-Sa.gap,-(180-Sa.gap)]){const i=a*Math.PI/180,s=Math.sin(i),r=Math.cos(i);e*s+t*r>0&&(n=Math.min(n,Math.abs(e*r-t*s)))}return n}function Vc(e){const t=e.x??e[0],o=e.y??e[1],n=e.z??e[2];return Eu(t,n)&&o<pr.y1?"inside":"outside"}function r2(e,t){return Gc(Ys,e,t)?Ys.height-1.2:Gc(No,e,t)?No.height-1.2:Eu(e,t)?a2.height-1.2:t>=Oo.z0&&t<=Oo.z1&&Math.abs(e)<=24?Oo.h-1:60}const gp=Object.freeze(Object.defineProperty({__proto__:null,BLOOM_OUTSIDE:bc,BOUNDS:Fu,BUDGET:e3,CAMERA_FAR:Wc,DOORS:Oo,ENTRANCE_HALL:Ys,EXPOSURE:Bi,FLOOR_Y:h0,FOG:m0,GRAND_HALL:No,GROUND_Y:Fl,HALL_OPENING:a2,HANG:_c,HANG_CLEAR:Z5,INTERIOR_BOX:pr,PIANO:Dc,RING:Sa,SEAM:Q5,SITE:ss,SKY:Qr,SPAWN:ml,SPAWN_OUTSIDE:vp,SUN:xc,VIEWS:Pa,WHITE:Zr,azimuth:i2,flyCeilingAt:r2,inInterior:Eu,inSite:s2,ownerOf:dr,radius:t3,seamDistance:Nu,zoneOf:Vc},Symbol.toStringTag,{value:"Module"})),Mi=e=>{const t=_c[e];if(!t)throw new Error(`layout HANG 里没有 ${e} 的挂位`);return{position:[...t.position],rotation:t.rotation}},en=[{id:"starry-night",title:"星月夜",english:"The Starry Night",year:"1889",place:"圣雷米 · 法国",collection:"纽约现代艺术博物馆",size:"73.7 × 92.1 cm",ratio:1506/1200,width:5.4,...Mi("starry-night"),description:"群青与钴蓝在夜空旋出气流，墨焰般的柏树刺向苍穹。画于圣雷米疗养院窗前的黎明前夕，金星与新月将沉睡的尖顶村落照得近乎沸腾。",immersive:!0,color:"#99bacb"},{id:"almond-blossom",title:"盛开的杏花",english:"Almond Blossom",year:"1890",place:"圣雷米 · 法国",collection:"阿姆斯特丹梵高博物馆",size:"73.3 × 92.4 cm",ratio:2400/1893,width:3.8,...Mi("almond-blossom"),description:"铁青与天青交织的晴空底色上，深褐杏枝向四周斜展，细密白瓣带着早春微寒。梵高借浮世绘式的平涂构图，为新生侄儿写下一纸早春花信。",color:"#a1c9c3"},{id:"starry-night-over-the-rhone",title:"罗纳河上的星夜",english:"Starry Night Over the Rhône",year:"1888",place:"阿尔 · 法国",collection:"巴黎奥赛博物馆",size:"73.0 × 92.0 cm",ratio:1548/1200,width:3.9,...Mi("starry-night-over-the-rhone"),description:"阿尔城煤气灯的炽黄倒影垂直撕裂普鲁士蓝的河水，北斗七星低悬天际。前景携手而行的夫妇与对岸灯火遥遥相对，是梵高笔下少有的沉静夜曲。",color:"#80a9b7"},{id:"wheatfield-with-crows",title:"麦田群鸦",english:"Wheatfield with Crows",year:"1890",place:"瓦兹河畔欧韦 · 法国",collection:"阿姆斯特丹梵高博物馆",size:"50.5 × 103.0 cm",ratio:2400/1150,width:4.7,...Mi("wheatfield-with-crows"),description:"暴风雨将至的靛青云层压向翻涌的铬黄麦海，三条土路在前景骤然分岔，却无一通向确定之处。粗犷短促的笔触里，惊起的鸦群掠过欧韦七月的原野。",color:"#c9b368"},{id:"sunflowers",title:"向日葵",english:"Sunflowers",year:"1888",place:"阿尔 · 法国",collection:"伦敦英国国家美术馆",size:"92.1 × 73.0 cm",ratio:1920/2434,width:2.65,...Mi("sunflowers"),description:"柠檬黄、镉黄与焦赭层层堆叠，盛放与结籽的花盘并置同框。梵高以近乎雕塑般的厚涂法，在阿尔的夏日炽光中留下了色彩本身的重量。",color:"#d2b777"},{id:"cafe-terrace-at-night",title:"夜间露天咖啡座",english:"Café Terrace at Night",year:"1888",place:"阿尔 · 法国",collection:"库勒-穆勒博物馆",size:"81.0 × 65.5 cm",ratio:2400/2993,width:2.65,...Mi("cafe-terrace-at-night"),description:"不用一笔纯黑，仅以暖橙瓦斯灯与群青夜幕的强烈互补，便勾勒出阿尔论坛广场的深夜。石板路映着露台微光，远处深巷尽头是繁星密布的苍穹。",color:"#e0bf7b"}].map((e,t)=>({...e,immersive:!0,wing:"vangogh",index:t,image:`./paintings/${e.id}.jpg`})),o3={"starry-night":{subtitle:"Swirling cobalt skies over Saint-Rémy.",location:"SAINT-RÉMY · JUNE 1889",caption:"柏树如墨焰直上，群星在旋涡里燃烧。",poem:`夜空并非黑幕，
而是比白昼更汹涌的深蓝。`,action:"起旋星流",response:"十一重星晕加速流转，气流掠过圣雷米的山脊。",transition:"步入圣雷米的星夜。",features:["环绕油彩星穹","石桥与月光溪流","柏树花田"],chord:[48,55,60,64]},"almond-blossom":{subtitle:"Early spring branches against Provençal cerulean.",location:"SAINT-RÉMY · FEBRUARY 1890",caption:"寒枝破空，青天里开出一场初春之雪。",poem:`风过古杏，
将满树清白投进未澜的镜湖。`,action:"摇落花雪",response:"春风拂过斜枝，花瓣顺湖面缓缓浮开。",transition:"落入二月的杏花镜湖。",features:["斜卧湖岬的古杏与环湖杏林","镜湖倒影与落英花筏","晨雾远山与白蝶光桥"],chord:[53,60,65,69]},"starry-night-over-the-rhone":{subtitle:"Gaslight and the Great Bear over the Rhône.",location:"ARLES · SEPTEMBER 1888",caption:"煤气灯沉入暗蓝河面，碎成一路金箔。",poem:`北斗低垂水际，
对岸的灯火把整条河拉长。`,action:"点亮河岸星灯",response:"对岸煤气灯渐次转明，碎金随波荡开。",transition:"泊入阿尔的罗纳河夜色。",features:["双岸港城与石拱桥","木船与垂柳","流动碎金倒影"],chord:[43,50,59,62]},"wheatfield-with-crows":{subtitle:"Storm clouds and ochre wheat at Auvers.",location:"AUVERS-SUR-OISE · JULY 1890",caption:"骤雨压境，三条田路没入翻涌的麦浪。",poem:`靛云低垂原野，
鸦群从金色麦浪里惊起。`,action:"起风惊鸦",response:"骤风压弯麦穗，黑鸦结阵掠过低空。",transition:"穿行欧韦七月的麦田。",features:["层叠麦海与三岔田路","风中分羽群鸦","无缝油彩云流"],chord:[41,48,56,60]},sunflowers:{subtitle:"Impasto cadences in chrome yellow and ochre.",location:"ARLES · AUGUST 1888",caption:"铬黄与赭石层叠，花盘在高原晨风里起伏。",poem:`盛放与枯荣同列，
唯独色彩的炽烈不肯退场。`,action:"拂动花原晨风",response:"晨风掠过花海，细金花粉随云雾升腾。",transition:"登上云海之上的向日葵原。",features:["云海之上的野生向日葵","逆光透亮的花瓣与晨露","晨风、露珠与飘向云海的花粉"],chord:[50,57,62,66]},"cafe-terrace-at-night":{subtitle:"Warm gaslight against a starlit Arles square.",location:"ARLES · SEPTEMBER 1888",caption:"露台暖灯与钴蓝长街，在午夜达成平衡。",poem:`不用一笔纯黑，
仅凭冷暖交锋，便写尽整座夜城。`,action:"燃亮长街夜灯",response:"广场灯火与露台暖光齐明，石板路泛起微晕。",transition:"走进阿尔的深夜长街。",features:["紫藤与金色露台","曲木桌椅与器物","喷泉夜街"],chord:[45,52,60,64]}},n3=7,di=(e,t)=>({...Mi(e),width:t}),a3=Object.freeze(["impression-sunrise","garden-vetheuil","tulip-fields-windmill","ice-floes-morning-mist","poppy-field-argenteuil","low-tide-pourville","cliff-walk-pourville"]),_n=[{id:"impression-sunrise",title:"日出·印象",english:"Impression, Sunrise",year:"1872",place:"勒阿弗尔 · 法国",collection:"巴黎玛摩丹·莫奈美术馆",size:"48 × 63 cm",ratio:1280/1019,...di("impression-sunrise",4),description:"一八七二年十一月清晨，勒阿弗尔港沉浸在灰蓝与淡紫薄雾里，橘红朝日与三艘小舟的剪影在碎波上轻颤。印象派由此得名，绘画自此转向捕捉光的瞬息。",color:"#e0956a"},{id:"poppy-field-argenteuil",title:"阿让特伊的罂粟花田",english:"Poppy Field near Argenteuil",year:"1873",place:"阿让特伊 · 法国",collection:"巴黎奥赛博物馆",size:"50 × 65 cm",ratio:2400/1800,...di("poppy-field-argenteuil",3),description:"仲夏斜坡上，朱红罂粟点染灰绿草甸。撑蓝伞的卡米耶与幼子让在画面中现身两次——一在坡顶，一在近前，将一段流逝的散步压缩进同一幅画框。",color:"#c9714f"},{id:"garden-vetheuil",title:"韦特伊的花园",english:"The Garden at Vétheuil",year:"1881",place:"韦特伊 · 法国",collection:"波茨坦巴贝里尼博物馆",size:"59.5 × 74.5 cm",ratio:1280/965,...di("garden-vetheuil",3),description:"夏日光斑穿过高树枝叶洒满石阶，蓝白釉瓷花盆沿阶列队，簇拥着明黄向日葵与绯红天竺葵。整幅画在凉荫与烈日间轻快呼吸，宛如光线的室内乐。",color:"#8faa6a"},{id:"cliff-walk-pourville",title:"普尔维尔悬崖漫步",english:"The Cliff Walk at Pourville",year:"1882",place:"普尔维尔 · 法国",collection:"芝加哥艺术博物馆",size:"66.5 × 82.3 cm",ratio:1599/1280,...di("cliff-walk-pourville",3),description:"诺曼底海岸高耸的绿坡直临英吉利海峡，风把海面、积云与野草扫向同一侧。崖顶两位女子的裙裾与远处白帆相映，画面饱含带盐海风的张力。",color:"#8fb0b8"},{id:"low-tide-pourville",title:"普尔维尔的退潮",english:"Low Tide at Pourville",year:"1882",place:"普尔维尔 · 法国",collection:"克利夫兰艺术博物馆",size:"59.9 × 81.3 cm",ratio:2400/1770,...di("low-tide-pourville",3),description:"退潮后的浅滩如镜面般摊开，映出淡紫与铅蓝的天空，远处白垩断崖在斜阳下泛着微金。海天以极克制的色阶交融，留下一片潮歇之后的空阔。",color:"#7fa3b9"},{id:"tulip-fields-windmill",title:"荷兰郁金香花田与风车",english:"Tulip Fields with the Rijnsburg Windmill",year:"1886",place:"莱顿附近 · 荷兰",collection:"巴黎奥赛博物馆",size:"65.5 × 81.5 cm",ratio:1280/1016,...di("tulip-fields-windmill",3.4),description:"莱茵斯堡原野上，红、黄、白三色郁金香如织锦般平行铺展，木风车翼板在春风中缓转。莫奈以近乎纯粹的色带并置，写下荷兰四月最明快的节奏。",color:"#c98a6a"},{id:"ice-floes-morning-mist",title:"晨雾中的浮冰",english:"Morning Haze",year:"1894",place:"塞纳河 · 贝讷库尔附近",collection:"费城艺术博物馆",size:"65.7 × 100.3 cm",ratio:1781/1111,...di("ice-floes-morning-mist",3.6),description:"寒冬清晨，塞纳河漂浮着薄冰，岸边白杨在冷雾中退为淡紫剪影。莫奈几乎舍弃了暖色，仅凭银灰、冰蓝与一缕苍白玫瑰光，便凝固了冰河解冻前的静谧。",color:"#a8b2c4"}].map((e,t)=>({...e,immersive:!0,wing:"monet",artist:"CLAUDE MONET",index:n3+t,image:`./paintings/${e.id}.jpg`})).map(e=>({...e,no:a3.indexOf(e.id)+1})).sort((e,t)=>e.no-t.no),oi=Object.fromEntries(_n.map(e=>[e.index,e])),i3={"impression-sunrise":{subtitle:"Harbor mist and vermilion dawn at Le Havre.",location:"LE HAVRE · NOVEMBER 1872",caption:"薄雾未散，一轮朱红朝阳已在港湾浮起。",poem:`不必细数远港桅杆，
瞬息天光本身即是物象。`,action:"吹散港湾晨雾",response:"海风推开浓岚，橘红日影在水面铺展。",transition:"划入勒阿弗尔的晨雾港湾。",features:["晨雾中的勒阿弗尔港与三桅帆船","水面碎成笔触的橙色日光倒影","摇橹小舟、汽笛与盘旋的海鸥"],chord:[50,57,64,69]},"poppy-field-argenteuil":{subtitle:"Two moments of a June walk in Argenteuil.",location:"ARGENTEUIL · SUMMER 1873",caption:"朱红花点沿坡倾泻，风把草甸吹成柔浪。",poem:`同一段六月午后，
在坡顶与草径间重叠了两次。`,action:"风拂罂粟坡",response:"夏风掠过长草，云影与花瓣沿坡齐动。",transition:"步入阿让特伊的六月花坡。",features:["斜落画面的罂粟坡与灰紫长草甸","漂移的油彩积云与掠过田野的云影","坡顶与身前的两对母子、那把蓝伞"],chord:[53,60,64,69]},"garden-vetheuil":{subtitle:"Dappled sun along the limestone steps of Vétheuil.",location:"VÉTHEUIL · SUMMER 1881",caption:"叶隙漏下碎金，青花瓷盆静候石阶两旁。",poem:`日影沿石阶缓移，
将浓荫裁成满地浮动的碎光。`,action:"拨动叶隙流光",response:"暖风摇动树冠，石阶上的光斑随之流转。",transition:"穿过韦特伊的盛夏花径。",features:["叶隙光斑与浮动的花粉","蓝白花盆与通往屋门的石阶","斜穿画面的细树与橙色笔触"],chord:[53,60,64,69]},"cliff-walk-pourville":{subtitle:"Channel winds sweeping the chalk cliffs of Pourville.",location:"POURVILLE · 1882",caption:"海风卷过草坡，白垩崖外白帆点点。",poem:`云影、海色与草浪，
被同一阵诺曼底海风斜斜推亮。`,action:"唤起海峡长风",response:"海风掠过三十米高崖，红伞与白鸥齐起。",transition:"登上普尔维尔的海风崖顶。",features:["万笔草浪与野花的普尔维尔崖顶","红阳伞、白帆与崖下盘旋的海鸥","缓缓移过海面与草坡的云影"],chord:[50,57,64,66]},"low-tide-pourville":{subtitle:"Ebb tide and mirrored skies along Normandy sands.",location:"POURVILLE · 1882",caption:"潮退浅滩如镜，将整片天光收进湿沙。",poem:`潮水退向远际，
湿润沙洲替天空保留了一瞬倒影。`,action:"待潮水回涌",response:"细浪重新漫过沙洲，浅水里荡起微金涟漪。",transition:"踏上普尔维尔的退潮浅滩。",features:["映着天光的湿润沙滩与一掌深的浅水","阳光下的白垩悬崖与水中破碎的金色倒影","崖下推网的拾虾人与歇脚的海鸥"],chord:[45,52,59,64]},"tulip-fields-windmill":{subtitle:"Parallel bands of spring color near Rijnsburg.",location:"RIJNSBURG · APRIL 1886",caption:"色带铺向天际，木风车随四月风缓缓转动。",poem:`红黄白三色成垄，
风翼每次掠过，原野便明暗一变。`,action:"松闸转风车",response:"四月长风穿田而过，风翼转影扫亮整片花垄。",transition:"走进莱茵斯堡的四月花田。",features:["逆光透亮的郁金香色带与草埂水沟","会转的莱茵斯堡风车与扫过花田的翼影","湖口运河、棕帆平底船与漂流的花头"],chord:[52,59,63,68]},"ice-floes-morning-mist":{subtitle:"Drift ice and pale lavender mist on the Seine.",location:"GIVERNY · THE SEINE · WINTER 1894",caption:"冷雾融尽边界，浮冰顺着塞纳河无声漂行。",poem:`冰块在河面留下淡痕，
晨雾又将远岸白杨化作微紫剪影。`,action:"拨雾见日",response:"薄岚微开，一缕苍白玫瑰日色落上冰河。",transition:"步入塞纳河的冬晨薄雾。",features:["雾中白杨岛与顺流浮冰","雪岸画舫、画架与麦草垛","苍鹭掠雾与钻石尘"],chord:[50,57,64,69]}},s3=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],l2=e=>[1,3,6,8,10].includes(e%12),Oc=e=>`${s3[e%12]}${Math.floor(e/12)-1}`,r3=e=>440*2**((e-69)/12),c2=Array.from({length:88},(e,t)=>t+21),l3=e=>e<.5?4*e**3:1-(-2*e+2)**3/2,c3={"starry-night":0,sunflowers:1,"cafe-terrace-at-night":2,"starry-night-over-the-rhone":3,"wheatfield-with-crows":4,"almond-blossom":5},u3={"starry-night":{name:"星云之门",duration:4.6,entrance:[-.7,.8,3.1],push:.52},sunflowers:{name:"鎏金花冠",duration:4.4,entrance:[.35,-.45,2.5],push:.62},"cafe-terrace-at-night":{name:"灯火开幕",duration:4.1,entrance:[1.1,.15,2.8],push:.67},"starry-night-over-the-rhone":{name:"水光漫渡",duration:4.8,entrance:[-.35,-.65,2.4],push:.58},"wheatfield-with-crows":{name:"风拂金箔",duration:4.2,entrance:[.9,-.35,3],push:.7},"almond-blossom":{name:"花雨入梦",duration:4.7,entrance:[-.55,.8,2.3],push:.6}},u2=en.map(e=>({...u3[e.id],code:c3[e.id]})),f3={"impression-sunrise":{name:"晨雾港湾",duration:4.6,entrance:[-.4,-.5,2.6],push:.58,code:3},"poppy-field-argenteuil":{name:"罂粟随风",duration:4.5,entrance:[.5,.4,2.4],push:.6,code:5},"garden-vetheuil":{name:"光斑花园",duration:4.4,entrance:[.3,-.4,2.5],push:.62,code:1},"cliff-walk-pourville":{name:"海风崖顶",duration:4.3,entrance:[.8,-.3,2.9],push:.66,code:4},"low-tide-pourville":{name:"潮汐退去",duration:4.7,entrance:[-.3,-.6,2.4],push:.58,code:3},"tulip-fields-windmill":{name:"风车花田",duration:4.3,entrance:[.9,-.35,3],push:.68,code:4},"ice-floes-morning-mist":{name:"浮冰晨雾",duration:4.8,entrance:[-.35,-.65,2.4],push:.56,code:3}},p3=Object.fromEntries(_n.map(e=>[e.index,f3[e.id]])),f2=e=>u2[e]||p3[e];function d3(e,t,o){const n=new Iu({uniforms:{tDiffuse:{value:null},painting:{value:e},time:{value:0},progress:{value:0},transitionActive:{value:0},aspect:{value:t},paintingAspect:{value:o},transitionStyle:{value:0},transitionCode:{value:0},paintingGain:{value:1}},vertexShader:`varying vec2 vUv;
      void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform sampler2D tDiffuse,painting;
      uniform float time,progress,transitionActive,aspect,paintingAspect,transitionStyle,transitionCode,paintingGain;
      varying vec2 vUv;
      const float PI=3.14159265359;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      mat2 rotate(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
      float reveal(float field,float amount,float softness){return 1.-smoothstep(amount-softness,amount+softness,field);}
      vec2 artUv(vec2 uv){vec2 p=uv-.5;p.x*=min(1.,aspect/paintingAspect);p.y*=min(1.,paintingAspect/aspect);return p+.5;}
      float petalField(vec2 p,float t){
        vec2 grid=p*vec2(7.,9.);vec2 cell=floor(grid),f=fract(grid)-.5;float nearest=2.;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
          vec2 offset=vec2(float(x),float(y));vec2 id=cell+offset;
          float h=hash(id);vec2 q=f-offset+vec2(sin(h*12.+t*.4)*.23,cos(h*9.)*.24);
          q=rotate(h*6.28+t*.11)*q;
          float leaf=length(q*vec2(1.85,.78))+.13*sin(atan(q.y,q.x)*2.);
          nearest=min(nearest,leaf+h*.32);
        }
        return nearest;
      }
      void main(){
        vec2 uv=vUv;vec3 live=texture2D(tDiffuse,uv).rgb;vec3 color=live;
        if(transitionActive>.5){
          float entering=1.-step(.5,progress);
          float stage=entering>.5?smoothstep(.03,.46,progress):smoothstep(.58,.985,progress);
          vec2 p=uv-.5;vec2 metric=p*vec2(min(aspect,1.7),1.);
          float radius=length(metric),angle=atan(metric.y,metric.x);
          float pulse=sin(clamp(progress,0.,1.)*PI);
          float field=0.,mask=0.,glow=0.;vec3 rim=vec3(.3);
          vec2 painted=uv;
          if(transitionCode<.5){
            float twist=(1.-smoothstep(.4,1.,progress))*pulse*.72*exp(-radius*1.5);
            painted=.5+rotate(twist)*(p/(1.+pulse*.06));
            painted+=normalize(p+vec2(.0001))*.004*sin(radius*65.-progress*17.)*pulse;
            field=radius*.94+.035*sin(angle*3.-radius*18.+progress*4.);
            mask=reveal(field,stage*1.2-.13,.1);
            float threshold=stage*1.2-.13;
            glow=exp(-pow((field-threshold)/.037,2.))*.21;
            float streak=pow(max(sin(angle*67.+radius*8.),0.),28.)*exp(-abs(radius-threshold)*13.);
            glow+=streak*.08;
            rim=vec3(.44,.64,.88);
          }else if(transitionCode<1.5){
            float petals=.12*cos(angle*12.+progress*.6)+.025*cos(angle*24.);
            field=radius*(1.+petals)*1.03;
            mask=reveal(field,stage*1.25-.14,.08);
            painted=.5+rotate(pulse*.025)*(p/(1.+pulse*.11));
            painted+=vec2(cos(angle),sin(angle))*sin(angle*12.)*.007*pulse;
            glow=exp(-pow((field-(stage*1.25-.14))/.033,2.))*.23;
            glow+=pow(max(cos(angle*12.),0.),24.)*.035*pulse;
            rim=vec3(.95,.60,.17);
          }else if(transitionCode<2.5){
            float slats=floor(uv.y*17.);
            float delay=hash(vec2(slats,3.))*.045;
            field=abs(p.x)*1.78+delay+.018*sin(uv.y*37.);
            mask=reveal(field,stage*1.22-.13,.055);
            painted.x+=sign(p.x)*pulse*.014*(.6+.4*sin(uv.y*PI));
            painted.y+=sin(uv.x*4.)*.003*pulse;
            glow=exp(-pow((field-(stage*1.22-.13))/.022,2.))*.18;
            glow+=exp(-abs(p.x)*22.)*.018*pulse;
            rim=vec3(.92,.53,.16);
          }else if(transitionCode<3.5){
            float tide=sin(uv.x*11.+progress*5.)*.027+sin(uv.x*29.-progress*4.)*.009;
            field=1.-uv.y+tide;
            mask=reveal(field,stage*1.27-.14,.095);
            float wave=sin(uv.y*57.-progress*14.)*.007+sin(uv.y*119.+uv.x*7.)*.002;
            painted.x+=wave*pulse;
            painted.y+=sin(uv.x*21.+progress*6.)*.004*pulse;
            glow=exp(-pow((field-(stage*1.27-.14))/.033,2.))*.14;
            glow*=.6+.4*sin(uv.x*100.+progress*7.);
            rim=vec3(.54,.79,.75);
          }else if(transitionCode<4.5){
            float row=floor(uv.y*69.);
            float wisp=sin(uv.y*43.+progress*5.)*.035+hash(vec2(row,4.))*.055;
            field=uv.x+wisp;
            mask=reveal(field,stage*1.32-.17,.085);
            painted.x+=pulse*.018*sin(uv.y*25.+progress*4.);
            painted.y+=pulse*.002*sin(uv.x*39.);
            glow=exp(-pow((field-(stage*1.32-.17))/.019,2.))*.19;
            glow*=.4+.6*hash(vec2(row,9.));
            rim=vec3(.89,.68,.26);
          }else{
            float petals=petalField(uv,progress*3.);
            field=clamp((1.-uv.y)*.6+petals*.34,.0,1.);
            mask=reveal(field,stage*1.3-.15,.095);
            painted.x+=sin(uv.y*7.+progress*4.)*.008*pulse;
            painted.y+=sin(uv.x*13.+progress*3.)*.005*pulse;
            glow=exp(-pow((field-(stage*1.3-.15))/.024,2.))*.13;
            rim=vec3(.86,.72,.76);
          }
          float coverage=entering>.5?mask:1.-mask;
          if(progress>.46&&progress<.58)coverage=1.;
          if(progress<.025)coverage=0.;
          if(progress>.988)coverage=0.;
          vec3 art=texture2D(painting,clamp(artUv(painted),.002,.998)).rgb*paintingGain;
          color=mix(live,art,clamp(coverage,0.,1.));
          float envelope=smoothstep(.025,.1,progress)*(1.-smoothstep(.91,.988,progress));
          color+=rim*glow*envelope;
        }
        float vignette=1.-smoothstep(.3,.88,length((uv-.5)*vec2(1.,.9)))*.27;
        float grain=(hash(uv+time*.004)-.5)*.0023;
        gl_FragColor=vec4(max(color*vignette+grain,0.),1.);
      }
    `}),a=n.render.bind(n);return n.render=(...i)=>{var l;const s=Math.round(n.uniforms.transitionStyle.value),r=(l=f2(s))==null?void 0:l.code;return n.uniforms.transitionCode.value=r??n.uniforms.transitionStyle.value,a(...i)},n}const jl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class h3 extends Ar{constructor(){super(),this.uniforms=Rc.clone(jl.uniforms),this.material=new u5({name:jl.name,uniforms:this.uniforms,vertexShader:jl.vertexShader,fragmentShader:jl.fragmentShader}),this._fsQuad=new e1(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,o,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},f5.getTransfer(this._outputColorSpace)===p5&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===d5?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===h5?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===m5?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===e2?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===v5?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===g5?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===y5&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(o),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class p2 extends Zp{constructor(){super();const t=new u0;t.deleteAttribute("uv");const o=new ro({side:t2}),n=new ro,a=new x5(16777215,900,28,2);a.position.set(.418,16.199,.3),this.add(a);const i=new lo(t,o);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);const s=new b5(t,n,6),r=new w5;r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),r.updateMatrix(),s.setMatrixAt(0,r.matrix),r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),r.updateMatrix(),s.setMatrixAt(1,r.matrix),r.position.set(6.167,.857,7.803),r.rotation.set(0,.561,0),r.scale.set(3.927,6.285,3.687),r.updateMatrix(),s.setMatrixAt(2,r.matrix),r.position.set(-2.017,.018,6.124),r.rotation.set(0,.333,0),r.scale.set(2.002,4.566,2.064),r.updateMatrix(),s.setMatrixAt(3,r.matrix),r.position.set(2.291,-.756,-2.621),r.rotation.set(0,-.286,0),r.scale.set(1.546,1.552,1.496),r.updateMatrix(),s.setMatrixAt(4,r.matrix),r.position.set(-2.193,-.369,-5.547),r.rotation.set(0,.516,0),r.scale.set(3.875,3.487,2.986),r.updateMatrix(),s.setMatrixAt(5,r.matrix),this.add(s);const l=new lo(t,ds(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);const u=new lo(t,ds(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const c=new lo(t,ds(17));c.position.set(14.904,12.198,-1.832),c.scale.set(.15,4.265,6.331),this.add(c);const f=new lo(t,ds(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);const h=new lo(t,ds(20));h.position.set(3.235,11.486,-12.541),h.scale.set(2.5,2,.1),this.add(h);const m=new lo(t,ds(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(o=>{o.isMesh&&(t.add(o.geometry),t.add(o.material))});for(const o of t)o.dispose()}}function ds(e){return new M5({color:0,emissive:16777215,emissiveIntensity:e})}const Jo=6,tn={id:"fantasy",title:"素幅",english:"Tabula Rasa · Your Canvas",year:"当代",place:"主厅西翼 · 留白展墙",collection:"无墙美术馆 · 观者自绘",size:"未名亚麻画布",ratio:2400/1893,width:3.6,position:[..._c.fantasy.position],rotation:_c.fantasy.rotation,wing:"vangogh",description:"大展厅西翼留白的一张亚麻素幅。你落下的每一色块都将化作地貌与天光，每一道笔触都将脱离纸面，长成只属于你的三维画境。",color:"#d6c39c",immersive:!0,virtual:!0,image:""},m3={subtitle:"From raw linen and pigment to living topography.",location:"ATELIER PRIVÉ · SALLE VII",caption:"一笔落纸，地貌与天光自此生发。",poem:`素纸尚未命名，
待你以颜色与笔势，起造一座世界。`,action:"以笔起境",response:"颜料离纸升起，色潮与天光随之苏醒。",transition:"步入你亲手绘就的画境。",features:["颜色与明暗塑成纸上地貌","原始笔迹化作立体颜料轨迹","笔迹、色潮与光源三场电影奇遇"],chord:[50,57,64,69]},d2="vincent.fantasy.drawing.v1";let qc=null,t1=0;const v3=new Set;function h2(e){const t=document.createElement("canvas");t.width=t.height=64;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e,0,0,64,64);const n=o.getImageData(0,0,64,64).data;let a=2166136261;for(let i=0;i<n.length;i+=4)a^=n[i]+n[i+1]*3+n[i+2]*7+n[i+3],a=Math.imul(a,16777619);return(a>>>0).toString(36)}function o1(e){return new Promise((t,o)=>{const n=new Image;n.onload=()=>{const a=document.createElement("canvas");a.width=n.naturalWidth||n.width,a.height=n.naturalHeight||n.height,a.getContext("2d").drawImage(n,0,0),t(a)},n.onerror=()=>o(new Error("fantasy drawing decode failed")),n.src=e})}function g3(e){const t=Math.min(1,1400/Math.max(e.width,e.height));if(t===1)return e;const o=document.createElement("canvas");return o.width=Math.max(1,Math.round(e.width*t)),o.height=Math.max(1,Math.round(e.height*t)),o.getContext("2d").drawImage(e,0,0,o.width,o.height),o}function y3(e,t,o=!1){if(!o){const n=e.toDataURL("image/webp",t);if(n.startsWith("data:image/webp"))return n}return e.toDataURL("image/jpeg",t)}function ed(e){try{return localStorage.setItem(d2,JSON.stringify({dataURL:e.dataURL,width:e.width,height:e.height,seed:e.seed,updatedAt:e.updatedAt})),!0}catch{return!1}}async function td(e,t,o,n=!1){const a=y3(g3(e),o,n),i=await o1(a);return{dataURL:a,canvas:i,width:i.width,height:i.height,seed:h2(i),updatedAt:t}}function Qn(){return qc}function yp(){return t1}async function x3(){try{const e=localStorage.getItem(d2);if(!e)return null;const t=JSON.parse(e);if(!(t!=null&&t.dataURL))return null;const o=await o1(t.dataURL);return qc={dataURL:t.dataURL,canvas:o,width:o.width,height:o.height,seed:t.seed||h2(o),updatedAt:t.updatedAt||Date.now()},t1++,qc}catch{return null}}async function b3(e){const t=await o1(e),o=Date.now();let n=await td(t,o,.9);return ed(n)||(n=await td(t,o,.72,!0),ed(n)),qc=n,t1++,v3.forEach(a=>{try{a(n)}catch(i){console.error(i)}}),n}const w3=e=>new F(...e),od=e=>new q0(e.map(w3),!1,"centripetal"),nd=(e,t)=>Math.min(86,e+Math.max(0,1/t.aspect-1)*15),M3=(e,t)=>{const o=t*(e.length-1),n=Math.min(e.length-2,Math.floor(o));return Ye.lerp(e[n],e[n+1],Ye.smoothstep(o-n,0,1))},ad=new WeakMap,m2={name:"一滴颜料 · 山河在光里展开",duration:12.4,camera(e,t,o,n,a){let i=ad.get(o);i||(i={position:od(o.arrival.positions),target:od(o.arrival.targets),fovs:o.arrival.fovs,roll:o.arrival.roll},ad.set(o,i));const s=Ye.clamp(n,0,1),r=Ye.smootherstep(s,0,1);if(a||n>=1)e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=nd(o.fov,e);else{i.position.getPoint(r,e.position),i.target.getPoint(r,t),e.fov=nd(M3(i.fovs,r),e);const l=i.roll*(Math.sin(r*Math.PI)*.65+Math.sin(r*Math.PI*2)*.35);e.up.set(Math.sin(l),1,Math.sin(l*.45)*.3).normalize()}e.updateProjectionMatrix()}},v2={name:"颜料苏醒",duration:5.4,push:.6,createPass(e,t,o){return new Iu({uniforms:{tDiffuse:{value:null},painting:{value:e},time:{value:0},progress:{value:0},transitionActive:{value:0},aspect:{value:t},paintingAspect:{value:o},paintingGain:{value:1}},vertexShader:`varying vec2 vUv;
        void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
        uniform sampler2D tDiffuse,painting;
        uniform float time,progress,transitionActive,aspect,paintingAspect,paintingGain;
        varying vec2 vUv;
        const float PI=3.14159265359;
        float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
        float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
        float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return v;}
        vec2 artUv(vec2 uv){vec2 p=uv-.5;p.x*=min(1.,aspect/paintingAspect);p.y*=min(1.,paintingAspect/aspect);return p+.5;}
        void main(){
          vec2 uv=vUv;vec3 live=texture2D(tDiffuse,uv).rgb;vec3 color=live;
          float coverage=0.;
          if(transitionActive>.5){
            float entering=1.-step(.5,progress);
            float stage=entering>.5?smoothstep(.025,.46,progress):smoothstep(.58,.988,progress);
            float pulse=sin(clamp(progress,0.,1.)*PI);
            vec2 p=uv-.5;p.x*=min(aspect,1.7);
            float radius=length(p*vec2(.84,1.));
            float organic=fbm(uv*vec2(4.2,6.8)+vec2(0.,progress*.46));
            float bristle=noise(vec2(uv.x*95.,uv.y*8.-progress*.8));
            float field=radius*.72+(organic-.5)*.72+(bristle-.5)*.16;
            float threshold=stage*1.42-.22;
            float mask=1.-smoothstep(threshold-.12,threshold+.12,field);
            float zoom=entering>.5?1.-pulse*.075:1.+stage*stage*1.18;
            vec2 painted=.5+(uv-.5)*zoom;
            painted+=vec2(sin(uv.y*9.+progress*3.),cos(uv.x*7.-progress*2.))*.008*pulse;
            coverage=entering>.5?mask:1.-mask;
            if(progress>.46&&progress<.58)coverage=1.;
            if(progress<.025)coverage=0.;
            if(progress>.988)coverage=0.;
            if(progress>=.58){
              float dissolve=smoothstep(.60,.95,progress);
              float veil=0.86+0.14*noise(uv*7.0+vec2(progress*1.1,time*.2));
              coverage=(1.-dissolve)*veil;
            }
            vec2 paintedUv=clamp(artUv(painted),.002,.998);
            vec3 art=texture2D(painting,paintedUv).rgb*paintingGain;
            float weave=(sin(paintedUv.x*1500.)*sin(paintedUv.y*1100.))*.012;
            art*=1.+weave*pulse;
            color=mix(live,art,clamp(coverage,0.,1.));
            float edge=exp(-pow((field-threshold)/.042,2.));
            float envelope=smoothstep(.025,.1,progress)*(1.-smoothstep(.91,.988,progress));
            vec3 rim=art*.94+vec3(.12,.095,.052);
            color+=rim*edge*.2*envelope;
            float wet=exp(-pow((field-threshold+.04)/.11,2.));
            color*=1.-wet*.055*envelope;
          }
          float vignette=1.-smoothstep(.28,.9,length((uv-.5)*vec2(1.,.9)))*.24;
          float grain=(hash(floor(uv*vec2(1700.,1100.))+floor(time*.5))-.5)*.003;
          gl_FragColor=vec4(max(color*vignette+grain,0.),1.);
        }
      `})}};function Go(e,t,o,n){const a=new lo(new u0(...t),n);return a.position.set(...o),e.add(a),a}function xp(e=19){return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function L3(){const e=document.createElement("canvas");e.width=e.height=128;const t=e.getContext("2d"),o=t.createRadialGradient(64,64,0,64,64,64);return o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.12,"rgba(255,245,215,.82)"),o.addColorStop(.35,"rgba(255,235,190,.19)"),o.addColorStop(1,"rgba(255,235,190,0)"),t.fillStyle=o,t.fillRect(0,0,128,128),new Cu(e)}function A3(e,{color:t="#d4c7ad",size:o=50,width:n=1024,height:a=128,serif:i=!1}={}){const s=document.createElement("canvas");s.width=n,s.height=a;const r=s.getContext("2d");r.font=`${o}px ${i?'Georgia, "Times New Roman"':"Arial"}, "Microsoft YaHei", sans-serif`,r.fillStyle=t,r.textAlign="center",r.textBaseline="middle",r.fillText(e,n/2,a/2);const l=new Cu(s);return l.colorSpace=Na,l}function bp(e,t,o,n=3,a={}){const i=A3(t,a),s=new Pi({map:i,transparent:!0,depthWrite:!1}),r=new lo(new Ks(n,n*i.image.height/i.image.width),s);return r.position.set(...o),e.add(r),r}function k3(e,t,o,n,a,i=1){const s=new L5(new A5({map:t,color:o,opacity:i,transparent:!0,blending:al,depthWrite:!1}));return s.position.set(...n),s.scale.set(a,a,1),e.add(s),s}function El(e,t=!1){const o=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),a=new Set(Object.keys(e[0].morphAttributes)),i={},s={},r=e[0].morphTargetsRelative,l=new ur;let u=0;for(let c=0;c<e.length;++c){const f=e[c];let h=0;if(o!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;i[m]===void 0&&(i[m]=[]),i[m].push(f.attributes[m]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(r!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!a.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.morphAttributes[m])}if(t){let m;if(o)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,m,c),u+=m}}if(o){let c=0;const f=[];for(let h=0;h<e.length;++h){const m=e[h].index;for(let d=0;d<m.count;++d)f.push(m.getX(d)+c);c+=e[h].attributes.position.count}l.setIndex(f)}for(const c in i){const f=id(i[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(const c in s){const f=s[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let h=0;h<f;++h){const m=[];for(let p=0;p<s[c].length;++p)m.push(s[c][p][h]);const d=id(m);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(d)}}return l}function id(e){let t,o,n,a=-1,i=0;for(let u=0;u<e.length;++u){const c=e[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=c.itemSize),o!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=c.gpuType),a!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;i+=c.count*o}const s=new t(i),r=new Qp(s,o,n);let l=0;for(let u=0;u<e.length;++u){const c=e[u];if(c.isInterleavedBufferAttribute){const f=l/o;for(let h=0,m=c.count;h<m;h++)for(let d=0;d<o;d++){const p=c.getComponent(h,d);r.setComponent(h+f,d,p)}}else s.set(c.array,l);l+=c.count*o}return a!==void 0&&(r.gpuType=a),r}function S3(){const e=new Fn,t=new dp({color:"#080e14",metalness:.5,roughness:.17,clearcoat:1,clearcoatRoughness:.1}),o=new ro({color:"#292b2c",metalness:.68,roughness:.22}),n=new ro({color:"#ba9552",metalness:.75,roughness:.28}),a=new ro({color:"#4b3020",roughness:.55}),i=new ro({color:"#eee5d0",roughness:.24,metalness:.06}),s=new ro({color:"#080d13",roughness:.23}),r=new o2;r.moveTo(-1.46,.45),r.lineTo(1.46,.45),r.lineTo(1.46,-.35),r.bezierCurveTo(1.42,-1.22,.44,-1.14,.57,-2.3),r.bezierCurveTo(.5,-3.05,-.7,-3.2,-1.15,-2.65),r.bezierCurveTo(-1.5,-2.22,-1.46,-1.2,-1.46,.45);const l=new hp(r,{depth:.3,bevelEnabled:!0,bevelSegments:3,bevelSize:.045,bevelThickness:.025,curveSegments:36});l.rotateX(Math.PI/2);const u=new lo(l,t);u.position.y=1.82,u.castShadow=!0,e.add(u);const c=new lo(new k5(r,36),a);c.rotation.x=Math.PI/2,c.position.y=1.85,c.material.side=mp,e.add(c);for(let y=0;y<52;y++){const w=-1.26+y*.049,M=2.1-y/52*1.3;Go(e,[.003,.006,M],[w,1.9,-M/2],n)}[-.92,-.25,.45].forEach(y=>{const w=Go(e,[.035,.04,2.05],[y,1.89,-.94],n);w.rotation.y=-.18});const f=new Fn;f.position.set(-1.47,1.94,0);const h=new hp(r,{depth:.065,bevelEnabled:!0,bevelSegments:2,bevelSize:.035,bevelThickness:.02,curveSegments:36});h.rotateX(Math.PI/2);const m=new lo(h,t);m.position.x=1.47,f.rotation.z=.47,f.add(m);const d=r.getPoints(90).map(y=>new F(y.x*.975+1.47,.025,y.y*.98)),p=new S5({color:"#bb9656"});f.add(new z5(new ur().setFromPoints(d),p));for(let y=0;y<3;y++){const w=[];for(let M=0;M<=100;M++){const L=M/100*Math.PI*2,k=.19+y*.065+Math.sin(L*8)*.023;w.push(new F(1.4+Math.cos(L)*k,.03,-1.34+Math.sin(L)*k))}f.add(new P5(new ur().setFromPoints(w),p))}e.add(f);const v=Go(e,[.035,1.13,.035],[.9,2.38,-1.24],o);v.rotation.z=-.25,Go(e,[2.94,.2,.95],[0,1.43,.65],t),Go(e,[2.9,.2,.12],[0,1.82,.14],t),Go(e,[2.98,.12,.11],[0,1.53,1.17],t),[-1.44,1.44].forEach(y=>Go(e,[.13,.34,1.1],[y,1.59,.7],t));const iLit=new ro({color:"#fff2cf",emissive:"#d9a441",emissiveIntensity:.85,roughness:.2,metalness:.1}),sLit=new ro({color:"#403018",emissive:"#f0bd59",emissiveIntensity:.95,roughness:.22,metalness:.18}),g=[];let x=0;const b=2.7/52;c2.forEach(y=>{const w=l2(y),M=w?-1.35+x*b:-1.35+(x+.5)*b,L=Go(e,w?[b*.59,.12,.52]:[b*.94,.09,.88],[M,w?1.735:1.65,w?.48:.65],w?s:i);L.userData={type:"key",midi:y,restY:L.position.y,pressed:!1,isBlack:w},g.push(L),w||x++});const A=bp(e,"S A N S   M U R S",[0,1.845,.211],1.06,{size:56,color:"#d6b779"});A.rotation.x=-.18;const mr=new Fn;mr.position.set(0,2.08,.04),mr.rotation.x=-.34,Go(mr,[1.16,.045,.09],[0,-.18,.04],t),Go(mr,[1.18,.018,.024],[0,-.165,.085],n),Go(mr,[1.08,.44,.025],[0,.05,0],t);for(const y of[-.48,-.24,0,.24,.48])Go(mr,[.016,.38,.012],[y,.05,.018],n);const sc=document.createElement("canvas");sc.width=512;sc.height=320;const sx=sc.getContext("2d");const sg=sx.createLinearGradient(0,0,512,0);sg.addColorStop(0,"#f5eedc");sg.addColorStop(.48,"#ede2ca");sg.addColorStop(.5,"#c8b99a");sg.addColorStop(.52,"#f0e6d0");sg.addColorStop(1,"#f4ecda");sx.fillStyle=sg;sx.fillRect(0,0,512,320);sx.strokeStyle="rgba(160,128,68,.55)";sx.lineWidth=2;sx.strokeRect(12,12,232,296);sx.strokeRect(268,12,232,296);sx.fillStyle="#4a3c28";sx.font="italic 14px Georgia,serif";sx.textAlign="center";sx.fillText("Nocturne de Saint-Rémy",128,36);sx.fillText("Musée Sans Murs",384,36);sx.strokeStyle="rgba(58,48,35,.65)";sx.lineWidth=1.1;for(const ox of[26,282])for(let st=0;st<5;st++){const sy=56+st*50;for(let ln=0;ln<5;ln++){sx.beginPath();sx.moveTo(ox,sy+ln*5.5);sx.lineTo(ox+204,sy+ln*5.5);sx.stroke()}for(let nt=0;nt<9;nt++){const nx=ox+16+nt*22,ny=sy+4+((st*7+nt*11)%20);sx.fillStyle="#2c241b";sx.beginPath();sx.ellipse(nx,ny,3.6,2.4,-.3,0,Math.PI*2);sx.fill();sx.fillRect(nx+2.8,ny-14,1.2,14)}}const stx=new Cu(sc);stx.colorSpace=Na;const sheet=new lo(new Ks(.76,.48),new ro({map:stx,roughness:.84,metalness:.02}));sheet.position.set(0,.07,.032),mr.add(sheet),e.add(mr);[[-1.17,.65],[1.17,.65],[-.35,-2.35]].forEach(([y,w])=>{const M=new lo(new pn(.068,.105,1.43,16),t);M.position.set(y,.76,w),e.add(M);const col=new lo(new Ti(.092,.014,8,20),n);col.rotation.x=Math.PI/2,col.position.set(y,1.34,w),e.add(col);const L=new lo(new Xr(.1,14,10),n);L.position.set(y,.08,w),e.add(L)}),Go(e,[.48,.05,.24],[0,.2,.7],n),Go(e,[.46,.025,.05],[0,1.28,.4],n),[-.13,0,.13].forEach(y=>{Go(e,[.024,1.15,.024],[y,.81,.39],n),Go(e,[.06,.042,.26],[y,.22,.8],n)});const vel=new ro({color:"#3b1620",roughness:.86,metalness:.04});Go(e,[1.12,.16,.58],[0,.93,2.12],t),Go(e,[1.06,.085,.54],[0,1.04,2.12],vel);for(const bx of[-.34,0,.34])for(const bz of[1.99,2.25]){const bt=new lo(new Xr(.018,10,8),n);bt.position.set(bx,1.084,bz),e.add(bt)}for(const y of[-.46,.46])for(const w of[1.92,2.32]){Go(e,[.065,.86,.065],[y,.46,w],t);const rf=new lo(new pn(.042,.046,.14,12),n);rf.position.set(y,.08,w),e.add(rf)}return e.traverse(y=>{y.isMesh&&(y.castShadow=!0,y.receiveShadow=!0)}),u.userData.type="piano",m.userData.type="piano",{group:e,hitTargets:[u,m,...g],keys:g,setKey(y,w){const M=g[y-21];if(M&&M.userData.pressed!==!!w){M.userData.pressed=!!w;M.material=w?(M.userData.isBlack?sLit:iLit):(M.userData.isBlack?s:i)}},update(y){g.forEach(w=>{const M=w.userData.restY-(w.userData.pressed?.062:0);w.position.y=Ye.damp(w.position.y,M,22,y)})}}}const z3=2,Vn=.78,Wo={w:.42,h:.17,d:.42},P3=33.333,of=.22,T3=-.275,C3=-.53,sd={petals:10,segments:72,radial:96,neck:.016,mouth:.27,petalDepth:.075},zn=Vn+.035+Wo.h,wn=new F(.15,zn,-.15),Kl=new F(-.02,zn,.02),rd=.235,nf=(e,t,o,n)=>t+(e-t)*Math.exp(-o*n);function I3({scale:e=z3}={}){const t=new Fn;t.name="古典留声机";const o=new Fn;o.scale.setScalar(e),t.add(o);const n=[],a=we=>(n.push(we),we),i=(we,_e,_=o)=>{const J=new lo(a(we),_e);return J.castShadow=!0,J.receiveShadow=!0,_.add(J),J},s={walnut:a(new dp({color:"#51291a",roughness:.36,metalness:0,clearcoat:.75,clearcoatRoughness:.24})),walnutDark:a(new ro({color:"#2b160d",roughness:.5})),brass:a(new ro({color:"#c49c56",metalness:.86,roughness:.3})),brassDark:a(new ro({color:"#8c6a36",metalness:.8,roughness:.42})),hornOut:a(new ro({color:"#d1a75e",metalness:.84,roughness:.27,vertexColors:!0})),hornIn:a(new ro({color:"#8d5a2b",metalness:.72,roughness:.38,side:t2,vertexColors:!0})),felt:a(new ro({color:"#3d1519",roughness:.95})),vinyl:a(new dp({color:"#ffffff",roughness:.3,metalness:.1,clearcoat:.7,clearcoatRoughness:.18,vertexColors:!0,side:mp})),vinylEdge:a(new ro({color:"#0d0d0f",roughness:.35,side:mp})),label:a(new ro({color:"#7e2328",roughness:.62})),ivory:a(new ro({color:"#e8dcc0",roughness:.4})),mica:a(new ro({color:"#6f6a5e",metalness:.4,roughness:.25}))},r=i(new pn(.31,.31,.035,72),s.walnut);r.position.y=Vn+.0175;const l=i(new Ti(.31,.011,8,72),s.walnutDark);l.rotation.x=Math.PI/2,l.position.y=Vn+.004;const u=i(new Ti(.265,.003,4,72),s.brass);u.rotation.x=Math.PI/2,u.position.y=Vn+.036;const c=i(new pn(.27,.27,.065,48),s.walnutDark);c.position.y=Vn-.032;const f=i(new pn(.205,.205,.02,48),s.walnut);f.position.y=.24;const h=i(new Ti(.205,.006,6,48),s.brassDark);h.rotation.x=Math.PI/2,h.position.y=.25;for(let we=0;we<3;we++){const _e=Math.PI/2+we*Math.PI*2/3,_=(We,ft)=>new F(Math.cos(_e)*We,ft,Math.sin(_e)*We),J=new q0([_(.235,Vn-.04),_(.255,.6),_(.215,.36),_(.225,.2),_(.3,.045)]);i(new Hl(J,28,.021,10),s.walnut),i(new Xr(.03,14,10),s.brass).position.copy(_(.3,.03)),i(new Xr(.026,12,8),s.brassDark).position.copy(_(.24,Vn-.075))}const m=new o2,d=Wo.w/2-.008,p=Wo.d/2-.008,v=.03;m.moveTo(-d+v,-p),m.lineTo(d-v,-p),m.quadraticCurveTo(d,-p,d,-p+v),m.lineTo(d,p-v),m.quadraticCurveTo(d,p,d-v,p),m.lineTo(-d+v,p),m.quadraticCurveTo(-d,p,-d,p-v),m.lineTo(-d,-p+v),m.quadraticCurveTo(-d,-p,-d+v,-p);const g=new hp(m,{depth:Wo.h-.02,bevelEnabled:!0,bevelThickness:.01,bevelSize:.008,bevelSegments:3,curveSegments:6});g.rotateX(-Math.PI/2);const x=i(g,s.walnut);x.position.y=Vn+.035+.01;const b=i(new u0(Wo.w+.03,.022,Wo.d+.03),s.walnutDark);b.position.y=Vn+.035+.011;const A=new u0(Wo.w+.012,.012,Wo.d+.012),y=i(A,s.walnutDark);y.position.y=zn-.004;for(const we of[-1,1])for(const _e of[-1,1])i(new u0(.028,Wo.h-.03,.028),s.brass).position.set(we*(Wo.w/2-.006),Vn+.035+Wo.h/2,_e*(Wo.d/2-.006));i(new u0(Wo.w-.09,Wo.h-.07,.004),s.walnutDark).position.set(0,Vn+.035+Wo.h/2,Wo.d/2+.003),i(new u0(.12,.032,.005),s.brass).position.set(0,Vn+.035+Wo.h/2,Wo.d/2+.007);for(const we of[-1,1])i(new Xr(.005,8,6),s.brassDark).position.set(we*.052,Vn+.035+Wo.h/2,Wo.d/2+.01);const L=new Fn;L.position.set(Wo.w/2+.012,Vn+.035+Wo.h*.55,.05),o.add(L);const k=i(new pn(.018,.022,.02,16),s.brass,L);k.rotation.z=Math.PI/2;const z=i(new pn(.006,.006,.05,8),s.brass,L);z.rotation.z=Math.PI/2,z.position.x=.03,i(new u0(.012,.11,.012),s.brass,L).position.set(.055,-.045,0);const N=i(new pn(.012,.012,.045,12),s.ivory,L);N.rotation.z=Math.PI/2,N.position.set(.08,-.095,0),i(new pn(.157,.157,.014,72),s.brassDark).position.set(Kl.x,zn+.007,Kl.z);const Y=new Fn;Y.position.set(Kl.x,zn+.014,Kl.z),o.add(Y);const se=i(new pn(.152,.152,.003,72),s.felt,Y);se.position.y=.0015;const C=new tf(.012,.148,120,64);C.rotateX(-Math.PI/2);{const we=C.attributes.position,_e=new Float32Array(we.count*3),_=[.128,.109,.091,.074];for(let J=0;J<we.count;J++){const xe=Math.hypot(we.getX(J),we.getZ(J));let he=.05+.018*Math.sin(xe*2600)+.012*Math.sin(xe*830);for(const We of _)he+=.05*Math.exp(-(((xe-We)/.0018)**2));xe>.142&&(he+=.035),xe<.052&&(he=.03),_e[J*3]=_e[J*3+1]=_e[J*3+2]=he}C.setAttribute("color",new Qp(_e,3))}const R=i(C,s.vinyl,Y);R.position.y=.0042,R.castShadow=!1;const I=i(new pn(.148,.148,.0026,96,1,!0),s.vinylEdge,Y);I.position.y=.0029;const ae=new T5(.047,48);ae.rotateX(-Math.PI/2);const oe=i(ae,s.label,Y);oe.position.y=.0046;const H=new tf(.041,.0435,64);H.rotateX(-Math.PI/2);const fe=i(H,s.brass,Y);fe.position.y=.0048;const X=new tf(.02,.034,24,1,.2,1.1);X.rotateX(-Math.PI/2);const O=i(X,s.brass,Y);O.position.y=.0049;const $e=i(new pn(.0035,.0035,.022,10),s.brass,Y);$e.position.y=.012,i(new pn(.02,.026,.05,20),s.brass).position.set(wn.x,zn+.025,wn.z);const ve=new Fn;ve.position.set(wn.x,zn+.055,wn.z),ve.rotation.y=of,o.add(ve);const Ge=i(new Xr(.024,18,12),s.brass,ve);Ge.position.y=.006;const Pe=new q0([new F(0,.004,.012),new F(.004,0,.09),new F(0,-.006,.17),new F(-.004,-.012,rd-.02)]);i(new Hl(Pe,24,.0085,10),s.brass,ve);const je=new Fn;je.position.set(-.004,-.02,rd),ve.add(je);const U=i(new pn(.03,.03,.014,28),s.brassDark,je);U.rotation.x=Math.PI/2;const Re=i(new pn(.024,.024,.016,28),s.mica,je);Re.rotation.x=Math.PI/2;const ge=i(new C5(.0025,.022,8),s.brass,je);ge.rotation.x=Math.PI,ge.position.y=-.026;const te=new q0([new F(wn.x,zn+.08,wn.z),new F(wn.x+.005,zn+.2,wn.z-.05),new F(wn.x-.04,zn+.39,wn.z+.01),new F(wn.x-.1,zn+.52,wn.z+.17),new F(wn.x-.15,zn+.585,wn.z+.34)],!1,"centripetal"),{geometry:ht,mouth:_t,radiusAt:it}=F3(te,sd),Wt=i(ht,s.hornOut),bt=i(ht,s.hornIn);bt.castShadow=!1;const Ut=i(new Hl(new q0(_t,!0),240,.0055,8,!0),s.brass);Ut.castShadow=!1;const co=i(new Ti(.02,.005,8,24),s.brassDark),mo=new F(0,0,1);co.position.copy(te.getPointAt(.04)),co.quaternion.setFromUnitVectors(mo,te.getTangentAt(.04));const Tt=te.getPointAt(.42),on=new q0([new F(wn.x-.02,zn,-.42/2+.02),new F(wn.x-.04,zn+.16,-.42/2-.02),Tt.clone().add(new F(0,-.02,-.04))]);i(new Hl(on,16,.0045,6),s.brassDark);const Jt=i(new Ti(it(.42)+.003,.004,6,32),s.brassDark);Jt.position.copy(Tt),Jt.quaternion.setFromUnitVectors(mo,te.getTangentAt(.42));const vo=["#c8b58c","#56707c","#8c3e33","#2f4034","#d9cdb1"],eo=a(new u0(.25,.25,.006));vo.forEach((we,_e)=>{const _=a(new ro({color:we,roughness:.78})),J=new lo(eo,_);J.position.set(-.02+_e*.004,.25+.125,-.05+_e*.022),J.rotation.x=-.22+_e*.03,J.rotation.y=.05*(_e%2?1:-1),J.castShadow=!0,J.receiveShadow=!0,o.add(J)});const Bt=[r,x,Wt,R,oe,c];Bt.forEach(we=>{we.userData.type="phonograph"});let yo=!1,Te=null,Se=0,Ce=of,Ae=0;return{group:t,hitTargets:Bt,get playing(){return yo},get height(){return(zn+.585+sd.mouth)*e},setPlaying(we,_e=null){yo=!!we,Te=Number.isFinite(_e)?Ye.clamp(_e,0,1):null},update(we){if(!(we>0))return;const _e=Math.min(we,.1);Se=nf(Se,yo?P3/60*Math.PI*2:0,yo?1.6:.9,_e),Y.rotation.y-=Se*_e;const _=yo?Ye.lerp(T3,C3,Te??.15):of;Ce=nf(Ce,_,2.2,_e),ve.rotation.y=Ce;const J=Math.abs(Ce-_)<.06;Ae=nf(Ae,yo&&J?1:0,5,_e),ve.rotation.x=Ye.lerp(-.07,.004,Ae),L.rotation.x+=Se*_e*.04},dispose(){n.forEach(we=>{var _e;return(_e=we.dispose)==null?void 0:_e.call(we)})}}}function F3(e,{petals:t,segments:o,radial:n,neck:a,mouth:i,petalDepth:s}){const r=e.computeFrenetFrames(o,!1),l=Math.log(i/a),u=M=>a*Math.exp(l*Math.pow(M,1.12)),c=[],f=[],h=[],m=[],d=[],p=new F,v=new F;for(let M=0;M<=o;M++){const L=M/o;e.getPointAt(L,p);const k=r.normals[M],z=r.binormals[M],G=r.tangents[M],N=u(L),Z=Math.pow(L,2.4);for(let Y=0;Y<=n;Y++){const se=Y/n*Math.PI*2,C=Math.abs(Math.sin(se*t/2)),R=1+s*Z*(Math.pow(C,.55)-.62),I=Z*Z*.035*Math.pow(C,1.6);v.copy(k).multiplyScalar(Math.cos(se)).addScaledVector(z,Math.sin(se)).multiplyScalar(N*R);const ae=p.x+v.x+G.x*I,oe=p.y+v.y+G.y*I,H=p.z+v.z+G.z*I;c.push(ae,oe,H);const fe=.7+.3*Math.pow(C,.35),X=.82+.18*L,O=fe*X;f.push(O,O*.985,O*.95),h.push(Y/n,L),M===o&&Y<n&&d.push(new F(ae,oe,H))}}const g=n+1;for(let M=0;M<o;M++)for(let L=0;L<n;L++){const k=M*g+L,z=(M+1)*g+L,G=(M+1)*g+L+1,N=M*g+L+1;m.push(k,z,N,z,G,N)}const x=new ur;x.setAttribute("position",new nl(c,3)),x.setAttribute("color",new nl(f,3)),x.setAttribute("uv",new nl(h,2)),x.setIndex(m),x.computeVertexNormals();const b=Math.floor(o*.6)*g+Math.floor(n/4),A=e.getPointAt(Math.floor(o*.6)/o),y=new F().fromBufferAttribute(x.attributes.position,b);if(new F().fromBufferAttribute(x.attributes.normal,b).dot(y.sub(A))<0){const M=x.index.array;for(let L=0;L<M.length;L+=3){const k=M[L+1];M[L+1]=M[L+2],M[L+2]=k}x.index.needsUpdate=!0,x.computeVertexNormals()}return{geometry:x,mouth:d,radiusAt:u}}const E3={BASE_URL:"/",DEV:!1,MODE:"production",PROD:!0,SSR:!1};function N3(e){return{uniforms:{uTime:{value:0},uZone:{value:1},uExplore:{value:0},uMsSunDir:{value:new e.Vector3(...xc.dir)},uMsSunColor:{value:new e.Vector3(...xc.color).multiplyScalar(xc.intensity)},uMsZenith:{value:new e.Vector3(...Qr.zenith)},uMsHorizon:{value:new e.Vector3(...Qr.horizon)},uMsGroundCol:{value:new e.Vector3(...Qr.ground)},uMsAmbient:{value:Qr.ambient},uMsFog:{value:new e.Vector4(m0.color[0],m0.color[1],m0.color[2],m0.density)},uMsFogFall:{value:m0.heightFalloff},uMsWhite:{value:new e.Vector4(Zr.albedo[0],Zr.albedo[1],Zr.albedo[2],Zr.radiance)},uMsGroundY:{value:Fl}},state:{clock:0,dt:0,camera:null,zone:"inside",exploring:!1,motion:!0,heightAt:null,walker:null},anchors:{},events:{}}}const ld=`
uniform float uTime;
uniform float uZone;
uniform float uExplore;
uniform vec3 uMsSunDir;
uniform vec3 uMsSunColor;
uniform vec3 uMsZenith;
uniform vec3 uMsHorizon;
uniform vec3 uMsGroundCol;
uniform float uMsAmbient;
uniform vec4 uMsFog;
uniform float uMsFogFall;
uniform vec4 uMsWhite;
uniform float uMsGroundY;
float msHash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float msNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = msHash12(i);
  float b = msHash12(i + vec2(1.0, 0.0));
  float c = msHash12(i + vec2(0.0, 1.0));
  float d = msHash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float msFbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * msNoise(p);
    p = mat2(1.62, 1.18, -1.18, 1.62) * p + 17.3;
    a *= 0.5;
  }
  return s / 0.9375;
}
vec3 msSafe(vec3 c) {
  c = clamp(c, vec3(0.0), vec3(8.0));
  if (!(c.r == c.r) || !(c.g == c.g) || !(c.b == c.b)) c = vec3(0.0);
  return c;
}
// sky radiance toward direction d (unit): zenith-horizon gradient + soft sun halo; no disc (whiteland draws the disc)
vec3 msSky(vec3 d) {
  float h = clamp(d.y, -1.0, 1.0);
  float t = pow(clamp(h, 0.0, 1.0), 0.45);
  vec3 c = mix(uMsHorizon, uMsZenith, t);
  c = mix(c, uMsGroundCol * 1.05, smoothstep(0.0, -0.25, h));
  float mu = max(dot(d, uMsSunDir), 0.0);
  c += uMsSunColor * (0.05 * pow(mu, 8.0) + 0.10 * pow(mu, 64.0));
  return c;
}
// outdoor diffuse lighting: hemisphere ambient (sky above / white ground below) + sun lambert times a shadow term
vec3 msLight(vec3 albedo, vec3 n, float shadow, float ao) {
  float up = n.y * 0.5 + 0.5;
  vec3 amb = mix(uMsGroundCol, mix(uMsHorizon, uMsZenith, 0.5), up) * uMsAmbient;
  float ndl = max(dot(n, uMsSunDir), 0.0);
  return albedo * (amb * ao + uMsSunColor * ndl * shadow * 0.55);
}
// height fog toward the horizon colour; p = world position of the fragment
vec3 msFog(vec3 col, vec3 p) {
  vec3 v = p - cameraPosition;
  float dist = length(v);
  float y0 = cameraPosition.y - uMsGroundY;
  float y1 = p.y - uMsGroundY;
  float k = uMsFogFall;
  float dy = y1 - y0;
  float avg = abs(dy) > 0.01 ? (exp(-k * max(y0, 0.0)) - exp(-k * max(y1, 0.0))) / (k * dy) : exp(-k * max(y0, 0.0));
  float f = 1.0 - exp(-uMsFog.w * dist * clamp(avg, 0.0, 1.0));
  vec3 fc = msSky(normalize(v + vec3(0.0, 1e-4, 0.0)));
  fc = mix(uMsFog.rgb, fc, 0.35);
  return mix(col, fc, clamp(f, 0.0, 1.0));
}
// THE white ground: every module paints white land with exactly this (seams must match).
// xz = world position; returns linear radiance before fog. Paper-like: faint fibre grain + very soft large undulation.
vec3 msWhiteGround(vec2 xz) {
  float g = msNoise(xz * 2.3) * 0.5 + msNoise(xz * 7.9 + 3.1) * 0.5;
  float big = msFbm(xz * 0.004 + 1.7);
  float tone = 1.0 + (g - 0.5) * 0.035 + (big - 0.5) * 0.05;
  vec3 a = uMsWhite.rgb * tone;
  vec3 c = msLight(a, vec3(0.0, 1.0, 0.0), 1.0, 1.0);
  float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
  return c * (uMsWhite.w / max(lum, 1e-3)) * tone;
}
`,sn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function jn(e,t,{uniforms:o={},vertexShader:n,fragmentShader:a,...i}){return new e.ShaderMaterial({uniforms:Object.assign({},t.shared.uniforms,o),vertexShader:ld+n,fragmentShader:ld+a,...i})}function Nl(e,t=[]){const o=new Set,n=new Set,a=new Set;e.traverse(i=>{i.geometry&&!o.has(i.geometry)&&(o.add(i.geometry),i.geometry.dispose());const s=i.material?Array.isArray(i.material)?i.material:[i.material]:[];for(const r of s)if(!n.has(r)){n.add(r);for(const l of Object.values(r.uniforms||{})){const u=l&&l.value;u&&u.isTexture&&!a.has(u)&&!(u.userData&&u.userData.keep)&&(a.add(u),u.dispose())}for(const l of["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap","alphaMap","bumpMap"]){const u=r[l];u&&u.isTexture&&!a.has(u)&&!(u.userData&&u.userData.keep)&&(a.add(u),u.dispose())}r.dispose()}});for(const i of t)i&&typeof i.dispose=="function"&&i.dispose()}const $3=e=>Math.min(.1,Math.max(0,Number(e)||0)),R3=e=>"./paintings/"+e+".jpg";function En(e,t,o){let n=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul((o|0)+1,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}const Yl=(e,t)=>(e%t+t)%t;function Xs(e,t,o,n){const a=Math.floor(e),i=Math.floor(t),s=e-a,r=t-i,l=s*s*(3-2*s),u=r*r*(3-2*r),c=Yl(a,o),f=Yl(a+1,o),h=Yl(i,o),m=Yl(i+1,o),d=En(c,h,n),p=En(f,h,n),v=En(c,m,n),g=En(f,m,n);return d+(p-d)*l+(v-d)*u+(d-p-v+g)*l*u}function Xi(e,t,o,n,a){let i=0,s=.5,r=0,l=o;for(let u=0;u<n;u++)i+=s*Xs(e*l,t*l,l,a+u*7),r+=s,s*=.5,l*=2;return i/r}const cn=e=>e<0?0:e>1?1:e,Uc=(e,t,o)=>{const n=cn((o-e)/(t-e));return n*n*(3-2*n)},Ci=e=>e-Math.floor(e),Lo=Math.PI*2;function Ke(e,t,o=1){e[0]=t[0]*o,e[1]=t[1]*o,e[2]=t[2]*o}function Rt(e,t,o){e[0]+=(t[0]-e[0])*o,e[1]+=(t[1]-e[1])*o,e[2]+=(t[2]-e[2])*o}function wc(e,t){e[0]*=t,e[1]*=t,e[2]*=t}function af(e,t,o,n,a,i,s,r,l){const u=Xi(t,o,n,5,a),c=t*2+o+u*3.2,f=Math.pow(1-Math.abs(Math.sin(Math.PI*c)),l),h=Xi(t+.37,o+.11,n*2,3,a+50),m=Math.pow(1-Math.abs(Math.sin(Math.PI*(t*3-o*2+h*4))),l*1.6),d=.93+.1*u;return Ke(e,i,d),Rt(e,s,cn(f*r+m*r*.5)),f}const tt={white:[.86,.84,.79],cream:[.8,.74,.62],beige:[.61,.58,.52],grayVein:[.6,.6,.61],rosso:[.46,.15,.11],nero:[.07,.065,.06],verde:[.11,.22,.17],brass:[.74,.58,.32],goldVein:[.7,.56,.33],lapis:[.09,.14,.33],lapisL:[.17,.27,.53],paleGold:[.84,.76,.48],pearl:[.66,.7,.69],aqua:[.55,.66,.66],lily:[.3,.45,.31],pink:[.86,.62,.66],crimson:[.42,.07,.08],navy:[.09,.11,.25],gold:[.72,.54,.24]},kn={stoneWhite(e,t,o){af(o,e,t,4,11,tt.white,tt.grayVein,.28,12),wc(o,.985+.03*(En(e*4096,t*4096,3)-.5))},stoneDark(e,t,o){af(o,e,t,3,23,tt.nero,tt.goldVein,.85,30)>.995&&Rt(o,[.8,.78,.72],.4)},stoneGreen(e,t,o){af(o,e,t,3,37,tt.verde,[.62,.68,.62],.5,22)},floor(e,t,o){const n=Xi(e,t,4,4,5),a=Math.pow(1-Math.abs(Math.sin(Math.PI*(e*3+t*2+n*3))),14),i=e*4,s=t*4,r=i%2,l=s%2,u=r-1,c=l-1,f=Math.abs(u)+Math.abs(c);let h=0;f<1?(Ke(o,tt.cream,.95+.1*n),Rt(o,[.66,.6,.5],a*.35)):(Ke(o,tt.beige,.93+.12*n),Rt(o,[.8,.78,.74],a*.3)),Math.abs(f-1)<.016&&(Ke(o,tt.nero),h=-.6);const m=Math.min(r,2-r,l,2-l);m<.02?(Ke(o,tt.brass,.92+.15*n),h=.4):m<.026&&(h=-1,wc(o,.7));const d=r<1?r:r-2,p=l<1?l:l-2,v=Math.hypot(d,p),g=Math.atan2(p,d),x=.1+.15*Math.pow(Math.abs(Math.cos(g*4)),5);v<x?(Ke(o,tt.rosso,.9+.2*n),h=0,v<.05&&Ke(o,tt.brass)):v<x+.012&&(Ke(o,tt.brass),h=-.4);const b=Math.hypot(u,c);b<.17&&(b<.07?Ke(o,tt.rosso,.95+.1*n):b<.14?(Ke(o,tt.verde,.9+.2*n),Rt(o,[.6,.66,.6],a*.4)):(Ke(o,tt.brass),h=.3)),o[3]=h},medallion(e,t,o){const n=e*2-1,a=t*2-1,i=Math.hypot(n,a),s=Math.atan2(a,n)+Math.PI,r=Xi(e,t,6,4,77),l=Math.pow(1-Math.abs(Math.sin(Math.PI*(e*5+t*3+r*3))),14);Ke(o,tt.cream,.95+.1*r),Rt(o,[.66,.6,.5],l*.3);let u=0;if(i>.965)Ke(o,tt.brass,.95+.1*r),u=.4;else if(i>.9)Ke(o,tt.nero),Rt(o,tt.goldVein,l*.7);else if(i>.62){const c=s*16/Lo,f=Math.abs(Ci(c)-.5)*2;f<(.9-i)/.28?Ke(o,Math.floor(c)&1?tt.rosso:tt.verde,.9+.2*r):Ke(o,tt.cream,.97+.08*r),Math.abs(f-(.9-i)/.28)<.03&&(Ke(o,tt.brass),u=-.4)}else if(i>.58)Ke(o,tt.brass),u=.4;else if(i>.3){Ke(o,tt.beige,.95+.1*r);const c=s*8/Lo,f=Math.abs(Ci(c)-.5)*2,h=c+.5;Math.abs(Ci(h)-.5)*2<(.52-i)/.22&&Ke(o,tt.nero),f<(.58-i)/.28&&Ke(o,tt.gold,.95+.15*r)}else if(i>.28)Ke(o,tt.brass),u=.4;else{const c=Math.sin(s*21+i*70)*Math.sin(-s*34+i*70);Ke(o,[.34,.22,.12],.85+.25*r),c>.35&&(Rt(o,[.62,.46,.22],.6),u=.5)}o[3]=u},damaskWest(e,t,o){const n=e-.5,a=t-.5,i=Math.hypot(n,a),s=Math.atan2(a,n),r=e-Math.round(e),l=t-Math.round(t),u=Math.hypot(r,l),c=Math.atan2(l,r),f=.03*Math.sin(t*Lo*220)+.02*(Xs(e*300,t*40,300,9)-.5);Ke(o,tt.lapis,1+f*3);let h=f;const m=.21+.06*Math.cos(16*s)+.015*Math.cos(48*s);if(i<m&&(Ke(o,[.15,.21,.42],1+f*2),h=.8,i<.085)){const v=Math.sin(s*13+i*260);Ke(o,v>0?tt.gold:[.36,.28,.14]),h=1}(Math.abs(i-m)<.008||Math.abs(i-.09)<.006)&&(Ke(o,tt.paleGold,.85),h=1.2);const d=.03+.1*Math.pow(Math.abs(Math.cos(2*c)),10);u<d&&(Ke(o,tt.gold,.95),h=1);const p=Math.abs(Math.sin((e+.08*Math.sin(t*Lo*2))*Lo*2));i>m+.02&&u>d+.02&&p<.03&&(Ke(o,[.24,.27,.4]),h=.5),o[3]=h},damaskEast(e,t,o){const n=e-.5,a=t-.5,i=Math.hypot(n,a),s=Math.atan2(a,n),r=e-Math.round(e),l=t-Math.round(t),u=Math.hypot(r,l),c=.025*Math.sin(t*Lo*220)+.02*(Xs(e*300,t*40,300,19)-.5);Ke(o,tt.pearl,1+c*2);let f=c;Math.sin((t+.02*Math.sin(e*Lo*3))*Lo*6)>.96&&(Rt(o,[.78,.8,.78],.6),f=.3);const m=Math.abs(s-.6)<.28;i<.22&&!m&&(Ke(o,[.56,.63,.57],1+c),f=.7),Math.abs(i-.22)<.007&&!m&&(Ke(o,[.78,.72,.56]),f=1.1);const d=.04+.05*Math.pow(Math.abs(Math.cos(4*s)),3);i<d&&(Ke(o,[.8,.7,.71]),f=1,i<.025&&Ke(o,[.82,.72,.44]));for(const p of[.06,.1,.14])Math.abs(u-p)<.005&&(Ke(o,[.76,.78,.76]),f=.6);o[3]=f},carpet(e,t,o){const n=Math.min(e,1-e),a=t*3,i=Xs(e*900,t*700,900,4)-.5;let s=i*.6;if(n<.035)Ke(o,[.3,.2,.1]);else if(n<.06)Ke(o,tt.gold);else if(n<.15){Ke(o,tt.navy);const r=a%.375-.1875,l=(n-.105)*4,u=Math.hypot(l,r),c=Math.atan2(r,l);u<.05+.06*Math.pow(Math.abs(Math.cos(c*4)),3)&&(Ke(o,tt.gold),s+=.5)}else if(n<.17)Ke(o,tt.gold);else{Ke(o,tt.crimson);const r=(e-.5)*4,l=a;(Math.abs(Math.sin((r+l)*Math.PI/.75))<.06||Math.abs(Math.sin((r-l)*Math.PI/.75))<.06)&&(Ke(o,[.31,.05,.06]),s-=.3);const c=r,f=l%1.5-.75,h=Math.hypot(c,f),m=Math.atan2(f,c);h<.32+.08*Math.cos(m*8)&&(Ke(o,h<.14?tt.gold:[.55,.12,.1]),s+=.4)}wc(o,1+i*.18),o[3]=s},goldRelief(e,t,o){const n=.5+.26*Math.sin(Lo*e*2);let a=0;const i=Math.abs(t-n);i<.06&&(a=Math.cos(i/.06*Math.PI/2));const s=Ci(e*4)-.5,r=(t-.5)*.25*4,l=Math.hypot(s*1,(t-(Ci(e*2)<.5?.3:.7))*.25*4*1);l<.16&&(a=Math.max(a,.9*Math.cos(l/.16*Math.PI/2)+.2*Math.cos(Math.atan2(r,s)*8))),(t<.1||t>.9)&&(a=.6*Math.abs(Math.sin(e*Lo*40))*(Math.abs(t-.5)>.44?.4:1)),(Math.abs(t-.1)<.012||Math.abs(t-.9)<.012)&&(a=1),Ke(o,[.44,.31,.14]),Rt(o,[.86,.69,.4],cn(a*.9+.1)),o[3]=a}},_3=[[.12,.86,.022],[.3,.93,.016],[.52,.9,.02],[.66,.76,.014],[.78,.94,.018],[.4,.7,.012],[.92,.7,.016]];function g2(e,t,o,n,a){Ke(e,tt.lapisL),Rt(e,tt.lapis,cn(o));const i=[[n*.46,.74,.36],[n*.24,.62,.22],[n*.7,.6,.18]];let s=0;for(const[m,d,p]of i){const v=t-m,g=(o-d)*1.6,x=Math.hypot(v,g),A=Math.atan2(g,v)-Math.log(x+.04)*2.4;s+=Math.pow(.5+.5*Math.sin(A*5+a*3),8)*Math.exp(-x/p)}const r=Math.pow(.5+.5*Math.sin(o*55+Math.sin(t*6+a*4)*2.5),6);Rt(e,[.26,.4,.66],r*.35),Rt(e,tt.paleGold,cn(s*.8));let l=s*.8+r*.3;for(const[m,d,p]of _3){const v=Math.hypot(t-m*n,(o-d)*1);if(v<p*4){const g=(.5+.5*Math.cos(v/p*7))*Math.exp(-v/(p*1.6));Rt(e,[.8,.82,.62],cn(g*.7)),v<p&&(Ke(e,[.93,.84,.45]),l=1)}}const u=t-n*.88,c=o-.84,f=Math.hypot(u,c),h=Math.hypot(u+.025,c-.012);return f<.16&&Rt(e,[.8,.7,.36],cn((.16-f)/.16)*.45),f<.065&&h>.058&&(Ke(e,[.94,.8,.34]),l=1),l}function y2(e,t,o,n,a){Ke(e,[.86,.74,.62]),Rt(e,[.62,.67,.78],cn(o*1.1));const i=Xs(t*7,o*34,4096,71);Rt(e,[.84,.8,.76],(i-.5)*.5+.1);const s=t-n*.62,r=o-.3,l=Math.hypot(s,r);return l<.25&&Rt(e,[.9,.62,.4],cn((.25-l)/.25)*.4),l<.045&&Ke(e,[.93,.5,.22]),i*.6+a*.2}function D3(e,t,o,n){Ke(e,[.78,.62,.24]),Rt(e,[.52,.38,.12],cn(1-o*2.6));const a=Math.pow(.5+.5*Math.sin(t*90+o*26+n*7),4);Rt(e,[.9,.78,.36],a*.45);const i=Math.pow(.5+.5*Math.sin(o*34+t*1.5+n*2),10);return Rt(e,[.34,.3,.14],i*.45),a*.8}function W3(e,t,o,n,a,i){Ke(e,[.3,.44,.44]),Rt(e,[.56,.62,.7],cn(o/i)*.6);const s=Math.pow(.5+.5*Math.sin(o*170+a*5+Math.sin(t*9)*1.5),6);Rt(e,[.7,.74,.78],s*.35);const r=Math.exp(-Math.pow((t-n*.62)/.05,2))*(.5+.5*Math.sin(o*120+a*6));Rt(e,[.92,.56,.3],cn(r)*.55);let l=s*.5;const u=o*7,c=t*2.4,f=Math.floor(c),h=Math.floor(u);for(let m=-1;m<=1;m++)for(let d=-1;d<=1;d++){const p=f+d+.2+.6*En(f+d,h+m,5),v=h+m+.2+.6*En(f+d,h+m,6);if(En(f+d,h+m,7)>.55)continue;const g=c-p,x=(u-v)*1,b=Math.hypot(g,x*1.6),A=.22+.16*En(f+d,h+m,8),y=Math.atan2(x,g);b<A&&Math.abs(y-.4)>.3&&(Ke(e,tt.lily,.85+.3*a),l=.7),b<A*.3&&En(f+d,h+m,9)>.4&&(Ke(e,En(f+d,h+m,10)>.5?tt.pink:[.86,.84,.8]),l=1)}return l}function n1(e,t,o,n,a,i,s){const r=t*n,l=o,u=Xi(t,o,64,3,13),c=s+.025*Math.sin(r*3);let f;if(l>=c){const h=(l-c)/(1-c);f=a==="swirl"?g2(e,r,h*1+.05,n,u):y2(e,r,h,n,u)}else{const h=l/Math.max(c,.001);f=i==="wheat"?D3(e,r,h,u):W3(e,r,h,n,u,1),h>.92&&Rt(e,[.55,.58,.64],(h-.92)/.08*.5)}wc(e,.94+.12*Xs(r*60,l*60,4096,3)),e[3]=f}kn.muralWest=(e,t,o)=>n1(o,e,t,1.6,"swirl","wheat",.36);kn.muralEast=(e,t,o)=>n1(o,e,t,1.6,"pearl","pond",.4);kn.muralCenter=(e,t,o)=>n1(o,e,t,.62,"swirl","pond",.34);kn.skyPanel=(e,t,o)=>{const n=Xi(e,t,16,3,41);t>=.5?o[3]=g2(o,e*.6,(t-.5)*2*.9+.08,.6,n):o[3]=y2(o,e*.6,t*2*.9+.05,.6,n)};kn.dome=(e,t,o)=>{const n=(e-.5)*22,a=(t-.5)*22,i=Math.hypot(n,a),s=Xi(e,t,32,4,61),r=Uc(-2.6,2.6,n+(s-.5)*2.5),l=[0,0,0],u=[0,0,0];Ke(l,tt.lapis),Rt(l,tt.lapisL,cn(i/11)*.8);let c=0;for(const[z,G,N]of[[-6,2.6,4],[-3.6,-5.6,2.6],[-8.4,-2.4,1.8]]){const Z=n-z,Y=a-G,se=Math.hypot(Z,Y),C=Math.atan2(Y,Z);c+=Math.pow(.5+.5*Math.sin((C-Math.log(se+.3)*2.4)*5+s*3),8)*Math.exp(-se/N)}const f=Math.pow(.5+.5*Math.sin(i*2.3+s*2),8);Rt(l,[.25,.38,.64],f*.4),Rt(l,tt.paleGold,cn(c*.75));const h=n+7.6,m=a+5.2,d=Math.hypot(h,m),p=Math.hypot(h+.35,m-.25);d<2.4&&Rt(l,[.78,.68,.36],cn((2.4-d)/2.4)*.35),d<.9&&p>.78&&Ke(l,[.92,.8,.36]),Ke(u,tt.aqua),Rt(u,[.74,.76,.74],cn(i/11)*.6);const v=Math.pow(.5+.5*Math.sin(i*3.1+s*2.4),6);Rt(u,[.8,.82,.8],v*.35);const g=Math.pow(.5+.5*Math.sin(n*1.7+a*.6+s*5),10);Rt(u,[.58,.58,.72],g*.3);let x=v*.4;const b=n/2.2,A=a/2.2,y=Math.floor(b),w=Math.floor(A),M=y+.25+.5*En(y,w,3),L=w+.25+.5*En(y,w,4),k=Math.hypot(b-M,A-L);En(y,w,5)<.6&&k<.32&&Math.abs(Math.atan2(A-L,b-M)-.5)>.3&&(Ke(u,tt.lily,.9+.2*s),x=.7),En(y,w,5)<.6&&k<.1&&(Ke(u,tt.pink),x=1),Ke(o,l),Rt(o,u,r),Rt(o,[.82,.72,.5],.28*Math.exp(-n*n/2.5)),o[3]=c*(1-r)*.8+x*r+f*.2};kn.damaskW=kn.damaskWest;kn.damaskE=kn.damaskEast;kn.muralW=kn.muralWest;kn.muralE=kn.muralEast;function G3(e){const t=kn[e],o=[0,0,0],n=[0,0,0,0];if(typeof t!="function")return[200,190,170];const a=8;for(let i=0;i<a;i++)for(let s=0;s<a;s++)n[0]=n[1]=n[2]=0,n[3]=0,t((s+.5)/a,(i+.5)/a,n),o[0]+=n[0],o[1]+=n[1],o[2]+=n[2];return o.map(i=>Math.max(0,Math.min(255,Math.round(i/(a*a)*255))))}const zo={hemi:1.2,hemiSky:"#f3e5cf",hemiGround:"#5a4936",domeLight:360,westLight:220,eastLight:200,entranceLight:230,starGain:.85,starSize:.55,skyGlow:.42,muralGlow:.1,goldEnv:.55,stoneEnv:.14,crystalEnv:1,texHigh:1024,texMid:512};async function x2(e,t,o,n,a,i={}){if(typeof a!="function")throw new Error("interior: 程序化贴图画师缺失");const s=new Uint8Array(o*n*4),r=i.normal?new Float32Array(o*n):null,l=[0,0,0,0];let u=performance.now();for(let h=0;h<n;h++){const m=(h+.5)/n;for(let d=0;d<o;d++){l[0]=l[1]=l[2]=0,l[3]=0,a((d+.5)/o,m,l);const p=(h*o+d)*4;s[p]=Math.max(0,Math.min(255,l[0]*255+.5)),s[p+1]=Math.max(0,Math.min(255,l[1]*255+.5)),s[p+2]=Math.max(0,Math.min(255,l[2]*255+.5)),s[p+3]=255,r&&(r[h*o+d]=l[3])}performance.now()-u>28&&(await t(),u=performance.now())}const c=Bc(e,s,o,n,!0,i.wrap!==!1);let f=null;if(r){const h=new Uint8Array(o*n*4),m=i.normal;for(let d=0;d<n;d++){for(let p=0;p<o;p++){const v=(p+o-1)%o,g=(p+1)%o,x=(d+n-1)%n,b=(d+1)%n,A=(r[d*o+v]-r[d*o+g])*m,y=(r[x*o+p]-r[b*o+p])*m,w=1/Math.sqrt(A*A+y*y+1),M=(d*o+p)*4;h[M]=(A*w*.5+.5)*255,h[M+1]=(y*w*.5+.5)*255,h[M+2]=(w*.5+.5)*255,h[M+3]=255}(d&63)===63&&performance.now()-u>28&&(await t(),u=performance.now())}f=Bc(e,h,o,n,!1,i.wrap!==!1)}return{map:c,normalMap:f}}let wp=4;function Bc(e,t,o,n,a,i){const s=new e.DataTexture(t,o,n,e.RGBAFormat);return s.wrapS=s.wrapT=i?e.RepeatWrapping:e.ClampToEdgeWrapping,s.magFilter=e.LinearFilter,s.minFilter=e.LinearMipmapLinearFilter,s.generateMipmaps=!0,s.colorSpace=a?e.SRGBColorSpace:e.NoColorSpace,s.anisotropy=wp,s.needsUpdate=!0,s}function V3(e){const t=new Map,o=new Map,n=new e.Euler,a=new e.Quaternion,i=new e.Vector3,s=new e.Vector3,r={T:e,lamps:[],blockers:[],M(l=0,u=0,c=0,f=0,h=0,m=0,d=1,p=1,v=1){return n.set(f,h,m,"YXZ"),a.setFromEuler(n),i.set(l,u,c),s.set(d,p,v),new e.Matrix4().compose(i,a,s)},add(l,u,c){let f=u.index?u.toNonIndexed():u;f!==u&&u.dispose();for(const h of Object.keys(f.attributes))h!=="position"&&h!=="normal"&&h!=="uv"&&f.deleteAttribute(h);return f.attributes.normal||f.computeVertexNormals(),f.attributes.uv||f.setAttribute("uv",new e.BufferAttribute(new Float32Array(f.attributes.position.count*2),2)),f.morphAttributes={},f.clearGroups(),c&&f.applyMatrix4(c),t.has(l)||t.set(l,[]),t.get(l).push(f),f},inst(l,u){o.has(l)||o.set(l,[]),o.get(l).push(u)},lamp(l,u,c,f,h,m=1,d=0){r.lamps.push([l,u,c,f[0],f[1],f[2],h,m,d])},block(l,u,c,f,h){const m={type:"box",min:[Math.min(l,c),Math.min(u,f)],max:[Math.max(l,c),Math.max(u,f)]};h!==void 0&&(m.top=h),r.blockers.push(m)},blockC(l,u,c,f){const h={type:"circle",center:[l,u],radius:c};f!==void 0&&(h.top=f),r.blockers.push(h)},async build(l,u,c){const f={};let h=0,m=performance.now();for(const[d,p]of t){const v=l[d];if(!v||!p.length){for(const b of p)b.dispose();continue}let g=p[0];if(p.length>1){g=El(p,!1);for(const b of p)b.dispose()}if(!g)continue;g.computeBoundingSphere();const x=new e.Mesh(g,v);x.name="in-"+d,x.matrixAutoUpdate=!1,x.updateMatrix(),u.add(x),f[d]=x,h+=g.attributes.position.count/3,performance.now()-m>30&&(await c(),m=performance.now())}return t.clear(),{meshes:f,tris:h}},buildInst(l,u,c){const f={};let h=0;for(const[m,d]of o){const p=l[m],v=u[m];if(!p||!v||!d.length)continue;const g=new e.InstancedMesh(p,v,d.length);for(let x=0;x<d.length;x++)g.setMatrixAt(x,d[x]);g.instanceMatrix.needsUpdate=!0,g.computeBoundingSphere(),g.name="in-inst-"+m,c.add(g),f[m]=g,h+=(p.index?p.index.count:p.attributes.position.count)/3*d.length}return o.clear(),{meshes:f,tris:h}}};return r}function Zs(e,t,o,n,a=2){const i=new e.BoxGeometry(t,o,n),s=Array.isArray(a)?a[0]:a,r=Array.isArray(a)?a[1]:a,l=i.attributes.uv,u=[[n,o],[n,o],[t,n],[t,n],[t,o],[t,o]];for(let c=0;c<6;c++)for(let f=0;f<4;f++){const h=c*4+f;l.setXY(h,l.getX(h)*u[c][0]/s,l.getY(h)*u[c][1]/r)}return i}function dt(e,t,o,n,a,i,s,r,l=2){const u=Math.abs(n-o),c=Math.abs(i-a),f=Math.abs(r-s);u<1e-4||c<1e-4||f<1e-4||e.add(t,Zs(e.T,u,c,f,l),e.M((o+n)/2,(a+i)/2,(s+r)/2))}function ba(e,t,o,n,a,i,s,r=4){const l=e.T,u=new l.PlaneGeometry(n-o,i-a);u.rotateX(-Math.PI/2),u.translate((o+n)/2,s,(a+i)/2);const c=u.attributes.position,f=u.attributes.uv;for(let h=0;h<c.count;h++)f.setXY(h,c.getX(h)/r,-c.getZ(h)/r);e.add(t,u)}const F0=(e,t,o,n,a)=>({ax:e,c:t,n:o,s0:n,s1:a});function y0(e,t,o,n){return e.ax==="x"?[t,o,e.c+e.n*n]:[e.c+e.n*n,o,t]}function $t(e,t,o,n,a,i,s,r,l,u=2){const c=o.c+o.n*r,f=o.c+o.n*l,h=Math.min(c,f),m=Math.max(c,f);o.ax==="x"?dt(e,t,n,a,i,s,h,m,u):dt(e,t,h,m,i,s,n,a,u)}function E0(e,t,o,n,a,i,s=1){const r=e.T,l=[],u=[],c=[];if(o.lo!==void 0&&(n=Math.max(n,o.lo)),o.hi!==void 0&&(a=Math.min(a,o.hi)),a-n<1e-4)return;let f=0;for(let m=0;m+1<i.length;m++){const[d,p]=i[m],[v,g]=i[m+1],x=v-d,b=g-p,A=Math.hypot(x,b);if(A<1e-5)continue;const y=-b/A,w=x/A,M=o.ax==="x"?[0,w,o.n*y]:[o.n*y,w,0],L=y0(o,n,p,d),k=y0(o,a,p,d),z=y0(o,a,g,v),G=y0(o,n,g,v),N=n/s,Z=a/s,Y=f/s,se=(f+A)/s;f+=A;const C=[k[0]-L[0],k[1]-L[1],k[2]-L[2]],R=[G[0]-L[0],G[1]-L[1],G[2]-L[2]],I=C[1]*R[2]-C[2]*R[1],ae=C[2]*R[0]-C[0]*R[2],oe=C[0]*R[1]-C[1]*R[0],fe=I*M[0]+ae*M[1]+oe*M[2]<0?[[L,N,Y],[G,N,se],[z,Z,se],[L,N,Y],[z,Z,se],[k,Z,Y]]:[[L,N,Y],[k,Z,Y],[z,Z,se],[L,N,Y],[z,Z,se],[G,N,se]];for(const[X,O,$e]of fe)l.push(X[0],X[1],X[2]),u.push(M[0],M[1],M[2]),c.push(O,$e)}if(!l.length)return;const h=new r.BufferGeometry;h.setAttribute("position",new r.Float32BufferAttribute(l,3)),h.setAttribute("normal",new r.Float32BufferAttribute(u,3)),h.setAttribute("uv",new r.Float32BufferAttribute(c,2)),e.add(t,h)}function il(e,t,o,n,a,i=4){const s=[];for(let r=0;r<=i;r++){const l=n+(a-n)*r/i;s.push([e+Math.cos(l)*o,t+Math.sin(l)*o])}return s}function O3(e){return[[0,e+1.2],[.62,e+1.2],[.62,e+1.04],...il(.62,e+.86,.18,Math.PI/2,Math.PI,3).slice(1),[.44,e+.72],[.32,e+.72],[.32,e+.42],...il(.32,e+.24,.18,Math.PI/2,Math.PI,3).slice(1),[.12,e+.2],[.12,e+.08],[0,e]]}function hi(e,t,o,n,a,i=[],s=0){const r=i.slice().sort((f,h)=>f.s0-h.s0);let l=o.lo!==void 0?Math.max(o.lo,o.s0-a):o.s0-a;const u=o.hi!==void 0?Math.min(o.hi,o.s1+a):o.s1+a,c=(f,h,m,d)=>{if(!(h-f<.001)&&($t(e,t,o,f,h,m,d,-a,0,2),m<=.01)){const p=y0(o,f,0,-a),v=y0(o,h,0,s);e.block(p[0],p[2],v[0],v[2])}};for(const f of r)c(l,f.s0,0,n),c(f.s0,f.s1,f.y1,n),l=f.s1;c(l,u,0,n)}function N0(e,t,o){const n=o.H,a=o.cornice,[i,s]=o.frieze,r=o.gaps||[],l=new Set([t.s0,t.s1]);for(const p of o.piers)l.add(p.s-p.w/2),l.add(p.s+p.w/2);for(const p of r)l.add(p.s0),l.add(p.s1);const u=[...l].filter(p=>p>=t.s0-1e-6&&p<=t.s1+1e-6).sort((p,v)=>p-v),c=(p,v)=>o.piers.some(g=>p>=g.s-g.w/2-1e-4&&v<=g.s+g.w/2+1e-4),f=(p,v)=>r.find(g=>p>=g.s0-1e-4&&v<=g.s1+1e-4),h=[[0,1.36],[.05,1.36],...il(.05,1.3,.06,Math.PI/2,-Math.PI/2,4).slice(1),[0,1.24]],m=[[0,.3],[.04,.3],...il(.04,.26,.04,Math.PI/2,0,2).slice(1),[.1,.18],[.1,0]];for(let p=0;p+1<u.length;p++){const v=u[p],g=u[p+1];if(g-v<.05||c(v,g))continue;const x=f(v,g),b=x?x.y1+.6:0;x||(E0(e,"dark",t,v,g,m,1),$t(e,"dark",t,v,g,.3,1.24,0,.045,1.5),E0(e,"gold",t,v,g,h,.5));const A=Math.max(b,1.36)+.2,y=i-.3,w=Math.min(.22,(g-v)*.1);if(y-A>.6&&g-v>.8){const M=o.theme((v+g)/2)==="W"?"damaskW":"damaskE",L=(o.plain||[]).some(([z,G])=>v>=z-.001&&g<=G+.001);$t(e,L?"stone":M,t,v+w,g-w,A,y,0,.022,[1.2,1.2]);const k=.07;$t(e,"gold",t,v+w-k,v+w,A-k,y+k,0,.045,.5),$t(e,"gold",t,g-w,g-w+k,A-k,y+k,0,.045,.5),$t(e,"gold",t,v+w,g-w,A-k,A,0,.045,.5),$t(e,"gold",t,v+w,g-w,y,y+k,0,.045,.5)}}for(const p of o.piers){const v=p.s-p.w/2,g=p.s+p.w/2;$t(e,"dark",t,v-.08,g+.08,0,.7,0,.3,1),E0(e,"gold",t,v-.08,g+.08,[[0,.76],[.3,.76],[.3,.7],[0,.7]],.5),$t(e,"stone",t,v,g,.7,a-.8,0,.22,2);for(const x of[-.27,.27])$t(e,"gold",t,p.s+x*p.w-.02,p.s+x*p.w+.02,1,a-1.1,.22,.232,.5);$t(e,"gold",t,v-.02,g+.02,a-.8,a-.66,0,.25,.5),$t(e,"stone",t,v-.1,g+.1,a-.66,a-.06,0,.3,1),$t(e,"relief",t,v-.04,g+.04,a-.6,a-.14,.3,.31,[1,.5]),o.attic&&$t(e,"stone",t,v+.1,g-.1,a+1.2,n-.55,0,.16,2),p.sconce&&q3(e,t,p.s,o.sconceY||4.3,o.theme(p.s))}$t(e,"relief",t,t.s0,t.s1,i,s,0,.06,[2,s-i]),E0(e,"gold",t,t.s0,t.s1,[[0,s+.08],[.09,s+.08],[.09,s],[0,s]],.5),E0(e,"gold",t,t.s0,t.s1,[[0,i],[.09,i],[.09,i-.08],[0,i-.08]],.5);const d=.62;E0(e,"stone",t,t.s0-d,t.s1+d,O3(a),1),E0(e,"gold",t,t.s0-.45,t.s1+.45,[[.44,a+.74],[.47,a+.74],[.47,a+.7],[.44,a+.7]],.5);for(let p=t.s0+.2;p<t.s1-.1;p+=.34){const v=y0(t,p,a+.57,.39);e.inst("dentil",e.M(v[0],v[1],v[2],0,t.ax==="x"?0:Math.PI/2,0))}if(o.attic){const p=[t.s0,...o.piers.map(v=>v.s).filter(v=>v>t.s0&&v<t.s1),t.s1];for(let v=0;v+1<p.length;v++){const g=p[v]+.75,x=p[v+1]-.75;if(x-g<1.2)continue;const b=a+1.55,A=n-.95;$t(e,"sky",t,g,x,b,A,0,.03,1),$t(e,"gold",t,g-.1,g,b-.1,A+.1,0,.07,.5),$t(e,"gold",t,x,x+.1,b-.1,A+.1,0,.07,.5),$t(e,"gold",t,g,x,b-.1,b,0,.07,.5),$t(e,"gold",t,g,x,A,A+.1,0,.07,.5)}}o.cove!==!1&&E0(e,"stone",t,t.s0-.5,t.s1+.5,[[0,n],[.5,n],...il(.5,n-.5,.5,Math.PI/2,Math.PI,4).slice(1)],1);for(const p of o.hangs||[]){const v=p.w+1.7,g=6.2,x=p.s-v/2,b=p.s+v/2,A=p.y-g/2,y=p.y+g/2;$t(e,"dark",t,x,b,A,y,.022,.07,1.5),$t(e,"gold",t,x-.1,x,A-.1,y+.1,.022,.1,.5),$t(e,"gold",t,b,b+.1,A-.1,y+.1,.022,.1,.5),$t(e,"gold",t,x,b,A-.1,A,.022,.1,.5),$t(e,"gold",t,x,b,y,y+.1,.022,.1,.5),$t(e,"relief",t,p.s-1.4,p.s+1.4,y+.1,y+.5,.022,.09,[2,.4]),$t(e,"dark",t,p.s-.5,p.s+.5,1.5,1.78,0,.15,1),$t(e,"gold",t,p.s-.36,p.s+.36,1.53,1.75,.15,.162,.5)}}function q3(e,t,o,n,a){const i=e.T,s=.22;$t(e,"gold",t,o-.14,o+.14,n-.32,n+.32,s,s+.04,.5);const r=t.ax==="x"?t.n>0?0:Math.PI:t.n>0?Math.PI/2:-Math.PI/2;for(const l of[-1,1]){const u=y0(t,o+l*.32,n+.12,s+.36),c=new i.TorusGeometry(.2,.022,6,12,Math.PI),f=y0(t,o+l*.16,n,s+.18);e.add("gold",c,e.M(f[0],f[1],f[2],0,r+Math.PI/2,l>0?Math.PI/2:-Math.PI/2)),e.add("gold",new i.CylinderGeometry(.05,.035,.1,10),e.M(u[0],u[1]-.05,u[2])),e.add("glass",new i.SphereGeometry(.1,12,8),e.M(u[0],u[1]+.1,u[2])),e.lamp(u[0],u[1]+.1,u[2],a==="W"?[1,.72,.38]:[1,.84,.66],.42,1,o*.37)}}function U3(e,t){const o=t.GRAND_HALL,n=t.ENTRANCE_HALL,a=t.HALL_OPENING;ba(e,"floor",o.x0,o.x1,o.z0,o.z1,0,4),ba(e,"floor",n.x0,n.x1,n.z0,n.z1,0,4),ba(e,"floor",a.x0,a.x1,o.z1,n.z0,0,4),dt(e,"dark",o.x0-.6,o.x1+.6,-.5,-.02,o.z0-.6,n.z0,4),dt(e,"dark",n.x0-.6,n.x1+.6,-.5,-.02,n.z0,n.z1+.5,4);const i=(r,l,u,c,f,h)=>{const d=f,p=f+h;ba(e,"green",r+d,l-d,u+d,u+p,.008,2),ba(e,"green",r+d,l-d,c-p,c-d,.008,2),ba(e,"green",r+d,r+p,u+p,c-p,.008,2),ba(e,"green",l-p,l-d,u+p,c-p,.008,2);for(const v of[d-.05,p])ba(e,"gold",r+v,l-v,u+v,u+v+.05,.014,1),ba(e,"gold",r+v,l-v,c-v-.05,c-v,.014,1),ba(e,"gold",r+v,r+v+.05,u+v+.05,c-v-.05,.014,1),ba(e,"gold",l-v-.05,l-v,u+v+.05,c-v-.05,.014,1)};i(o.x0,o.x1,o.z0,o.z1,.45,.8),i(n.x0,n.x1,n.z0,n.z1,.45,.8);const s=e.T;for(const[r,l,u]of[[0,-24,7.2],[0,14,5.4]]){const c=new s.CircleGeometry(u,128);c.rotateX(-Math.PI/2),e.add("medallion",c,e.M(r,.012,l))}dt(e,"carpet",-2.1,2.1,0,.016,-16.4,n.z1-.6,[4.2,3]),dt(e,"carpet",-25.4,-22.6,0,.016,-45,-5,[2.8,3]),dt(e,"carpet",22.6,25.4,0,.016,-45,-5,[2.8,3])}function B3(e){const t=e.index?e.toNonIndexed():e;t!==e&&e.dispose();for(const o of Object.keys(t.attributes))o!=="position"&&o!=="normal"&&o!=="uv"&&t.deleteAttribute(o);return t.morphAttributes={},t.clearGroups(),t}function cd(e){const t=El(e.map(B3),!1);for(const o of e)o.dispose();return t}function H3(e,t,o){const n=e.T,a=[],i=[],s=Zs(n,t*2.7,.45,t*2.7,1);s.translate(0,.225,0),a.push(s);const r=(M,L=48)=>new n.LatheGeometry(M.map(([k,z])=>new n.Vector2(k,z)),L);a.push(r([[t*1.3,.45],[t*1.34,.52],[t*1.33,.62],[t*1.24,.7],[t*1.12,.74],[t*1.08,.82],[t*1.14,.88],[t*1.16,.95],[t*1.1,1.02],[t*1.02,1.06],[t*1,1.12]]));const l=t*1.7,u=1.12,c=o-l,f=96,h=12,m=24,d=[],p=[],v=[];for(let M=0;M<=h;M++){const L=M/h,k=u+(c-u)*L,z=t*(1-.1*Math.pow(L,1.5)),G=Uc(0,.05,L)*(1-Uc(.95,1,L));for(let N=0;N<=f;N++){const Z=N/f*Lo,Y=Ci(N*m/f),se=z*(1-.05*Math.sin(Math.PI*Y)*G);d.push(Math.sin(Z)*se,k,Math.cos(Z)*se),p.push(N/f*3,k/2)}}for(let M=0;M<h;M++)for(let L=0;L<f;L++){const k=M*(f+1)+L,z=k+f+1;v.push(k,k+1,z,k+1,z+1,z)}const g=new n.BufferGeometry;g.setAttribute("position",new n.Float32BufferAttribute(d,3)),g.setAttribute("uv",new n.Float32BufferAttribute(p,2)),g.setIndex(v),g.computeVertexNormals(),a.push(g),a.push(r([[t*.9,c],[t*.95,c+l*.25],[t*1.08,c+l*.55],[t*1.3,c+l*.8],[t*1.36,c+l*.84]]));const x=new n.SphereGeometry(1,8,6);for(let M=0;M<2;M++)for(let L=0;L<8;L++){const k=(L+M*.5)/8*Lo,z=t*(.95+M*.12),G=c+l*(.22+M*.28),N=x.clone();N.applyMatrix4(e.M(Math.sin(k)*z,G,Math.cos(k)*z,.42,k,0,t*.3,l*.3,t*.1)),a.push(N)}x.dispose();const b=Zs(n,t*2.9,l*.16,t*2.9,1);b.translate(0,o-l*.08,0),a.push(b);for(let M=0;M<4;M++){const L=(M+.5)/4*Lo,k=new n.TorusGeometry(t*.2,t*.06,6,14);k.applyMatrix4(e.M(Math.sin(L)*t*1.3,c+l*.7,Math.cos(L)*t*1.3,0,L+Math.PI/2,0)),i.push(k)}const A=new n.TorusGeometry(t*.92,t*.05,6,48);A.rotateX(Math.PI/2),A.translate(0,c-.02,0),i.push(A);const y=new n.TorusGeometry(t*1.02,t*.035,6,48);y.rotateX(Math.PI/2),y.translate(0,u+.02,0),i.push(y);const w=Zs(n,t*2.95,.05,t*2.95,1);return w.translate(0,o-l*.16,0),i.push(w),{stone:cd(a),gold:cd(i)}}function sf(e,t,o,n,a,i,s,r){const l=r/2,u=s-i,c=(f,h,m,d,p,v)=>t==="z"?dt(e,f,o-v,o+v,d,p,h,m,1):dt(e,f,h,m,d,p,o-v,o+v,1);c("stone",n,a,i,i+u*.36,l),c("gold",n,a,i+u*.36,i+u*.4,l+.03),c("relief",n,a,i+u*.4,i+u*.72,l+.04),c("stone",n,a,i+u*.72,s,l+.14),c("gold",n,a,i+u*.7,i+u*.74,l+.17)}function sl(e,t,o,n=20){const a=e.T,i=new a.CylinderGeometry(o*.42,o*.46,o*.1,32);e.add("bronze",i,t.clone());const s=new a.SphereGeometry(o*.4,24,8,0,Lo,0,Math.PI/2);s.scale(1,.3,1),s.translate(0,o*.05,0),e.add("bronze",s,t.clone());const r=new a.SphereGeometry(1,10,6);for(let l=0;l<2;l++)for(let u=0;u<n;u++){const c=(u+l*.5)/n*Lo,f=o*(.68+l*.12),h=r.clone();h.applyMatrix4(e.M(Math.sin(c)*f,-l*o*.03,Math.cos(c)*f,-.12-l*.1,c,0,o*.12,o*.035,o*.36)),e.add("gold",h,t.clone())}r.dispose()}const Mt={cx:0,cz:-24,r:11,R:18.6,cy:5},Xl=e=>Mt.cy+Math.sqrt(Math.max(0,Mt.R*Mt.R-e*e)),Gt={cx:0,cz:14,R0:5.6,step:1,tier:.8,y0:16};function j3(e,t){const o=e.T,n=t.GRAND_HALL,a=t.ENTRANCE_HALL,i=n.height,s=a.height,r=new o.Shape;r.moveTo(n.x0-.6,n.z0-.6),r.lineTo(n.x1+.6,n.z0-.6),r.lineTo(n.x1+.6,n.z1),r.lineTo(n.x0-.6,n.z1),r.closePath();const l=new o.Path;l.absarc(Mt.cx,Mt.cz,Mt.r,0,Lo,!0),r.holes.push(l);const u=new o.ShapeGeometry(r,48);u.rotateX(Math.PI/2),u.translate(0,i,0),e.add("plaster",u);const c=Mt.r+.8,f=(y,w,M,L)=>{const k=Math.abs(y-L);if(k>=c)return[[w,M]];const z=Math.sqrt(c*c-k*k);return[[w,Mt.cz-z],[Mt.cz+z,M]]};for(let y=n.x0+4;y<n.x1-.1;y+=4)for(const[w,M]of f(y,n.z0,n.z1,Mt.cx))dt(e,"stone",y-.18,y+.18,i-.62,i,w,M,1),dt(e,"gold",y-.08,y+.08,i-.65,i-.62,w,M,.5);for(let y=n.z0+4;y<n.z1-.1;y+=4){const w=Math.abs(y-Mt.cz),M=w<c?Math.sqrt(c*c-w*w):0,L=M?[[n.x0,-M],[M,n.x1]]:[[n.x0,n.x1]];for(const[k,z]of L)dt(e,"stone",k,z,i-.62,i,y-.18,y+.18,1),dt(e,"gold",k,z,i-.65,i-.62,y-.08,y+.08,.5)}for(let y=n.x0+2;y<n.x1;y+=4)for(let w=n.z0+2;w<n.z1;w+=4){if(Math.hypot(y-Mt.cx,w-Mt.cz)<Mt.r+2.2)continue;const M=new o.PlaneGeometry(3,3);M.rotateX(Math.PI/2),e.add(y<0?"damaskW":"damaskE",M,e.M(y,i-.01,w)),e.inst("rosette",e.M(y,i-.02,w,Math.PI,0,0)),e.lamp(y,i-.32,w,y<0?[1,.78,.46]:[.96,.9,.8],.34,0,Math.hypot(y-Mt.cx,w-Mt.cz))}const h=Math.acos((i-Mt.cy)/Mt.R),m=new o.SphereGeometry(Mt.R,96,20,0,Lo,0,h);{const y=m.attributes.position,w=m.attributes.uv;for(let M=0;M<y.count;M++)w.setXY(M,y.getX(M)/22+.5,y.getZ(M)/22+.5)}e.add("dome",m,e.M(Mt.cx,Mt.cy,Mt.cz));const d=new o.CylinderGeometry(Mt.r,Mt.r,.7,96,1,!0);{const y=d.attributes.uv;for(let w=0;w<y.count;w++)y.setXY(w,y.getX(w)*34,y.getY(w))}e.add("relief",d,e.M(Mt.cx,i-.35,Mt.cz));for(const y of[Mt.r-.05,7.6,4.2,1.9]){const w=new o.TorusGeometry(y,y>10?.12:.07,6,96);w.rotateX(Math.PI/2),e.add("gold",w,e.M(Mt.cx,y>10?i-.7:Xl(y)-.06,Mt.cz))}for(let y=0;y<24;y++){const w=y/24*Lo,M=[];for(let L=0;L<=16;L++){const k=1.9+(Mt.r-1.95)*L/16;M.push(new o.Vector3(Mt.cx+Math.sin(w)*k,Xl(k)-.07,Mt.cz+Math.cos(w)*k))}e.add("gold",new o.TubeGeometry(new o.CatmullRomCurve3(M),24,.065,5,!1))}sl(e,e.M(Mt.cx,Xl(0)-.08,Mt.cz,Math.PI,0,0),2,24);for(let y=0;y<11;y++){const w=2.5+.8*y,M=Math.round(Lo*w/.8);for(let L=0;L<M;L++){const k=(L+(y&1)*.5)/M*Lo,z=Mt.cx+Math.sin(k)*w;e.lamp(z,Xl(w)-.12,Mt.cz+Math.cos(k)*w,z<0?[1,.82,.5]:[.95,.92,.84],.3+.12*(L%3===0),0,w)}}for(const y of[-12,12])sf(e,"z",y,n.z0,n.z1,16,17.5,2);const p=Gt.R0,v=y=>Array.from({length:8},(w,M)=>{const L=Math.PI/8+M*Math.PI/4;return[Gt.cx+Math.sin(L)*y,Gt.cz+Math.cos(L)*y]}),g=new o.Shape;g.moveTo(a.x0-.6,a.z0),g.lineTo(a.x1+.6,a.z0),g.lineTo(a.x1+.6,a.z1+.5),g.lineTo(a.x0-.6,a.z1+.5),g.closePath();const x=new o.Path;v(p).forEach(([y,w],M)=>M?x.lineTo(y,w):x.moveTo(y,w)),x.closePath(),g.holes.push(x);const b=new o.ShapeGeometry(g);b.rotateX(Math.PI/2),b.translate(0,s,0),e.add("plaster",b);const A=(y,w)=>Math.abs(y-Gt.cx)<6.3&&Math.abs(w-Gt.cz)<6.3;for(let y=a.x0+4;y<a.x1-.1;y+=4){const w=Math.abs(y)<6.3?[[a.z0,Gt.cz-6.3],[Gt.cz+6.3,a.z1]]:[[a.z0,a.z1]];for(const[M,L]of w)dt(e,"stone",(M===a.z0,y-.15),y+.15,s-.5,s,M,L,1),dt(e,"gold",y-.06,y+.06,s-.53,s-.5,M,L,.5)}for(let y=a.z0+4;y<a.z1-.1;y+=4){const w=Math.abs(y-Gt.cz)<6.3?[[a.x0,-6.3],[6.3,a.x1]]:[[a.x0,a.x1]];for(const[M,L]of w)dt(e,"stone",M,L,s-.5,s,y-.15,y+.15,1),dt(e,"gold",M,L,s-.53,s-.5,y-.06,y+.06,.5)}for(let y=a.x0+2;y<a.x1;y+=4)for(let w=a.z0+2;w<a.z1;w+=4){if(A(y,w))continue;const M=new o.PlaneGeometry(2.6,2.6);M.rotateX(Math.PI/2),e.add(y<0?"damaskW":"damaskE",M,e.M(y,s-.01,w)),e.inst("rosette",e.M(y,s-.02,w,Math.PI,0,0,.85,.85,.85)),e.lamp(y,s-.28,w,[1,.82,.56],.28,0,30+Math.hypot(y,w-Gt.cz))}for(const y of[8,20])sf(e,"x",y,a.x0,a.x1,14.2,s,1.6);for(const y of[-18,-6,6,18])sf(e,"z",y,a.z0,a.z1,14.2,s,1.4);for(let y=0;y<4;y++){const w=p-y*Gt.step,M=w-Gt.step,L=Gt.y0+y*Gt.tier,k=new o.CylinderGeometry(w,w,Gt.tier,8,1,!0,Math.PI/8);{const Z=k.attributes.uv;for(let Y=0;Y<Z.count;Y++)Z.setXY(Y,Z.getX(Y)*8,Z.getY(Y)*.7)}e.add("lapis",k,e.M(Gt.cx,L+Gt.tier/2,Gt.cz));const z=y<3?new o.RingGeometry(M,w,8,1,Math.PI/8):new o.CircleGeometry(w,8,Math.PI/8);z.rotateX(Math.PI/2),e.add(y<3?"plaster":"lapis",z,e.M(Gt.cx,L+Gt.tier,Gt.cz));const G=new o.TorusGeometry(w,.07,6,8);G.rotateZ(Math.PI/8),G.rotateX(Math.PI/2),e.add("gold",G,e.M(Gt.cx,L+.02,Gt.cz));for(const[Z,Y]of v(w-.02))dt(e,"gold",Z-.09,Z+.09,L,L+Gt.tier,Y-.09,Y+.09,.5);const N=16+8*(3-y);for(let Z=0;Z<N;Z++){const Y=Z/N*Lo,se=(w-.25)*Math.cos(Math.PI/8)/Math.cos(((Y-Math.PI/8)%(Math.PI/4)+Math.PI/4)%(Math.PI/4)-Math.PI/8);e.lamp(Gt.cx+Math.sin(Y)*se,L+.12,Gt.cz+Math.cos(Y)*se,[1,.8,.5],.26,0,20+y*2+Z/N)}}sl(e,e.M(Gt.cx,Gt.y0+4*Gt.tier-.05,Gt.cz,Math.PI,0,0),1.6,20)}function rf(e,t,o,n,a,i,s){const r=e.T,l=i+.5*a,u=s?[1,.76,.44]:[1,.86,.68];e.add("gold",new r.CylinderGeometry(.035*a,.035*a,o-(l+1.9*a),6),e.M(t,(o+l+1.9*a)/2,n)),e.add("gold",new r.LatheGeometry([[0,0],[.16,.05],[.24,.3],[.14,.6],[.2,.9],[.32,1.15],[.12,1.5],[.1,1.9],[0,1.95]].map(([f,h])=>new r.Vector2(f*a,h*a)),20),e.M(t,l,n));const c=[[1.9,.28,16],[1.35,.85,12],[.8,1.38,8]];for(const[f,h,m]of c){const d=f*a,p=l+h*a,v=new r.TorusGeometry(d,.028*a,5,m*4);v.rotateX(Math.PI/2),e.add("gold",v,e.M(t,p,n));for(let g=0;g<m;g++){const x=g/m*Lo,b=Math.cos(x),A=Math.sin(x),y=t+d*b,w=n-d*A;e.add("gold",new r.CylinderGeometry(.022*a,.022*a,d,5),e.M(t+d*b/2,p,n-d*A/2,0,x,Math.PI/2)),e.add("gold",new r.CylinderGeometry(.06*a,.035*a,.07*a,10),e.M(y,p+.04*a,w)),e.add("candle",new r.CylinderGeometry(.025*a,.025*a,.16*a,8),e.M(y,p+.15*a,w)),e.lamp(y,p+.27*a,w,u,.3*a,1,x+h);for(let z=1;z<=3;z++)e.inst("crystal",e.M(y,p-z*.11*a,w,0,x,0,a*.7,a*.9,a*.7));e.inst("crystal",e.M(y,p-.46*a,w,0,x,0,a*1.3,a*2.2,a*1.3));const M=(g+1)/m*Lo,L=t+d*Math.cos(M),k=n-d*Math.sin(M);for(let z=1;z<6;z++){const G=z/6,N=.22*a*Math.sin(Math.PI*G);e.inst("crystal",e.M(y+(L-y)*G,p-.05*a-N,w+(k-w)*G,0,x,0,a*.6,a*.6,a*.6))}}}for(let f=0;f<30;f++){const h=f*2.4,m=.32*a*Math.sqrt((f+.5)/30),d=l-.05*a-(1-(f+.5)/30)*.45*a;e.inst("crystal",e.M(t+Math.cos(h)*m,d,n+Math.sin(h)*m,0,h,0,a,a*1.6,a))}e.lamp(t,l+.9*a,n,u,.9*a,1,0)}function K3(e,t){const o=e.T,n=t.DOORS,a=t.HALL_OPENING,i=n.z0;for(const v of n.xs){const g=v-n.w/2,x=v+n.w/2;for(const[b,A]of[[g-.6,g],[x,x+.6]])dt(e,"stone",b,A,.6,n.h+.6,i-.2,i,1),dt(e,"dark",b-.05,A+.05,0,.6,i-.26,i,1);dt(e,"gold",g-.06,g,.6,n.h,i-.22,i,.5),dt(e,"gold",x,x+.06,.6,n.h,i-.22,i,.5),dt(e,"stone",g-.6,x+.6,n.h,n.h+.6,i-.2,i,1),dt(e,"gold",g,x,n.h,n.h+.06,i-.22,i,.5),dt(e,"relief",g-.3,x+.3,n.h+.62,n.h+.98,i-.16,i,[2,.36]),dt(e,"stone",g-.85,x+.85,n.h+1,n.h+1.3,i-.42,i,1),dt(e,"gold",g-.88,x+.88,n.h+1,n.h+1.04,i-.45,i,.5),v===0&&sl(e,e.M(0,n.h+2.35,i-.12,-Math.PI/2,0,0),.85,20)}for(const[v,g]of[[-2,-1],[2,1]]){const x=v,b=v+g*.36,A=Math.min(x,b),y=Math.max(x,b);for(const w of[-1,1]){const M=w<0?a.x0-1.2:a.x1,L=w<0?a.x0:a.x1+1.2;dt(e,"dark",M-.06,L+.06,0,.8,A-.04*(g<0),y+.04*(g>0),1),dt(e,"stone",M,L,.8,a.height+.9,A,y,1),dt(e,"gold",M+.25,L-.25,1.2,a.height-.3,g<0?A-.012:y,g<0?A:y+.012,.5)}dt(e,"stone",a.x0-1.2,a.x1+1.2,a.height,a.height+.9,A,y,1),dt(e,"gold",a.x0-1.25,a.x1+1.25,a.height+.9,a.height+.96,A-.03,y+.03,.5)}const s=new o.PlaneGeometry(a.x1-a.x0,4);s.rotateX(Math.PI/2);{const v=s.attributes.uv;for(let g=0;g<v.count;g++)v.setXY(g,v.getX(g)*10,v.getY(g)*8)}e.add("relief",s,e.M(0,a.height-.005,0)),sl(e,e.M(0,a.height+.48,-2.42,-Math.PI/2,0,0),.4,20);const r=t.GRAND_HALL.z0,l=3,u=.3,c=8.2,f=new o.CylinderGeometry(l,l,c-u,48,1,!0,Math.PI/2,Math.PI);{const v=f.attributes.uv;for(let g=0;g<v.count;g++)v.setX(g,1-v.getX(g))}e.add("mural",f,e.M(0,(u+c)/2,r));const h=new o.SphereGeometry(l,32,10,Math.PI,Math.PI,0,Math.PI/2);e.add("lapis",h,e.M(0,c,r));for(let v=0;v<40;v++){const g=(v+.5)/40,x=Math.PI+Math.PI*Ci(g*7.31),b=Math.acos(1-g*.95);e.lamp(-l*.95*Math.cos(x)*Math.sin(b),c+l*.95*Math.cos(b),r+l*.95*Math.sin(x)*Math.sin(b),[1,.86,.55],.12,0,40+g)}const m=new o.Shape;m.moveTo(-3.2,c),m.lineTo(-l,c);for(let v=1;v<24;v++){const g=Math.PI-Math.PI*v/24;m.lineTo(Math.cos(g)*l,c+Math.sin(g)*l)}m.lineTo(l,c),m.lineTo(3.2,c),m.lineTo(3.2,11.4),m.lineTo(-3.2,11.4),m.closePath(),e.add("stone",new o.ShapeGeometry(m),e.M(0,0,r+.005));for(const v of[-1,1])dt(e,"stone",v<0?-3.2:2.9,v<0?-2.9:3.2,0,c,r-.62,r+.15,1);const d=new o.TorusGeometry(l+.08,.08,8,48,Math.PI);e.add("gold",d,e.M(0,c,r+.08)),dt(e,"gold",-3.2,3.2,11.32,11.4,r,r+.14,.5),dt(e,"dark",-3.2,3.2,0,u,r-3.15,r+.12,1),e.add("dark",new o.CylinderGeometry(.5,.58,1.1,32),e.M(0,u+.55,r-1.9)),e.add("gold",new o.CylinderGeometry(.035,.05,3,8),e.M(0,u+2.6,r-1.9));for(const v of[-1,1]){const g=new o.SphereGeometry(1,10,6);e.add("gold",g,e.M(v*.32,u+2.2,r-1.9,0,0,v*.9,.36,.1,.18))}sl(e,e.M(0,u+4.3,r-1.75,Math.PI/2,0,0),1.25,22);const p=12.85;for(let v=0;v<32;v++){const g=v/32*Lo,x=v&1?.85:1.25;e.add("gold",new o.BoxGeometry(.05,x,.03),e.M(Math.sin(g)*(.55+x/2),p+Math.cos(g)*(.55+x/2),r+.09,0,0,-g))}e.add("gold",new o.CylinderGeometry(.55,.55,.08,40),e.M(0,p,r+.1,Math.PI/2,0,0));for(let v=0;v<5;v++){const g=v/5*Lo;e.lamp(Math.sin(g)*.32,p+Math.cos(g)*.32,r+.2,[1,.86,.5],.1,0,50+v)}e.block(-3.2,r-3.2,3.2,r+.15)}const Y3=`
attribute vec3 aColor;
attribute vec3 aInfo;
uniform float uInPx;
uniform float uInGain;
uniform float uInModeA;
uniform float uInModeB;
uniform float uInModeMix;
uniform vec2 uInDomeC;
varying vec3 vInCol;
float inModeLevel(float m, vec3 wp, float ph) {
  vec2 d = wp.xz - uInDomeC;
  float r = length(d);
  float a = atan(d.y, d.x + 1e-4);
  float lv = 1.0;
  if (m < 0.5) {
    lv = 0.84 + 0.16 * sin(uTime * 1.3 + ph * 7.0);
  } else if (m < 1.5) {
    lv = 0.3 + 0.9 * pow(0.5 + 0.5 * sin(r * 0.9 - uTime * 2.2), 4.0);
  } else if (m < 2.5) {
    lv = 0.28 + 0.9 * pow(0.5 + 0.5 * sin(a * 3.0 + r * 0.55 - uTime * 1.6), 6.0);
  } else {
    lv = 0.16 + 0.1 * sin(uTime * 0.7 + ph * 13.0);
  }
  return lv;
}
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float lv = 0.92 + 0.08 * sin(uTime * 7.0 + aInfo.z * 11.0) * sin(uTime * 3.1 + aInfo.z * 5.0);
  if (aInfo.y < 0.5) lv = mix(inModeLevel(uInModeA, wp.xyz, aInfo.z), inModeLevel(uInModeB, wp.xyz, aInfo.z), clamp(uInModeMix, 0.0, 1.0));
  vInCol = aColor * clamp(lv, 0.0, 1.5) * uInGain;
  vec4 mv = viewMatrix * wp;
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aInfo.x * uInPx / max(-mv.z, 0.2), 1.0, 96.0);
}
`,X3=`
varying vec3 vInCol;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(q, q);
  if (r2 > 1.0) discard;
  float core = exp(-r2 * 18.0);
  float halo = exp(-r2 * 4.5) * 0.3;
  vec3 c = msSafe(vInCol * (core * 1.5 + halo) * (1.0 - r2));
  gl_FragColor = vec4(c, 1.0);
  ${sn}
}
`;function Zl(e,t,o,n,a,i){const s=a?.32:n/2,r=a?n/2:.32;dt(e,"wood",t-s,t+s,.3,.4,o-r,o+r,1),dt(e,i==="W"?"velvetW":"velvetE",t-s+.03,t+s-.03,.4,.48,o-r+.03,o+r-.03,1);for(const l of[-1,1])for(const u of[-1,1]){const c=t+l*(s-.08),f=o+u*(r-.08);e.add("gold",new e.T.CylinderGeometry(.035,.025,.3,8),e.M(c,.15,f))}e.block(t-s,o-r,t+s,o+r,.48)}function Z3(e,t,o){const n=e.T;e.add("dark",Zs(n,.9,.5,.9,1),e.M(t,.25,o)),e.add("stone",new n.LatheGeometry([[0,0],[.22,0],[.18,.12],[.26,.3],[.44,.62],[.47,.82],[.36,1],[.3,1.06],[.38,1.1],[0,1.12]].map(([s,r])=>new n.Vector2(s,r)),28),e.M(t,.5,o));const a=new n.TorusGeometry(.37,.03,6,28);a.rotateX(Math.PI/2),e.add("gold",a,e.M(t,1.6,o));const i=new n.TorusGeometry(.46,.022,6,28);i.rotateX(Math.PI/2),e.add("gold",i,e.M(t,1.25,o)),e.blockC(t,o,.65)}function Q3(e,t,o,n,a){const i=G3(t),s=new Uint8Array(o*n*4);for(let u=0;u<s.length;u+=4)s[u]=i[0],s[u+1]=i[1],s[u+2]=i[2],s[u+3]=255;const r=Bc(e,s,o,n,!0,a.wrap!==!1);let l=null;if(a.normal){const u=new Uint8Array(o*n*4);for(let c=0;c<u.length;c+=4)u[c]=128,u[c+1]=128,u[c+2]=255,u[c+3]=255;l=Bc(e,u,o,n,!1,a.wrap!==!1)}return{map:r,normalMap:l}}function J3(e,t,o,n,a){if(typeof Worker!="function"||typeof URL!="function")return null;const i=typeof navigator<"u"&&navigator.hardwareConcurrency||4,s=Math.max(1,Math.min(4,i-2));let r=[];try{for(let x=0;x<s;x++)r.push(new Worker(new URL("./interior-paint.worker--q9hT2hI.js",import.meta.url),{type:"module"}))}catch{for(const b of r)b.terminate();return null}const l=o.slice().sort((x,b)=>b[1]*b[2]-x[1]*x[2]);let u=0,c=l.length,f=0;const h=performance.now(),m=(x,b,A)=>{const y=t[x];!y||a()||(b&&y.map&&y.map.image&&y.map.image.data&&y.map.image.data.length===b.length&&(y.map.image.data.set(b),y.map.needsUpdate=!0),A&&y.normalMap&&y.normalMap.image&&y.normalMap.image.data&&y.normalMap.image.data.length===A.length&&(y.normalMap.image.data.set(A),y.normalMap.needsUpdate=!0))},d=()=>{if(c-=1,!(c>0)){for(const x of r)x.terminate();r=[],console.info("[interior] 程序化贴图完成（"+s+" 个后台线程）"+Math.round(performance.now()-h)+" ms")}},p=async x=>{const[b,A,y,w]=x;if(!a())try{const M=await x2(e,n,A,y,kn[b],w);m(b,M.map.image.data,M.normalMap?M.normalMap.image.data:null),M.map.dispose(),M.normalMap&&M.normalMap.dispose()}catch(M){console.error("[interior] 贴图失败",b,M)}},v=async()=>{for(;l.length&&!a();){const x=l.shift();await p(x),d()}},g=x=>{const b=l.shift();if(!b||a())return;const A=++u,y=()=>{x.removeEventListener("message",w),x.removeEventListener("error",M)},w=L=>{!L.data||L.data.id!==A||(y(),L.data.ok?(m(b[0],L.data.data,L.data.normal),d()):p(b).then(d),g(x))},M=L=>{L&&L.preventDefault&&L.preventDefault(),y(),f+=1,p(b).then(d),f>=s&&v()};x.addEventListener("message",w),x.addEventListener("error",M),x.postMessage({id:A,key:b[0],w:b[1],h:b[2],opt:b[3]})};return{start(){for(const x of r)g(x)},terminate(){l.length=0;for(const x of r)x.terminate();r=[]}}}async function ey(e){const t=e.THREE,o=e.L,n=typeof e.yieldFrame=="function"?e.yieldFrame:async()=>{},a=e.quality==="low",i=typeof e.random=="function"?e.random(2811):(()=>{let q=2811;return()=>(q=q*16807%2147483647)/2147483647})(),s=new t.Group;s.name="interior";const r=[];try{e.renderer&&e.renderer.capabilities&&(wp=Math.min(8,e.renderer.capabilities.getMaxAnisotropy()))}catch{wp=4}const l=o.GRAND_HALL,u=o.ENTRANCE_HALL,c=o.HALL_OPENING,f=o.DOORS,h=o.HANG,m=a?.5:1,d=Math.round(zo.texHigh*m),p=Math.round(zo.texMid*m),v=[["stoneWhite",p,p,{}],["stoneDark",p,p,{}],["stoneGreen",p>>1,p>>1,{}],["floor",d,d,{normal:2.5}],["medallion",Math.round(d*.75),Math.round(d*.75),{normal:2,wrap:!1}],["damaskW",p,p,{normal:1.2}],["damaskE",p,p,{normal:1.2}],["carpet",p,p,{normal:1}],["goldRelief",p,p>>2,{normal:3}],["muralW",Math.round(p*1.6),p,{normal:.6,wrap:!1}],["muralE",Math.round(p*1.6),p,{normal:.6,wrap:!1}],["muralCenter",p,p,{normal:.6,wrap:!1}],["skyPanel",p>>1,p>>1,{wrap:!1}],["dome",d,d,{normal:.8,wrap:!1}]],g={};let x=!1;const b=J3(t,g,v,n,()=>x);if(b){for(const[q,Ie,rt,mt]of v)g[q]=Q3(t,q,Ie,rt,mt);b.start()}else for(const[q,Ie,rt,mt]of v)g[q]=await x2(t,n,Ie,rt,kn[q],mt),await n();let A=null;if(e.renderer)try{const q=new t.PMREMGenerator(e.renderer),Ie=new p2,rt=q.fromScene(Ie,.04);typeof Ie.dispose=="function"&&Ie.dispose(),q.dispose(),r.push(rt),A=rt.texture}catch{A=null}const y=(q,Ie=zo.stoneEnv,rt=!1)=>{const mt=rt?new t.MeshPhysicalMaterial(q):new t.MeshStandardMaterial(q);return A&&(mt.envMap=A,mt.envMapIntensity=Ie),mt},w=q=>g[q].normalMap?{normalMap:g[q].normalMap,normalScale:new t.Vector2(.4,.4)}:{},M={polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},L=(q,Ie,rt)=>y({map:g[q].map,...w(q),roughness:.8,emissive:"#ffffff",emissiveMap:g[q].map,emissiveIntensity:Ie,side:rt||t.FrontSide},.04),k={stone:y({map:g.stoneWhite.map,roughness:.34}),dark:y({map:g.stoneDark.map,roughness:.2}),green:y({map:g.stoneGreen.map,roughness:.24,...M}),floor:y({map:g.floor.map,...w("floor"),roughness:.22},zo.stoneEnv*1.3),medallion:y({map:g.medallion.map,...w("medallion"),roughness:.22,...M},zo.stoneEnv*1.3),gold:y({color:"#c49449",metalness:1,roughness:.34,side:t.DoubleSide},zo.goldEnv),relief:y({map:g.goldRelief.map,...w("goldRelief"),metalness:.85,roughness:.4,side:t.DoubleSide},zo.goldEnv),damaskW:y({map:g.damaskW.map,...w("damaskW"),roughness:.78},.05),damaskE:y({map:g.damaskE.map,...w("damaskE"),roughness:.78},.05),lapis:y({map:g.damaskW.map,...w("damaskW"),roughness:.6,side:t.DoubleSide},.08),plaster:y({color:"#ddd1bb",roughness:.86},.05),dome:L("dome",zo.muralGlow*1.3,t.BackSide),carpet:y({map:g.carpet.map,...w("carpet"),roughness:.95,...M},.02),sky:y({map:g.skyPanel.map,roughness:.9,emissive:"#ffffff",emissiveMap:g.skyPanel.map,emissiveIntensity:zo.skyGlow},.02),glass:y({color:"#f6ead6",roughness:.25,emissive:"#ffcc88",emissiveIntensity:.3*zo.starGain},.3),candle:y({color:"#ece3d2",roughness:.6},.05),bronze:y({color:"#5b3d20",metalness:.9,roughness:.42},zo.goldEnv),mural:L("muralCenter",zo.muralGlow,t.DoubleSide),muralW:L("muralW",zo.muralGlow),muralE:L("muralE",zo.muralGlow),wood:y({color:"#4a2a17",roughness:.42},.12),velvetW:y({color:"#1c2a58",roughness:.92},.02),velvetE:y({color:"#7a8c84",roughness:.92},.02),paper:y({color:"#ece4d0",roughness:.92},.02),crystal:y({color:"#ffffff",metalness:.1,roughness:.04,transparent:!0,opacity:.85,emissive:"#3d2e1a",emissiveIntensity:.35},zo.crystalEnv)};await n();const z=V3(t);U3(z,o);const G=.6,N=F0("x",l.z0,1,l.x0,l.x1),Z=F0("z",l.x0,1,l.z0,l.z1),Y=F0("z",l.x1,-1,l.z0,l.z1),se=F0("x",l.z1,-1,l.x0,l.x1),C=F0("x",u.z0,1,u.x0,u.x1),R=F0("z",u.x0,1,u.z0,u.z1),I=F0("z",u.x1,-1,u.z0,u.z1),ae=F0("x",u.z1,-1,u.x0,u.x1);R.hi=I.hi=f.split;const oe=[{s0:c.x0,s1:c.x1,y1:c.height}],H=[{s0:-3.2,s1:3.2,y1:11.4}],fe=f.xs.map(q=>({s0:q-f.w/2,s1:q+f.w/2,y1:f.h}));hi(z,"stone",N,l.height,G,H),hi(z,"stone",Z,l.height,G),hi(z,"stone",Y,l.height,G),hi(z,"stone",se,l.height,4,oe),hi(z,"stone",R,u.height,G),hi(z,"stone",I,u.height,G),hi(z,"stone",ae,u.height,f.split-f.z0,fe);const X=q=>q<0?"W":"E",O=(q,Ie=1,rt=!1)=>({s:q,w:Ie,sconce:rt}),$e=(q,Ie)=>({s:h[q].position[0],y:h[q].position[1],w:Ie}),qe=(q,Ie)=>({s:h[q].position[2],y:h[q].position[1],w:Ie}),ve={H:l.height,cornice:15.2,frieze:[14.2,14.9],attic:!0,sconceY:4.3},Ge={H:u.height,cornice:14.7,frieze:[14,14.5],attic:!1,cove:!1,sconceY:4};N0(z,N,{...ve,theme:X,gaps:H,piers:[O(-34.9),O(-23.9,1,!0),O(-12.2,1,!0),O(12.2,1,!0),O(23.9,1,!0),O(34.9)],hangs:[$e("almond-blossom",3.8),$e("starry-night",5.4),$e("sunflowers",2.65),$e("ice-floes-morning-mist",3.6),$e("impression-sunrise",4.2),$e("tulip-fields-windmill",4.2)]}),await n(),N0(z,Z,{...ve,theme:()=>"W",piers:[O(-47.5),O(-43,1,!0),O(-31,1,!0),O(-19,1,!0),O(-7,1,!0),O(-2.5)],hangs:[qe("starry-night-over-the-rhone",3.9),qe("wheatfield-with-crows",4.7),qe("cafe-terrace-at-night",2.65)]}),N0(z,Y,{...ve,theme:()=>"E",piers:[O(-47.5),O(-43,1,!0),O(-31,1,!0),O(-19,1,!0),O(-7,1,!0),O(-2.5)],hangs:[qe("cliff-walk-pourville",4.2),qe("low-tide-pourville",4.2),qe("poppy-field-argenteuil",4.2)]}),N0(z,se,{...ve,theme:X,gaps:oe,piers:[O(-35.5),O(-28.5,1,!0),O(-15.5,1,!0),O(15.5,1,!0),O(28.5,1,!0),O(35.5)],hangs:[$e("fantasy",4),$e("garden-vetheuil",4.2)]}),await n(),N0(z,C,{...Ge,theme:X,gaps:oe,piers:[O(-23.5),O(-17.5,1,!0),O(17.5,1,!0),O(23.5)]}),N0(z,R,{...Ge,theme:()=>"W",piers:[O(2.5),O(6.6,1,!0),O(21.4,1,!0),O(25.5)],plain:[[7.1,20.9]]}),N0(z,I,{...Ge,theme:()=>"E",piers:[O(2.5),O(6.6,1,!0),O(21.4,1,!0),O(25.5)],plain:[[7.1,20.9]]}),N0(z,ae,{...Ge,theme:X,gaps:fe,piers:[O(-23.5),O(-18,1,!0),O(-6,1,!0),O(6,1,!0),O(18,1,!0),O(23.5)]});for(const[q,Ie]of[[R,"muralW"],[I,"muralE"]])$t(z,Ie,q,7.6,20.4,3.4,11.6,.03,.06,[12.8,8.2]),$t(z,"relief",q,7.4,20.6,3.2,3.4,.03,.12,[2,.2]),$t(z,"relief",q,7.4,20.6,11.6,11.8,.03,.12,[2,.2]),$t(z,"relief",q,7.4,7.6,3.4,11.6,.03,.12,[.2,2]),$t(z,"relief",q,20.4,20.6,3.4,11.6,.03,.12,[.2,2]);await n(),K3(z,o),j3(z,o),await n();for(const q of[-24,24])for(const Ie of[-14,-34])rf(z,q,l.height-.6,Ie,1.2,10.5,q<0);rf(z,0,Gt.y0+4*Gt.tier-.3,Gt.cz,1.5,9.8,!0);for(const q of[-18,18])rf(z,q,14.2,14,.9,10.2,q<0);for(const q of[-37,-25,-13])Zl(z,-28.5,q,2.8,!0,"W"),Zl(z,28.5,q,2.8,!0,"E");for(const q of[-29.5,-18,-6.5,6.5,18,29.5])Zl(z,q,-40.8,q===-18?3.4:2.4,!1,X(q));for(const q of[-22,22])Zl(z,q,-9.4,3,!1,X(q));for(const[q,Ie]of[[-34.6,-46.4],[34.6,-46.4],[-34.6,-3.6],[34.6,-3.6],[-22.6,3.6],[22.6,3.6]])Z3(z,q,Ie);const Pe=[19.5,23.4],je=[-19.5,23.4],U=[0,-41.6];for(const q of[-1.1,1.1])dt(z,"wood",Pe[0]+q-.12,Pe[0]+q+.12,0,3.3,Pe[1]-.12,Pe[1]+.12,1),dt(z,"dark",Pe[0]+q-.2,Pe[0]+q+.2,0,.3,Pe[1]-.2,Pe[1]+.2,1),z.add("gold",new t.SphereGeometry(.12,12,8),z.M(Pe[0]+q,3.62,Pe[1]));dt(z,"wood",Pe[0]-1.35,Pe[0]+1.35,3.3,3.5,Pe[1]-.16,Pe[1]+.16,1),dt(z,"gold",Pe[0]-1.38,Pe[0]+1.38,3.5,3.53,Pe[1]-.18,Pe[1]+.18,.5),z.block(Pe[0]-1.35,Pe[1]-.3,Pe[0]+1.35,Pe[1]+.3),dt(z,"wood",je[0]-.3,je[0]+.3,0,.95,je[1]-.22,je[1]+.22,1),dt(z,"dark",je[0]-.42,je[0]+.42,0,.12,je[1]-.32,je[1]+.32,1),z.add("wood",Zs(t,.9,.06,.62,1),z.M(je[0],1,je[1],-.3,0,0)),z.blockC(je[0],je[1],.55),z.add("dark",new t.CylinderGeometry(.42,.5,.82,32),z.M(U[0],.41,U[1])),z.add("gold",new t.CylinderGeometry(.46,.46,.04,40),z.M(U[0],.84,U[1])),z.blockC(U[0],U[1],.6);let Re=0;const ge=await z.build(k,s,n);Re+=ge.tris;const te=new t.LatheGeometry([[0,0],[.42,0],[.4,.05],[.28,.09],[.32,.13],[.17,.17],[.1,.21],[0,.23]].map(([q,Ie])=>new t.Vector2(q,Ie)),16),ht=new t.OctahedronGeometry(.05,0);ht.scale(1,1.5,1);const _t=z.buildInst({dentil:new t.BoxGeometry(.14,.2,.14),rosette:te,crystal:ht},{dentil:k.stone,rosette:k.gold,crystal:k.crystal},s);Re+=_t.tris;const it=[[1,16,[-12,12].flatMap(q=>[-8,-16,-24,-32,-40].map(Ie=>[q,Ie]))],[.85,14.2,[-18,-6,6,18].flatMap(q=>[8,20].map(Ie=>[q,Ie]))]];for(const[q,Ie,rt]of it){const mt=H3(z,q,Ie);for(const[to,ko]of[[mt.stone,k.stone],[mt.gold,k.gold]]){const uo=new t.InstancedMesh(to,ko,rt.length);rt.forEach(([E,V],ee)=>uo.setMatrixAt(ee,new t.Matrix4().makeTranslation(E,0,V))),uo.instanceMatrix.needsUpdate=!0,uo.computeBoundingSphere(),uo.name="in-columns",s.add(uo),Re+=to.attributes.position.count/3*rt.length}for(const[to,ko]of rt)z.blockC(to,ko,q*1.42);await n()}const Wt=z.lamps.length,bt=new Float32Array(Wt*3),Ut=new Float32Array(Wt*3),co=new Float32Array(Wt*3);z.lamps.forEach((q,Ie)=>{bt.set([q[0],q[1],q[2]],Ie*3);const rt=.92+.16*i();Ut.set([q[3]*rt,q[4]*rt,q[5]*rt],Ie*3),co.set([q[6]*(q[7]<.5?zo.starSize/.55:1),q[7],q[8]],Ie*3)});const mo=new t.BufferGeometry;mo.setAttribute("position",new t.BufferAttribute(bt,3)),mo.setAttribute("aColor",new t.BufferAttribute(Ut,3)),mo.setAttribute("aInfo",new t.BufferAttribute(co,3)),mo.computeBoundingSphere();const Tt={uInPx:{value:600},uInGain:{value:zo.starGain},uInModeA:{value:0},uInModeB:{value:0},uInModeMix:{value:1},uInDomeC:{value:new t.Vector2(Mt.cx,Mt.cz)}},on=jn(t,e,{uniforms:Tt,vertexShader:Y3,fragmentShader:X3,transparent:!0,depthWrite:!1,blending:t.AdditiveBlending}),Jt=new t.Points(mo,on);Jt.name="in-lamps",Jt.frustumCulled=!1,s.add(Jt);const vo=new t.HemisphereLight(zo.hemiSky,zo.hemiGround,zo.hemi);s.add(vo);const eo=(q,Ie,rt,mt,to)=>{const ko=new t.PointLight(q,Ie,72,2);return ko.position.set(rt,mt,to),ko.castShadow=!1,s.add(ko),ko},Bt={dome:eo("#ffd9a6",zo.domeLight,0,15.5,-24),west:eo("#ffc684",zo.westLight,-24,12,-25),east:eo("#e8ecef",zo.eastLight,24,12,-25),entrance:eo("#ffd49c",zo.entranceLight,0,11.5,14)},yo=new t.Group;yo.position.set(Pe[0],3.3,Pe[1]),s.add(yo);const Te=new t.LatheGeometry([[0,-.02],[.08,-.04],[.12,-.12],[.3,-.2],[.36,-.36],[.4,-.62],[.5,-.9],[.56,-1],[.5,-1.02],[0,-1]].map(([q,Ie])=>new t.Vector2(q,Ie)),32),Se=new t.Mesh(Te,k.bronze);yo.add(Se);const Ce=new t.Mesh(new t.TorusGeometry(.43,.02,6,32),k.gold);Ce.rotation.x=Math.PI/2,Ce.position.y=-.7,yo.add(Ce);const Ae=new t.PlaneGeometry(.4,.56);Ae.translate(.2,0,0),Ae.rotateX(-Math.PI/2);const we=new t.Group;we.position.set(je[0],1.04,je[1]),we.rotation.x=-.3,s.add(we);const _e=new t.BoxGeometry(.4,.035,.56);for(const q of[-1,1]){const Ie=new t.Mesh(_e,k.paper);Ie.position.set(q*.205,.02,0),we.add(Ie)}const _=new t.Mesh(new t.BoxGeometry(.86,.012,.6),k.velvetW);we.add(_);const J=new t.Group;J.position.set(0,.04,0),we.add(J);const xe=new t.Mesh(Ae,new t.MeshStandardMaterial({color:"#efe8d6",roughness:.9,side:t.DoubleSide}));J.add(xe);const he=new t.Mesh(new t.TorusGeometry(.34,.025,6,40),k.gold);he.rotation.x=Math.PI/2,he.position.set(U[0],.9,U[1]),s.add(he);const We=new t.Mesh(new t.BoxGeometry(.62,.02,.04),k.bronze);We.position.set(U[0],.88,U[1]),s.add(We);const ft=["静谧群星","涟漪","星月漩涡","夜阑"],Qe={time:0,mode:0,fadeT0:-10,bellT0:-100,bellAmp:0,pageT0:-100,pages:0,zone:"inside"},Ct=["「今夜的星星像向日葵一样转。」","「睡莲在穹顶下面也开了。」","「来过，看过，被金色晃了一下眼。」","「替我向《星月夜》问好。」","「在这里弹一首德彪西刚刚好。」","「白地很白，馆里很暖。」"],Nt=[{id:"in-dome",label:"拨动穹顶灯阵",position:[U[0],1.1,U[1]],radius:2.2,use(){return Tt.uInModeA.value=Qe.mode,Qe.mode=(Qe.mode+1)%ft.length,Tt.uInModeB.value=Qe.mode,Tt.uInModeMix.value=0,Qe.fadeT0=Qe.time,`穹顶的满天星换成了「${ft[Qe.mode]}」。`}},{id:"in-bell",label:"敲一下铜钟",position:[Pe[0],1.5,Pe[1]-.6],radius:2.2,use(){return Qe.bellT0=Qe.time,Qe.bellAmp=.32,"铛——铜钟的余音在穹顶下绕了三圈才散。"}},{id:"in-guestbook",label:"翻开留言簿",position:[je[0],1.2,je[1]-.5],radius:2,use(){return Qe.pageT0=Qe.time,Qe.pages++,`留言簿第 ${Qe.pages} 页写着：${Ct[Math.floor(i()*Ct.length)%Ct.length]}`}}],st=(q,Ie)=>o.ownerOf(q,Ie)==="interior"?o.FLOOR_Y:null;let wt=0;s.traverse(q=>{(q.isMesh||q.isPoints)&&wt++});const St={tris:Math.round(Re+4e3),draws:wt,lamps:Wt,lights:5};return{group:s,update(q,Ie,rt){const mt=Number(q)||0;if(Qe.time=mt,rt&&rt.projectionMatrix){let uo=1080;try{uo=e.renderer&&e.renderer.domElement?e.renderer.domElement.height:typeof window<"u"?window.innerHeight*(window.devicePixelRatio||1):1080}catch{uo=1080}Tt.uInPx.value=Math.max(1,uo)*.5*rt.projectionMatrix.elements[5]}Tt.uInModeMix.value=cn((mt-Qe.fadeT0)/2.5);const to=mt-Qe.bellT0;yo.rotation.z=to>=0&&to<20?Qe.bellAmp*Math.exp(-to*.45)*Math.sin(to*3.4):0;const ko=mt-Qe.pageT0;J.rotation.z=ko>=0&&ko<1.4?-Math.PI*Uc(0,1.2,ko):0,he.rotation.z=mt*.05,We.rotation.y=-(Qe.mode+cn((mt-Qe.fadeT0)/2.5)-1)*Math.PI/2},setZone(q){Qe.zone=q},setExploring(){},explore:{heightAt:st,blockers:z.blockers,hazards:[],interactables:Nt},stats:St,lights:Bt,dispose(){x=!0,b&&b.terminate(),Nl(s,r);for(const q of Object.keys(g))g[q].map&&g[q].map.dispose(),g[q].normalMap&&g[q].normalMap.dispose()}}}const Xt=ss.podium,Ql=ss.stairs,Ta=ss.body,Di=ss.portico,i0=ss.footprint,L0=Fl,Vt=L0/2,qn=Object.freeze({x0:Xt.x0-5,x1:Xt.x1+5,z0:Xt.z0-5,z1:61}),Fe=Object.freeze({x0:Ql.x0,x1:Ql.x1,z0:Ql.z0,zA:58,zB:61,z1:Ql.z1,cheek:1.6,yulu:3}),Oa=Object.freeze({x0:-42,x1:42,z0:-2,z1:28,base:Ta.cornice,cornice:Ta.crown}),La=Object.freeze({x0:-36.8,x1:36.8,z0:Ta.z1,z1:45.2,archY:Di.columnH,atticTop:37.5}),Xe=Object.freeze({x0:Ta.x0,x1:Ta.x1,z0:Ta.z0,z1:Ta.z1}),$=Object.freeze({GRANITE:0,MARBLE:1,WALL:2,COLUMN:3,BRONZE:4,TILE:5,TILE_EDGE:6,GOLD:7,ROOF:8,FRIEZE:9,GLOBE:10,YULU:12,PLAQUE:14,COFFER:15,FLUTE:16,SHUYAO:17,EN_BLUE:18,EN_RED:19,EN_GREEN:20,EN_YELLOW:21,BEAM:22,PAVING:23}),ud=(e,t,o)=>t>=e.x0&&t<=e.x1&&o>=e.z0&&o<=e.z1;function pa(e){return e<=Fe.z0?0:e<=Fe.zA?Vt*(e-Fe.z0)/(Fe.zA-Fe.z0):e<=Fe.zB?Vt:e<=Fe.z1?Vt+(L0-Vt)*(e-Fe.zB)/(Fe.z1-Fe.zB):L0}function ty(e){const t=(o,n)=>{const a=Math.round((pa(o)-pa(n))/.15),i=(n-o)/a,s=Math.min(a-1,Math.max(0,Math.floor((e-o)/i)));return pa(o+(s+.5)*i)};return e<=Fe.z0?0:e<Fe.zA?t(Fe.z0,Fe.zA):e<=Fe.zB?Vt:e<Fe.z1?t(Fe.zB,Fe.z1):L0}const Zi=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Hc=e=>Math.hypot(e[0],e[1],e[2]),vl=e=>{const t=Hc(e)||1;return[e[0]/t,e[1]/t,e[2]/t]},Hi=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];class vn{constructor(t,o=!1){this.name=t,this.p=[],this.n=[],this.u=[],this.m=[],this.i=[],this.w=o?[]:null,this.curWin=[1,1,0,3]}get count(){return this.p.length/3}get tris(){return this.i.length/3}v(t,o,n,a,i,s,r,l,u,c){return this.p.push(t,o,n),this.n.push(a,i,s),this.u.push(r,l),this.m.push(u,c),this.w&&this.w.push(this.curWin[0],this.curWin[1],this.curWin[2],this.curWin[3]),this.p.length/3-1}}function oy(e,t){const o=new e.BufferGeometry;return o.setAttribute("position",new e.Float32BufferAttribute(t.p,3)),o.setAttribute("normal",new e.Float32BufferAttribute(t.n,3)),o.setAttribute("uv",new e.Float32BufferAttribute(t.u,2)),o.setAttribute("aMA",new e.Float32BufferAttribute(t.m,2)),t.w&&o.setAttribute("aWin",new e.Float32BufferAttribute(t.w,4)),o.setIndex(new e.BufferAttribute(new Uint32Array(t.i),1)),o.computeBoundingSphere(),o.computeBoundingBox(),o}const b2=(e,t,o,n,a,i)=>Math.abs(a)>.7?[e,o]:Math.abs(n)>Math.abs(i)?[o,t]:[e,t];function Ao(e,t,o,n,a,i){const s=t[0],r=t[1],l=t[2],u=Zi(r,s),c=Zi(l,s),f=Hi(u,c),h=f[0]*o[0]+f[1]*o[1]+f[2]*o[2]<0,m=e.count;for(let d=0;d<4;d++){const p=t[d],v=n?n[d]:b2(p[0],p[1],p[2],o[0],o[1],o[2]);e.v(p[0],p[1],p[2],o[0],o[1],o[2],v[0],v[1],a,i?i[d]:1)}h?e.i.push(m,m+2,m+1,m,m+3,m+2):e.i.push(m,m+1,m+2,m,m+2,m+3)}function Pt(e,t,o,n,a,i,s,r,l={}){if(o<t){const d=t;t=o,o=d}if(a<n){const d=n;n=a,a=d}if(s<i){const d=i;i=s,s=d}const u=l.ao??1,c=l.aoBase??u,f=l.skip||"",h=l.uv||null,m=(d,p,v)=>{if(f.includes(d))return;const g=h?p.map(b=>h(b,d)):null,x=p.map(b=>v[1]===0&&b[1]===n?c:u);Ao(e,p,v,g,r,x)};m("px",[[o,n,i],[o,a,i],[o,a,s],[o,n,s]],[1,0,0]),m("nx",[[t,n,i],[t,a,i],[t,a,s],[t,n,s]],[-1,0,0]),m("py",[[t,a,i],[o,a,i],[o,a,s],[t,a,s]],[0,1,0]),m("ny",[[t,n,i],[o,n,i],[o,n,s],[t,n,s]],[0,-1,0]),m("pz",[[t,n,s],[o,n,s],[o,a,s],[t,a,s]],[0,0,1]),m("nz",[[t,n,i],[o,n,i],[o,a,i],[t,a,i]],[0,0,-1])}const ji=(e,t,o,n,a,i)=>({ox:e,oz:t,tx:o,tz:n,nx:a,nz:i}),ny=e=>e.nx>0?"nx":e.nx<0?"px":e.nz>0?"nz":"pz",Mp=(e,t,o,n)=>[e.ox+e.tx*t+e.nx*n,o,e.oz+e.tz*t+e.nz*n];function ho(e,t,o,n,a,i,s,r,l,u={}){const c=Mp(t,o,a,s),f=Mp(t,n,i,r),h=u.noBack?Object.assign({},u,{skip:(u.skip||"")+" "+ny(t)}):u;Pt(e,c[0],f[0],c[1],f[1],c[2],f[2],l,h)}function hs(e,t,o,n,a,i,s){const r=o.map(([u,c,f])=>Mp(t,u,c,f)),l=[t.tx*n[0]+t.nx*n[2],n[1],t.tz*n[0]+t.nz*n[2]];Ao(e,r,l,s||null,a,i||null)}function oo(e,t,o,n,a,i,s,r={}){const l=t.length,u=o+1,c=e.count,f=[];for(let m=0;m<l;m++)for(let d=0;d<=o;d++){const p=d%o/o*Math.PI*2,v=t[m][0]*(r.radial?r.radial(p,m):1);f.push([n+v*Math.cos(p),a+t[m][1],i+v*Math.sin(p)])}const h=(m,d)=>f[m*u+d];for(let m=0;m<l;m++){const d=Math.min(l-1,m+1),p=Math.max(0,m-1),v=r.mat?r.mat(m):s,g=r.ao?r.ao(m):1;for(let x=0;x<=o;x++){const b=x%o,A=(b+1)%o,y=(b+o-1)%o,w=Zi(h(d,b),h(p,b)),M=Zi(h(m,A),h(m,y));let L=Hi(w,M);Hc(L)<1e-9&&(L=[0,m===l-1?1:-1,0]),L=vl(L);const k=h(m,x);e.v(k[0],k[1],k[2],L[0],L[1],L[2],x/o*Math.PI*2*Math.max(t[m][0],.05),a+t[m][1],v,g)}}for(let m=0;m<l-1;m++)for(let d=0;d<o;d++){const p=c+m*u+d,v=c+(m+1)*u+d;e.i.push(p,v,v+1,p,v+1,p+1)}}function Nn(e,t,o,n,a={}){const i=a.sides||"SNEW";for(let s=0;s<o.length-1;s++){const r=o[s][0],l=o[s][1],u=o[s+1][0],c=o[s+1][1],f=u-r,h=c-l,m=Math.hypot(f,h);if(m<1e-6)continue;const d=h/m,p=-f/m,v=a.mat?a.mat(s):n,g=a.ao?a.ao(s):1,x=[g,g,g,g],b=Math.abs(p)>.9,A=y=>a.vBand!==void 0?y-a.vBand:y;for(const y of i)if(y==="S"||y==="N"){const w=y==="S"?1:-1,M=y==="S"?t.z1:t.z0,L=y==="S"&&a.gapS?[[t.x0-r,t.x0-u,a.gapS[0],a.gapS[0]],[a.gapS[1],a.gapS[1],t.x1+r,t.x1+u]]:[[t.x0-r,t.x0-u,t.x1+r,t.x1+u]];for(const[k,z,G,N]of L){const Z=[[k,l,M+w*r],[G,l,M+w*r],[N,c,M+w*u],[z,c,M+w*u]];Ao(e,Z,[0,p,w*d],Z.map(Y=>[Y[0],b?Y[2]:A(Y[1])]),v,x)}}else{const w=y==="E"?1:-1,M=y==="E"?t.x1:t.x0,L=[[M+w*r,l,t.z0-r],[M+w*r,l,t.z1+r],[M+w*u,c,t.z1+u],[M+w*u,c,t.z0-u]];Ao(e,L,[w*d,p,0],L.map(k=>b?[k[0],k[2]]:[k[2],A(k[1])]),v,x)}}}function Ca(e,t,o,n,a,i,s={}){let r=Zi(o,t);const l=Hc(r);r=[r[0]/l,r[1]/l,r[2]/l];let u=Hi(r,s.up||[0,1,0]);Hc(u)<1e-6&&(u=Hi(r,[1,0,0])),u=vl(u);const c=Hi(u,r),f=s.u0||0,h=s.ao??1,m=[h,h,h,h],d=(g,x,b)=>[t[0]+r[0]*g*l+u[0]*x*n/2+c[0]*b*a/2,t[1]+r[1]*g*l+u[1]*x*n/2+c[1]*b*a/2,t[2]+r[2]*g*l+u[2]*x*n/2+c[2]*b*a/2],p=(g,x,b)=>Ao(e,g.map(A=>d(A[0],A[1],A[2])),x,b,i,m),v=[f,f+l];p([[0,1,-1],[1,1,-1],[1,1,1],[0,1,1]],u,[[v[0],-a/2],[v[1],-a/2],[v[1],a/2],[v[0],a/2]]),p([[0,-1,-1],[1,-1,-1],[1,-1,1],[0,-1,1]],[-u[0],-u[1],-u[2]],[[v[0],-a/2],[v[1],-a/2],[v[1],a/2],[v[0],a/2]]),p([[0,-1,1],[1,-1,1],[1,1,1],[0,1,1]],c,[[v[0],-n/2],[v[1],-n/2],[v[1],n/2],[v[0],n/2]]),s.noBottom||p([[0,-1,-1],[1,-1,-1],[1,1,-1],[0,1,-1]],[-c[0],-c[1],-c[2]],[[v[0],-n/2],[v[1],-n/2],[v[1],n/2],[v[0],n/2]]),s.noEnds||(p([[0,-1,-1],[0,1,-1],[0,1,1],[0,-1,1]],[-r[0],-r[1],-r[2]],null),p([[1,-1,-1],[1,1,-1],[1,1,1],[1,-1,1]],r,null))}function J0(e,t,o,n=0,a=1,i=0){const s=Math.cos(n),r=Math.sin(n);return[s*a,0,r,e,i*a,1,0,t,-r*a,0,s,o]}function sa(e,t,o,n={}){const a=o[0],i=o[1],s=o[2],r=o[4],l=o[5],u=o[6],c=o[8],f=o[9],h=o[10],m=a*(l*h-u*f)-i*(r*h-u*c)+s*(r*f-l*c),d=l*h-u*f,p=-(r*h-u*c),v=r*f-l*c,g=-(i*h-s*f),x=a*h-s*c,b=-(a*f-i*c),A=i*u-s*l,y=-(a*u-s*r),w=a*l-i*r,M=m<0?-1:1,L=e.count,k=t.p,z=t.n,G=t.u,N=t.m,Z=n.mat;for(let se=0;se<t.count;se++){const C=k[3*se],R=k[3*se+1],I=k[3*se+2],ae=a*C+i*R+s*I+o[3],oe=r*C+l*R+u*I+o[7],H=c*C+f*R+h*I+o[11],fe=z[3*se],X=z[3*se+1],O=z[3*se+2];let $e=(d*fe+p*X+v*O)*M,qe=(g*fe+x*X+b*O)*M,ve=(A*fe+y*X+w*O)*M;const Ge=Math.hypot($e,qe,ve)||1;$e/=Ge,qe/=Ge,ve/=Ge;const Pe=n.keepUV?[G[2*se],G[2*se+1]]:b2(ae,oe,H,$e,qe,ve);e.v(ae,oe,H,$e,qe,ve,Pe[0],Pe[1],Z??N[2*se],N[2*se+1]*(n.ao??1))}const Y=t.i;if(m<0)for(let se=0;se<Y.length;se+=3)e.i.push(L+Y[se],L+Y[se+2],L+Y[se+1]);else for(let se=0;se<Y.length;se++)e.i.push(L+Y[se])}const lf=e=>{const t=(e-.5)/.21,o=t*t<1?Math.sqrt(1-t*t):0,n=Math.cos(Math.PI*e);return o-.3*n*n};function a1(e,t,o,n,a,i,s={}){const r=s.pitch||.34,l=s.sag??.12,u=s.lowq?4:6,c=s.h||.12,f=s.sides||"SNEW",h=Math.hypot(o-a,i-n),m=[(i-n)/h,(o-a)/h],d=[];for(let v=0;v<=u;v++){const g=v/u,x=.001;d.push([g,lf(g)*c,(lf(Math.min(1,g+x))-lf(Math.max(0,g-x)))*c/(2*x*r)])}const p=[[[0,.15],$.TILE_EDGE],[[.15,.55,1],$.TILE]];for(const v of f){const g=v==="S"||v==="N",x=v==="S"||v==="E"?1:-1,b=g?(t.x0+t.x1)/2:(t.z0+t.z1)/2,A=g?(t.x1-t.x0)/2:(t.z1-t.z0)/2,y=g?x>0?t.z1:t.z0:x>0?t.x1:t.x0,w=g?[1,0,0]:[0,0,1],M=g?[0,0,x]:[x,0,0],L=Math.ceil((A+o)*2/r)+1,k=-L*r/2,z=(G,N,Z)=>{const Y=o+(a-o)*N,se=n+(i-n)*N-l*Math.sin(Math.PI*N),C=A+Y,R=Math.max(-C,Math.min(C,G));return[(g?b+R:y+x*Y)+M[0]*m[0]*Z,se+m[1]*Z,(g?y+x*Y:b+R)+M[2]*m[0]*Z,R]};for(const[G,N]of p){for(let Z=0;Z<L;Z++){const Y=e.count,se=u+1;for(const C of G)for(let R=0;R<=u;R++){const[,I,ae]=d[R],oe=z(k+(Z+d[R][0])*r,C,I),H=vl([M[0]*m[0]-w[0]*ae,m[1],M[2]*m[0]-w[2]*ae]);e.v(oe[0],oe[1],oe[2],H[0],H[1],H[2],oe[3],C*h,N,1-.25*Math.max(0,-I/c))}for(let C=0;C<G.length-1;C++)for(let R=0;R<u;R++){const I=Y+C*se+R,ae=Y+(C+1)*se+R,oe=e.p,H=I*3,fe=ae*3,X=(I+1)*3,O=Hi([oe[fe]-oe[H],oe[fe+1]-oe[H+1],oe[fe+2]-oe[H+2]],[oe[X]-oe[H],oe[X+1]-oe[H+1],oe[X+2]-oe[H+2]]);O[0]*M[0]*m[0]+O[1]*m[1]+O[2]*M[2]*m[0]>=0?e.i.push(I,ae,ae+1,I,ae+1,I+1):e.i.push(I,ae+1,ae,I,I+1,ae+1)}}if(N===$.TILE&&!s.noDrip)for(let Z=0;Z<L;Z++){const Y=k+(Z+.5)*r;if(Math.abs(Y)>A+o-.1)continue;const se=z(Y,0,c*.55),C=.085,R=e.count,I=[se[0]+M[0]*.03,se[1]-.02,se[2]+M[2]*.03];e.v(I[0],I[1],I[2],M[0],0,M[2],0,0,$.TILE_EDGE,1);for(let ae=0;ae<=8;ae++){const oe=ae/8*Math.PI*2,H=Math.cos(oe)*C,fe=Math.sin(oe)*C;e.v(I[0]+w[0]*H,I[1]+fe,I[2]+w[2]*H,M[0],0,M[2],H,fe,$.TILE_EDGE,.9)}for(let ae=0;ae<8;ae++){const oe=R+1+ae,H=R+2+ae,fe=Hi(Zi([e.p[oe*3],e.p[oe*3+1],e.p[oe*3+2]],I),Zi([e.p[H*3],e.p[H*3+1],e.p[H*3+2]],I));fe[0]*M[0]+fe[2]*M[2]>=0?e.i.push(R,oe,H):e.i.push(R,H,oe)}}}}if(!s.noHips&&f==="SNEW")for(const[v,g]of[[1,1],[-1,1],[1,-1],[-1,-1]]){const x=v>0?t.x1:t.x0,b=g>0?t.z1:t.z0,A=[x+v*o,n+c*1.2,b+g*o],y=[x+v*a,i+c*1.2,b+g*a];Ca(e,A,y,.34,.3,$.TILE_EDGE,{noBottom:!0})}}const ay=`
attribute vec2 aMA;
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
flat varying float vMat;
varying float vAo;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vMat = aMA.x;
  vAo = aMA.y;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,w2=`
uniform vec3 uExBoxMin[6];
uniform vec3 uExBoxMax[6];
uniform float uExSoft;
uniform float uExSpec;
uniform float uExAoK;
float exBox(vec3 ro, vec3 rd, vec3 bmin, vec3 bmax) {
  vec3 inv = 1.0 / rd;
  vec3 t0 = (bmin - ro) * inv;
  vec3 t1 = (bmax - ro) * inv;
  vec3 tmn = min(t0, t1);
  vec3 tmx = max(t0, t1);
  float tn = max(max(tmn.x, tmn.y), tmn.z);
  float tf = min(min(tmx.x, tmx.y), tmx.z);
  if (tn < 0.03 || tf <= tn) return 1.0;
  float pen = (0.05 + 0.03 * tn) * uExSoft;
  return 1.0 - smoothstep(0.0, pen, tf - tn);
}
float exCols(vec3 ro, vec3 rd) {
  if (ro.z > 44.6 || ro.z < 18.0 || abs(ro.x) > 72.0 || ro.y > 25.5 || ro.y < -6.5) return 1.0;
  float hl = max(length(rd.xz), 1e-4);
  vec2 d2 = rd.xz / hl;
  float s = 1.0;
  for (int i = 0; i < 12; i++) {
    vec2 c = vec2(-33.0 + 6.0 * float(i), 43.0);
    vec2 oc = c - ro.xz;
    float tc = dot(oc, d2);
    if (tc > 0.25) {
      float miss = length(oc - d2 * tc);
      float y = ro.y + rd.y * (tc / hl);
      if (y > -0.2 && y < 25.0) {
        float pen = (0.05 + 0.022 * tc) * uExSoft;
        float r = y < 1.6 ? 1.42 : (y > 22.8 ? 1.32 : 1.0);
        s *= smoothstep(r - pen, r + pen, miss);
      }
    }
  }
  return s;
}
float exShadow(vec3 p, vec3 n) {
  vec3 rd = uMsSunDir;
  vec3 ro = p + n * 0.05;
  float s = 1.0;
  for (int i = 0; i < 6; i++) s *= exBox(ro, rd, uExBoxMin[i], uExBoxMax[i]);
  s *= exCols(ro, rd);
  return s;
}
float exRectDist(vec2 p, vec2 c, vec2 hs) {
  vec2 q = abs(p - c) - hs;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
float exStairY(float z) {
  if (z <= 50.0) return 0.0;
  if (z <= 58.0) return -3.0 * (z - 50.0) / 8.0;
  if (z <= 61.0) return -3.0;
  if (z <= 70.0) return -3.0 - 3.0 * (z - 61.0) / 9.0;
  return -6.0;
}
float exFloorY(vec2 q) {
  if (abs(q.x) <= 47.6 && q.y > 50.0 && q.y < 70.0) return exStairY(q.y);
  if (abs(q.x) <= 108.0 && q.y >= -78.0 && q.y <= 50.0) return 0.0;
  if (abs(q.x) <= 113.0 && q.y >= -83.0 && q.y <= 61.0) return -3.0;
  return -6.0;
}
float exAo(vec3 p, vec3 n) {
  float a = 1.0;
  float vert = 1.0 - abs(n.y);
  float h = max(p.y - exFloorY(p.xz), 0.0);
  a *= mix(1.0, 0.58 + 0.42 * smoothstep(0.0, 1.6, h), vert);
  float db = exRectDist(p.xz, vec2(0.0, -18.0), vec2(92.0, 48.0));
  if (n.y > 0.6) {
    if (p.y > -0.5 && p.y < 0.5) a *= 0.62 + 0.38 * smoothstep(0.0, 3.0, db);
    float dp = exRectDist(p.xz, vec2(0.0, -14.0), vec2(108.0, 64.0));
    if (p.y < -0.5 && p.y > -3.5) a *= 0.66 + 0.34 * smoothstep(0.0, 2.5, dp);
  }
  if (abs(p.x) < 37.0 && p.z > 29.9 && p.z < 45.6 && p.y < 25.2 && p.y > -0.2) {
    float open = max(smoothstep(29.5, 47.0, p.z), smoothstep(26.0, 38.0, abs(p.x)));
    a *= mix(0.44, 1.0, open);
    if (n.y < -0.5) a *= 0.82;
  }
  if (vert > 0.5 && db > -0.3 && db < 1.4 && p.y < 29.6 && p.y > 20.0) a *= 1.0 - 0.26 * smoothstep(22.0, 29.5, p.y);
  float dc = exRectDist(p.xz, vec2(0.0, 13.0), vec2(42.0, 15.0));
  if (vert > 0.5 && dc > -0.3 && dc < 1.2 && p.y < 41.0 && p.y > 34.0) a *= 1.0 - 0.22 * smoothstep(36.0, 41.0, p.y);
  if (p.z > 26.4 && p.z < 30.1 && p.y < 9.2) {
    float dx = min(min(abs(p.x + 12.0), abs(p.x)), abs(p.x - 12.0));
    if (dx < 2.8) a *= 0.5 + 0.5 * smoothstep(26.5, 30.0, p.z);
  }
  return mix(1.0, a, uExAoK);
}
`,iy=`
float exSunflower(vec2 q, float R) {
  float r = length(q) / R;
  float a = atan(q.y, q.x + 1e-5);
  float pt = 0.5 + 0.5 * cos(a * 18.0);
  float tip = 0.62 + 0.36 * pow(pt, 0.6);
  float petal = (1.0 - smoothstep(tip - 0.1, tip, r)) * smoothstep(0.30, 0.38, r) * (0.55 + 0.45 * pt);
  float disk = (1.0 - smoothstep(0.33, 0.38, r)) * (0.8 + 0.2 * sin(r * 70.0) * sin(a * 23.0));
  float rim = 1.0 - smoothstep(0.0, 0.05, abs(r - 1.05));
  return max(max(petal * 0.75, disk * 0.9), rim * 0.6);
}
float exLily(vec2 q, float R) {
  float r = length(q) / R;
  float a = atan(q.y, q.x + 1e-5);
  float p1 = pow(abs(cos(a * 4.0)), 3.0);
  float p2 = pow(abs(cos(a * 4.0 + 0.785)), 3.0);
  float outer = (1.0 - smoothstep(0.47 + 0.45 * p1, 0.55 + 0.45 * p1, r)) * 0.55;
  float inner = (1.0 - smoothstep(0.29 + 0.3 * p2, 0.35 + 0.3 * p2, r)) * 0.85;
  float core = 1.0 - smoothstep(0.12, 0.17, r);
  float rim = 1.0 - smoothstep(0.0, 0.05, abs(r - 1.05));
  return max(max(outer, inner), max(core, rim * 0.6));
}
float exFriezeH(vec2 uv, float H) {
  float cell = H * 2.4;
  float idx = floor(uv.x / cell);
  vec2 q = vec2((fract(uv.x / cell) - 0.5) * cell, uv.y - 0.5 * H);
  float border = max(1.0 - smoothstep(0.06 * H, 0.09 * H, uv.y), smoothstep(0.91 * H, 0.94 * H, uv.y)) * 0.7;
  float R = 0.36 * H;
  float dm = length(q);
  float med = mod(idx, 2.0) < 0.5 ? exSunflower(q, R) : exLily(q, R);
  med *= 1.0 - smoothstep(R * 1.1, R * 1.14, dm);
  float xw = uv.x * 6.2831853 / cell * 2.0;
  float y1 = 0.5 * H + 0.2 * H * sin(xw);
  float vine = 1.0 - smoothstep(0.02 * H, 0.05 * H, abs(uv.y - y1));
  float lp = fract(uv.x / cell * 4.0);
  float leaf = 1.0 - smoothstep(0.0, 0.12 * H, length(vec2((lp - 0.5) * cell * 0.25, uv.y - y1 - 0.12 * H * cos(xw))));
  float deco = max(vine * 0.5, leaf * 0.45) * smoothstep(R * 1.15, R * 1.35, dm);
  return clamp(max(max(border, med), deco), 0.0, 1.0);
}
float exYuluH(vec2 uv) {
  float bx = abs(uv.x);
  float frm = smoothstep(2.5, 2.62, bx) * 0.9;
  float cell = 4.2;
  vec2 q = vec2(uv.x, (fract(uv.y / cell) - 0.5) * cell);
  float idx = floor(uv.y / cell);
  float med = mod(idx, 2.0) < 0.5 ? exSunflower(q, 1.45) : exLily(q, 1.45);
  vec2 cq = uv * 0.9 + vec2(0.0, 0.3 * sin(uv.y * 0.7));
  vec2 g = fract(cq) - 0.5;
  float rr = length(g);
  float ang = atan(g.y, g.x + 1e-5);
  float spiral = 0.5 + 0.5 * sin(rr * 28.0 - ang * 2.0);
  float cloud = smoothstep(0.55, 0.8, spiral) * (1.0 - smoothstep(0.32, 0.45, rr)) * 0.55;
  float body = length(q) < 1.7 ? med : cloud;
  return max(frm, body);
}
float exShuyaoH(vec2 uv, float H) {
  float cell = 2.6;
  vec2 q = vec2((fract(uv.x / cell) - 0.5) * cell, uv.y - 0.5 * H);
  float flower = exSunflower(q, 0.32 * H);
  float rib = 1.0 - smoothstep(0.015, 0.04, abs(q.y - 0.12 * H * sin(q.x * 3.0)));
  rib *= smoothstep(0.36 * H, 0.5 * H, abs(q.x)) * (1.0 - smoothstep(cell * 0.4, cell * 0.46, abs(q.x)));
  float post = 1.0 - smoothstep(0.08, 0.11, abs(abs(q.x) - cell * 0.5));
  float border = max(1.0 - smoothstep(0.05, 0.08, uv.y), smoothstep(H - 0.08, H - 0.05, uv.y));
  return max(max(flower * 0.8, rib * 0.5), max(post * 0.7, border * 0.6));
}
float exHeightOf(float kind, vec2 uv, float H) {
  if (kind < 1.5) return msNoise(uv * 6.0) * 0.6 + msNoise(uv * 21.0) * 0.4;
  if (kind < 2.5) return exFriezeH(uv, H);
  if (kind < 3.5) return exYuluH(uv);
  if (kind < 4.5) return exShuyaoH(uv, H);
  return 0.5 + 0.5 * cos(uv.x * 6.2831853 / 0.3);
}
float exJoint(vec2 uv, vec2 sz, float stag, float fw) {
  float row = floor(uv.y / sz.y);
  float u = uv.x + row * stag * sz.x;
  vec2 f = vec2(fract(u / sz.x) * sz.x, fract(uv.y / sz.y) * sz.y);
  vec2 dd = min(f, sz - f);
  float d = min(dd.x, dd.y);
  return 1.0 - smoothstep(0.004, 0.004 + fw, d);
}
vec2 exCellId(vec2 uv, vec2 sz, float stag) {
  float row = floor(uv.y / sz.y);
  return vec2(floor((uv.x + row * stag * sz.x) / sz.x), row);
}
vec3 exCofferCol(vec2 uv) {
  vec2 q = (fract(uv / 3.0) - 0.5) * 3.0;
  float d = max(abs(q.x), abs(q.y));
  vec3 lapis = vec3(0.045, 0.085, 0.20);
  vec3 green = vec3(0.07, 0.24, 0.17);
  vec3 gold = vec3(0.80, 0.60, 0.27);
  vec3 col = mix(lapis, green, smoothstep(1.05, 1.1, d));
  col = mix(col, gold, 1.0 - smoothstep(0.012, 0.03, abs(d - 1.02)));
  col = mix(col, gold, 1.0 - smoothstep(0.012, 0.03, abs(d - 1.3)));
  float f = exSunflower(q, 0.75);
  col = mix(col, gold, smoothstep(0.25, 0.45, f));
  vec2 cq = abs(q) - vec2(0.88);
  float st = length(cq) * (1.0 + 0.35 * cos(atan(cq.y, cq.x + 1e-5) * 5.0));
  col = mix(col, gold * 0.92, 1.0 - smoothstep(0.08, 0.12, st));
  return col;
}
vec3 exBeamCol(vec2 uv) {
  float x = (fract(uv.x / 6.0) - 0.5) * 6.0;
  float ax = abs(x);
  vec3 blue = vec3(0.06, 0.13, 0.30);
  vec3 green = vec3(0.07, 0.25, 0.17);
  vec3 gold = vec3(0.80, 0.60, 0.27);
  vec3 red = vec3(0.34, 0.08, 0.05);
  vec3 col = ax < 1.4 ? blue : (ax < 2.4 ? green : blue);
  float bag = abs(length(vec2(x * 0.7, uv.y * 2.2 + 0.4)) - 0.9);
  col = mix(col, gold, 1.0 - smoothstep(0.02, 0.05, bag));
  col = mix(col, gold, 1.0 - smoothstep(0.03, 0.06, abs(ax - 2.9)));
  col = mix(col, gold, 1.0 - smoothstep(0.02, 0.04, abs(ax - 2.4)));
  col = mix(col, red, 1.0 - smoothstep(0.08, 0.12, abs(ax - 2.65)));
  return col;
}
`,sy=`
uniform sampler2D uExText;
uniform float uExLamp;
uniform float uExGlint;
uniform float uExWeather;
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
flat varying float vMat;
varying float vAo;
${w2}
${iy}
void main() {
  vec3 nG = normalize(vN);
  if (!gl_FrontFacing) nG = -nG;
  float idf = vMat + 0.001;
  float id = floor(idf);
  float bandH = max(fract(idf) * 10.0, 0.3);
  vec2 uv = vUv;
  float fp = length(vW - cameraPosition) * 0.0011;
  float jv = 1.0 - smoothstep(0.02, 0.09, fp);
  float dv = 1.0 - smoothstep(0.05, 0.3, fp);
  float fw = max(0.008, fp);
  float vert = 1.0 - abs(nG.y);
  vec3 alb = vec3(0.6);
  float metal = 0.0;
  float gloss = 0.1;
  float cav = 1.0;
  float kind = 0.0;
  float amp = 0.0;
  float stone = 1.0;
  vec3 emit = vec3(0.0);
  float n1 = msNoise(uv * 1.7 + id * 7.0);
  float n2 = msNoise(uv * 9.0 + 3.0);
  if (id < 0.5) {
    float sp = msNoise(uv * 60.0);
    alb = vec3(0.50, 0.47, 0.44) * (0.88 + 0.2 * n1);
    alb *= mix(1.0, sp > 0.72 ? 0.62 : (sp < 0.2 ? 1.12 : 1.0), dv);
    alb *= 0.93 + 0.12 * msHash12(exCellId(uv, vec2(1.8, 0.75), 0.5));
    float j = exJoint(uv, vec2(1.8, 0.75), 0.5, fw) * jv;
    alb *= 1.0 - 0.45 * j; cav *= 1.0 - 0.3 * j;
    kind = 1.0; amp = 0.004; gloss = 0.15;
  } else if (id < 1.5 || (id > 11.5 && id < 12.5) || (id > 16.5 && id < 17.5)) {
    float vv = abs(sin((uv.x * 0.7 + uv.y * 0.4 + msFbm(uv * 0.6) * 5.0) * 2.2));
    alb = vec3(0.735, 0.725, 0.695) * (0.95 + 0.07 * n1);
    alb *= 1.0 - (1.0 - smoothstep(0.0, 0.06, vv)) * 0.07 * dv;
    alb = mix(alb, alb * vec3(0.97, 0.95, 0.90), n2 * 0.5);
    kind = 1.0; amp = 0.002; gloss = 0.24;
    if (id > 11.5 && id < 12.5) { kind = 3.0; amp = 0.05; }
    if (id > 16.5) { kind = 4.0; amp = 0.045; }
  } else if (id < 2.5 || (id > 8.5 && id < 9.5)) {
    alb = vec3(0.64, 0.59, 0.51) * (0.94 + 0.09 * n1);
    vec2 cs = vec2(1.5, 0.62);
    if (vert > 0.5 && id < 2.5) {
      alb *= 0.95 + 0.08 * msHash12(exCellId(uv, cs, 0.5));
      float j = exJoint(uv, cs, 0.5, fw) * jv;
      alb *= 1.0 - 0.22 * j; cav *= 1.0 - 0.2 * j;
    }
    kind = 1.0; amp = 0.003; gloss = 0.1;
    if (id > 8.5) { alb *= 1.05; kind = 2.0; amp = 0.07; }
  } else if (id < 3.5 || (id > 15.5 && id < 16.5)) {
    alb = vec3(0.70, 0.67, 0.60) * (0.95 + 0.07 * n1);
    float vv = abs(sin((uv.y * 0.35 + msFbm(uv * vec2(0.8, 0.25)) * 4.0) * 2.0));
    alb *= 1.0 - (1.0 - smoothstep(0.0, 0.05, vv)) * 0.06 * dv;
    float drum = 1.0 - smoothstep(0.004, 0.004 + fw, abs(fract(uv.y / 2.3 + 0.5) - 0.5) * 2.3);
    if (id < 3.5) { alb *= 1.0 - 0.25 * drum * jv; cav *= 1.0 - 0.2 * drum * jv; }
    gloss = 0.2;
    if (id > 15.5 && vert > 0.7) { kind = 5.0; amp = 0.03; }
  } else if (id < 4.5) {
    float pat = smoothstep(0.5, 0.85, msFbm(uv * 1.3) + (1.0 - vAo) * 0.7);
    alb = mix(vec3(0.30, 0.19, 0.10), vec3(0.20, 0.33, 0.28), pat * 0.75);
    metal = 1.0 - pat * 0.8; gloss = mix(0.6, 0.12, pat);
    kind = 1.0; amp = 0.0015; stone = 0.0;
  } else if (id < 5.5) {
    vec2 tid = vec2(floor(uv.x / 0.34), floor(uv.y / 0.45));
    float hh = msHash12(tid);
    alb = mix(vec3(0.70, 0.50, 0.12), vec3(0.78, 0.60, 0.17), hh) * (0.88 + 0.16 * msHash12(tid + 7.3));
    float cy = fract(uv.y / 0.45);
    alb *= mix(0.78, 1.0, smoothstep(0.0, 0.18, cy));
    alb *= mix(1.0, 0.8, smoothstep(0.6, 0.95, msNoise(uv * vec2(0.6, 2.0))) * uExWeather);
    gloss = 0.82; stone = 0.0;
  } else if (id < 6.5) {
    float hh = msHash12(floor(uv * vec2(1.0 / 0.34, 2.0)));
    alb = mix(vec3(0.11, 0.30, 0.17), vec3(0.15, 0.36, 0.20), hh);
    gloss = 0.82; stone = 0.0;
  } else if (id < 7.5) {
    alb = vec3(0.98, 0.75, 0.36) * (0.92 + 0.1 * n2);
    metal = 1.0; gloss = 0.74; kind = 1.0; amp = 0.0012; stone = 0.0;
  } else if (id < 8.5) {
    alb = vec3(0.34, 0.335, 0.32) * (0.9 + 0.15 * n1);
    float j = exJoint(uv, vec2(1.2, 1.2), 0.0, fw) * jv;
    alb *= 1.0 - 0.3 * j;
    kind = 1.0; amp = 0.003; gloss = 0.05;
  } else if (id < 10.5) {
    alb = vec3(0.86, 0.85, 0.82);
    gloss = 0.6; stone = 0.0;
    float fr = 1.0 - abs(dot(nG, normalize(cameraPosition - vW)));
    emit = uExLamp * vec3(1.0, 0.86, 0.62) * (0.35 + 0.35 * (1.0 - fr));
  } else if (id < 14.5) {
    vec2 p = uv;
    float bx = min(p.x, 1.0 - p.x) * 17.0;
    float by = min(p.y, 1.0 - p.y) * 2.6;
    float b = min(bx, by);
    float txt = texture2D(uExText, p).r;
    float frm = max(1.0 - smoothstep(0.16, 0.2, b), 1.0 - smoothstep(0.02, 0.04, abs(b - 0.3)));
    float g = max(frm, txt);
    alb = mix(vec3(0.04, 0.07, 0.17), vec3(0.98, 0.75, 0.36), g);
    metal = g; gloss = mix(0.5, 0.72, g); stone = 0.0;
  } else if (id < 15.5) {
    alb = exCofferCol(uv) * (0.94 + 0.08 * n1);
    gloss = 0.22; stone = 0.0;
  } else if (id < 21.5) {
    alb = id < 18.5 ? vec3(0.05, 0.12, 0.36) : (id < 19.5 ? vec3(0.55, 0.13, 0.06) : (id < 20.5 ? vec3(0.07, 0.33, 0.18) : vec3(0.85, 0.62, 0.10)));
    gloss = 0.9; stone = 0.0;
  } else if (id < 22.5) {
    alb = exBeamCol(uv) * (0.92 + 0.1 * n1);
    gloss = 0.2; stone = 0.0;
  } else {
    alb = vec3(0.60, 0.58, 0.55) * (0.93 + 0.1 * n1);
    alb *= 0.94 + 0.1 * msHash12(exCellId(uv, vec2(1.6, 1.6), 0.0));
    float j = exJoint(uv, vec2(1.6, 1.6), 0.0, fw) * jv;
    alb *= 1.0 - 0.35 * j; cav *= 1.0 - 0.25 * j;
    kind = 1.0; amp = 0.002; gloss = 0.3;
  }
  // weathering on stone: vertical streaks, slight dust at the foot
  if (stone > 0.5 && vert > 0.5) {
    float st = msNoise(vec2(uv.x * 3.1, uv.y * 0.12));
    alb *= 1.0 - 0.08 * smoothstep(0.5, 0.9, st) * uExWeather;
    float hb = vW.y - exFloorY(vW.xz);
    alb *= mix(0.9, 1.0, smoothstep(0.0, 0.9, hb) * 0.5 + 0.5 * (1.0 - uExWeather) + 0.5 * smoothstep(0.0, 0.9, hb) * uExWeather);
  }
  // relief / detail normal
  vec3 nB = nG;
  if (kind > 0.5 && amp > 0.0) {
    vec3 tU = abs(nG.y) > 0.7 ? vec3(1.0, 0.0, 0.0) : (abs(nG.x) > abs(nG.z) ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0));
    vec3 tV = abs(nG.y) > 0.7 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0);
    float e = kind < 1.5 ? 0.01 : 0.012;
    float h0 = exHeightOf(kind, uv, bandH);
    float hx = exHeightOf(kind, uv + vec2(e, 0.0), bandH);
    float hy = exHeightOf(kind, uv + vec2(0.0, e), bandH);
    vec2 gr = vec2(hx - h0, hy - h0) / e;
    float k = amp * (kind < 1.5 ? dv : mix(0.35, 1.0, dv));
    nB = normalize(nG - k * (gr.x * tU + gr.y * tV));
    if (kind > 1.5 && kind < 4.5) cav *= 0.62 + 0.38 * h0;
  }
  // lighting
  vec3 V = normalize(cameraPosition - vW);
  float ndl = max(dot(nB, uMsSunDir), 0.0);
  float sh = dot(nG, uMsSunDir) > 0.0 ? exShadow(vW, nG) : 0.0;
  float ao = clamp(exAo(vW, nG) * vAo * cav, 0.0, 1.0);
  vec3 col = msLight(alb * (1.0 - metal), nB, sh, ao);
  if (id > 0.5 && id < 1.5) col += alb * uMsSunColor * 0.035 * pow(max(dot(nB, uMsSunDir) * 0.5 + 0.5, 0.0), 2.0) * (0.4 + 0.6 * sh);
  vec3 Hh = normalize(uMsSunDir + V);
  float shin = mix(8.0, 900.0, gloss * gloss);
  float spec = pow(max(dot(nB, Hh), 0.0), shin) * (shin + 8.0) / 25.0 * ndl * sh;
  vec3 F0 = mix(vec3(0.04), alb, metal);
  float fv = pow(1.0 - max(dot(nB, V), 0.0), 5.0);
  vec3 F = F0 + (1.0 - F0) * fv * gloss;
  col += min(uMsSunColor * spec * F * uExSpec, vec3(1.1));
  vec3 R = reflect(-V, nB);
  vec3 env = msSky(R) * mix(0.5, 1.0, ao);
  col += env * F * (gloss * 0.9 + 0.1 * metal) * mix(0.6, 1.0, metal);
  if (metal > 0.5 && uExGlint > 0.0) col += alb * uExGlint * 0.6 * pow(max(dot(R, uMsSunDir), 0.0), 6.0);
  col += emit;
  col = msSafe(msFog(col, vW));
  gl_FragColor = vec4(col, 1.0);
  ${sn}
}
`,ry=`
attribute vec2 aMA;
attribute vec4 aWin;
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vWin;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vWin = aWin;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ly=`
uniform float uExGlassRefl;
uniform float uExRoomLight;
uniform float uExLamp;
varying vec3 vW;
varying vec3 vN;
varying vec2 vUv;
varying vec4 vWin;
${w2}
void main() {
  vec3 n = normalize(vN);
  vec3 V = normalize(cameraPosition - vW);
  vec3 tU = abs(n.x) > abs(n.z) ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
  vec3 tV = vec3(0.0, 1.0, 0.0);
  float w = max(vWin.x, 0.5);
  float h = max(vWin.y, 0.5);
  float seed = vWin.z;
  float D = max(vWin.w, 1.0);
  vec2 q = vUv;
  vec3 dir = -V;
  vec3 dl = vec3(dot(dir, tU), dot(dir, tV), max(dot(dir, -n), 0.03));
  float ux = dl.x > 0.0 ? (w + 0.8 - q.x) / max(dl.x, 1e-4) : (-0.8 - q.x) / min(dl.x, -1e-4);
  float vy = dl.y > 0.0 ? (h + 0.8 - q.y) / max(dl.y, 1e-4) : (-1.0 - q.y) / min(dl.y, -1e-4);
  float tz = D / dl.z;
  float t = min(min(ux, vy), tz);
  vec3 hp = vec3(q, 0.0) + dl * t;
  vec3 room;
  if (t >= tz - 1e-4) {
    room = vec3(0.50, 0.44, 0.36);
    vec2 pc = hp.xy - vec2(w * 0.5, h * 0.45);
    float fr = max(abs(pc.x) / (w * 0.32), abs(pc.y) / (h * 0.22));
    room = mix(room, vec3(0.62, 0.47, 0.24), 1.0 - smoothstep(0.92, 1.0, fr));
    room = mix(room, vec3(0.20, 0.17, 0.14) + 0.1 * vec3(msNoise(hp.xy * 3.0 + seed)), 1.0 - smoothstep(0.78, 0.84, fr));
    room *= mix(1.0, 0.72, 1.0 - smoothstep(-0.25, -0.2, hp.y));
  } else if (t >= vy - 1e-4) {
    if (dl.y < 0.0) {
      room = vec3(0.26, 0.14, 0.08) * (0.85 + 0.3 * step(0.5, fract(hp.x * 2.5)));
    } else {
      room = vec3(0.62, 0.59, 0.52);
      room += uExLamp * vec3(1.0, 0.8, 0.5) * 0.9 * exp(-length(vec2(hp.x - w * 0.5, hp.z - D * 0.5)) * 1.6);
    }
  } else {
    room = vec3(0.47, 0.41, 0.33);
  }
  room *= mix(1.25, 0.55, clamp(hp.z / D, 0.0, 1.0));
  room *= uExRoomLight * (0.85 + 0.3 * fract(seed * 7.13));
  float tc = 0.3 / dl.z;
  vec2 cp = q + dl.xy * tc;
  float cw = w * (0.17 + 0.06 * fract(seed * 3.7));
  float curtain = (cp.x < cw || cp.x > w - cw || cp.y > h - 0.32) && cp.y < h + 0.6 ? 1.0 : 0.0;
  float fold = 0.55 + 0.45 * sin(cp.x * 38.0 + seed * 3.0);
  vec3 drape = vec3(0.55, 0.44, 0.27) * fold * uExRoomLight * 1.5;
  room = mix(room, drape, curtain);
  room = mix(room, vec3(0.6, 0.58, 0.54) * uExRoomLight * 1.3, 0.3 * (1.0 - curtain));
  vec2 pid = floor(vec2(q.x / (w / 3.0), q.y / (h / 4.0)));
  float hsh = msHash12(pid + seed * 13.0);
  vec3 nW = normalize(n + (hsh - 0.5) * 0.014 * tU + (fract(hsh * 7.0) - 0.5) * 0.01 * tV);
  vec3 R = reflect(-V, nW);
  vec3 env = msSky(R);
  float cosv = max(dot(n, V), 0.0);
  float F = 0.05 + 0.95 * pow(1.0 - cosv, 5.0);
  vec3 tint = vec3(0.46, 0.53, 0.55);
  float edge = min(min(q.x, w - q.x), min(q.y, h - q.y));
  float ea = 0.72 + 0.28 * smoothstep(0.0, 0.35, edge);
  vec3 col = room * (1.0 - F) * tint + env * (F + 0.1) * uExGlassRefl * ea;
  float sh = exShadow(vW, n);
  vec3 Hh = normalize(uMsSunDir + V);
  col += min(uMsSunColor * pow(max(dot(nW, Hh), 0.0), 900.0) * 3.0 * sh * uExSpec, vec3(1.4));
  col *= ea;
  col = msSafe(msFog(col, vW));
  gl_FragColor = vec4(col, 1.0);
  ${sn}
}
`,cy=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,uy=`
uniform vec4 uExRectA;
uniform vec4 uExRectS;
uniform vec4 uExRectF;
uniform float uExAoK;
varying vec3 vW;
float exRD(vec2 p, vec4 r) {
  vec2 c = (r.xy + r.zw) * 0.5;
  vec2 hs = (r.zw - r.xy) * 0.5;
  vec2 q = abs(p - c) - hs;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
void main() {
  vec2 p = vW.xz;
  float d = max(min(exRD(p, uExRectA), exRD(p, uExRectS)), 0.0);
  float occ = 0.30 * exp(-d / 2.0) + 0.10 * exp(-d / 4.0);
  float e = -exRD(p, uExRectF);
  occ *= smoothstep(0.0, 3.0, e) * uExAoK;
  float f = clamp(1.0 - occ, 0.0, 1.0);
  gl_FragColor = vec4(msSafe(vec3(f)), 1.0);
  ${sn}
}
`;function fd(e){return{prof:[[.55,e],[.55,e+.3],[.45,e+.3],[.45,e+.55],[.4,e+.62],[.22,e+.72],[.08,e+.8],[0,e+.8],[0,e+2],[.08,e+2],[.22,e+2.08],[.4,e+2.18],[.45,e+2.25],[.45,e+2.75],[.55,e+2.75],[.55,e+3],[-1.2,e+3]],mat:a=>a<=1?$.GRANITE:a===7?$.SHUYAO+.12:$.MARBLE,ao:a=>a===6||a===7?.82:a===13?.7:1,vBand:e+.8}}function fy(e){const t=fd(Vt),o=fd(L0),n={x0:Xt.x0,x1:Xt.x1,z0:Xt.z0,z1:Xt.z1};Nn(e.near,n,t.prof,$.MARBLE,{sides:"S",gapS:[Fe.x0,Fe.x1],mat:t.mat,ao:t.ao,vBand:t.vBand}),Nn(e.far,n,t.prof,$.MARBLE,{sides:"NEW",mat:t.mat,ao:t.ao,vBand:t.vBand});const a=Fe.x1+Fe.cheek;Nn(e.near,qn,o.prof,$.MARBLE,{sides:"S",gapS:[-a,a],mat:o.mat,ao:o.ao,vBand:o.vBand}),Nn(e.far,qn,o.prof,$.MARBLE,{sides:"NEW",mat:o.mat,ao:o.ao,vBand:o.vBand});const i=1.2,s=(L,k,z,G,N,Z,Y)=>Ao(L,[[k,Z,G],[z,Z,G],[z,Z,N],[k,Z,N]],[0,1,0],null,Y,null),r=Xt.x0+i,l=Xt.x1-i,u=Xt.z0+i,c=Xt.z1-i;s(e.far,r,l,u,Xe.z0,0,$.PAVING),s(e.far,r,Xe.x0,Xe.z0,Xe.z1,0,$.PAVING),s(e.far,Xe.x1,l,Xe.z0,Xe.z1,0,$.PAVING),s(e.far,r,-60,Xe.z1,c,0,$.PAVING),s(e.far,60,l,Xe.z1,c,0,$.PAVING),s(e.near,-60,-3,Xe.z1,c,0,$.PAVING),s(e.near,3,60,Xe.z1,c,0,$.PAVING),s(e.near,-3,3,Xe.z1,c,0,$.MARBLE),s(e.near,Fe.x0,-3,c,Xt.z1,0,$.PAVING),s(e.near,3,Fe.x1,c,Xt.z1,0,$.PAVING),s(e.near,-3,3,c,Xt.z1,0,$.MARBLE);for(const L of Oo.xs)s(e.near,L-Oo.w/2-.4,L+Oo.w/2+.4,Oo.split,Xe.z1,0,$.MARBLE);const f=qn.x0+i,h=qn.x1-i,m=qn.z0+i,d=qn.z1-i;s(e.far,f,h,m,Xt.z0,Vt,$.PAVING),s(e.far,f,Xt.x0,Xt.z0,Xt.z1,Vt,$.PAVING),s(e.far,Xt.x1,h,Xt.z0,Xt.z1,Vt,$.PAVING),s(e.far,f,-a,Xt.z1,d,Vt,$.PAVING),s(e.far,a,h,Xt.z1,d,Vt,$.PAVING);const p=.35,v=.35,g=Xt.x1-p,x=Xt.z0+p,b=Xt.z1-p,A=qn.x1-v,y=qn.z0+v,w=qn.z1-v,M=Fe.x1+Fe.cheek/2;for(const L of[-1,1])Li(e,e.near,[L*g,0,b],[L*(M+.6),0,b],{spout:[0,0,1],spoutY:-.5,spoutD:Xt.z1}),Li(e,e.far,[L*g,0,x],[L*g,0,b],{spout:[L,0,0],spoutY:-.5,spoutD:L*Xt.x1,skipEnd:!0}),Li(e,e.near,[L*A,Vt,w],[L*(M+.6),Vt,w],{spout:[0,0,1],spoutY:Vt-.5,spoutD:qn.z1}),Li(e,e.far,[L*A,Vt,y],[L*A,Vt,w],{spout:[L,0,0],spoutY:Vt-.5,spoutD:L*qn.x1,skipEnd:!0});Li(e,e.far,[-g,0,x],[g,0,x],{spout:[0,0,-1],spoutY:-.5,spoutD:Xt.z0,skipStart:!0,skipEnd:!0}),Li(e,e.far,[-A,Vt,y],[A,Vt,y],{spout:[0,0,-1],spoutY:Vt-.5,spoutD:qn.z0,skipStart:!0,skipEnd:!0})}let Ii=null;function i1(e){if(Ii&&Ii.lowq===e)return Ii;const t=new vn("post");Pt(t,-.16,.16,0,.12,-.16,.16,$.MARBLE,{skip:"ny",aoBase:.7}),Pt(t,-.12,.12,.12,1.22,-.12,.12,$.MARBLE,{skip:"ny py",aoBase:.8}),oo(t,[[.15,1.22],[.15,1.3],[.115,1.33],[.14,1.4],[.165,1.5],[.15,1.6],[.11,1.68],[.05,1.74],[0,1.76]],e?6:8,0,0,0,$.MARBLE,{radial:(r,l)=>l>=3&&l<=6?1+.08*Math.cos(8*r):1});const o=new vn("panel");if(Pt(o,0,2,0,.12,-.14,.14,$.MARBLE,{skip:"ny px nx",aoBase:.7}),Pt(o,0,2,.12,.62,-.07,.07,$.SHUYAO+.05,{skip:"ny px nx",aoBase:.8}),Pt(o,0,2,.62,.7,-.095,.095,$.MARBLE,{skip:"px nx"}),e)Pt(o,.2,1.8,.7,.99,-.04,.04,$.MARBLE,{skip:"px nx"});else for(const r of[.67,1.33])oo(o,[[.05,.7],[.07,.74],[.09,.8],[.07,.86],[.045,.9],[.06,.95],[.085,.99]],6,r,0,0,$.MARBLE,{ao:l=>l<2?.8:1});Pt(o,0,2,.99,1.09,-.075,.075,$.MARBLE,{skip:"px nx"});const n=new vn("spout");Ca(n,[0,0,0],[0,-.06,.85],.24,.24,$.MARBLE,{ao:.9}),oo(n,[[0,-.17],[.11,-.13],[.16,-.04],[.15,.05],[.1,.12],[0,.15]],8,0,0,.92,$.MARBLE);const a=new vn("lamp");Pt(a,-.75,.75,0,.4,-.75,.75,$.GRANITE,{skip:"ny",aoBase:.6}),Pt(a,-.55,.55,.4,2,-.55,.55,$.SHUYAO+.16,{skip:"ny",aoBase:.8}),Pt(a,-.68,.68,2,2.2,-.68,.68,$.MARBLE,{}),oo(a,[[.36,2.2],[.36,2.4],[.3,2.45],[.28,7.1],[.28,7.1],[.33,7.15],[.36,7.3],[.3,7.4],[.22,7.6]],e?16:32,0,0,0,$.MARBLE,{radial:(r,l)=>l>=2&&l<=4?1+.06*Math.cos(16*r):1,mat:r=>r>=4?$.GOLD:$.MARBLE});const i=e?8:12,s=r=>{const l=[];for(let u=0;u<=7;u++){const c=-Math.PI/2+u/7*Math.PI;l.push([Math.cos(c)*r,Math.sin(c)*r])}return l[0][0]=0,l[7][0]=0,l};for(let r=0;r<8;r++){const l=r/8*Math.PI*2,u=Math.cos(l)*.95,c=Math.sin(l)*.95;Ca(a,[Math.cos(l)*.2,7.5,Math.sin(l)*.2],[u,7.62,c],.07,.07,$.GOLD,{noEnds:!0}),oo(a,[[.09,7.6],[.07,7.66]],6,u,0,c,$.GOLD),oo(a,s(.26),i,u,7.92,c,$.GLOBE)}return oo(a,[[.12,7.6],[.1,8.2],[.16,8.25]],8,0,0,0,$.GOLD),oo(a,s(.36),i+4,0,8.62,0,$.GLOBE),oo(a,[[.08,8.96],[.05,9.1],[0,9.3]],8,0,0,0,$.GOLD),Ii={lowq:e,post:t,panel:o,spout:n,lamp:a},Ii}function Li(e,t,o,n,a={}){const i=i1(e.lowq),s=n[0]-o[0],r=n[2]-o[2],l=Math.hypot(s,r);if(l<.5)return;const u=Math.max(1,Math.round(l/2.25)),c=l/u,f=(n[1]-o[1])/l,h=Math.atan2(-r,s),m=s/l,d=r/l;for(let v=0;v<=u;v++){if(v===0&&a.skipStart||v===u&&a.skipEnd)continue;const g=v*c,x=o[0]+m*g,b=o[2]+d*g,A=o[1]+f*g;if(sa(t,i.post,J0(x,A-(f?.1:0),b,h)),a.spout){const y=a.spout[0],w=a.spout[2],M=y?a.spoutD+y*.45:x,L=w?a.spoutD+w*.45:b,k=w>0?0:w<0?Math.PI:y>0?Math.PI/2:-Math.PI/2;sa(t,i.spout,J0(M,a.spoutY,L,k))}}for(let v=0;v<u;v++){const g=v*c+.12,x=c-.24;sa(t,i.panel,J0(o[0]+m*g,o[1]+f*g,o[2]+d*g,h,x/2,f))}const p=Math.max(o[1],n[1])+1.1;e.blockers.push({type:"box",min:[Math.min(o[0],n[0])-.22,Math.min(o[2],n[2])-.22],max:[Math.max(o[0],n[0])+.22,Math.max(o[2],n[2])+.22],top:p})}function py(e){const t=e.near,o=.15,n=Fe.yulu,a=(s,r)=>{const l=Math.round((pa(s)-pa(r))/o),u=(r-s)/l;for(let p=0;p<l;p++){const v=s+p*u,g=v+u,x=pa(v+u*.5);for(const[b,A]of[[Fe.x0,-n],[n,Fe.x1]])Pt(t,b,A,x-o-.05,x,v,g+.03,$.MARBLE,{skip:"ny nz px nx",ao:1}),Pt(t,b,A,x-.03,x+.012,g,g+.07,$.MARBLE,{skip:"ny nz px nx",ao:.92})}const c=pa(s)+.12,f=pa(r)+.12,h=Math.hypot(r-s,c-f),m=vl([0,r-s,c-f]),d=[[-n,0],[n,0],[n,h],[-n,h]];Ao(t,[[-n,c,s],[n,c,s],[n,f,r],[-n,f,r]],m,d,$.YULU,null);for(const p of[-1,1])Ao(t,[[p*n,c,s],[p*n,f,r],[p*n,f-.5,r],[p*n,c-.5,s]],[p,0,0],null,$.MARBLE,[1,1,.75,.75])};a(Fe.z0,Fe.zA),a(Fe.zB,Fe.z1),Pt(t,Fe.x0-Fe.cheek,-n,Vt-.3,Vt,Fe.zA,Fe.zB,$.PAVING,{skip:"ny nz px nx"}),Pt(t,n,Fe.x1+Fe.cheek,Vt-.3,Vt,Fe.zA,Fe.zB,$.PAVING,{skip:"ny nz px nx"}),Ao(t,[[-n,Vt+.06,Fe.zA],[n,Vt+.06,Fe.zA],[n,Vt+.06,Fe.zB],[-n,Vt+.06,Fe.zB]],[0,1,0],[[-n,1.4],[n,1.4],[n,4.4],[-n,4.4]],$.YULU,null),i1(e.lowq);const i=new vn("drum");oo(i,[[0,-.2],[.5,-.2],[.58,-.12],[.6,0],[.58,.12],[.5,.2],[0,.2]],e.lowq?12:20,0,0,0,$.MARBLE,{ao:s=>s===0||s===6?.9:1}),Pt(i,.45,.75,-.25,.25,-.7,.7,$.MARBLE,{skip:"px"});for(const s of[-1,1]){const r=s>0?Fe.x1:Fe.x0-Fe.cheek,l=s>0?Fe.x1+Fe.cheek:Fe.x0,u=(r+l)/2;for(const[c,f,h]of[[Fe.z0,Fe.zA,Vt],[Fe.zB,Fe.z1,L0]]){const m=pa(c)+.15,d=pa(f)+.15;Ao(t,[[r,m,c],[l,m,c],[l,d,f],[r,d,f]],vl([0,f-c,m-d]),null,$.MARBLE,null);for(const p of[r,l])Ao(t,[[p,h,c],[p,h,f],[p,d,f],[p,m,c]],[p===r?-1:1,0,0],null,$.GRANITE,[.7,.7,1,1]);Ao(t,[[r,h,f],[l,h,f],[l,d,f],[r,d,f]],[0,0,1],null,$.MARBLE,[.7,.7,1,1]),Li(e,t,[u,m,c+.2],[u,d,f-1.3],{skipEnd:!0}),sa(t,i,[0,1,0,u,-1,0,0,d+.75,0,0,1,f-.75]),e.blockers.push({type:"box",min:[r,c],max:[l,f],top:m+1.1})}}}function dy(e){const t=i1(e.lowq),o=[];for(const n of[-1,1]){for(const a of[46,58,70,82])o.push([n*a,0,40]);for(const a of[54,68,82,96])o.push([n*a,Vt,55.5])}for(const[n,a,i]of o)sa(e.pick(n,i),t.lamp,J0(n,a,i,0)),e.blockers.push({type:"circle",center:[n,i],radius:.95,top:a+2.2});e.lampSpots=o}function hy(e){const t=e.near,o=e.lowq?8:16;for(const n of[-1,1]){const a=n*55,i=66,s=L0;Pt(t,a-1.8,a+1.8,s,s+.45,i-1.8,i+1.8,$.GRANITE,{skip:"ny",aoBase:.65}),Pt(t,a-1.25,a+1.25,s+.45,s+2.1,i-1.25,i+1.25,$.SHUYAO+.15,{skip:"ny",aoBase:.8}),Pt(t,a-1.4,a+1.4,s+2.1,s+2.35,i-1.4,i+1.4,$.MARBLE,{}),oo(t,[[.62,2.35],[.62,2.55],[.56,2.65],[.55,6.6],[.55,6.6],[.58,6.7],[.58,7],[.55,7.1],[.55,7.1],[.5,11.6]],8,a,s,i,$.MARBLE,{mat:r=>r>=4&&r<=7?$.GOLD:$.MARBLE}),Ca(t,[a-1.5,s+10.2,i],[a+1.5,s+10.2,i],.18,.62,$.MARBLE,{}),oo(t,[[.45,11.6],[.95,11.75],[1,11.9],[.85,12],[.3,12.05]],o,a,s,i,$.MARBLE),oo(t,[[0,12.05],[.35,12.15],[.55,12.55],[.56,12.75],[.45,13.1],[0,13.25]],o+8,a,s,i,$.GOLD,{radial:(r,l)=>l>=2&&l<=3?1+.14*Math.max(0,Math.cos(12*r)):1}),oo(t,[[.12,13.2],[.04,13.9],[0,14.1]],5,a,s,i,$.GOLD,{radial:r=>1+.6*Math.max(0,Math.cos(5*r))}),e.blockers.push({type:"box",min:[a-1.8,i-1.8],max:[a+1.8,i+1.8],top:s+.45}),e.blockers.push({type:"circle",center:[a,i],radius:1.4,top:s+2.35})}}const da=(e,t,o)=>{const n=[];for(let a=e;a<=t+1e-6;a+=o)n.push(Math.round(a*1e3)/1e3);return n},my=(e,t)=>e.tx?t[0]:t[2];function Wi(e,t,o,n,a,i,s){const r=[];for(const d of s.bays)for(const p of s.rows)s.skip&&s.skip(d,p)||r.push({s0:d-p.w/2,s1:d+p.w/2,y0:p.y0,y1:p.y1,r:p,c:d});for(const d of s.doors||[])r.push({s0:d-Oo.w/2,s1:d+Oo.w/2,y0:s.y0,y1:Oo.h,door:!0,c:d});const l=(d,p,v,g)=>hs(t,n,[[d,v,0],[p,v,0],[p,g,0],[d,g,0]],[0,0,1],s.wallMat??$.WALL,null),u=[...new Set([a,i,...r.flatMap(d=>[d.s0,d.s1])].filter(d=>d>=a&&d<=i).map(d=>Math.round(d*1e4)/1e4))].sort((d,p)=>d-p);for(let d=0;d<u.length-1;d++){const p=u[d],v=u[d+1];if(v-p<.001)continue;const g=r.filter(b=>b.s0<=p+.001&&b.s1>=v-.001).sort((b,A)=>b.y0-A.y0);let x=s.y0;for(const b of g)b.y0>x+.001&&l(p,v,x,b.y0),x=Math.max(x,b.y1);s.y1>x+.001&&l(p,v,x,s.y1)}for(const d of r){if(d.door)continue;const p=d.s1-d.s0,v=d.y1-d.y0,g=d.c,x=d.r.kind;hs(t,n,[[d.s0,d.y0,0],[d.s0,d.y1,0],[d.s0,d.y1,-.5],[d.s0,d.y0,-.5]],[1,0,0],$.WALL,[.9,.9,.55,.55]),hs(t,n,[[d.s1,d.y0,0],[d.s1,d.y1,0],[d.s1,d.y1,-.5],[d.s1,d.y0,-.5]],[-1,0,0],$.WALL,[.9,.9,.55,.55]),hs(t,n,[[d.s0,d.y0,0],[d.s1,d.y0,0],[d.s1,d.y0,-.5],[d.s0,d.y0,-.5]],[0,1,0],$.MARBLE,[.9,.9,.6,.6]),hs(t,n,[[d.s0,d.y1,0],[d.s1,d.y1,0],[d.s1,d.y1,-.5],[d.s0,d.y1,-.5]],[0,-1,0],$.WALL,[.75,.75,.45,.45]),o.curWin=[p,v,e.rand()*10,3.2],hs(o,n,[[d.s0,d.y0,-.42],[d.s1,d.y0,-.42],[d.s1,d.y1,-.42],[d.s0,d.y1,-.42]],[0,0,1],0,null,[[0,0],[p,0],[p,v],[0,v]]);const b=-.43,A=-.35,y=.09;ho(t,n,d.s0,d.s0+y,d.y0,d.y1,b,A,$.BRONZE,{skip:"py ny"}),ho(t,n,d.s1-y,d.s1,d.y0,d.y1,b,A,$.BRONZE,{skip:"py ny"}),ho(t,n,d.s0,d.s1,d.y1-y,d.y1,b,A,$.BRONZE,{}),ho(t,n,d.s0,d.s1,d.y0,d.y0+y,b,A,$.BRONZE,{});const w=p>2.2?2:1;for(let L=1;L<=w;L++){const k=d.s0+p*L/(w+1);ho(t,n,k-.035,k+.035,d.y0,d.y1,b,A-.02,$.BRONZE,{skip:"py ny"})}const M=v>5?[.35,.74]:v>2.6?[.72]:[];for(const L of M){const k=d.y0+v*L;ho(t,n,d.s0,d.s1,k-.05,k+.05,b,A-.01,$.BRONZE,{skip:"px nx"})}if(ho(t,n,d.s0-.18,d.s1+.18,d.y0-.24,d.y0,0,.24,$.MARBLE,{noBack:!0,ao:.95}),x!=="small"&&(ho(t,n,d.s0-.32,d.s0,d.y0,d.y1+.32,0,.12,$.MARBLE,{noBack:!0}),ho(t,n,d.s1,d.s1+.32,d.y0,d.y1+.32,0,.12,$.MARBLE,{noBack:!0}),ho(t,n,d.s0,d.s1,d.y1,d.y1+.32,0,.12,$.MARBLE,{noBack:!0,skip:"ny"})),x==="big"&&(ho(t,n,d.s0-.55,d.s1+.55,d.y1+.32,d.y1+.58,0,.42,$.MARBLE,{noBack:!0,ao:.9}),ho(t,n,d.s0-.45,d.s1+.45,d.y1+.58,d.y1+.66,0,.34,$.MARBLE,{noBack:!0}),ho(t,n,g-.22,g+.22,d.y1-.12,d.y1+.5,0,.2,$.MARBLE,{noBack:!0})),d.r.spandrel){const L=d.y0-2,k=1.45,z=k*2.4;ho(t,n,g-1.25,g+1.25,L,L+k,0,.05,$.FRIEZE+k/10,{noBack:!0,uv:G=>[my(n,G)-g+z/2,G[1]-L]})}}const[c,f,h,m]=s.pY;for(const d of s.pil)ho(t,n,d-.95,d+.95,c,f,0,.62,$.MARBLE,{noBack:!0,skip:"ny",aoBase:.75}),ho(t,n,d-.75,d+.75,f,h,0,.5,$.FLUTE,{noBack:!0,skip:"ny py"}),ho(t,n,d-.82,d+.82,h,h+.22,0,.56,$.GOLD,{noBack:!0}),ho(t,n,d-.98,d+.98,h+.22,m,0,.66,$.MARBLE,{noBack:!0})}function s1(e,t,o,n,a,i,s,r,l="SNEW"){for(const u of l){const c=u==="S"||u==="N",f=u==="S"||u==="E"?1:-1,h=(c?t.x0:t.z0)-n,m=(c?t.x1:t.z1)+n,d=c?f>0?t.z1:t.z0:f>0?t.x1:t.x0,p=Math.floor((m-h)/s),v=h+(m-h-p*s)/2,g=d+f*o,x=d+f*n;for(let b=0;b<=p;b++){const A=v+b*s;A-r/2<h+.05||A+r/2>m-.05||(c?Pt(e,A-r/2,A+r/2,a,i,g,x,$.MARBLE,{skip:(f>0?"nz":"pz")+" py",ao:.8}):Pt(e,g,x,a,i,A-r/2,A+r/2,$.MARBLE,{skip:(f>0?"nx":"px")+" py",ao:.8}))}}}function M2(e,t,o,n){const a=(i,s)=>Pt(e,i-.36,i+.36,o,o+.55,s-.36,s+.36,$.MARBLE,{skip:"ny"});for(const i of da(t.x0+n/2,t.x1-n/2+.001,n))a(i,t.z1-.2),a(i,t.z0+.2);for(const i of da(t.z0+n/2,t.z1-n/2+.001,n))a(t.x1-.2,i),a(t.x0+.2,i)}const vy=Object.freeze([{y0:3.2,y1:10.6,w:2.5,kind:"big"},{y0:13.6,y1:20.4,w:2.5,kind:"mid",spandrel:!0},{y0:21.8,y1:24.2,w:2,kind:"small"}]);function gy(e){const t=[1.45,2.3,23.9,25],o=vy,n=ji(0,Xe.z1,1,0,0,1);for(const p of[-1,1]){const v=da(39,87,6).map(A=>p*A).concat([p*90.6]),g=da(42,84,6).map(A=>p*A),x=p<0?Xe.x0:La.x1,b=p<0?La.x0:Xe.x1;Wi(e,e.far,e.gfar,n,x,b,{y0:1.45,y1:25,rows:o,bays:g,pil:v,pY:t})}for(const p of[-1,1]){const v=ji(p>0?Xe.x1:Xe.x0,0,0,1,p,0);Wi(e,e.far,e.gfar,v,Xe.z0,Xe.z1,{y0:1.45,y1:25,rows:o,bays:da(-60,24,6),pil:da(-63,27,6),pY:t})}Wi(e,e.far,e.gfar,ji(0,Xe.z0,1,0,0,-1),Xe.x0,Xe.x1,{y0:1.45,y1:25,rows:o,bays:da(-84,84,6),pil:da(-87,87,6),pY:t});const a=p=>Oo.xs.some(v=>Math.abs(v-p)<1e-6);Wi(e,e.near,e.gnear,n,La.x0,La.x1,{y0:0,y1:25,rows:o,bays:[-32,-26,-20,-12,0,12,20,26,32],pil:[-35,-29,-23,-17,-6,6,17,23,29,35],pY:[0,1.2,23.9,25],doors:Oo.xs,skip:(p,v)=>v===o[0]&&a(p)});const i=[La.x0,...Oo.xs.flatMap(p=>[p-Oo.w/2-.6,p+Oo.w/2+.6]),La.x1];for(let p=0;p<i.length;p+=2)ho(e.near,n,i[p],i[p+1],0,1.1,0,.3,$.GRANITE,{noBack:!0,skip:"ny",aoBase:.7}),ho(e.near,n,i[p],i[p+1],1.1,1.3,0,.36,$.MARBLE,{noBack:!0});const s=[[.3,0],[.3,1.1],[.38,1.1],[.38,1.3],[0,1.45]],r=p=>p<1?$.GRANITE:$.MARBLE;Nn(e.far,Xe,s,$.GRANITE,{sides:"S",gapS:[La.x0,La.x1],mat:r,ao:p=>p===0?.85:1}),Nn(e.far,Xe,s,$.GRANITE,{sides:"NEW",mat:r,ao:p=>p===0?.85:1});const l=[[0,25],[.62,25],[.62,26],[.74,26.05],[.74,27],[.5,27.05],[.42,27.15],[.42,29.35],[.62,29.4],[.62,30],[1.72,30.02],[1.72,30.62],[1.86,30.72],[1.86,31],[1.95,31]];Nn(e.far,Xe,l,$.WALL,{vBand:27.15,mat:p=>p<7?$.WALL:p===7?$.FRIEZE+.22:$.MARBLE,ao:p=>p===0?.7:p===9?.55:p===7?.92:1}),s1(e.far,Xe,.62,.98,29.62,29.99,.44,.24),a1(e.far,Xe,1.95,31,0,33,{lowq:e.lowq}),Nn(e.far,Xe,[[.1,32.85],[.1,33.1],[0,33.2]],$.TILE_EDGE,{}),Nn(e.far,Xe,[[0,33.2],[0,34.4],[.14,34.45],[.14,34.78],[-.55,34.82],[-.55,31]],$.MARBLE,{ao:p=>p===4?.8:1}),M2(e.far,{x0:Xe.x0-.2,x1:Xe.x1+.2,z0:Xe.z0-.2,z1:Xe.z1+.2},34.8,6);const u=(p,v,g,x,b)=>Ao(e.far,[[p,b,g],[v,b,g],[v,b,x],[p,b,x]],[0,1,0],null,$.ROOF,null),c=.55,f=Xe.x0+c,h=Xe.x1-c,m=Xe.z0+c,d=Xe.z1-c;u(f,h,m,Oa.z0,31),u(f,h,Oa.z1,d,31),u(f,Oa.x0,Oa.z0,Oa.z1,31),u(Oa.x1,h,Oa.z0,Oa.z1,31);for(const p of[-46,-34,-22,-10])Ca(e.far,[-30,31.45,p],[30,31.45,p],2.2,.9,$.ROOF,{ao:.9}),Ca(e.far,[-30,32.05,p],[30,32.05,p],1.6,.3,$.BRONZE,{})}function yy(e){const t=Oa,a={y0:31.6,y1:39,rows:[{y0:32.9,y1:37.4,w:2.2,kind:"big"}],pY:[31.6,32.2,38.2,39]};Wi(e,e.far,e.gfar,ji(0,t.z1,1,0,0,1),t.x0,t.x1,Object.assign({bays:da(-36,36,6),pil:da(-39,39,6)},a)),Wi(e,e.far,e.gfar,ji(0,t.z0,1,0,0,-1),t.x0,t.x1,Object.assign({bays:da(-36,36,6),pil:da(-39,39,6)},a));for(const i of[-1,1])Wi(e,e.far,e.gfar,ji(i>0?t.x1:t.x0,0,0,1,i,0),t.z0,t.z1,Object.assign({bays:[4,10,16,22],pil:[1,7,13,19,25]},a));Nn(e.far,t,[[.25,31],[.25,31.45],[0,31.6]],$.GRANITE,{mat:i=>i<1?$.GRANITE:$.MARBLE}),Nn(e.far,t,[[0,39],[.5,39],[.5,39.55],[.36,39.6],[.36,40.95],[.55,41],[.55,41.3],[1.35,41.32],[1.35,41.8],[1.45,41.9],[1.45,42],[1.5,42]],$.WALL,{vBand:39.6,mat:i=>i<3?$.WALL:i===3?$.FRIEZE+.135:$.MARBLE,ao:i=>i===0?.7:i===6?.55:1}),s1(e.far,t,.55,.85,41,41.28,.4,.22),a1(e.far,t,1.5,42,0,43.4,{lowq:e.lowq}),Nn(e.far,t,[[.1,43.25],[.1,43.5],[0,43.6]],$.TILE_EDGE,{}),Nn(e.far,t,[[0,43.6],[0,44.7],[.12,44.75],[.12,45],[-.5,45.05],[-.5,42]],$.MARBLE,{ao:i=>i===4?.8:1}),M2(e.far,{x0:t.x0-.2,x1:t.x1+.2,z0:t.z0-.2,z1:t.z1+.2},45,6),Ao(e.far,[[t.x0+.5,42,t.z0+.5],[t.x1-.5,42,t.z0+.5],[t.x1-.5,42,t.z1-.5],[t.x0+.5,42,t.z1-.5]],[0,1,0],null,$.ROOF,null)}const mi=ji(0,Xe.z1,1,0,0,1),Lp=(e,t,o)=>[1,0,0,e,0,0,-1,t,0,1,0,o],xy=(e,t,o)=>[0,-1,0,e,1,0,0,t,0,0,1,o],by=(e,t,o)=>[0,1,0,e,-1,0,0,t,0,0,1,o];function wy(e){const t=new vn("column"),o=e?48:96,n=e?32:48,a=Di.columnH;Pt(t,-1.45,1.45,0,.6,-1.45,1.45,$.MARBLE,{skip:"ny",aoBase:.7}),oo(t,[[1.32,.6],[1.32,.82],[1.25,.86],[1.3,.95],[1.24,1.05],[1.12,1.1],[1.1,1.2],[1.14,1.28],[1.18,1.36],[1.12,1.45],[1.06,1.5],[1.06,1.6]],n,0,0,0,$.MARBLE,{ao:s=>s<2?.85:1});const i=[];for(let s=0;s<=12;s++){const r=s/12,l=1.6+r*21;i.push([Di.columnR-.13*Math.pow(r,1.6),l])}return oo(t,i,o,0,0,0,$.COLUMN,{radial:(s,r)=>r===0||r===12?1:1-.042*Math.pow(.5-.5*Math.cos(24*s),.6)}),oo(t,[[.93,22.55],[1,22.62],[1.03,22.72],[1,22.82],[.93,22.88]],n,0,0,0,$.GOLD),oo(t,[[.93,22.88],[.93,23.1]],n,0,0,0,$.COLUMN),oo(t,[[.93,23.1],[1,23.3],[1.12,23.55],[1.25,23.8],[1.35,24],[1.38,24.1]],o,0,0,0,$.MARBLE,{radial:(s,r)=>1+r/5*.07*(r<3?Math.pow(Math.abs(Math.cos(8*s)),3):Math.pow(Math.abs(Math.cos(8*s+Math.PI/16*2)),3))}),oo(t,[[1.38,24.1],[1.43,24.15],[1.43,24.3],[1.38,24.35]],n,0,0,0,$.GOLD),Pt(t,-1.48,1.48,24.35,a,-1.48,1.48,$.MARBLE,{ao:.95}),t}function My(e){const t=e.near,o={x0:La.x0,x1:La.x1,z0:27,z1:La.z1},n=wy(e.lowq);for(const c of Di.columnXs)sa(t,n,J0(c,0,Di.columnZ,0),{keepUV:!0}),e.blockers.push({type:"circle",center:[c,Di.columnZ],radius:1.55,top:Di.columnH});Nn(t,o,[[-2.9,25],[-.7,25],[-.7,25.9],[-.6,25.95],[-.6,26.75],[-.45,26.8],[-.45,27],[-.3,27.05],[-.3,28.95],[-.15,29],[-.15,29.65],[1,29.67],[1,30.25],[1.12,30.33],[1.12,30.6],[1.22,30.6]],$.MARBLE,{sides:"SEW",vBand:27.05,mat:c=>c===5?$.GOLD:c===7?$.FRIEZE+.19:$.MARBLE,ao:c=>c===0?.6:c===10?.55:1}),s1(t,o,-.15,.2,29.3,29.63,.42,.24,"SEW"),a1(t,o,1.25,30.6,-.2,32.2,{sides:"SEW",lowq:e.lowq});for(const c of[-1,1]){const f=c>0?o.x1:o.x0;Ca(t,[f+c*1.25,30.74,o.z1+1.25],[f-c*.2,32.34,o.z1-.2],.34,.3,$.TILE_EDGE,{noBottom:!0})}Nn(t,o,[[-.2,32.2],[-.2,32.5],[0,32.55],[0,32.8],[-.25,32.9],[-.25,36.6],[-.1,36.7],[-.1,37],[.25,37.1],[.25,37.4],[.15,37.5],[-.6,37.5]],$.MARBLE,{sides:"SEW",ao:c=>c===4?.85:1}),Ao(t,[[o.x0+.6,37.5,o.z0],[o.x1-.6,37.5,o.z0],[o.x1-.6,37.5,o.z1-.6],[o.x0+.6,37.5,o.z1-.6]],[0,1,0],null,$.ROOF,null);const i=o.z1-.25;for(const c of[-1,1]){const f=c>0?11.5:-34.5,h=c>0?34.5:-11.5;Pt(t,f,h,33.3,36.2,i,i+.08,$.FRIEZE+.29,{skip:"nz",uv:m=>[m[0],m[1]-33.3]})}Pt(t,-8.8,8.8,32.75,35.85,i,i+.16,$.MARBLE,{skip:"nz"}),Ao(t,[[-8.5,33,i+.165],[8.5,33,i+.165],[8.5,35.6,i+.165],[-8.5,35.6,i+.165]],[0,0,1],[[0,0],[1,0],[1,1],[0,1]],$.PLAQUE,null),Pt(t,-10,10,37,41,40.5,45,$.MARBLE,{}),Pt(t,-10.4,10.4,41,41.45,40.2,45.35,$.MARBLE,{ao:.95}),Pt(t,-9.7,9.7,41.45,41.65,40.4,45.2,$.GOLD,{skip:"ny"});for(const c of[-1,1])Pt(t,c*10,c*12.6,37.5,38.6,41.5,44.9,$.MARBLE,{skip:"ny"}),Pt(t,c*12.6,c*14.2,37.5,37.95,41.5,44.9,$.MARBLE,{skip:"ny"});const s=o.x1-2.9,r=o.z1-2.9,l=25,u=26.6;Ao(t,[[-s,l,r],[s,l,r],[s,u,r],[-s,u,r]],[0,0,-1],[[-s,-.8],[s,-.8],[s,.8],[-s,.8]],$.BEAM,[.8,.8,.7,.7]);for(const c of[-1,1])Ao(t,[[c*s,l,Xe.z1],[c*s,l,r],[c*s,u,r],[c*s,u,Xe.z1]],[-c,0,0],[[Xe.z1,-.8],[r,-.8],[r,.8],[Xe.z1,.8]],$.BEAM,[.7,.8,.7,.6]);Ao(t,[[-s,u,Xe.z1],[s,u,Xe.z1],[s,u,r],[-s,u,r]],[0,-1,0],null,$.COFFER,[.75,.75,.85,.85]);for(const c of[-27,-21,-15,-9,-3,3,9,15,21,27])Ca(t,[c,26.1,Xe.z1],[c,26.1,r],.9,1,$.BEAM,{ao:.85});for(const c of[-30,-24,-18,-12,-6,0,6,12,18,24,30])Ca(t,[c,26.36,Xe.z1],[c,26.36,r],.28,.48,$.BEAM,{ao:.85});for(const c of[33,36,39])Ca(t,[-s,26.36,c],[s,26.36,c],.28,.48,$.BEAM,{ao:.85})}function Ly(e){const t=e.near,o=Oo.w/2,n=o+.4,a=Oo.split,i=Xe.z1,s=27.1,r=29.7,l=Oo.h,u=new vn("nail");oo(u,[[.075,0],[.07,.03],[.05,.06],[0,.075]],8,0,0,0,$.BRONZE,{});const c=new vn("boss");oo(c,[[.34,0],[.3,.06],[.22,.1],[.12,.13],[0,.14]],32,0,0,0,$.GOLD,{radial:(p,v)=>v===1||v===2?1+.12*Math.max(0,Math.cos(16*p)):1});const f=new vn("ring"),h=[];for(let p=0;p<=8;p++){const v=p/8*Math.PI*2;h.push([.22+.035*Math.cos(v),.035*Math.sin(v)])}oo(f,h,18,0,0,0,$.GOLD,{});const m=new vn("rosette");oo(m,[[0,.14],[.2,.12],[.42,.06],[.5,0]],32,0,0,0,$.GOLD,{radial:(p,v)=>v>=2?1+.14*Math.max(0,Math.cos(16*p)):1});for(const p of Oo.xs){for(const v of[-1,1]){const g=p+v*o,x=p+v*n,b=[-v,0,0];Ao(t,[[g,0,r],[g,0,i],[g,l,i],[g,l,r]],b,null,$.WALL,[.7,.9,.9,.7]),Ao(t,[[g,0,a],[g,0,s],[g,l,s],[g,l,a]],b,null,$.WALL,[.55,.6,.6,.55]),Ao(t,[[x,0,s],[x,0,r],[x,l,r],[x,l,s]],b,null,$.WALL,[.45,.45,.5,.5]),Ao(t,[[g,0,r],[x,0,r],[x,l,r],[g,l,r]],[0,0,-1],null,$.WALL,[.6,.5,.5,.6]),Ao(t,[[g,0,s],[x,0,s],[x,l,s],[g,l,s]],[0,0,1],null,$.WALL,[.6,.5,.5,.6]);const A=p+v*(o+.08),y=p+v*(o+.28),w=27.3,M=29.6;Pt(t,A,y,.05,l-.05,w,M,$.BRONZE,{ao:.9});const L=A-v*.05;for(const[z,G]of[[.05,.5],[4.3,4.6],[l-.4,l-.05]])Pt(t,L,A,z,G,w,M,$.BRONZE,{skip:v>0?"px":"nx"});for(const[z,G]of[[w,w+.15],[M-.15,M]])Pt(t,L,A,.5,l-.4,z,G,$.BRONZE,{skip:v>0?"px":"nx"});const k=v>0?xy:by;for(const z of[1,1.9,2.8,3.7,5.1,5.9,6.7,7.5,8.2])for(let G=0;G<5;G++)sa(t,u,k(L,z,w+.38+G*.385),{ao:1});sa(t,c,k(L-.02,4.45,(w+M)/2)),sa(t,f,k(L-.1,4.05,(w+M)/2))}Ao(t,[[p-n,l,a],[p+n,l,a],[p+n,l,i],[p-n,l,i]],[0,-1,0],null,$.MARBLE,[.5,.5,.75,.75]),ho(t,mi,p-o-.55,p-o,0,l+.55,0,.18,$.MARBLE,{noBack:!0,skip:"ny"}),ho(t,mi,p+o,p+o+.55,0,l+.55,0,.18,$.MARBLE,{noBack:!0,skip:"ny"}),ho(t,mi,p-o,p+o,l,l+.55,0,.18,$.MARBLE,{noBack:!0}),ho(t,mi,p-o-.55,p+o+.55,l+.55,l+1.5,0,.14,$.BRONZE,{noBack:!0}),sa(t,m,Lp(p,l+1.02,i+.14));for(const v of[-1,1])ho(t,mi,p+v*(o+.55),p+v*(o+.95),l+.6,l+1.5,0,.42,$.MARBLE,{noBack:!0});ho(t,mi,p-o-1,p+o+1,l+1.5,l+1.75,0,.5,$.MARBLE,{noBack:!0,ao:.9}),ho(t,mi,p-o-.85,p+o+.85,l+1.75,l+1.95,0,.36,$.MARBLE,{noBack:!0})}const d=[pr.x0,...Oo.xs.flatMap(p=>[p-o,p+o]),pr.x1];for(let p=0;p<d.length;p+=2)e.blockers.push({type:"box",min:[d[p],Oo.split],max:[d[p+1],Xe.z1+.6],top:Ta.cornice})}function cf(e,t,o,n){const a=t.index?t.toNonIndexed():t,i=new vn("geo"),s=a.attributes.position.array,r=a.attributes.normal.array;for(let l=0;l<s.length/3;l++)i.v(s[3*l],s[3*l+1],s[3*l+2],r[3*l],r[3*l+1],r[3*l+2],0,0,n,1);for(let l=0;l<i.count;l++)i.i.push(l);sa(e,i,o),a!==t&&a.dispose(),t.dispose()}function pd(e,t,o){const n=new e.Shape;for(let a=0;a<10;a++){const i=Math.PI/2+a*Math.PI/5,s=a%2?o:t;a?n.lineTo(Math.cos(i)*s,Math.sin(i)*s):n.moveTo(Math.cos(i)*s,Math.sin(i)*s)}return n.closePath(),n}function Ay(e,t){const o=e.near,n=0,a=39.4,i=45.15,s=e.lowq?64:128,r=new vn("emblem");oo(r,[[0,.3],[2.98,.3],[2.98,.3]],s,0,0,0,$.EN_BLUE,{}),oo(r,[[2.98,.3],[2.95,.3],[3.15,.46],[3.36,.36],[3.42,.1],[3.3,-.05]],s,0,0,0,$.GOLD,{}),oo(r,[[3.3,0],[4.25,.06],[4.25,.13],[3.3,.2]],e.lowq?96:192,0,0,0,$.GOLD,{radial:(p,v)=>v===1||v===2?.8+.2*Math.pow(Math.abs(Math.cos(12*p)),3):1}),sa(o,r,Lp(n,a,i));const l=new t.Shape;for(let p=0;p<=72;p++){const v=p/72*Math.PI*2,g=1+.07*Math.sin(2*v+.6)-.26*Math.exp(-((v-3.5)**2)/.05),x=2.15*g*Math.cos(v),b=1.6*g*Math.sin(v);p?l.lineTo(x,b):l.moveTo(x,b)}const u=new t.Path;u.absellipse(-.92,-.42,.32,.25,0,Math.PI*2,!0),l.holes.push(u);const c=i+.36;cf(o,new t.ExtrudeGeometry(l,{depth:.22,bevelEnabled:!0,bevelThickness:.07,bevelSize:.07,bevelSegments:2,curveSegments:24}),J0(n,a,c,0),$.GOLD);const f=c+.29,h=new vn("dab");oo(h,[[0,0],[.24,0],[.22,.07],[.15,.12],[0,.14]],16,0,0,0,$.MARBLE,{});const m=[[1.3,-.55,$.EN_RED],[.55,-1,$.EN_YELLOW],[-.25,-1.05,$.EN_GREEN],[-1.35,.45,$.EN_BLUE],[-.5,.98,$.MARBLE]];for(const[p,v,g]of m)sa(o,h,Lp(n+p,a+v,f-.02),{mat:g});cf(o,new t.ExtrudeGeometry(pd(t,1.1,.46),{depth:.3,bevelEnabled:!0,bevelThickness:.06,bevelSize:.05,bevelSegments:2}),J0(n+1,a+.72,f-.02,0),$.GOLD),Ca(o,[n-2.7,a-2.35,c+.05],[n+.2,a+.2,c+.05],.16,.16,$.GOLD,{});const d=Oa.z1-.6;Pt(o,-3,3,45,46.2,d-.8,d+.8,$.MARBLE,{skip:"ny"}),Pt(o,-2.4,2.4,46.2,46.45,d-.6,d+.6,$.GOLD,{skip:"ny"}),oo(o,[[.3,46.45],[.22,47.2],[.3,47.4]],12,0,0,d,$.GOLD,{}),cf(o,new t.ExtrudeGeometry(pd(t,2.3,.95),{depth:.4,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2}),J0(0,49.1,d-.2,0),$.GOLD)}function ky(e,t){let o=null;try{if(typeof document<"u"){const n=document.createElement("canvas");n.width=2048,n.height=320;const a=n.getContext("2d");a.fillStyle="#000",a.fillRect(0,0,n.width,n.height),a.fillStyle="#fff",a.textAlign="center",a.textBaseline="middle",a.font='400 184px "Songti SC", "STSong", "Noto Serif SC", "SimSun", serif';for(const[s,r]of[["无",390],["墙",680],["美",970],["术",1260],["馆",1550]])a.fillText(s,r,126);a.font='italic 400 64px "Georgia", "Times New Roman", serif',a.fillText("M U S É E   S A N S   M U R S",1024,256);o=new e.CanvasTexture(n);const i=t&&t.capabilities&&typeof t.capabilities.getMaxAnisotropy=="function"?t.capabilities.getMaxAnisotropy():1;o.anisotropy=Math.min(8,i||1)}}catch{o=null}return o||(o=new e.DataTexture(new Uint8Array([0,0,0,255]),1,1),o.needsUpdate=!0),o}const uf=Object.freeze([[[-91.6,-.5,-65.6],[91.6,30.6,29.6]],[[-93.9,29.5,-67.9],[93.9,33,31.9]],[[-42.6,30.5,-2.6],[42.6,45,28.6]],[[-37.5,24.9,29.5],[37.5,37.5,46.4]],[[-108.4,-6.5,-78.4],[108.4,0,50.4]],[[-113.4,-6.5,-83.4],[113.4,-3,61.4]]]);async function Sy(e){const{THREE:t}=e,o=new t.Group;o.name="exterior";const n=e.quality==="low",a={near:new vn("near"),far:new vn("far"),gnear:new vn("gnear",!0),gfar:new vn("gfar",!0),blockers:[],lowq:n,rand:e.random(2811),pick:null,lampSpots:[]};a.pick=(L,k)=>k>=40&&Math.abs(L)<80||k>=26&&Math.abs(L)<40?a.near:a.far,Ii=null;const i=typeof e.yieldFrame=="function"?e.yieldFrame:async()=>{};fy(a),await i(),py(a),dy(a),hy(a),await i(),gy(a),await i(),yy(a),await i(),My(a),await i(),Ly(a),Ay(a,t),await i();const s=L=>new t.Vector3(L[0],L[1],L[2]),r={uExBoxMin:{value:uf.map(L=>s(L[0]))},uExBoxMax:{value:uf.map(L=>s(L[1]))},uExSoft:{value:1},uExSpec:{value:.85},uExAoK:{value:1}},l={uExLamp:{value:.12},uExGlint:{value:0},uExWeather:{value:1}},u=ky(t,e.renderer),c=jn(t,e,{uniforms:Object.assign({},r,l,{uExText:{value:u}}),vertexShader:ay,fragmentShader:sy});c.name="ex-stone";const f=jn(t,e,{uniforms:Object.assign({},r,{uExLamp:l.uExLamp,uExGlassRefl:{value:.9},uExRoomLight:{value:.32}}),vertexShader:ry,fragmentShader:ly});f.name="ex-glass";const h=L=>new t.Vector4(L.x0,L.z0,L.x1,L.z1),m=jn(t,e,{uniforms:{uExRectA:{value:h(qn)},uExRectS:{value:new t.Vector4(Fe.x0-Fe.cheek,Fe.z0,Fe.x1+Fe.cheek,Fe.z1)},uExRectF:{value:h(i0)},uExAoK:r.uExAoK},vertexShader:cy,fragmentShader:uy,transparent:!0,depthWrite:!1,toneMapped:!1,blending:t.CustomBlending,blendEquation:t.AddEquation,blendSrc:t.DstColorFactor,blendDst:t.ZeroFactor,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});m.name="ex-contact";let d=0;const p=[],v=(L,k,z,G)=>{if(!L.i.length)return null;d+=L.tris;const N=new t.Mesh(oy(t,L),k);return N.name=z,N.matrixAutoUpdate=!1,N.updateMatrix(),o.add(N),G&&p.push(N),L.p=L.n=L.u=L.m=L.i=L.w=null,N};v(a.near,c,"ex-stone-near",!1),v(a.far,c,"ex-stone-far",!0),v(a.gnear,f,"ex-glass-near",!1),v(a.gfar,f,"ex-glass-far",!0);const g=new t.PlaneGeometry(i0.x1-i0.x0,i0.z1-i0.z0,1,1);g.rotateX(-Math.PI/2);const x=new t.Mesh(g,m);x.name="ex-contact-shadow",x.position.set((i0.x0+i0.x1)/2,L0+.02,(i0.z0+i0.z1)/2),x.renderOrder=1,x.updateMatrix(),x.matrixAutoUpdate=!1,o.add(x),d+=2,Ii=null;try{e.shared.anchors.exCasters=uf}catch{}const b=(L,k)=>dr(L,k)!=="exterior"?null:Math.abs(L)<=Fe.x1+Fe.cheek&&k>=Fe.z0&&k<=Fe.z1?Math.abs(L)>Fe.x1?pa(k)+.15:Math.abs(L)<=Fe.yulu?k>Fe.zA&&k<Fe.zB?Vt+.06:pa(k)+.12:ty(k):ud(Xt,L,k)?0:ud(qn,L,k)?Vt:L0,A=pr;a.blockers.push({type:"box",min:[Xe.x0-.7,Xe.z0-.7],max:[A.x0,Xe.z1+.6],top:Ta.cornice},{type:"box",min:[A.x1,Xe.z0-.7],max:[Xe.x1+.7,Xe.z1+.6],top:Ta.cornice},{type:"box",min:[A.x0,Xe.z0-.7],max:[A.x1,A.z0],top:Ta.cornice});const y={glint:!1,lampOn:!1},w=[{id:"ex-bronze-door",label:"抚一抚铜门钉",position:[0,1.4,30.9],radius:2.6,use:()=>(y.glint=!0,"一排排铜门钉被无数只手摸得发亮，掌心一凉——门开着，里面就是梵高和莫奈。")},{id:"ex-emblem",label:"仰望馆徽",position:[0,1.4,47.6],radius:3,use:()=>(y.glint=!0,"檐下的鎏金馆徽微微反光：调色板、星芒与向日葵轮环相叠——无墙美术馆的常设印记。")},{id:"ex-lamps",label:"点亮 / 熄灭华灯",position:[a.lampSpots.length?a.lampSpots[0][0]:-46,1.4,41.8],radius:2.6,use:()=>(y.lampOn=!y.lampOn,y.lampOn?"华灯一盏接一盏亮起，乳白的灯罩里透出暖光。":"华灯缓缓熄了，白昼重新占满了台基。")},{id:"ex-column",label:"量一量巨柱",position:[3,1.4,41],radius:2.2,use:()=>"从柱础到柱头 25 米，柱身一圈 24 道凹槽；你张开双臂，也只抱得住它的四分之一。"}];let M=-1;return{group:o,update(L,k){const z=Number(L)||0,G=Math.min(.1,Math.max(0,Number(k)||0));y.glint&&(y.glint=!1,M=z);const N=M>=0?z-M:-1;l.uExGlint.value=N>=0&&N<2.4?Math.sin(Math.PI*N/2.4):0;const Z=y.lampOn?1:.12;l.uExLamp.value+=(Z-l.uExLamp.value)*Math.min(1,G*1.6)},setZone(L){const k=L!=="inside";for(const z of p)z.visible=k},explore:{heightAt:b,blockers:a.blockers,hazards:[],interactables:w},stats:{tris:d,draws:o.children.length},dispose(){Nl(o)}}}const kt={inkCountHigh:3200,inkCountLow:1600,inkLife:900,inkDry:30,brushWidth:.34,segLen:.2,turnCut:.3,strokeLen:3.6,speedStretch:1.4,dryFrom:1.6,dryTo:8,press:.3,dryBrush:1,bristles:26,tailLen:3.2,impasto:.0026,gloss:.09,sheen:.1,specMax:.1,saturation:1.12,albedoMax:.86,lodNear:3,lodFar:18,airFrames:7,stillFrames:18,teleport:4,stepBreak:.35,fibre:.016,mottle:.022,guide:1,shadow:.92,farFadeStart:620,sunDisc:3.2,cloud:.55},dd={ultramarine:[.12,.18,.64],prussian:[.05,.17,.36],cobalt:[.22,.38,.8],cerulean:[.36,.64,.86],indigo:[.13,.13,.38],chrome:[.98,.66,.07],lemon:[.96,.88,.22],gamboge:[.98,.74,.12],ochre:[.8,.52,.18],orange:[.96,.44,.08],vermilion:[.88,.18,.09],crimson:[.72,.07,.22],rose:[.94,.52,.64],blossom:[.97,.78,.83],teal:[.3,.66,.66],viridian:[.09,.46,.37],sap:[.42,.62,.2],crow:[.11,.1,.13],sepia:[.44,.3,.19],lilac:[.66,.56,.86]},Jl=[{a:-180,c:["indigo","sepia","viridian"]},{a:-150,c:["indigo","chrome","cerulean"]},{a:-117,c:["prussian","lemon","cobalt"]},{a:-84,c:["gamboge","ultramarine","crow"]},{a:-54,c:["chrome","ochre","viridian"]},{a:-28,c:["teal","rose","sepia"]},{a:0,c:["crimson","ultramarine","gamboge"]},{a:30,c:["vermilion","lemon","sap"]},{a:60,c:["vermilion","viridian","cerulean"]},{a:90,c:["cobalt","gamboge","sap"]},{a:120,c:["cerulean","ochre","lilac"]},{a:150,c:["orange","cerulean","lilac"]},{a:180,c:["indigo","sepia","viridian"]}],hd=`
varying vec3 vW;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,zy=`
uniform vec4 uWlRing;
uniform vec4 uWlRays0;
uniform vec4 uWlRays1;
uniform vec4 uWlTune;
uniform vec4 uWlTune2;
uniform vec4 uWlPod;
uniform vec3 uWlBodyMin;
uniform vec3 uWlBodyMax;
uniform vec3 uWlCrownMin;
uniform vec3 uWlCrownMax;
uniform vec3 uWlPodMin;
uniform vec3 uWlPodMax;
varying vec3 vW;

float wlSlab(vec3 p, vec3 bmin, vec3 bmax) {
  vec3 rd = uMsSunDir;
  rd = vec3(rd.x >= 0.0 ? 1.0 : -1.0, rd.y >= 0.0 ? 1.0 : -1.0, rd.z >= 0.0 ? 1.0 : -1.0) * max(abs(rd), vec3(1e-4));
  vec3 inv = 1.0 / rd;
  vec3 t0 = (bmin - p) * inv;
  vec3 t1 = (bmax - p) * inv;
  vec3 tl = min(t0, t1);
  vec3 th = max(t0, t1);
  float tn = max(max(tl.x, tl.y), max(tl.z, 0.0));
  float tf = min(min(th.x, th.y), th.z);
  float len = max(tf - tn, 0.0);
  return smoothstep(0.0, 1.0, len / (0.8 + tn * 0.035));
}
float wlShadow(vec3 p) {
  float o = max(wlSlab(p, uWlBodyMin, uWlBodyMax), wlSlab(p, uWlCrownMin, uWlCrownMax));
  o = max(o, wlSlab(p, uWlPodMin, uWlPodMax));
  return 1.0 - o * uWlTune.z;
}
float wlRayDist(vec2 xz, vec2 u) {
  float along = dot(xz, u);
  return along > 0.0 ? abs(xz.x * u.y - xz.y * u.x) : 1e4;
}
float wlSeamDist(vec2 xz) {
  float r = length(xz);
  float dC = abs(r - uWlRing.x);
  float dR = min(min(wlRayDist(xz, uWlRays0.xy), wlRayDist(xz, uWlRays0.zw)), min(wlRayDist(xz, uWlRays1.xy), wlRayDist(xz, uWlRays1.zw)));
  float s = smoothstep(uWlRing.x - 4.0 * uWlRing.y, uWlRing.x - uWlRing.y, r);
  return min(dC, dR + (1.0 - s) * 1000.0);
}
float wlLine(float v, float halfW) {
  return 1.0 - smoothstep(halfW * 0.4, halfW, abs(v));
}
// faint plaza guide: laid-paper chain lines along the axis + a sunflower watermark near the outdoor spawn
float wlGuide(vec2 xz, float nearK) {
  float plaza = smoothstep(68.0, 84.0, xz.y) * (1.0 - smoothstep(150.0, 200.0, xz.y)) * (1.0 - smoothstep(38.0, 60.0, abs(xz.x)));
  float chain = wlLine(fract(xz.x / 2.4 + 0.5) - 0.5, 0.035);
  float laid = (0.5 + 0.5 * sin(xz.y * 57.12)) * nearK;
  float axis = wlLine(xz.x, 0.22) * smoothstep(70.0, 90.0, xz.y);
  vec2 c = xz - vec2(0.0, 128.0);
  float rho = length(c);
  float th = atan(c.y, c.x);
  float petal = 15.5 * (0.64 + 0.36 * abs(cos(6.0 * th)));
  float mark = wlLine(rho - petal, 0.16) + wlLine(rho - 6.2, 0.12) + 0.6 * wlLine(rho - 4.6, 0.08);
  mark += 0.5 * wlLine(rho - petal * 0.82, 0.08) * step(6.2, rho);
  mark *= 1.0 - smoothstep(19.0, 22.0, rho);
  float g = plaza * (chain * 0.010 + laid * 0.0035 + axis * 0.012) + mark * 0.016 * (1.0 - smoothstep(150.0, 200.0, xz.y));
  return g * uWlTune2.x;
}
void main() {
  vec2 xz = vW.xz;
  vec3 base = msWhiteGround(xz);
  float w = smoothstep(uWlRing.y, uWlRing.y * 2.5, wlSeamDist(xz));
  vec3 col = base;
  if (w > 0.0) {
    float dist = length(vW - cameraPosition);
    float nearK = 1.0 - smoothstep(22.0, 110.0, dist);
    float midK = 1.0 - smoothstep(120.0, 420.0, dist);
    float mott = (msFbm(xz * 0.31 + 4.7) - 0.5) * midK;
    vec2 a1 = mat2(0.80, 0.60, -0.60, 0.80) * xz;
    vec2 a2 = mat2(0.28, -0.96, 0.96, 0.28) * xz;
    float fib = (msNoise(a1 * vec2(34.0, 2.6)) - 0.5) + (msNoise(a2 * vec2(41.0, 3.1) + 9.1) - 0.5);
    fib += (msNoise(xz * 61.0) - 0.5) * 0.6;
    vec3 n = vec3(0.0, 1.0, 0.0);
#ifndef WL_LOW
    float e = 3.0;
    float h0 = msFbm(xz * 0.012);
    float hx = msFbm((xz + vec2(e, 0.0)) * 0.012);
    float hz = msFbm((xz + vec2(0.0, e)) * 0.012);
    n = normalize(vec3(-(hx - h0) / e * 9.0, 1.0, -(hz - h0) / e * 9.0));
#endif
    vec3 pg = vec3(xz.x, uMsGroundY, xz.y);
    float sh = wlShadow(pg);
    vec2 dq = max(abs(xz - uWlPod.xy) - uWlPod.zw, vec2(0.0));
    float dPod = length(dq);
    float ao = 1.0 - 0.20 * exp(-dPod / 6.0) - 0.07 * exp(-dPod / 24.0);
    vec3 alb = uMsWhite.rgb;
    vec3 full = msLight(alb, vec3(0.0, 1.0, 0.0), 1.0, 1.0);
    vec3 lit = msLight(alb, n, sh, ao);
    vec3 ratio = lit / max(full, vec3(1e-4));
    float tone = 1.0 + mott * uWlTune.y + fib * uWlTune.x * nearK + wlGuide(xz, nearK);
    vec3 rich = base * ratio * tone;
    col = mix(base, rich, w);
  }
  col = msFog(col, vW);
  vec3 dirv = normalize(vW - cameraPosition + vec3(0.0, 1e-4, 0.0));
  vec3 fc = mix(uMsFog.rgb, msSky(dirv), 0.35);
  float farK = smoothstep(uWlTune.w, uWlRing.w * 0.95, length(vW.xz - cameraPosition.xz));
  col = mix(col, fc, farK * w);
  gl_FragColor = vec4(msSafe(col), 1.0);
  ${sn}
}
`,Py=`
uniform vec4 uWlSun;
uniform vec4 uWlCloud;
varying vec3 vW;
void main() {
  vec3 d = normalize(vW - cameraPosition + vec3(0.0, 1e-5, 0.0));
  vec3 c = msSky(d);
  float mu = dot(d, uMsSunDir);
  float disc = smoothstep(uWlSun.x, uWlSun.y, mu);
  c += uMsSunColor * (disc * uWlSun.z + 0.05 * pow(max(mu, 0.0), 900.0));
  float hy = d.y;
  if (hy > 0.0) {
    vec2 p = d.xz / (hy + 0.06);
    p = mat2(0.94, 0.34, -0.34, 0.94) * p;
    vec2 q = p * vec2(0.85, 2.6) + vec2(uTime * 0.0035, uTime * 0.0006);
    float warp = msFbm(q * 1.7 + 3.0);
    float cl = msFbm(q + warp * 0.65);
    float cov = smoothstep(0.50, 0.80, cl);
    float wisp = msNoise(vec2(q.x * 1.1, q.y * 11.0) + warp * 2.0);
    cov *= 0.55 + 0.45 * wisp;
    cov *= smoothstep(0.03, 0.16, hy) * (1.0 - 0.45 * smoothstep(0.55, 1.0, hy));
    cov *= uWlCloud.x;
    vec3 cc = mix(uMsHorizon, vec3(0.965, 0.96, 0.95), 0.55);
    cc += uMsSunColor * 0.05 * pow(max(mu, 0.0), 5.0);
    cc = mix(cc, uMsZenith * 1.08, 0.25 * smoothstep(0.62, 0.85, cl));
    c = mix(c, cc, clamp(cov, 0.0, 0.9));
  }
  vec3 fc = mix(uMsFog.rgb, msSky(d), 0.35);
  c = mix(fc, c, smoothstep(-0.012, 0.055, hy));
  gl_FragColor = vec4(msSafe(c), 1.0);
  ${sn}
}
`,Ty=`
attribute vec4 iA;
attribute vec4 iB;
attribute vec4 iN;
attribute vec4 iW;
attribute vec4 iS;
attribute vec4 iK;
attribute vec3 iCA;
attribute vec3 iCB;
attribute vec3 iCC;
uniform float uWlNow;
uniform float uWlCount;
uniform vec4 uWlInk;
varying vec3 vW;
varying vec2 vSL;
varying vec4 vSeg;
varying vec4 vInfo;
varying vec3 vT3;
varying vec3 vR3;
varying vec3 vN3;
varying vec3 vCA;
varying vec3 vCB;
varying vec3 vCC;
void main() {
  vW = vec3(0.0);
  vSL = vec2(0.0);
  vSeg = vec4(0.1, 0.0, 0.0, 0.0);
  vInfo = vec4(0.0);
  vT3 = vec3(0.0, 0.0, 1.0);
  vR3 = vec3(1.0, 0.0, 0.0);
  vN3 = vec3(0.0, 1.0, 0.0);
  vCA = vec3(0.5);
  vCB = vec3(0.5);
  vCC = vec3(0.5);
  float age = uWlNow - iS.z;
  float cnt = uWlCount - iS.w;
  float life = 1.0 - smoothstep(uWlInk.y, uWlInk.y * 1.3, age);
  float ring = 1.0 - smoothstep(uWlInk.x * 0.72, uWlInk.x - 1.0, cnt);
  if (iS.z < -1.0e5 || life <= 0.0 || ring <= 0.0) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float kind = iK.x;
  vec3 wp;
  float sAl;
  float lat;
  float hw;
  float load;
  vec3 t3;
  vec3 r3;
  if (kind < 0.5) {
    float u = position.y + 0.5;
    float vq = position.x * 2.0;
    vec2 dab = iB.xz - iA.xz;
    float len = length(dab);
    vec2 nA = iN.xy;
    vec2 nB = iN.zw;
    vec2 f = len > 1.0e-4 ? dab / len : vec2(nA.y, -nA.x);
    bool atA = u < 0.5;
    hw = atA ? iW.x : iW.y;
    load = atA ? iW.z : iW.w;
    vec2 n = atA ? nA : nB;
    float sl = atA ? iS.x : iS.y;
    vec3 base = atA ? iA.xyz : iB.xyz;
    float s = atA ? iA.w : iB.w;
    float ext = 0.0;
    if (atA && iA.w < 1.0e-4) ext = -hw * 1.15;
    if (!atA && abs(iK.y) > 1.0e-4 && abs(abs(iK.y) - iB.w) < 1.0e-3) ext = hw * 0.9;
    float along = len > 1.0e-4 ? (iB.y - iA.y) / len : 0.0;
    lat = vq * hw * 1.2;
    vec2 off = n * lat + f * ext;
    wp = vec3(base.x + off.x, base.y + 0.025 + sl * lat * length(n) + along * ext, base.z + off.y);
    sAl = s + ext;
    vec2 nn = normalize(n + vec2(1.0e-6, 0.0));
    t3 = normalize(vec3(f.x, along, f.y));
    r3 = normalize(vec3(nn.x, sl, nn.y));
  } else {
    vec2 f = normalize(iN.xy + vec2(0.0, 1.0e-6));
    vec2 r = vec2(-f.y, f.x);
    float R = iW.x;
    vec2 ex = kind > 2.5 ? vec2(3.2, 3.2) : (kind < 1.5 ? vec2(1.3, 1.65) : vec2(1.35, 1.35));
    vec2 q = position.xy * 2.0 * R * ex;
    vec2 off = r * q.x + f * q.y;
    vec2 g = iS.xy;
    wp = vec3(iA.x + off.x, iA.y + 0.028 + dot(g, off), iA.z + off.y);
    sAl = q.y;
    lat = q.x;
    hw = R;
    load = iW.z;
    t3 = normalize(vec3(f.x, dot(g, f), f.y));
    r3 = normalize(vec3(r.x, dot(g, r), r.y));
  }
  vec3 n3 = normalize(cross(r3, t3));
  if (n3.y < 0.0) n3 = -n3;
  vW = wp;
  vSL = vec2(sAl, lat);
  vSeg = vec4(hw, load, iK.y, kind);
  vInfo = vec4(max(age, 0.0), iK.w, iK.z, life * ring);
  vT3 = t3;
  vR3 = r3;
  vN3 = n3;
  vCA = iCA;
  vCB = iCB;
  vCC = iCC;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}
`,Cy=`
uniform vec4 uWlInk;
uniform vec4 uWlBrush;
uniform vec4 uWlBrush2;
uniform vec4 uWlPaint;
uniform vec3 uWlBodyMin;
uniform vec3 uWlBodyMax;
uniform vec3 uWlCrownMin;
uniform vec3 uWlCrownMax;
uniform vec3 uWlPodMin;
uniform vec3 uWlPodMax;
varying vec3 vW;
varying vec2 vSL;
varying vec4 vSeg;
varying vec4 vInfo;
varying vec3 vT3;
varying vec3 vR3;
varying vec3 vN3;
varying vec3 vCA;
varying vec3 vCB;
varying vec3 vCC;
// same analytic building shadow as the white ground (so paint darkens where the ground does)
float wlInkSlab(vec3 p, vec3 bmin, vec3 bmax) {
  vec3 rd = uMsSunDir;
  rd = vec3(rd.x >= 0.0 ? 1.0 : -1.0, rd.y >= 0.0 ? 1.0 : -1.0, rd.z >= 0.0 ? 1.0 : -1.0) * max(abs(rd), vec3(1e-4));
  vec3 inv = 1.0 / rd;
  vec3 t0 = (bmin - p) * inv;
  vec3 t1 = (bmax - p) * inv;
  vec3 tl = min(t0, t1);
  vec3 th = max(t0, t1);
  float tn = max(max(tl.x, tl.y), max(tl.z, 0.0));
  float tf = min(min(th.x, th.y), th.z);
  float len = max(tf - tn, 0.0);
  return smoothstep(0.0, 1.0, len / (0.8 + tn * 0.035));
}
float wlInkShadow(vec3 p) {
  float o = max(wlInkSlab(p, uWlBodyMin, uWlBodyMax), wlInkSlab(p, uWlCrownMin, uWlCrownMax));
  o = max(o, wlInkSlab(p, uWlPodMin, uWlPodMax));
  return 1.0 - o * uWlPaint.w;
}
float wlInkSeg(vec2 p, vec2 a, vec2 b, float r) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float t = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * t) - r;
}
// subtractive-ish pigment mix: between linear and geometric mean (blue + yellow -> green, not grey)
vec3 wlPig(vec3 a, vec3 b, float t) {
  vec3 la = log(max(a, vec3(0.015)));
  vec3 lb = log(max(b, vec3(0.015)));
  return mix(mix(a, b, t), exp(mix(la, lb, t)), 0.55);
}
// stroke field: s = metres along the stroke, l = metres across; returns (height 0..~1.6, paint cover 0..1)
vec2 wlSegField(float s, float l, float hw, float load, float sEnd, float seed, float lod) {
  float vn = l / hw;
  float an = abs(vn);
  float side = vn >= 0.0 ? 1.0 : 0.0;
  float bris = uWlBrush.x;
  float dryAmt = pow(clamp(1.0 - load, 0.0, 1.0), 1.5) * uWlBrush.y;
  dryAmt = clamp(dryAmt + an * an * 0.22 * uWlBrush.y * (1.0 - load * 0.6), 0.0, 0.97);
  float rag = 1.0 - 0.07 * msNoise(vec2(s * 7.0, seed + side * 5.0)) - 0.05 * msNoise(vec2(s * 23.0, seed * 1.7 + side * 3.0)) - 0.10 * dryAmt;
  float capS = max(0.95 * hw - s, 0.0) / (0.95 * hw);
  float rem = 1.0e3;
  float headN = 0.0;
  if (sEnd < 0.0) {
    rem = -sEnd - s;
    headN = max(0.7 * hw - rem, 0.0) / (0.7 * hw);
  } else if (sEnd > 0.0) {
    rem = sEnd - s;
  }
  float rr = length(vec2(max(capS, headN), vn));
  float cover = 1.0 - smoothstep(-0.05, 0.03, rr - rag);
  float bi = vn * bris * 0.5;
  float st = 0.6 * msNoise(vec2(bi + seed, s * 0.5)) + 0.4 * msNoise(vec2(bi * 3.3 + seed * 0.7, s * 2.1 + 3.0));
  float pres = smoothstep(dryAmt - 0.07, dryAmt + 0.07, st);
  if (sEnd > 0.0) {
    float bk = floor((vn * 0.5 + 0.5) * bris);
    float hb = msHash12(vec2(bk, seed));
    float tmax = hw * uWlBrush2.w;
    pres *= smoothstep(0.0, 0.03, rem - tmax * (1.0 - hb) * 0.85);
  }
  cover *= pres;
  float g = msNoise(vec2(vn * bris * 2.0, s * 1.4 + seed * 2.0));
  float gf = mix(0.5, msNoise(vec2(vn * bris * 4.1 + 7.0, s * 3.0 + seed)), lod);
  float rim = exp(-pow((an - 0.80) / 0.13, 2.0));
  float prs = exp(-max(s, 0.0) / (hw * 1.6));
  float h = (0.35 + 0.65 * load) * (0.45 + 0.30 * g + 0.18 * gf + 0.45 * rim * load + 0.5 * prs);
  return vec2(h * cover, cover);
}
// dabs: p = (across, along) in metres; R = radius
vec2 wlDabField(vec2 p, float R, float kind, float seed) {
  float bris = uWlBrush.x;
  vec2 q = p / R;
  float h = 0.0;
  float cover = 0.0;
  if (kind < 1.5 || kind > 2.5) {
    vec2 qe = kind < 1.5 ? vec2(q.x, (q.y - 0.1) / 1.25) : q * 1.05;
    float d = length(qe);
    float ang = atan(qe.x, qe.y);
    float rag = 1.0 - 0.10 * msNoise(vec2(ang * 2.2 + seed, seed)) - 0.06 * msNoise(vec2(ang * 7.0, seed * 1.3 + 2.0));
    cover = 1.0 - smoothstep(-0.05, 0.03, d - rag);
    float g = msNoise(vec2(q.x * bris, q.y * 0.3 + seed * 2.0));
    h = cover * (0.8 + 0.3 * g + 0.6 * exp(-pow((d - 0.82) / 0.12, 2.0)));
    if (kind > 2.5) {
      float an2 = atan(q.y, q.x);
      float cells = 17.0;
      float ci = floor((an2 + 3.14159265) / 6.2831853 * cells);
      float h1 = msHash12(vec2(ci, seed * 13.0));
      float h2 = msHash12(vec2(ci + 7.0, seed));
      float h3 = msHash12(vec2(ci * 3.1, seed + 2.0));
      float ac = (ci + 0.5 + (h1 - 0.5) * 0.6) / cells * 6.2831853 - 3.14159265;
      vec2 c = vec2(cos(ac), sin(ac)) * (1.35 + h2 * 1.5);
      float rad = 0.07 + 0.17 * h3;
      float dd = min(length(q - c) - rad, wlInkSeg(q, c * 0.72, c, rad * 0.35));
      dd = min(dd, length(q - c * (0.6 + 0.2 * h3)) - rad * 0.45);
      float dc = 1.0 - smoothstep(-0.03, 0.02, dd);
      cover = max(cover, dc);
      h = max(h, dc * (0.6 + 0.9 * clamp(-dd / rad, 0.0, 1.0)));
    }
  } else {
    float d = length(q);
    float ang = atan(q.x, q.y);
    float rag = 1.0 - 0.16 * msNoise(vec2(ang * 1.6 + seed, seed * 0.3)) - 0.07 * msNoise(vec2(ang * 5.0, seed + 4.0));
    cover = 1.0 - smoothstep(-0.05, 0.03, d - rag);
    float sw = msNoise(vec2(ang * 2.5 + d * 5.0 + seed, d * 7.0));
    h = cover * (0.7 + 1.1 * max(1.0 - d * d, 0.0) + 0.45 * sw + 0.35 * exp(-pow((d - 0.85) / 0.10, 2.0)));
  }
  return vec2(h, cover);
}
void main() {
  float fade = vInfo.w;
  if (fade <= 0.0) discard;
  float kind = vSeg.w;
  float seed = vInfo.y;
  float dist = length(vW - cameraPosition);
  float lod = 1.0 - smoothstep(uWlBrush2.x, uWlBrush2.y, dist);
  float s = vSL.x;
  float l = vSL.y;
  float hw = max(vSeg.x, 1.0e-3);
  float load = clamp(vSeg.y, 0.0, 1.0);
  float es = 0.006;
  float el = 0.0025;
  vec2 f0;
  vec2 fs = vec2(0.0);
  vec2 fl = vec2(0.0);
  if (kind < 0.5) {
    f0 = wlSegField(s, l, hw, load, vSeg.z, seed, lod);
  } else {
    f0 = wlDabField(vec2(l, s), hw, kind, seed);
  }
  float a = clamp(f0.y, 0.0, 1.0) * fade * (1.0 - smoothstep(140.0, 240.0, dist));
  if (!(a == a) || a < 0.004) discard;
  vec3 n = vN3;
#ifndef WL_LOW
  if (lod > 0.0) {
    if (kind < 0.5) {
      fs = wlSegField(s + es, l, hw, load, vSeg.z, seed, lod);
      fl = wlSegField(s, l + el, hw, load, vSeg.z, seed, lod);
    } else {
      fs = wlDabField(vec2(l, s + es), hw, kind, seed);
      fl = wlDabField(vec2(l + el, s), hw, kind, seed);
    }
    float imp = uWlInk.w * lod;
    float dhs = clamp((fs.x - f0.x) / es * imp, -1.5, 1.5);
    float dhl = clamp((fl.x - f0.x) / el * imp, -1.5, 1.5);
    n = normalize(vN3 - dhs * vT3 - dhl * vR3);
  }
#endif
  float age = vInfo.x;
  float wet = (1.0 - smoothstep(0.0, uWlInk.z, age)) * vInfo.z;
  vec2 cq = kind < 0.5 ? vec2(l / hw, s) : vec2(l / hw, s / hw * 0.6);
  float swirl = (kind > 1.5 && kind < 2.5) ? atan(l, s) * 0.6 + length(vec2(l, s)) / hw * 1.2 : 0.0;
  float m1 = 0.65 * msNoise(vec2(cq.x * 2.6 + seed + swirl, cq.y * 0.24)) + 0.35 * msNoise(vec2(cq.x * 8.0 - seed, cq.y * 0.7 + 1.0));
  float prog = 1.0 - load;
  float t1 = smoothstep(0.40, 0.62, m1 + prog * 0.30 - 0.10);
  float m2 = msNoise(vec2(cq.x * 4.6 + 13.0 + seed * 1.3 + swirl, cq.y * 0.33 + 5.0));
  float t2 = smoothstep(0.66, 0.84, m2) * 0.9;
  vec3 alb = wlPig(vCA, vCB, t1);
  alb = wlPig(alb, vCC, t2);
  float fil = msNoise(vec2(cq.x * uWlBrush.x * 1.3 + 3.0, cq.y * 0.9 + seed));
  alb = wlPig(alb, t1 > 0.5 ? vCA : vCB, smoothstep(0.80, 0.95, fil) * 0.55 * lod);
  float lu = dot(alb, vec3(0.2126, 0.7152, 0.0722));
  alb = max(mix(vec3(lu), alb, uWlPaint.x), vec3(0.0));
  alb *= mix(1.03, 0.90, wet);
  alb = min(alb, vec3(uWlPaint.y));
  float cav = mix(1.0, 0.84 + 0.16 * clamp(f0.x / 1.2, 0.0, 1.0), lod);
  float sh = wlInkShadow(vW);
  vec3 refW = msLight(uMsWhite.rgb, vec3(0.0, 1.0, 0.0), 1.0, 1.0);
  float kx = uMsWhite.w / max(dot(refW, vec3(0.2126, 0.7152, 0.0722)), 1.0e-3);
  vec3 col = msLight(alb, n, sh, cav) * kx;
  vec3 V = normalize(cameraPosition - vW + vec3(0.0, 1.0e-4, 0.0));
  vec3 H = normalize(V + uMsSunDir);
  float glo = mix(0.12, 1.0, wet);
  float spec = pow(max(dot(n, H), 0.0), mix(18.0, 90.0, wet)) * glo * uWlBrush.z * sh;
  float fr = min(0.04 + 0.96 * pow(1.0 - max(dot(n, V), 0.0), 5.0), 0.35);
  vec3 env = msSky(reflect(-V, n)) * fr * uWlBrush.w * (0.2 + 0.8 * wet);
  vec3 hi = min(uMsSunColor * spec + env, vec3(uWlBrush2.z));
  col += hi * clamp(f0.y, 0.0, 1.0);
  col = msFog(col, vW);
  gl_FragColor = vec4(msSafe(col), clamp(a, 0.0, 1.0));
  ${sn}
}
`,vi=Math.PI/180,L2=e=>{for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e},Iy=(e,t,o)=>e+L2(t-e)*o,On=e=>typeof e=="number"&&Number.isFinite(e);function Fy(e){let t=e;for(On(t)||(t=0);t>180;)t-=360;for(;t<-180;)t+=360;let o=0;for(;o<Jl.length-2&&Jl[o+1].a<t;)o++;const n=Jl[o],a=Jl[o+1],i=Math.min(1,Math.max(0,(t-n.a)/Math.max(1e-6,a.a-n.a))),s=i*i*(3-2*i);return[0,1,2].map(r=>dd[n.c[r]].map((l,u)=>l+(dd[a.c[r]][u]-l)*s))}function ff(e,t,o,n,a,i,s,r,l){const u=e.length/3;for(let c=0;c<=s;c++){const f=c/s,h=l?o*Math.pow(n/o,f):o+(n-o)*f;for(let m=0;m<=r;m++){const d=a+(i-a)*m/r;e.push(h*Math.sin(d),0,h*Math.cos(d))}}for(let c=0;c<s;c++)for(let f=0;f<r;f++){const h=u+c*(r+1)+f,m=h+1,d=h+r+1,p=d+1;t.push(h,d,m,m,d,p)}}async function Ey(e){const{THREE:t,L:o}=e,n=e.quality==="low",a=e.shared,i=new t.Group;i.name="whiteland";const s=e.random(2811),{rIn:r,rSky:l,gap:u}=o.RING,c=o.SEAM.band,f=o.SITE.podium,h=o.SITE.body,m=o.GROUND_Y,d=[],p=[];ff(d,p,0,r+4,-Math.PI,Math.PI,6,n?128:192,!1);const v=(u+.35)*vi;ff(d,p,r-6,l*.985,-v,v,n?24:36,n?28:40,!0),ff(d,p,r-6,l*.985,Math.PI-v,Math.PI+v,n?24:36,n?28:40,!0);const g=new t.BufferGeometry;g.setAttribute("position",new t.Float32BufferAttribute(d,3)),g.setIndex(p),g.computeBoundingSphere();const x=[u,-u,180-u,-(180-u)].map(_=>[Math.sin(_*vi),Math.cos(_*vi)]),b=jn(t,e,{uniforms:{uWlRing:{value:new t.Vector4(r,c,u*vi,l)},uWlRays0:{value:new t.Vector4(x[0][0],x[0][1],x[1][0],x[1][1])},uWlRays1:{value:new t.Vector4(x[2][0],x[2][1],x[3][0],x[3][1])},uWlTune:{value:new t.Vector4(kt.fibre,kt.mottle,kt.shadow,kt.farFadeStart)},uWlTune2:{value:new t.Vector4(kt.guide,0,0,0)},uWlPod:{value:new t.Vector4((f.x0+f.x1)/2,(f.z0+f.z1)/2,(f.x1-f.x0)/2,(f.z1-f.z0)/2)},uWlBodyMin:{value:new t.Vector3(h.x0,m,h.z0)},uWlBodyMax:{value:new t.Vector3(h.x1,h.cornice,h.z1)},uWlCrownMin:{value:new t.Vector3(-42.6,m,-2.6)},uWlCrownMax:{value:new t.Vector3(42.6,45,28.6)},uWlPodMin:{value:new t.Vector3(f.x0,m,f.z0)},uWlPodMax:{value:new t.Vector3(f.x1,o.FLOOR_Y,f.z1)}},defines:n?{WL_LOW:1}:{},vertexShader:hd,fragmentShader:zy,side:t.DoubleSide}),A=new t.Mesh(g,b);A.name="wl-ground",A.position.y=m,A.frustumCulled=!1,A.renderOrder=-2,i.add(A),await e.yieldFrame();const y=.55*vi,w=.38*vi,M=jn(t,e,{uniforms:{uWlSun:{value:new t.Vector4(Math.cos(y),Math.cos(w),kt.sunDisc,0)},uWlCloud:{value:new t.Vector4(kt.cloud,0,0,0)}},vertexShader:hd,fragmentShader:Py,side:t.BackSide,depthWrite:!1}),L=new t.Mesh(new t.SphereGeometry(l*1.2,n?32:48,n?16:24),M);L.name="wl-sky",L.renderOrder=-10,L.frustumCulled=!1,i.add(L),await e.yieldFrame();const k=n?kt.inkCountLow:kt.inkCountHigh,z=new t.PlaneGeometry(1,1),G=new t.InstancedBufferGeometry;G.index=z.index,G.setAttribute("position",z.getAttribute("position"));const N=(_,J)=>{const xe=new Float32Array(k*J),he=new t.InstancedBufferAttribute(xe,J);return he.setUsage(t.DynamicDrawUsage),G.setAttribute(_,he),he},Z=N("iA",4),Y=N("iB",4),se=N("iN",4),C=N("iW",4),R=N("iS",4),I=N("iK",4),ae=N("iCA",3),oe=N("iCB",3),H=N("iCC",3),fe=[Z,Y,se,C,R,I,ae,oe,H];for(let _=0;_<k;_++)R.array[_*4+2]=-1e9,C.array[_*4]=.1,C.array[_*4+1]=.1;G.instanceCount=k,G.boundingSphere=new t.Sphere(new t.Vector3(0,0,0),o.BOUNDS.radius+50);const X={uWlNow:{value:0},uWlCount:{value:0},uWlInk:{value:new t.Vector4(k,kt.inkLife,kt.inkDry,kt.impasto)},uWlBrush:{value:new t.Vector4(kt.bristles,kt.dryBrush,kt.gloss,kt.sheen)},uWlBrush2:{value:new t.Vector4(kt.lodNear,kt.lodFar,kt.specMax,kt.tailLen)},uWlPaint:{value:new t.Vector4(kt.saturation,kt.albedoMax,0,kt.shadow)},uWlBodyMin:{value:new t.Vector3(h.x0,m,h.z0)},uWlBodyMax:{value:new t.Vector3(h.x1,h.cornice,h.z1)},uWlCrownMin:{value:new t.Vector3(-42.6,m,-2.6)},uWlCrownMax:{value:new t.Vector3(42.6,45,28.6)},uWlPodMin:{value:new t.Vector3(f.x0,m,f.z0)},uWlPodMax:{value:new t.Vector3(f.x1,o.FLOOR_Y,f.z1)}},O=jn(t,e,{uniforms:X,defines:n?{WL_LOW:1}:{},vertexShader:Ty,fragmentShader:Cy,transparent:!0,depthWrite:!1,depthTest:!0,blending:t.NormalBlending,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:t.DoubleSide}),$e=new t.Mesh(G,O);$e.name="wl-ink",$e.frustumCulled=!1,$e.renderOrder=3,i.add($e);let qe=0,ve=0,Ge=0,Pe=0,je=1/0,U=-1,Re=!1;const ge={last:null,air:0,flew:!1,still:0,heading:null,v:0,wall:0};let te=null;const ht=_=>Math.min(1,Math.max(0,_)),_t=(_,J,xe)=>{const he=ht((xe-_)/(J-_));return he*he*(3-2*he)};function it(_,J,xe){const he=a.state.heightAt;let We=typeof he=="function"?he(_,J):null,ft=0,Qe=0;if(!On(We)||On(xe)&&Math.abs(We-xe)>.45)We=On(xe)?xe:m;else{const Nt=he(_+.25,J),st=he(_-.25,J),wt=he(_,J+.25),St=he(_,J-.25);[Nt,st,wt,St].every(On)&&Math.abs(Nt-st)<.6&&Math.abs(wt-St)<.6&&(ft=Math.max(-1.2,Math.min(1.2,(Nt-st)/(2*.25))),Qe=Math.max(-1.2,Math.min(1.2,(wt-St)/(2*.25))))}return[We,ft,Qe]}function Wt(_){_<je&&(je=_),_>U&&(U=_),U-je>k/2&&(Re=!0)}function bt(){const _=ve;return ve=(ve+1)%k,_}function Ut(_,J){ae.array.set(J[0],_*3),oe.array.set(J[1],_*3),H.array.set(J[2],_*3)}const co=_=>_t(kt.dryFrom,kt.dryTo,_),mo=(_,J)=>ht(Math.pow(Math.max(_,0),.6))*(1-.5*J);function Tt(_,J,xe,he){const We=1+kt.press*Math.exp(-_/.3),ft=1+.05*Math.sin(_*2.3+he.ph)+.03*Math.sin(_*5.9+he.ph2);return kt.brushWidth*.5*We*(.86+.14*J)*(1-.12*xe)*ft}function on(_,J,xe,he,We,ft){const[Qe,Ct,Nt]=it(_,J,xe),st=mo(We,ft);return{x:_,y:Qe,z:J,gx:Ct,gz:Nt,s:he,load:st,hw:Tt(he,st,ft,te),nx:1,nz:0}}function Jt(_){const J=_.slot,xe=_.A,he=_.B,We=Math.hypot(xe.nx,xe.nz)||1,ft=Math.hypot(he.nx,he.nz)||1;Z.array.set([xe.x,xe.y,xe.z,xe.s],J*4),Y.array.set([he.x,he.y,he.z,he.s],J*4),se.array.set([xe.nx,xe.nz,he.nx,he.nz],J*4),C.array.set([xe.hw,he.hw,xe.load,he.load],J*4),R.array.set([(xe.gx*xe.nx+xe.gz*xe.nz)/We,(he.gx*he.nx+he.gz*he.nz)/ft,_.t0,_.serial],J*4),I.array.set([0,_.sEnd,_.k.oil,_.k.seed],J*4),Ut(J,_.k.cols),Wt(J)}function vo(_,J,xe,he,We,ft,Qe,Ct){if(o.ownerOf(J,xe)==="interior")return;const[Nt,st,wt]=it(J,xe,he);if(!On(Nt))return;const St=bt();Z.array.set([J,Nt,xe,0],St*4),Y.array.set([J,Nt,xe,0],St*4),se.array.set([We,ft,0,0],St*4),C.array.set([Qe,1,1,1],St*4),R.array.set([st,wt,qe,Ge++],St*4),I.array.set([_,0,Ct.oil*1.15,Ct.seed+_*3.7],St*4),Ut(St,Ct.cols),Wt(St)}function eo(_,J,xe,he,We,ft,Qe){if(o.ownerOf(_,J)==="interior"){te=null;return}const Ct=Fy(Math.atan2(_+he*260,J+We*260)/vi),Nt=Pe%3;Pe++;const st=[Ct[Nt],Ct[(Nt+1)%3],Ct[(Nt+2)%3]].map(St=>St.map(q=>Math.min(.9,Math.max(.015,Math.pow(q,1.12)*.92*(.95+s()*.1))))),wt=co(ft);if(te={seed:s()*37.3,oil:.85+s()*.3,cols:st,ph:s()*6.283,ph2:s()*6.283,paint:1,dryV:wt,last:null,lastDir:null,prev:null,tip:null,hist:[]},te.last=on(_,J,xe,0,1,wt),!On(te.last.y)){te=null;return}te.last.nx=-We,te.last.nz=he,Qe&&vo(1,_+he*te.last.hw*.1,J+We*te.last.hw*.1,xe,he,We,te.last.hw*1.05,te)}function Bt(_){const J=te;if(te=null,!J)return;const xe=J.hist.slice();if(J.tip&&xe.push(J.tip),!xe.length)return;const he=xe[xe.length-1],We=he.B.s,ft=he.B.hw,Qe=ft*(_==="stop"?1.5:_==="dry"?4:3.5),Ct=new Set;for(const st of xe)for(const wt of[st.A,st.B]){if(Ct.has(wt)||(Ct.add(wt),wt.s<=We-Qe))continue;const St=ht((We-wt.s)/Qe),q=St*St*(3-2*St);wt.hw*=_==="stop"?.82+.18*q:.35+.65*q,_!=="stop"&&(wt.load*=.55+.45*q)}const Nt=ft*kt.tailLen;for(const st of xe)_==="stop"?st.sEnd=st===he?-We:0:st.sEnd=st.B.s>We-Nt-.001?We:0,Jt(st);if(_==="stop"){const st=J.lastDir?J.lastDir[0]:he.B.nz,wt=J.lastDir?J.lastDir[1]:-he.B.nx,St=ft*(.72+.28*ht(J.paint+.3));vo(2,he.B.x+st*ft*.15,he.B.z+wt*ft*.15,he.B.y,st,wt,St,J)}}function yo(_,J,xe,he){const We=te.last,ft=_-We.x,Qe=J-We.z,Ct=Math.hypot(ft,Qe);if(Ct<.01)return;const Nt=ft/Ct,st=Qe/Ct;te.dryV+=(co(he)-te.dryV)*.1;const wt=kt.strokeLen*(1+kt.speedStretch*te.dryV),St=te.paint-Ct/wt,q=on(_,J,xe,We.s+Ct,St,te.dryV);if(!On(q.y)||Math.abs(q.y-We.y)>kt.stepBreak||o.ownerOf(_,J)==="interior"){Bt("lift"),eo(_,J,xe,Nt,st,he,!0);return}if(q.nx=-st,q.nz=Nt,te.prev&&te.lastDir&&Ct>.04){const to=-te.lastDir[1],ko=te.lastDir[0];let uo=to-st,E=ko+Nt;const V=Math.hypot(uo,E);if(V>1e-4){uo/=V,E/=V;const ee=1/Math.max(.6,uo*to+E*ko);We.nx=uo*ee,We.nz=E*ee,Jt(te.prev)}}else te.prev||(We.nx=-st,We.nz=Nt);te.tip||(te.tip={slot:bt(),A:We,B:q,t0:qe,serial:Ge++,sEnd:0,k:te});const Ie=te.tip;Ie.B=q,Ie.sEnd=-q.s,Jt(Ie);const rt=kt.segLen*Math.min(2.2,1+.12*he);let mt=0;te.lastDir&&(mt=Math.acos(Math.max(-1,Math.min(1,Nt*te.lastDir[0]+st*te.lastDir[1])))),(Ct>=rt||mt>kt.turnCut&&Ct>.06)&&(Ie.sEnd=0,Jt(Ie),te.paint=St,te.prev=Ie,te.hist.push(Ie),te.hist.length>8&&te.hist.shift(),te.last=q,te.lastDir=[Nt,st],te.tip=null,te.paint<=0&&(Bt("dry"),eo(_,J,xe,Nt,st,he,!0)))}function Te(){if(!(U<0)){for(const _ of fe)_.clearUpdateRanges&&_.clearUpdateRanges(),!Re&&_.addUpdateRange&&_.addUpdateRange(je*_.itemSize,(U-je+1)*_.itemSize),_.needsUpdate=!0;je=1/0,U=-1,Re=!1}}function Se(_){const J=typeof performance<"u"&&performance.now?performance.now()/1e3:qe,xe=ge.wall?Math.min(.25,Math.max(1/240,J-ge.wall)):1/60;if(ge.wall=J,!_||!On(_.x)||!On(_.z)){Bt("lift"),ge.last=null,ge.air=0,ge.wall=0;return}const he=_.x,We=_.z,ft=On(_.y)?_.y:null,Qe=ge.last;ge.last={x:he,z:We};const Ct=Qe?he-Qe.x:0,Nt=Qe?We-Qe.z:0,st=Math.hypot(Ct,Nt);if(st>kt.teleport){Bt("lift"),ge.air=0,ge.flew=!1;return}if(st>1e-4){const mt=Math.atan2(Ct,Nt);ge.heading=ge.heading==null?mt:Iy(ge.heading,mt,.35)}ge.heading==null&&(ge.heading=On(_.yaw)?L2(Math.PI+_.yaw):0);const wt=Math.min(20,st/xe);if(ge.v+=(wt-ge.v)*.3,_.flying){Bt("lift"),ge.flew=!0,ge.air=0;return}if(!_.grounded){ge.air++,ge.air===kt.airFrames&&Bt("lift");return}const St=ge.air>=kt.airFrames&&!ge.flew;ge.air=0,ge.flew=!1;const q=Math.max(ge.v,On(_.speed)&&_.speed>0&&wt>.2?Math.min(_.speed,wt*1.5):0),Ie=Math.sin(ge.heading),rt=Math.cos(ge.heading);if(St){Bt("lift"),eo(he,We,ft,Ie,rt,q,!1),te&&vo(3,he,We,ft,Ie,rt,te.last.hw*1.25,te),ge.still=0;return}if(st>1e-4){if(ge.still=0,!te){const mt=Qe?Qe.x:he,to=Qe?Qe.z:We;eo(mt,to,ft,Ie,rt,q,!0)}te&&yo(he,We,ft,q)}else ge.still++,ge.still===kt.stillFrames&&te&&Bt("stop")}function Ce(){te=null;for(let _=0;_<k;_++)R.array[_*4+2]=-1e9;je=0,U=k-1,Re=!0}const Ae=p.length/3,we=(n?32:48)*(n?16:24)*2,_e={tris:Ae+we+k*2,draws:3};return{group:i,update(_,J,xe){On(_)&&(qe=_),X.uWlNow.value=qe,X.uWlCount.value=Ge,Te(),xe&&xe.position&&L.position.copy(xe.position)},setZone(_){i.visible=!0,$e.visible=!0},setExploring(_){_||(Bt("lift"),ge.last=null,ge.air=0,ge.still=0)},setWalker:Se,clearInk:Ce,explore:{heightAt:(_,J)=>o.ownerOf(_,J)==="whiteland"?m:null,blockers:[],hazards:[],interactables:[]},stats:_e,dispose(){Nl(i)}}}const To={paintStart:17,paintEnd:135,riseEnd:100,almondTrees:46,blossomPerTree:120,sunflowers:2600,wheatTufts:9e3,crows:72,villageHouses:46,townHouses:52,lamps:18,petals:900,swirl:1,lampGain:1,wind:1,lowScale:.55},za=Math.PI/180,qs=-165,jc=-15,Bn=[{id:"rhone",a0:-200,a1:-134},{id:"starry",a0:-134,a1:-100},{id:"wheat",a0:-100,a1:-68},{id:"sunflowers",a0:-68,a1:-41},{id:"almond",a0:-41,a1:20}],K0=5,ln={r:445,a0:-160,a1:-135,halfW:26,water:-1.2,bed:-4.2},Us={r:495,a:-113},Fi={r:335,a:-124,h:38},Ho={a:-84,r0:250,r1:640,spread0:2.5,spreadK:.018,wCenter:1.8,wSide:1.4},pf=1440,A2=1400,Ny=e=>Math.min(1,Math.max(0,e)),ha=(e,t,o)=>{const n=Ny((o-e)/(t-e));return n*n*(3-2*n)},rn=(e,t)=>[e*Math.sin(t*za),e*Math.cos(t*za)],md=(e,t)=>Math.atan2(e,t)/za;function ec(e,t){let o=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)|0;return o=Math.imul(o^o>>>13,1274126177),o^=o>>>16,(o>>>0)/4294967296}function $y(e,t){const o=Math.floor(e),n=Math.floor(t),a=e-o,i=t-n,s=a*a*(3-2*a),r=i*i*(3-2*i),l=ec(o,n),u=ec(o+1,n),c=ec(o,n+1),f=ec(o+1,n+1);return l+(u-l)*s+(c-l)*r+(l-u-c+f)*s*r}function $0(e,t){let o=0,n=.5;for(let a=0;a<3;a++)o+=n*$y(e,t),e=e*2.03+17.1,t=t*2.03-9.3,n*=.5;return o/.875}function vd(e){const t=Bn.map(n=>ha(n.a0-K0,n.a0+K0,e)*(1-ha(n.a1-K0,n.a1+K0,e))),o=t.reduce((n,a)=>n+a,0)||1;return t.map(n=>n/o)}function k2(e){return ha(ln.a0,ln.a0+5,e)*(1-ha(ln.a1-5,ln.a1,e))}function Ry(e,t){if(e<Ho.r0-10||e>Ho.r1+30)return[1e4,0];const o=Ho.spread0+Math.max(0,e-Ho.r0)*Ho.spreadK,n=Math.abs(t-Ho.a)*za*e-Ho.wCenter,a=Math.min(Math.abs(t-(Ho.a-o)),Math.abs(t-(Ho.a+o)))*za*e-Ho.wSide;return n<a?[n,0]:[a,1]}function _y(e,t,o,n,a){switch(Bn[e].id){case"rhone":{let i=1.2+1.8*$0(n*.012,a*.012);t>470?i+=Math.min(3.2,(t-470)*.3)+ha(640,920,t)*22*$0(n*.005+2,a*.005):i+=(445-Math.min(t,445))*.004;const s=ln.halfW*k2(o);if(s>.5){const r=1-ha(s*.55,s+12,Math.abs(t-ln.r));i=i*(1-r)+ln.bed*r}return i}case"starry":{let i=3*$0(n*.01,a*.01)+ha(560,820,t)*(30+60*$0(n*.004+5,a*.004));const[s,r]=rn(Us.r,Us.a),[l,u]=rn(Fi.r,Fi.a);return i-=3.5*Math.exp(-((n-s)**2+(a-r)**2)/9025),i+=6*Math.exp(-((n-l)**2+(a-u)**2)/1225),i}case"wheat":return 2.4*Math.sin(t*.028+2*Math.sin(o*za*7))+2.5*$0(n*.011,a*.011)+ha(620,880,t)*16;case"sunflowers":return Math.min(13,Math.max(0,t-250)*.022)+2*$0(n*.013+7,a*.013);default:{const[i,s]=rn(380,-30);return 2.6*$0(n*.015,a*.015)+8*Math.exp(-((n-i)**2+(a-s)**2)/5625)+ha(650,900,t)*24*$0(n*.004,a*.004+3)}}}const so=e=>Number.isInteger(e)?e.toFixed(1):String(e),gd=`
uniform vec4 uVgRays0;
uniform vec4 uVgRays1;
uniform vec4 uVgRing;
uniform vec4 uVgCtl;
float vgRayDist(vec2 xz, vec2 u) {
  float along = dot(xz, u);
  return along > 0.0 ? abs(xz.x * u.y - xz.y * u.x) : 1e4;
}
float vgSeam(vec2 xz) {
  float r = length(xz);
  float dC = abs(r - uVgRing.x);
  float dR = min(min(vgRayDist(xz, uVgRays0.xy), vgRayDist(xz, uVgRays0.zw)), min(vgRayDist(xz, uVgRays1.xy), vgRayDist(xz, uVgRays1.zw)));
  return min(dC, dR);
}
float vgSeamW(vec2 xz) {
  return smoothstep(uVgRing.y, uVgRing.y * 2.5, vgSeam(xz));
}
float vgPaint(vec2 xz) {
  float s = vgSeam(xz);
  float p = smoothstep(uVgRing.z, uVgRing.w, s);
  float nz = msFbm(xz * 0.025 + 3.3);
  return clamp(p + (nz - 0.5) * 2.2 * p * (1.0 - p), 0.0, 1.0);
}
float vgAz(vec2 xz) {
  return degrees(atan(xz.x, xz.y));
}
float vgWin(float a, float a0, float a1) {
  return smoothstep(a0 - ${so(K0)}, a0 + ${so(K0)}, a) * (1.0 - smoothstep(a1 - ${so(K0)}, a1 + ${so(K0)}, a));
}
// weights: x rhone, y starry, z wheat, w sunflowers; almond = 1 - sum
vec4 vgZones(vec2 xz) {
  float a = vgAz(xz);
  vec4 w = vec4(vgWin(a, ${so(Bn[0].a0)}, ${so(Bn[0].a1)}), vgWin(a, ${so(Bn[1].a0)}, ${so(Bn[1].a1)}), vgWin(a, ${so(Bn[2].a0)}, ${so(Bn[2].a1)}), vgWin(a, ${so(Bn[3].a0)}, ${so(Bn[3].a1)}));
  float wa = vgWin(a, ${so(Bn[4].a0)}, ${so(Bn[4].a1)});
  float s = max(w.x + w.y + w.z + w.w + wa, 1e-4);
  return w / s;
}
float vgNight(vec2 xz) {
  vec4 z = vgZones(xz);
  return z.x + z.y + 0.42 * z.z;
}
vec3 vgLight(vec3 alb, vec3 n, vec3 p, float ao) {
  vec3 day = msLight(alb, n, 1.0, ao);
  float nk = vgNight(p.xz);
  if (nk <= 0.001) return day;
  vec3 mdir = normalize(vec3(-0.55, 0.45, -0.25));
  vec3 amb = mix(vec3(0.05, 0.07, 0.15), vec3(0.17, 0.23, 0.42), n.y * 0.5 + 0.5);
  vec3 night = alb * (amb * ao * 1.7 + vec3(0.42, 0.48, 0.64) * max(dot(n, mdir), 0.0) * 0.6);
  return mix(day, night, nk);
}
// paper -> pencil -> watercolour -> oil, driven by distance from the seam
vec3 vgStage(vec3 oil, vec3 alb, vec3 p, float lines) {
  float P = vgPaint(p.xz);
  if (P >= 0.999) return oil;
  vec3 paper = msWhiteGround(p.xz);
  float kS = smoothstep(0.0, 0.22, P);
  float kW = smoothstep(0.28, 0.58, P);
  float kO = smoothstep(0.58, 0.92, P);
  float ln = clamp(lines, 0.0, 1.0);
  vec3 sketch = paper * (1.0 - 0.42 * ln);
  vec3 wash = paper * clamp(0.16 + alb * 1.3, 0.0, 1.0) * (1.0 - 0.18 * ln);
  float bleed = exp(-pow((P - 0.31) / 0.035, 2.0));
  vec3 c = mix(paper, sketch, kS);
  c = mix(c, wash, kW);
  c = mix(c, c * clamp(0.25 + alb * 1.5, 0.0, 1.0), bleed * 0.55 * (1.0 - kO));
  return mix(c, oil, kO);
}
vec3 vgFinish(vec3 col, vec3 p) {
  col = msFog(col, p);
  vec3 dirv = normalize(p - cameraPosition + vec3(0.0, 1e-4, 0.0));
  vec3 fc = mix(uMsFog.rgb, msSky(dirv), 0.35);
  float farK = smoothstep(620.0, ${so(A2*.97)}, length(p.xz - cameraPosition.xz));
  return mix(col, fc, farK * vgSeamW(p.xz));
}
float vgStroke(vec2 p, float ang, vec2 sc) {
  float c = cos(ang);
  float s = sin(ang);
  vec2 q = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  return msNoise(q * sc);
}
`,Dy=`
// pencil outline + hatching for objects (used by vgStage lines)
float vgObjLines(vec3 n, vec3 p) {
  vec3 v = normalize(cameraPosition - p);
  float rim = 1.0 - smoothstep(0.12, 0.42, abs(dot(n, v)));
  float sh = 1.0 - max(dot(n, uMsSunDir), 0.0);
  float hv = (p.x + p.z) * 3.0 + p.y * 2.0;
  float hatch = 1.0 - smoothstep(0.5, 1.5, abs(fract(hv) - 0.5) / max(fwidth(hv), 1e-4));
  return rim * 0.9 + hatch * smoothstep(0.45, 0.9, sh) * 0.5;
}
`,Ap=`
varying vec3 vW;
varying vec3 vN;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Wy=`
varying vec3 vW;
varying vec3 vN;
float vgLineAA(float v) {
  return 1.0 - smoothstep(0.5, 1.5, abs(fract(v) - 0.5) / max(fwidth(v), 1e-4));
}
float vgWheatPath(vec2 xz, out float kind) {
  float r = length(xz);
  float a = vgAz(xz);
  kind = 0.0;
  if (r < ${so(Ho.r0-10)} || r > ${so(Ho.r1+30)}) return 1e4;
  float spread = ${so(Ho.spread0)} + max(0.0, r - ${so(Ho.r0)}) * ${Ho.spreadK};
  float dc = abs(a - (${so(Ho.a)})) * 0.0174533 * r - ${so(Ho.wCenter)};
  float ds = min(abs(a - (${so(Ho.a)} - spread)), abs(a - (${so(Ho.a)} + spread))) * 0.0174533 * r - ${so(Ho.wSide)};
  kind = dc < ds ? 0.0 : 1.0;
  return min(dc, ds);
}
void main() {
  vec2 xz = vW.xz;
  float hRel = vW.y - uMsGroundY;
  vec3 n = normalize(vN);
  float r = length(xz);
  float a = vgAz(xz);
  vec4 z4 = vgZones(xz);
  float zA = max(0.0, 1.0 - z4.x - z4.y - z4.z - z4.w);
  float dist = length(vW - cameraPosition);
  float nearK = 1.0 - smoothstep(40.0, 260.0, dist);
  vec3 alb = vec3(0.0);
  // almond: teal-green meadow with fallen petals, blue-grey far hills
  if (zA > 0.001) {
    float s = vgStroke(xz, 0.6 + 0.4 * sin(xz.x * 0.02), vec2(0.5, 3.2));
    vec3 c = mix(vec3(0.20, 0.40, 0.32), vec3(0.40, 0.60, 0.46), s);
    float pet = step(0.93, msHash12(floor(xz * 5.0))) * nearK;
    c = mix(c, vec3(0.82, 0.78, 0.80), pet * 0.8);
    c = mix(c, vec3(0.36, 0.48, 0.56), smoothstep(12.0, 28.0, hRel));
    alb += c * zA;
  }
  // sunflowers: deep green with dabs of chrome yellow (the far flowers)
  if (z4.w > 0.001) {
    float s = vgStroke(xz, 1.2, vec2(0.7, 2.6));
    vec3 c = mix(vec3(0.20, 0.30, 0.09), vec3(0.38, 0.44, 0.15), s);
    vec2 cell = floor(xz * 0.7);
    vec2 f = fract(xz * 0.7) - 0.5 - (vec2(msHash12(cell), msHash12(cell + 3.1)) - 0.5) * 0.5;
    float dotK = (1.0 - smoothstep(0.16, 0.24, length(f))) * step(0.35, msHash12(cell + 9.7));
    c = mix(c, mix(vec3(0.86, 0.60, 0.08), vec3(0.75, 0.40, 0.06), msHash12(cell + 1.3)), dotK * smoothstep(20.0, 80.0, dist));
    alb += c * z4.w;
  }
  // wheat: gold strokes, travelling wind waves, three paths
  if (z4.z > 0.001) {
    float s = vgStroke(xz, a * 0.0174533 + 1.3, vec2(0.45, 3.6));
    float wave = sin(dot(xz, vec2(0.06, 0.03)) - uTime * 1.6 * uVgCtl.z) * 0.5 + 0.5;
    vec3 c = mix(vec3(0.62, 0.45, 0.14), vec3(0.86, 0.68, 0.26), s);
    c *= 0.9 + 0.16 * wave;
    c = mix(c, vec3(0.30, 0.42, 0.16), smoothstep(0.62, 0.8, msNoise(xz * 0.08 + 2.0)) * 0.6);
    float kind;
    float pd = vgWheatPath(xz, kind);
    vec3 pc = kind < 0.5 ? vec3(0.48, 0.22, 0.12) : vec3(0.20, 0.42, 0.18);
    pc *= 0.85 + 0.3 * vgStroke(xz, 0.0, vec2(2.0, 0.6));
    c = mix(c, pc, 1.0 - smoothstep(-0.3, 0.6, pd));
    alb += c * z4.z;
  }
  // starry night: night hills in blue-green strokes, blue far mountains
  if (z4.y > 0.001) {
    float s = vgStroke(xz, sin(xz.x * 0.015) * 1.5 + xz.y * 0.004, vec2(0.6, 3.0));
    vec3 c = mix(vec3(0.10, 0.20, 0.24), vec3(0.20, 0.34, 0.32), s);
    c = mix(c, vec3(0.14, 0.24, 0.46), smoothstep(18.0, 45.0, hRel));
    c = mix(c, vec3(0.30, 0.40, 0.52), smoothstep(0.7, 0.95, s) * 0.5);
    alb += c * z4.y;
  }
  // rhone: blue-green near bank, dark river bed, warm quay on the far bank
  if (z4.x > 0.001) {
    float s = vgStroke(xz, a * 0.0174533, vec2(0.4, 3.4));
    vec3 c = mix(vec3(0.14, 0.30, 0.30), vec3(0.30, 0.46, 0.40), s);
    c = mix(c, vec3(0.42, 0.32, 0.18), smoothstep(466.0, 478.0, r) * (1.0 - smoothstep(560.0, 620.0, r)));
    c = mix(c, vec3(0.06, 0.10, 0.18), smoothstep(-0.6, -1.6, hRel));
    alb += c * z4.x;
  }
  alb = clamp(alb, vec3(0.0), vec3(0.75));
  // impasto relief: tilt the normal along the strokes
  float bump = (msNoise(xz * 1.3) - 0.5) * 0.18 * nearK;
  vec3 nb = normalize(n + vec3(bump, 0.0, -bump));
  float ao = 0.85 + 0.15 * smoothstep(-3.0, 3.0, hRel);
  vec3 oil = vgLight(alb, nb, vW, ao);
  // pencil sketch: contours, construction lines, hatching on slopes turned from the sun
  float lines = vgLineAA((hRel + 0.35) / 1.1) * (0.5 + 0.5 * msNoise(xz * 1.7)) * smoothstep(0.02, 0.4, hRel + 0.2);
  float cons = max(vgLineAA(a / 4.0 + 0.02 * sin(r * 0.05)), vgLineAA(r / 35.0)) * 0.35;
  float hv = (xz.x + xz.y) * 1.3;
  float hatch = vgLineAA(hv) * smoothstep(0.35, 0.8, 1.0 - max(dot(n, uMsSunDir), 0.0));
  float graph = clamp(lines * 0.9 + cons + hatch * 0.6, 0.0, 1.0) * (0.65 + 0.35 * msNoise(xz * 40.0)) * nearK;
  vec3 col = vgStage(oil, alb, vW, graph);
  col = vgFinish(col, vW);
  gl_FragColor = vec4(msSafe(col), 1.0);
  ${sn}
}
`,Gy=Ap,Vy=`
uniform vec3 uVgStars[11];
uniform vec3 uVgDipper[7];
varying vec3 vW;
varying vec3 vN;
vec3 vgSkyStarry(vec2 uv) {
  float el = uv.y;
  vec3 c = mix(vec3(0.30, 0.48, 0.55), vec3(0.06, 0.14, 0.42), smoothstep(2.0, 40.0, el));
  float t = uVgCtl.x;
  vec2 v1 = uv - vec2(-121.0, 24.0);
  vec2 v2 = uv - vec2(-111.0, 30.0);
  float r1 = length(v1);
  float r2 = length(v2);
  float th1 = atan(v1.y, v1.x) + t * 0.04;
  float th2 = atan(v2.y, v2.x) - t * 0.035;
  float k1 = exp(-r1 * r1 / 60.0);
  float k2 = exp(-r2 * r2 / 40.0);
  float bandY = el - (26.0 + 4.0 * sin(uv.x * 0.35 + 1.0));
  float kb = exp(-bandY * bandY / 30.0);
  float sBand = msNoise(vec2(uv.x * 0.25 + t * 0.02, bandY * 1.6));
  float sV1 = msNoise(vec2(th1 * 4.0, r1 * 1.4));
  float sV2 = msNoise(vec2(th2 * 4.0, r2 * 1.6));
  float sBg = msNoise(vec2(uv.x * 0.3 + el * 0.18, el * 2.8 - uv.x * 0.45));
  float s = mix(sBg, sBand, kb);
  s = mix(s, sV1, k1);
  s = mix(s, sV2, k2);
  c = mix(c, vec3(0.30, 0.48, 0.78), smoothstep(0.55, 0.85, s) * 0.8);
  c = mix(c, vec3(0.62, 0.74, 0.86), smoothstep(0.78, 0.95, s) * 0.5 * clamp(kb + k1 + k2, 0.0, 1.0));
  c = mix(c, vec3(0.03, 0.07, 0.25), smoothstep(0.45, 0.15, s) * 0.5);
  vec3 g = vec3(0.0);
  float ce = cos(radians(el));
  for (int i = 0; i < 11; i++) {
    vec3 st = uVgStars[i];
    vec2 d = uv - st.xy;
    d.x *= ce;
    float rr = length(d);
    float z2 = st.z * st.z;
    float core = exp(-rr * rr / (z2 * 0.08));
    float rings = (0.5 + 0.5 * cos(rr / st.z * 12.0 - uTime * 0.6)) * exp(-rr * rr / (z2 * 1.2));
    g += vec3(1.0, 0.86, 0.42) * core * 1.5;
    g += mix(vec3(0.95, 0.85, 0.45), vec3(0.75, 0.85, 0.95), 0.5 + 0.5 * sin(rr * 2.0)) * rings * 0.32;
  }
  vec2 dm = uv - vec2(-103.0, 40.0);
  dm.x *= ce;
  float rm = length(dm);
  float disc = (1.0 - smoothstep(2.3, 2.6, rm)) * smoothstep(1.6, 2.0, length(dm - vec2(0.9, 0.5)));
  g += vec3(1.0, 0.75, 0.25) * disc * 1.7;
  g += vec3(0.95, 0.80, 0.40) * exp(-rm * rm / 18.0) * 0.45 * (0.6 + 0.4 * cos(rm * 3.0));
  return c + g;
}
vec3 vgSkyRhone(vec2 uv) {
  float el = uv.y;
  vec3 c = mix(vec3(0.18, 0.36, 0.40), vec3(0.04, 0.10, 0.28), smoothstep(1.0, 32.0, el));
  float s = msNoise(vec2(uv.x * 0.22, el * 2.2 + sin(uv.x * 0.1)));
  c = mix(c, vec3(0.10, 0.22, 0.46), smoothstep(0.6, 0.9, s) * 0.6);
  c = mix(c, vec3(0.02, 0.06, 0.20), smoothstep(0.4, 0.15, s) * 0.4);
  vec3 g = vec3(0.0);
  float ce = cos(radians(el));
  for (int i = 0; i < 7; i++) {
    vec3 st = uVgDipper[i];
    vec2 d = uv - st.xy;
    d.x *= ce;
    float rr = length(d);
    float ang = atan(d.y, d.x);
    float ray = pow(max(cos(ang * 4.0), 0.0), 6.0) * exp(-rr / (st.z * 0.9));
    float core = exp(-rr * rr / (st.z * st.z * 0.06));
    float halo = exp(-rr * rr / (st.z * st.z * 0.8));
    g += vec3(1.0, 0.92, 0.55) * core * 1.6 + vec3(0.95, 0.85, 0.45) * ray * 0.55 + vec3(0.55, 0.75, 0.55) * halo * 0.22;
  }
  vec2 cell = floor(uv * vec2(1.2, 1.6));
  vec2 f = fract(uv * vec2(1.2, 1.6)) - 0.5;
  float sm = step(0.93, msHash12(cell)) * (1.0 - smoothstep(0.03, 0.12, length(f)));
  g += vec3(0.9, 0.9, 0.7) * sm * 0.5 * smoothstep(6.0, 14.0, el);
  return c + g;
}
vec3 vgSkyWheat(vec2 uv) {
  float el = uv.y;
  vec3 c = mix(vec3(0.12, 0.22, 0.48), vec3(0.03, 0.06, 0.20), smoothstep(4.0, 38.0, el));
  float ang = msFbm(uv * 0.06 + uTime * 0.01) * 6.2831853;
  float s = vgStroke(uv, ang, vec2(0.35, 1.4));
  c = mix(c, vec3(0.20, 0.34, 0.66), smoothstep(0.6, 0.9, s) * 0.7);
  c = mix(c, vec3(0.01, 0.03, 0.12), smoothstep(0.4, 0.12, s) * 0.5);
  float cl1 = exp(-pow(length((uv - vec2(-92.0, 15.0)) * vec2(0.18, 0.5)), 2.0));
  float cl2 = exp(-pow(length((uv - vec2(-76.0, 19.0)) * vec2(0.22, 0.55)), 2.0));
  c = mix(c, vec3(0.55, 0.64, 0.76), clamp(cl1 + cl2, 0.0, 1.0) * (0.55 + 0.45 * s));
  return c;
}
vec3 vgSkyAlmond(vec2 uv) {
  float el = uv.y;
  vec3 c = mix(vec3(0.46, 0.70, 0.72), vec3(0.24, 0.50, 0.62), smoothstep(2.0, 45.0, el));
  float s = vgStroke(uv, 0.4, vec2(0.25, 1.1));
  return mix(c, vec3(0.56, 0.78, 0.78), smoothstep(0.6, 0.9, s) * 0.4);
}
void main() {
  vec3 dv = normalize(vW - vec3(0.0, uMsGroundY, 0.0));
  float a = degrees(atan(dv.x, dv.z));
  float el = degrees(asin(clamp(dv.y, -1.0, 1.0)));
  vec4 z4 = vgZones(vW.xz);
  float wA = max(0.0, 1.0 - z4.x - z4.y - z4.z - z4.w);
  vec2 uv = vec2(a, el);
  vec3 col = vec3(0.0);
  float ws = 0.0;
  if (z4.y > 0.001) { col += vgSkyStarry(uv) * z4.y; ws += z4.y; }
  if (z4.x > 0.001) { col += vgSkyRhone(uv) * z4.x; ws += z4.x; }
  if (z4.z > 0.001) { col += vgSkyWheat(uv) * z4.z; ws += z4.z; }
  if (wA > 0.001) { col += vgSkyAlmond(uv) * wA; ws += wA; }
  col /= max(ws, 1e-3);
  float alpha = z4.x + z4.y + 0.92 * z4.z + 0.45 * wA;
  alpha *= smoothstep(${so(qs)}, ${so(qs+8)}, a) * (1.0 - smoothstep(${so(jc-9)}, ${so(jc)}, a));
  alpha *= 1.0 - smoothstep(52.0, 76.0, el);
  vec3 dirc = normalize(vW - cameraPosition + vec3(0.0, 1e-4, 0.0));
  vec3 fc = mix(uMsFog.rgb, msSky(dirc), 0.35);
  col = mix(fc, col, smoothstep(0.5, 13.0, el));
  if (alpha <= 0.002) discard;
  gl_FragColor = vec4(msSafe(col), clamp(alpha, 0.0, 1.0));
  ${sn}
}
`,Oy=`
uniform vec3 uVgLamps[${To.lamps}];
varying vec3 vW;
varying vec3 vN;
void main() {
  vec2 xz = vW.xz;
  float t = uTime;
  vec3 v = normalize(cameraPosition - vW);
  vec2 q = xz * 0.35 + vec2(t * 0.12, t * 0.05);
  vec3 n = normalize(vec3((msNoise(q) - 0.5) * 0.25, 1.0, (msNoise(q * 1.7 + 4.0) - 0.5) * 0.25));
  float fr = 0.04 + 0.96 * pow(1.0 - max(dot(n, v), 0.0), 5.0);
  vec3 col = mix(vec3(0.03, 0.07, 0.16), vec3(0.10, 0.20, 0.42), clamp(fr * 1.3 + 0.25, 0.0, 1.0));
  float a = atan(xz.x, xz.y);
  float rr = length(xz);
  float dash = msNoise(vec2(a * rr * 0.6 + t * 0.3, rr * 2.2));
  col += vec3(0.05, 0.10, 0.20) * smoothstep(0.6, 0.9, dash);
  float s = 0.0;
  vec2 cp = cameraPosition.xz;
  for (int i = 0; i < ${To.lamps}; i++) {
    vec3 lp = uVgLamps[i];
    vec2 dir = cp - lp.xy;
    float len = max(length(dir), 1e-3);
    dir /= len;
    vec2 rel = xz - lp.xy;
    float along = dot(rel, dir);
    float across = abs(rel.x * dir.y - rel.y * dir.x);
    float wdt = 0.8 + max(along, 0.0) * 0.03;
    float streak = exp(-across * across / (wdt * wdt)) * smoothstep(0.0, 4.0, along) * (1.0 - smoothstep(30.0, 70.0, along));
    float broken = smoothstep(0.35, 0.75, msNoise(vec2(along * 0.9 - t * 0.6, float(i) * 7.0 + across * 0.6)));
    s += streak * broken * lp.z;
  }
  col += vec3(1.0, 0.72, 0.25) * s * 1.4 * uVgCtl.y;
  vec2 gc = floor(xz * 1.5);
  float gl = step(0.985, msHash12(gc)) * (0.5 + 0.5 * sin(t * 3.0 + msHash12(gc + 2.0) * 40.0));
  col += vec3(0.9, 0.9, 0.7) * gl * 0.35;
  col = vgStage(col, vec3(0.10, 0.18, 0.35), vW, 0.0);
  col = vgFinish(col, vW);
  gl_FragColor = vec4(msSafe(col), 1.0);
  ${sn}
}
`,qy=`
attribute vec4 aVgI;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vUv;
varying vec3 vL;
varying vec4 vI;
void main() {
  vec3 p = position;
  vec4 inst = aVgI;
#ifdef VG_FLAP
  p.y += abs(p.x) * sin(uTime * 9.0 + inst.x * 6.2831853) * 0.55;
#endif
  vL = p;
  mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = modelMatrix * instanceMatrix;
#endif
  vec4 w = m * vec4(p, 1.0);
#ifdef VG_SWAY
  float hk = max(p.y, 0.0);
  float wave = sin(dot(w.xz, vec2(0.06, 0.03)) - uTime * 1.6 * uVgCtl.z);
  vec2 gust = vec2(sin(uTime * 1.3 + inst.x * 6.2831853), cos(uTime * 1.1 + inst.x * 4.0)) * 0.35 + vec2(0.7, 0.35) * wave;
  w.xz += gust * inst.y * hk * hk * 0.06 * uVgCtl.z;
#endif
  vW = w.xyz;
  vN = normalize(mat3(m) * normal);
  vC = vec3(1.0);
#ifdef USE_INSTANCING_COLOR
  vC *= instanceColor;
#endif
#ifdef USE_COLOR
  vC *= color;
#endif
  vUv = uv;
  vI = inst;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,Uy=`
uniform vec4 uVgObj;
varying vec3 vW;
varying vec3 vN;
varying vec3 vC;
varying vec2 vUv;
varying vec3 vL;
varying vec4 vI;
void main() {
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 alb = vC;
  vec3 emit = vec3(0.0);
  float ao = 1.0;
#ifdef VG_BLOSSOM
  vec2 g = vUv * 3.0;
  vec2 cell = floor(g);
  vec2 f = fract(g) - 0.5;
  float hs = msHash12(cell + vI.x * 17.0);
  f -= (vec2(hs, msHash12(cell + 4.2 + vI.x)) - 0.5) * 0.35;
  float rr = length(f);
  float th = atan(f.y, f.x) + hs * 6.28;
  float pr = 0.30 * (0.72 + 0.28 * cos(5.0 * th)) * (0.7 + 0.3 * hs);
  if (rr > pr || hs < 0.12) discard;
  alb = mix(vec3(0.74, 0.72, 0.70), vec3(0.62, 0.38, 0.44), smoothstep(0.08, 0.0, rr));
  alb = mix(alb, vec3(0.70, 0.72, 0.58), step(0.8, hs) * 0.5);
  n = normalize(n + vec3(0.0, 0.9, 0.0));
#endif
#ifdef VG_WHEAT
  float sx = vUv.x * 16.0 + sin(vUv.y * 3.0 + vI.x * 6.0) * 0.4;
  float strand = abs(fract(sx) - 0.5);
  float ear = smoothstep(0.62, 0.78, vUv.y);
  float wdt = mix(0.07, 0.24, ear) * (1.0 - smoothstep(0.92, 1.0, vUv.y));
  if (strand > wdt || msHash12(vec2(floor(sx), vI.x * 13.0)) < 0.25 + 0.5 * (1.0 - vUv.y) * 0.0) discard;
  alb = mix(vec3(0.34, 0.40, 0.14), vec3(0.80, 0.62, 0.22), smoothstep(0.1, 0.6, vUv.y));
  alb = mix(alb, vec3(0.90, 0.72, 0.30), ear * 0.6) * vC;
  ao = 0.55 + 0.45 * vUv.y;
  n = normalize(n * 0.3 + vec3(0.0, 1.0, 0.0));
#endif
#ifdef VG_CYPRESS
  float tw = vUv.x * 18.0 + vUv.y * 22.0;
  float st = msNoise(vec2(tw, vUv.y * 60.0));
  alb = mix(vec3(0.03, 0.06, 0.04), vec3(0.08, 0.18, 0.10), smoothstep(0.3, 0.7, st));
  alb = mix(alb, vec3(0.15, 0.32, 0.28), smoothstep(0.75, 0.95, st) * 0.8);
  alb = mix(alb, vec3(0.45, 0.36, 0.14), step(0.97, msHash12(floor(vec2(tw * 2.0, vUv.y * 90.0)))) * 0.6);
  ao = 0.6 + 0.4 * smoothstep(0.0, 0.5, vUv.y);
#endif
#ifdef VG_WINDOWS
  if (vL.y < 0.999 && abs(n.y) < 0.5) {
    vec2 wg = vUv * vec2(3.0, 2.0);
    vec2 wf = fract(wg);
    float win = step(0.33, wf.x) * step(wf.x, 0.67) * step(0.3, wf.y) * step(wf.y, 0.72);
    float lit = step(0.42, msHash12(floor(wg) + vI.x * 31.0 + floor(vW.xz * 0.1)));
    alb = mix(alb, vec3(0.08, 0.06, 0.05), win);
    emit = vec3(1.0, 0.72, 0.30) * win * lit * 1.5 * uVgObj.x * vgNight(vW.xz);
  }
#endif
  emit += alb * uVgObj.x * 0.0;
  vec3 oil = vgLight(clamp(alb, vec3(0.0), vec3(0.75)), n, vW, ao) + emit;
  vec3 col = vgStage(oil, alb, vW, vgObjLines(n, vW) * uVgObj.z);
  col = vgFinish(col, vW);
  gl_FragColor = vec4(msSafe(col), 1.0);
  ${sn}
}
`,By=`
attribute vec3 aCol;
attribute float aSize;
uniform float uVgPx;
varying vec3 vC;
varying float vK;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vec4 mv = viewMatrix * w;
  gl_Position = projectionMatrix * mv;
  float d = max(-mv.z, 1.0);
  gl_PointSize = clamp(aSize * projectionMatrix[1][1] * 0.5 * uVgPx / d, 1.0, 96.0);
  vec3 f0 = msFog(vec3(0.0), w.xyz);
  vec3 f1 = msFog(vec3(1.0), w.xyz);
  vK = clamp(f1.g - f0.g, 0.0, 1.0) * smoothstep(0.55, 0.9, vgPaint(w.xz)) * vgNight(w.xz);
  vC = aCol * uVgCtl.y;
}
`,Hy=`
varying vec3 vC;
varying float vK;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r = length(d) * 2.0;
  float k = exp(-r * r * 5.0) * (1.0 - smoothstep(0.7, 1.0, r)) + exp(-r * r * 60.0) * 0.8;
  vec3 col = vC * k * vK;
  if (dot(col, vec3(1.0)) < 0.002) discard;
  gl_FragColor = vec4(msSafe(col), 1.0);
  ${sn}
}
`,jy=`
attribute vec4 aPet;
uniform float uVgPx;
uniform float uVgBurst;
varying float vA;
varying float vSeed;
void main() {
  float t = uTime * (0.55 + 0.25 * aPet.y) + aPet.x * 40.0;
  float fall = mod(t, 9.0);
  vec3 p = position;
  p.y -= fall * (0.9 + uVgBurst * 0.8);
  p.x += sin(t * 0.9 + aPet.x * 6.0) * 1.2 + fall * 0.8 * uVgCtl.z;
  p.z += cos(t * 0.7 + aPet.y * 5.0) * 1.0 + fall * 0.4 * uVgCtl.z;
  vec4 w = modelMatrix * vec4(p, 1.0);
  vec4 mv = viewMatrix * w;
  gl_Position = projectionMatrix * mv;
  float d = max(-mv.z, 1.0);
  gl_PointSize = clamp(0.16 * projectionMatrix[1][1] * 0.5 * uVgPx / d, 1.0, 24.0);
  float ground = aPet.z;
  vA = smoothstep(0.0, 0.6, fall) * (1.0 - smoothstep(7.5, 9.0, fall)) * step(ground, w.y) * smoothstep(0.55, 0.9, vgPaint(w.xz));
  vSeed = aPet.x;
}
`,Ky=`
varying float vA;
varying float vSeed;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float c = cos(vSeed * 6.0);
  float s = sin(vSeed * 6.0);
  d = vec2(c * d.x - s * d.y, s * d.x + c * d.y);
  float e = length(d * vec2(1.0, 1.8)) * 2.0;
  float a = (1.0 - smoothstep(0.7, 1.0, e)) * vA;
  if (a < 0.02) discard;
  vec3 alb = mix(vec3(0.74, 0.72, 0.71), vec3(0.70, 0.50, 0.56), 0.35 + 0.3 * sin(vSeed * 13.0));
  vec3 col = msLight(alb, vec3(0.0, 1.0, 0.0), 1.0, 1.0);
  gl_FragColor = vec4(msSafe(col), a);
  ${sn}
}
`;function Po(e,t,o){const n=t.getAttribute("position").count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set(o,i*3);return t.setAttribute("color",new e.BufferAttribute(a,3)),t}function ms(e,t){const o=t.map(a=>a.index?a:a.setIndex([...Array(a.getAttribute("position").count).keys()])),n=El(o,!1);for(const a of t)a.dispose();return n}function df(e,t,o){const n=[],a=[],i=[],s=[],r=new e.Vector3,l=new e.Vector3,u=new e.Vector3;for(const f of t){const[h,m,d]=f.p;r.set(m[0]-h[0],m[1]-h[1],m[2]-h[2]),l.set(d[0]-h[0],d[1]-h[1],d[2]-h[2]),u.crossVectors(r,l).normalize();for(const p of[h,m,d])n.push(...p),a.push(u.x,u.y,u.z),i.push(.5,.5),s.push(...f.c||o)}const c=new e.BufferGeometry;return c.setAttribute("position",new e.Float32BufferAttribute(n,3)),c.setAttribute("normal",new e.Float32BufferAttribute(a,3)),c.setAttribute("uv",new e.Float32BufferAttribute(i,2)),c.setAttribute("color",new e.Float32BufferAttribute(s,3)),c.setIndex([...Array(n.length/3).keys()]),c}const Yy=e=>(e.index?e.index.count:e.getAttribute("position").count)/3;async function Xy(e){const{THREE:t,L:o}=e,n=e.quality==="low",a=S=>Math.max(1,Math.round(S*(n?To.lowScale:1))),i=new t.Group;i.name="ringVangogh";const s=e.random(8890),r=o.GROUND_Y,l=o.SEAM.band,u=o.RING.rIn,c=o.RING.gap,f=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();let h=f();const m=async()=>{f()-h>32&&(await e.yieldFrame(),h=f())};let d=0,p=0;const v=(S,W=1)=>{d+=Yy(S.geometry)*W,p+=1},g=(S,W)=>o.seamDistance(S,W),x=(S,W)=>ha(l,l+To.riseEnd,g(S,W)),b=(S,W)=>ha(To.paintStart,To.paintEnd,g(S,W)),A=(S,W)=>ha(.06,.45,b(S,W));function y(S,W){const Q=Math.hypot(S,W),K=md(S,W),ce=vd(K);let lt=0;for(let ze=0;ze<Bn.length;ze++)ce[ze]>1e-4&&(lt+=ce[ze]*_y(ze,Q,K,S,W));return lt}const w=(S,W)=>r+x(S,W)*y(S,W),M=(S,W)=>o.ownerOf(S,W)==="ringVangogh",L=(S,W,Q)=>vd(md(S,W))[Bn.findIndex(K=>K.id===Q)],k=[c,-c,180-c,-(180-c)].map(S=>[Math.sin(S*za),Math.cos(S*za)]),z={uVgRays0:{value:new t.Vector4(k[0][0],k[0][1],k[1][0],k[1][1])},uVgRays1:{value:new t.Vector4(k[2][0],k[2][1],k[3][0],k[3][1])},uVgRing:{value:new t.Vector4(u,l,To.paintStart,To.paintEnd)},uVgCtl:{value:new t.Vector4(To.swirl,To.lampGain,To.wind,0)},uVgPx:{value:900},uVgBurst:{value:0}},G=({vs:S,fs:W,uniforms:Q={},defines:K={},...ce})=>jn(t,e,{uniforms:Object.assign({},z,Q),defines:K,vertexShader:gd+S,fragmentShader:gd+Dy+W,...ce}),N=(S,{emit:W=0,lines:Q=1,...K}={})=>G({vs:qy,fs:Uy,defines:S,uniforms:{uVgObj:{value:new t.Vector4(W,0,Q,0)}},side:t.DoubleSide,...K}),Z=new t.Matrix4,Y=new t.Quaternion,se=new t.Vector3,C=new t.Vector3,R=new t.Euler,I=new t.Vector3(0,1,0);function ae(S,W,Q,K){const ce=new t.InstancedMesh(S,W,Math.max(1,Q.length)),lt=new Float32Array(Math.max(1,Q.length)*4),ze=new t.Color;return Q.forEach((pt,go)=>{R.set(pt.tiltX||0,pt.yaw||0,pt.tiltZ||0,"YXZ"),Y.setFromEuler(R),Z.compose(se.set(pt.x,pt.y,pt.z),Y,C.set(pt.s[0],pt.s[1],pt.s[2])),ce.setMatrixAt(go,Z),pt.color&&ce.setColorAt(go,ze.setRGB(pt.color[0],pt.color[1],pt.color[2])),lt.set(pt.i||[s(),0,1,0],go*4)}),ce.count=Q.length,S.setAttribute("aVgI",new t.InstancedBufferAttribute(lt,4)),ce.instanceMatrix.needsUpdate=!0,ce.instanceColor&&(ce.instanceColor.needsUpdate=!0),ce.frustumCulled=!1,ce.name=K,i.add(ce),v(ce,Q.length),ce}function oe(S,W,Q,K,ce,lt,ze,pt=0){const go=[];let So=0;for(;go.length<S&&So<S*12;){So++;const xo=K+(ce-K)*Math.pow(s(),lt),xn=W+(Q-W)*s(),[xa,_a]=rn(xo,xn);!M(xa,_a)||g(xa,_a)<l+4||ze&&!ze(xa,_a,xo,xn)||pt>0&&go.some(Da=>(Da.x-xa)**2+(Da.z-_a)**2<pt*pt)||go.push({x:xa,z:_a,r:xo,a:xn})}return go}const H=[],fe=[],X=[],O=n?180:260,$e=[];for(let S=u-2;S<700;S+=n?4.5:3)$e.push(S);for(let S=1;S<=30;S++)$e.push(700*Math.pow(A2/700,S/30));const qe=new Float32Array($e.length*(O+1)*3);for(let S=0;S<$e.length;S++){for(let W=0;W<=O;W++){const[Q,K]=rn($e[S],qs+(jc-qs)*W/O),ce=(S*(O+1)+W)*3;qe[ce]=Q,qe[ce+1]=w(Q,K),qe[ce+2]=K}await m()}const ve=[];for(let S=0;S<$e.length-1;S++)for(let W=0;W<O;W++){const Q=S*(O+1)+W,K=Q+1,ce=Q+O+1,lt=ce+1;ve.push(Q,K,ce,K,lt,ce)}const Ge=new t.BufferGeometry;Ge.setAttribute("position",new t.BufferAttribute(qe,3)),Ge.setIndex(ve),Ge.computeVertexNormals();const Pe=new t.Mesh(Ge,G({vs:Ap,fs:Wy,side:t.DoubleSide}));Pe.name="vg-terrain",Pe.frustumCulled=!1,i.add(Pe),v(Pe),await e.yieldFrame(),h=f();const je=[];for(let S=0;S<To.lamps;S++){const W=-157+18*S/(To.lamps-1),[Q,K]=rn(476,W);je.push({x:Q,z:K,y:w(Q,K)})}const U=je.map(S=>new t.Vector3(S.x,S.z,1)),Re=[],ge=[],te=64,ht=10;for(let S=0;S<=ht;S++){const W=ln.r-34+68*S/ht;for(let Q=0;Q<=te;Q++){const[K,ce]=rn(W,ln.a0+(ln.a1-ln.a0)*Q/te);Re.push(K,r+ln.water,ce)}}for(let S=0;S<ht;S++)for(let W=0;W<te;W++){const Q=S*(te+1)+W,K=Q+1,ce=Q+te+1,lt=ce+1;ge.push(Q,K,ce,K,lt,ce)}const _t=new t.BufferGeometry;_t.setAttribute("position",new t.Float32BufferAttribute(Re,3)),_t.setAttribute("normal",new t.Float32BufferAttribute(new Array(Re.length).fill(0).map((S,W)=>W%3===1?1:0),3)),_t.setIndex(ge);const it=new t.Mesh(_t,G({vs:Ap,fs:Oy,uniforms:{uVgLamps:{value:U}},side:t.DoubleSide}));it.name="vg-rhone-water",it.frustumCulled=!1,i.add(it),v(it);{const S=[],W=[];for(let Q=ln.a0+2.5;Q<=ln.a1-2.5;Q+=1){const K=ln.halfW*k2(Q)*.75;K<2||(S.push(rn(ln.r-K,Q)),W.push(rn(ln.r+K,Q)))}S.length>2&&fe.push({type:"polygon",points:[...S,...W.reverse()],kind:"water",message:"罗纳河的水面映着煤气灯——别走进去，回到岸上看倒影吧。"})}const Wt=[],bt=[],Ut=n?80:120,co=n?24:36;for(let S=0;S<=co;S++){const W=(-3+81*S/co)*za;for(let Q=0;Q<=Ut;Q++){const K=(qs+(jc-qs)*Q/Ut)*za;Wt.push(pf*Math.cos(W)*Math.sin(K),r+pf*Math.sin(W),pf*Math.cos(W)*Math.cos(K))}}for(let S=0;S<co;S++)for(let W=0;W<Ut;W++){const Q=S*(Ut+1)+W,K=Q+1,ce=Q+Ut+1,lt=ce+1;bt.push(Q,K,ce,K,lt,ce)}const mo=new t.BufferGeometry;mo.setAttribute("position",new t.Float32BufferAttribute(Wt,3)),mo.setAttribute("normal",new t.Float32BufferAttribute(new Array(Wt.length).fill(0),3)),mo.setIndex(bt);const Tt=[[-130,16,1.5],[-127,34,1.3],[-125,9,1.1],[-118,38,1.6],[-115,15,1.4],[-113,42,1.2],[-109,19,1.5],[-106,31,1.3],[-104,12,1.1],[-120,47,1.2],[-110,51,1]],on=[[-156,26,1],[-153,29,1.1],[-150,30.5,1.1],[-147,28.5,1.2],[-145.5,23,1.2],[-141,23.5,1.2],[-140,29.5,1.3]],Jt=new t.Mesh(mo,G({vs:Gy,fs:Vy,uniforms:{uVgStars:{value:Tt.map(S=>new t.Vector3(...S))},uVgDipper:{value:on.map(S=>new t.Vector3(...S))}},transparent:!0,depthWrite:!1,side:t.DoubleSide}));Jt.name="vg-sky-panel",Jt.renderOrder=-4,Jt.frustumCulled=!1,i.add(Jt),v(Jt),await e.yieldFrame(),h=f();const vo=(()=>{const S=[],W=[],Q=e.random(5150);function K(ce,lt,ze,pt,go){const So=ce.clone().addScaledVector(lt,ze),xo=new t.CylinderGeometry(pt*.62,pt,ze,5,1,!0);if(xo.translate(0,ze/2,0),xo.applyQuaternion(new t.Quaternion().setFromUnitVectors(I,lt)),xo.translate(ce.x,ce.y,ce.z),S.push(Po(t,xo,[1,1,1])),go>=1&&W.push(ce.clone().lerp(So,.6)),go>=3){W.push(So);return}const xn=go===0?3:2+(Q()<.5?1:0);for(let xa=0;xa<xn;xa++){const _a=xa/xn*Math.PI*2+Q()*1.2,Da=new t.Vector3(Math.cos(_a),0,Math.sin(_a)).multiplyScalar(.75+Q()*.4).add(lt.clone().multiplyScalar(.9));Da.y=Math.max(Da.y,.25),Da.normalize(),K(So,Da,ze*(.62+Q()*.16),pt*.62,go+1)}}return K(new t.Vector3(0,0,0),new t.Vector3(.18,1,.05).normalize(),2.4,.3,0),{geo:ms(t,S),tips:W}})(),Bt=oe(a(To.almondTrees),-38,-18,262,640,1.5,(S,W)=>A(S,W)>.02&&L(S,W,"almond")>.7,9).map(S=>{const W=A(S.x,S.z),Q=(1.3+s()*.7)*W;return{x:S.x,y:w(S.x,S.z)-.1,z:S.z,yaw:s()*Math.PI*2,s:[Q,Q*(.9+s()*.2),Q],color:[.22+s()*.05,.17,.15],i:[s(),.03,W,0],sc:Q}});ae(vo.geo,N({VG_SWAY:1},{lines:1}),Bt,"vg-almond-trees");for(const S of Bt)H.push({type:"circle",center:[S.x,S.z],radius:.35*S.sc+.15});await m();const yo=[0,1,2].map(S=>new t.PlaneGeometry(1,1).rotateY(S*Math.PI/3).rotateX(.25*(S-1))),Te=ms(t,yo.map(S=>Po(t,S,[1,1,1]))),Se=[],Ce=new t.Vector3,Ae=new t.Matrix4;for(const S of Bt){R.set(0,S.yaw,0,"YXZ"),Ae.compose(se.set(S.x,S.y,S.z),Y.setFromEuler(R),C.set(S.s[0],S.s[1],S.s[2]));const W=a(To.blossomPerTree);for(let Q=0;Q<W;Q++){Ce.copy(vo.tips[Math.floor(s()*vo.tips.length)]),Ce.x+=(s()-.5)*1.1,Ce.y+=(s()-.5)*.8,Ce.z+=(s()-.5)*1.1,Ce.applyMatrix4(Ae);const K=(.9+s()*.7)*Math.max(.3,S.sc*.55);Se.push({x:Ce.x,y:Ce.y,z:Ce.z,yaw:s()*Math.PI,tiltX:(s()-.5)*.6,s:[K,K,K],color:[1,1,1],i:[s(),2.5,S.i[2],0]})}}ae(Te,N({VG_BLOSSOM:1,VG_SWAY:1},{lines:.6}),Se,"vg-almond-blossoms"),await m();const we=a(To.petals),_e=new Float32Array(we*3),_=new Float32Array(we*4);for(let S=0;S<we;S++){const W=Bt[Math.floor(s()*Math.max(1,Bt.length))]||{x:rn(400,-28)[0],z:rn(400,-28)[1],y:r,sc:1},Q=W.x+(s()-.5)*14,K=W.z+(s()-.5)*14;_e.set([Q,W.y+3+s()*6*Math.max(.5,W.sc),K],S*3),_.set([s(),s(),w(Q,K),0],S*4)}const J=new t.BufferGeometry;J.setAttribute("position",new t.BufferAttribute(_e,3)),J.setAttribute("aPet",new t.BufferAttribute(_,4));const xe=new t.Points(J,G({vs:jy,fs:Ky,transparent:!0,depthWrite:!1}));xe.name="vg-almond-petals",xe.frustumCulled=!1,i.add(xe),p+=1,d+=we*2;{const S=Bt[0];S&&X.push({id:"vg-almond",label:"摇一摇杏花枝",position:[S.x,S.y+1.4,S.z],radius:3.2,use(){return P0=1,"一阵风穿过杏林，白色的花瓣像雪一样落下来——梵高把这枝春天送给刚出生的侄子。"}})}await e.yieldFrame(),h=f();const he=(()=>{const S=[];S.push(Po(t,new t.CylinderGeometry(.022,.034,1.75,4,1,!0).translate(0,.875,0),[.22,.36,.12])),S.push(Po(t,new t.PlaneGeometry(.34,.2).rotateX(-.6).rotateY(.4).translate(.15,.75,0),[.18,.34,.1])),S.push(Po(t,new t.PlaneGeometry(.3,.18).rotateX(-.5).rotateY(2.6).translate(-.13,1.15,.02),[.18,.34,.1]));const W=[];W.push(Po(t,new t.CircleGeometry(.15,10).translate(0,0,.02),[.3,.16,.05]));const Q=[];for(let K=0;K<16;K++){const ce=K/16*Math.PI*2;Q.push({p:[[.13*Math.cos(ce-.13),.13*Math.sin(ce-.13),.01],[.36*Math.cos(ce),.36*Math.sin(ce),-.01],[.13*Math.cos(ce+.13),.13*Math.sin(ce+.13),.01]]})}for(let K=0;K<12;K++){const ce=(K+.5)/12*Math.PI*2;Q.push({p:[[.12*Math.cos(ce-.18),.12*Math.sin(ce-.18),-.02],[.31*Math.cos(ce),.31*Math.sin(ce),-.04],[.12*Math.cos(ce+.18),.12*Math.sin(ce+.18),-.02]],c:[.85,.45,.05]})}W.push(df(t,Q,[.95,.7,.08])),W.push(Po(t,new t.CircleGeometry(.17,8).rotateY(Math.PI).translate(0,0,-.04),[.2,.3,.1]));for(const K of W)K.rotateX(.2),K.translate(0,1.78,.06),S.push(K);return ms(t,S)})(),ft=oe(a(To.sunflowers),-65,-44,262,620,1.6,(S,W)=>A(S,W)>.02&&L(S,W,"sunflowers")>.6).map(S=>{const W=A(S.x,S.z),Q=(1.05+s()*.55)*W,K=s();return{x:S.x,y:w(S.x,S.z)-.05,z:S.z,yaw:Math.atan2(-S.x,-S.z)+(s()-.5)*.9,tiltZ:(s()-.5)*.12,s:[Q,Q*(.9+s()*.25),Q],color:[1,.88+.12*K,.75+.25*K],i:[s(),.35,W,0]}});ae(he,N({VG_SWAY:1},{lines:1,vertexColors:!0}),ft,"vg-sunflowers"),await e.yieldFrame(),h=f();const Qe=ms(t,[0,1].map(S=>Po(t,new t.PlaneGeometry(1.2,1.3).translate(0,.65,0).rotateY(S*Math.PI/2+.3),[1,1,1]))),Nt=oe(a(To.wheatTufts),-97,-71,262,700,1.5,(S,W,Q,K)=>A(S,W)>.02&&L(S,W,"wheat")>.6&&Ry(Q,K)[0]>.6).map(S=>{const W=A(S.x,S.z),Q=(.9+s()*.4)*W,K=s();return{x:S.x,y:w(S.x,S.z)-.05,z:S.z,yaw:s()*Math.PI,s:[Q,Q*(.9+s()*.35),Q],color:[.92+.12*K,.9+.1*K,.85],i:[s(),1.2,W,0]}});ae(Qe,N({VG_WHEAT:1,VG_SWAY:1},{lines:.5}),Nt,"vg-wheat"),await e.yieldFrame(),h=f();const st=df(t,[{p:[[0,0,.28],[-.07,0,-.22],[.07,0,-.22]]},{p:[[0,0,.06],[-.72,.06,-.08],[-.05,0,-.14]]},{p:[[0,0,.06],[.05,0,-.14],[.72,.06,-.08]]},{p:[[-.07,0,-.2],[0,0,-.42],[.07,0,-.2]]}],[.06,.06,.08]),wt=[],St=[];for(let S=0;S<a(To.crows);S++){const[W,Q]=rn(300+s()*320,-96+s()*24),K={cx:W,cz:Q,rad:18+s()*50,h:16+s()*30,w:(.1+s()*.12)*(s()<.5?-1:1),ph:s()*Math.PI*2,s:1+s()*.5,base:w(W,Q)};St.push(K),wt.push({x:W,y:K.base+K.h,z:Q,s:[K.s,K.s,K.s],color:[1,1,1],i:[s(),0,1,0]})}const q=ae(st,N({VG_FLAP:1},{lines:.4,vertexColors:!0}),wt,"vg-crows");let Ie=0;{const[S,W]=rn(300,Ho.a);X.push({id:"vg-crows",label:"惊起麦田上的群鸦",position:[S,w(S,W)+1.4,W],radius:3.5,use(){return Ie=1,"乌鸦一下子全飞起来，黑压压地扑向深蓝的天——三条小路还在脚下，伸向看不见的远方。"}})}const rt=(()=>{const Q=[],K=[],ce=[];for(let ze=0;ze<=48;ze++){const pt=ze/48,go=.13*Math.pow(Math.sin(Math.PI*Math.min(1,pt*.96+.04)),.7)*(1-.55*pt);for(let So=0;So<=18;So++){const xo=So/18*Math.PI*2,xn=go*(1+.18*Math.sin(3*xo+pt*9)+.08*Math.sin(7*xo-pt*15));Q.push(xn*Math.cos(xo)+.05*Math.sin(pt*3)*pt,pt,xn*Math.sin(xo)),K.push(So/18,pt)}}for(let ze=0;ze<48;ze++)for(let pt=0;pt<18;pt++){const go=ze*19+pt,So=go+1,xo=go+18+1,xn=xo+1;ce.push(go,xo,So,So,xo,xn)}const lt=new t.BufferGeometry;return lt.setAttribute("position",new t.Float32BufferAttribute(Q,3)),lt.setAttribute("uv",new t.Float32BufferAttribute(K,2)),lt.setIndex(ce),lt.computeVertexNormals(),lt})(),mt=[];{const[S,W]=rn(Fi.r,Fi.a);mt.push({x:S,y:w(S,W)-.3,z:W,yaw:.4,s:[Fi.h,Fi.h,Fi.h],color:[1,1,1],i:[s(),6,1,0],hero:!0});for(const Q of oe(5,-131,-103,360,560,1,(K,ce)=>A(K,ce)>.3&&L(K,ce,"starry")>.7,30)){const K=(12+s()*10)*A(Q.x,Q.z);mt.push({x:Q.x,y:w(Q.x,Q.z)-.2,z:Q.z,yaw:s()*6.28,s:[K,K,K],color:[1,1,1],i:[s(),5,1,0]})}}ae(rt,N({VG_CYPRESS:1,VG_SWAY:1},{lines:.8}),mt,"vg-cypress");for(const S of mt)H.push({type:"circle",center:[S.x,S.z],radius:Math.max(.6,S.s[0]*.085)});let to=0;{const S=mt[0],W=Math.hypot(S.x,S.z),Q=S.x-S.x/W*6,K=S.z-S.z/W*6;X.push({id:"vg-cypress",label:"抬头看柏树与星云",position:[Q,w(Q,K)+1.4,K],radius:3.5,use(){return to=1,"柏树像一簇向上燃烧的黑色火焰；头顶的星云忽然转得更快了，十一颗星一圈圈地亮。"}})}await m();const ko=ms(t,[Po(t,new t.BoxGeometry(1,1,1).translate(0,.5,0),[1,1,1]),df(t,[{p:[[-.55,1,.52],[.55,1,.52],[0,1.45,.52]]},{p:[[.55,1,-.52],[-.55,1,-.52],[0,1.45,-.52]]},{p:[[-.55,1,.52],[0,1.45,.52],[0,1.45,-.52]]},{p:[[-.55,1,.52],[0,1.45,-.52],[-.55,1,-.52]]},{p:[[.55,1,.52],[0,1.45,-.52],[0,1.45,.52]]},{p:[[.55,1,.52],[.55,1,-.52],[0,1.45,-.52]]}],[.42,.3,.3])]),uo=[],E=[],[V,ee]=rn(Us.r,Us.a),ie=[];for(let S=0;S<400&&ie.length<a(To.villageHouses);S++){const W=12+Math.sqrt(s())*68,Q=s()*Math.PI*2,K=V+W*Math.cos(Q),ce=ee+W*Math.sin(Q);!M(K,ce)||A(K,ce)<.3||L(K,ce,"starry")<.5||ie.some(lt=>(lt.x-K)**2+(lt.z-ce)**2<81)||ie.push({x:K,z:ce})}const ue=oe(a(To.townHouses),-158,-138,488,545,1,(S,W)=>A(S,W)>.3&&L(S,W,"rhone")>.6,8),ne=(S,W)=>{const Q=A(S.x,S.z),K=(W?6:5)+s()*4,ce=((W?6:4)+s()*(W?5:3))*Q,lt=(W?6:5)+s()*3,ze=Math.atan2(-S.x,-S.z)+(s()-.5)*(W?.2:1.2),pt=w(S.x,S.z)-.4,go=W?[.7+s()*.12,.58+s()*.1,.42]:[.55+s()*.15,.62+s()*.1,.72+s()*.1];uo.push({x:S.x,y:pt,z:S.z,yaw:ze,s:[K,ce,lt],color:go,i:[s(),0,Q,0]}),H.push({type:"circle",center:[S.x,S.z],radius:Math.max(K,lt)*.62});const So=W?2:1;for(let xo=0;xo<So;xo++){const xn=(s()-.5)*K*.8;E.push({p:[S.x+Math.cos(ze)*xn+Math.sin(ze)*lt*.55,pt+ce*(.35+s()*.3),S.z-Math.sin(ze)*xn+Math.cos(ze)*lt*.55],c:[1,.72,.32],s:2.2+s()*1.2})}};ie.forEach(S=>ne(S,!1)),ue.forEach(S=>ne(S,!0)),ae(ko,N({VG_WINDOWS:1},{emit:1,lines:1,vertexColors:!0}),uo,"vg-houses"),await m();const pe=[],De=(S,W,Q,K,ce)=>S.applyMatrix4(Z.compose(se.set(W,Q,K),Y.setFromEuler(R.set(0,ce,0,"YXZ")),C.set(1,1,1)));{const[S,W]=rn(Us.r+8,Us.a+1),Q=Math.atan2(-S,-W),K=w(S,W)-.4,ce=[Po(t,new t.BoxGeometry(8,10,18).translate(0,5,-3),[.36,.42,.58]),Po(t,new t.CylinderGeometry(.01,6.2,5,4,1).rotateY(Math.PI/4).scale(.92,1,2.1).translate(0,12.5,-3),[.16,.2,.36]),Po(t,new t.BoxGeometry(4.2,16,4.2).translate(0,8,7.5),[.4,.46,.62]),Po(t,new t.ConeGeometry(2.8,17,8).translate(0,24.5,7.5),[.12,.16,.32])];for(const lt of ce)pe.push(De(lt,S,K,W,Q));H.push({type:"circle",center:[S,W],radius:11})}for(const S of je)pe.push(De(Po(t,new t.CylinderGeometry(.07,.11,4,5,1,!0).translate(0,2,0),[.08,.08,.1]),S.x,S.y,S.z,0)),pe.push(De(Po(t,new t.BoxGeometry(.36,.5,.36).translate(0,4.25,0),[.95,.74,.32]),S.x,S.y,S.z,0)),E.push({p:[S.x,S.y+4.3,S.z],c:[1,.76,.36],s:3.4}),H.push({type:"circle",center:[S.x,S.z],radius:.25});{const[S,W]=rn(404,-147),Q=w(S,W),K=Math.atan2(S,W),ce=[Po(t,new t.CylinderGeometry(.2,.27,1.25,7).translate(-.3,.63,0),[.1,.14,.32]),Po(t,new t.SphereGeometry(.13,7,5).translate(-.3,1.42,0),[.5,.4,.3]),Po(t,new t.CylinderGeometry(.17,.2,.08,7).translate(-.3,1.55,0),[.08,.08,.12]),Po(t,new t.CylinderGeometry(.17,.42,1.2,8).translate(.3,.6,0),[.34,.3,.46]),Po(t,new t.SphereGeometry(.12,7,5).translate(.3,1.33,0),[.55,.42,.32]),Po(t,new t.CylinderGeometry(.16,.16,.12,7).translate(.3,1.46,0),[.62,.55,.3])];for(const lt of ce)pe.push(De(lt,S,Q,W,K));H.push({type:"circle",center:[S,W],radius:.9}),X.push({id:"vg-lamps",label:"点亮 / 熄灭对岸的煤气灯",position:[S-Math.sin(K)*2,Q+1.4,W-Math.cos(K)*2],radius:3.2,use(){return la=!la,la?"对岸的煤气灯一盏盏亮起来，金色的倒影一节一节铺到你脚边的水面。":"灯熄了，只剩北斗七星在普鲁士蓝的天上开着花。"}})}for(const[S,W,Q]of[[428,-143,[.18,.36,.6]],[429,-151,[.2,.45,.3]]]){const[K,ce]=rn(S,W),lt=W*za+Math.PI/2+.3,ze=r+ln.water+.25;pe.push(De(Po(t,new t.CylinderGeometry(.8,.8,4.2,9,1,!0,0,Math.PI).rotateZ(-Math.PI/2).scale(1,.6,.6),Q),K,ze,ce,lt)),pe.push(De(Po(t,new t.BoxGeometry(.2,.06,.9).translate(.4,-.05,0),[.62,.52,.36]),K,ze,ce,lt)),pe.push(De(Po(t,new t.BoxGeometry(4,.06,.08).translate(0,0,.47),[.85,.82,.74]),K,ze,ce,lt))}const Je=ms(t,pe),nt=new t.Mesh(Je,N({},{lines:1,vertexColors:!0}));nt.name="vg-props",nt.frustumCulled=!1,i.add(nt),v(nt);const vt=new Float32Array(E.length*3),Uo=new Float32Array(E.length*3),t0=new Float32Array(E.length);E.forEach((S,W)=>{vt.set(S.p,W*3),Uo.set(S.c,W*3),t0[W]=S.s});const ya=new t.BufferGeometry;ya.setAttribute("position",new t.BufferAttribute(vt,3)),ya.setAttribute("aCol",new t.BufferAttribute(Uo,3)),ya.setAttribute("aSize",new t.BufferAttribute(t0,1));const Ra=new t.Points(ya,G({vs:By,fs:Hy,transparent:!0,depthWrite:!1,blending:t.AdditiveBlending}));Ra.name="vg-glow",Ra.frustumCulled=!1,Ra.renderOrder=4,i.add(Ra),p+=1,await e.yieldFrame();let P0=0,la=!0,T0=1,o0=0,C0=null;const ui=new t.Matrix4,fi=new t.Quaternion,n0=new t.Vector3,Zu=new t.Vector3,Gl=new t.Euler;function Vl(S){const W=Ie;for(let Q=0;Q<St.length;Q++){const K=St[Q],ce=K.ph+S*K.w*(1+2.5*W),lt=K.rad*(1+.8*W),ze=K.cx+Math.cos(ce)*lt,pt=K.cz+Math.sin(ce)*lt,go=K.base+K.h*(1+.6*W)+Math.sin(S*.7+K.ph)*3,So=K.w>0?1:-1,xo=Math.atan2(-Math.sin(ce)*So,Math.cos(ce)*So);Gl.set(0,xo,Math.sin(S*.9+K.ph)*.25*So,"YXZ"),ui.compose(n0.set(ze,go,pt),fi.setFromEuler(Gl),Zu.set(K.s,K.s,K.s)),q.setMatrixAt(Q,ui)}q.instanceMatrix.needsUpdate=!0}return Vl(0),{group:i,update(S,W,Q){const K=Number.isFinite(S)?S:0,ce=C0==null?0:Math.min(.1,Math.max(0,K-C0));C0=K,P0=Math.max(0,P0-ce*.25),Ie=Math.max(0,Ie-ce*.12),to=Math.max(0,to-ce*.15),o0+=ce*To.swirl*(1+3*to),T0+=((la?1:.08)-T0)*Math.min(1,ce*1.5),z.uVgBurst.value=P0,z.uVgCtl.value.set(o0,To.lampGain*T0,To.wind,0);for(const lt of U)lt.z=T0;e.renderer&&e.renderer.domElement&&e.renderer.domElement.height&&(z.uVgPx.value=e.renderer.domElement.height),i.visible&&Vl(K)},setZone(S){i.visible=S!=="inside"},setExploring(){},explore:{heightAt:(S,W)=>M(S,W)?w(S,W):null,blockers:H,hazards:fe,interactables:X},stats:{tris:Math.round(d),draws:p},dispose(){Nl(i)}}}const{GROUND_Y:ka,RING:Gi,SEAM:Zy,SUN:Qy}=gp,nn=Math.PI/180,An=Gi.gap,w0=180-Gi.gap,Kc=Gi.rIn,gl=790,$l=1400,kp=Zy.band,un=kp+10,Jy=70,Pn=ka-1.2,yd=Pn-ka,ca=Object.freeze({albedo:.92,dabScale:1,dabReach:115,mist:.5,glint:.55,sunrise:.6,flowerNear:190,chunkNear:300,flowers:1,windmill:.35});function Bs(e,t){let o=Math.imul(e|0,374761393)^Math.imul(t|0,668265263);return o=Math.imul(o^o>>>13,1274126177),o^=o>>>16,(o>>>0)/4294967296}function ex(e,t){const o=Math.floor(e),n=Math.floor(t),a=e-o,i=t-n,s=a*a*(3-2*a),r=i*i*(3-2*i),l=Bs(o,n),u=Bs(o+1,n),c=Bs(o,n+1),f=Bs(o+1,n+1);return l+(u-l)*s+(c-l)*r+(l-u-c+f)*s*r}function an(e,t,o=4){let n=0,a=.5,i=0;for(let s=0;s<o;s++){n+=a*ex(e,t),i+=a;const r=1.62*e+1.18*t+17.3;t=-1.18*e+1.62*t+17.3,e=r,a*=.5}return n/i}const ot=(e,t,o)=>{const n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)},Qs=(e,t,o)=>e+(t-e)*o,r1=(e,t)=>Math.atan2(e,t)/nn,Sp=(e,t)=>[t*Math.sin(e*nn),t*Math.cos(e*nn)],$o=[{key:"tulip",id:"tulip-fields-windmill",title:"郁金香花田与风车",c:31,s:13},{key:"poppy",id:"poppy-field-argenteuil",title:"阿让特伊的罂粟花田",c:62,s:11},{key:"garden",id:"garden-vetheuil",title:"韦特伊的花园",c:89,s:8},{key:"cliff",id:"cliff-walk-pourville",title:"普尔维尔悬崖漫步",c:110,s:8.5},{key:"tide",id:"low-tide-pourville",title:"普尔维尔的退潮",c:126,s:6.5},{key:"sunrise",id:"impression-sunrise",title:"日出·印象",c:141,s:6.5},{key:"ice",id:"ice-floes-morning-mist",title:"晨雾中的浮冰",c:156,s:7}].map(e=>Object.assign(e,{su:Math.sin(e.c*nn),cu:Math.cos(e.c*nn)})),yl=$o.length,Un=Object.fromEntries($o.map((e,t)=>[e.key,t])),l1=(e,t,o)=>t*e.su+o*e.cu,c1=(e,t,o)=>t*e.cu-o*e.su,Ze=(e,t,o)=>[t*e.su+o*e.cu,t*e.cu-o*e.su];function u1(e,t){let o=0;for(let n=0;n<yl;n++){const a=(e-$o[n].c)/$o[n].s;t[n]=Math.exp(-2*a*a),o+=t[n]}o=o>1e-12?o:1;for(let n=0;n<yl;n++)t[n]/=o;return t}const Ko={stripe:17,canalV:26,canalU:540,mill:[430,-40]};function tx(e,t,o,n){let a=.35+.8*(an(o/110,n/110,3)-.5);const i=Math.abs(t-Ko.canalV),s=Math.abs(e-Ko.canalU),r=ot(5.5,6.8,i)*(1-ot(8.5,11,i)),l=ot(5.5,6.8,s)*(1-ot(8.5,11,s));a+=.7*Math.max(r,l);const u=Math.hypot(e-Ko.mill[0],t-Ko.mill[1]);a+=2.2*(1-ot(8,22,u)),a+=3.5*ot(900,1200,e)*an(o/160,n/160,3);const c=Math.max(1-ot(3.2,6,i),(1-ot(3.2,6,s))*ot(-200,-150,t)*(1-ot(150,200,t)));return Qs(a,-2.6,c)}function ox(e,t,o,n){let a=15*ot(290,650,e)+5*Math.sin(t/70+.6)*ot(300,520,e)+6*(an(o/80,n/80,4)-.5);return a+=12*ot(700,1100,e)*an(o/200,n/200,3),a}const Mn={pathHalf:2.4,stairU0:432,stairU1:462,houseU:486};function zp(e){return .8+12*ot(330,462,e)}function nx(e,t,o,n){const a=zp(e);let i=a+1.6*(an(o/60,n/60,3)-.5);const s=(1-ot(Mn.pathHalf,Mn.pathHalf+2.5,Math.abs(t)))*(1-ot(470,490,e));let r=a;return e>Mn.stairU0&&e<Mn.stairU1&&(r=Math.round(a/.32)*.32),i=Qs(i,r,s),i+=22*ot(520,820,e)*(.7+.3*an(o/140,n/140,3)),i}function S2(e,t,o){return 525+32*Math.sin(e/52+1.3)+25*(an(t/140,o/140,3)-.5)}function ax(e,t,o,n){const a=3+31*ot(250,380,e)+2.5*(an(o/50,n/50,4)-.5)+1.5*Math.sin(t/37),i=e-S2(t,o,n),s=a-1.5*ot(-20,0,i);if(i<=0)return s;const r=ot(0,7,i),l=-4.5-7*ot(7,160,i);return s*(1-r)+l*r}function ix(e,t,o,n){let a=1.3-5.2*ot(285,470,e)+.5*(an(o/40,n/40,4)-.5);const i=an(o/22+9,n/22,3);return a-=.7*ot(.6,.72,i)*ot(330,380,e)*(1-ot(440,470,e)),a+=1.4*ot(.7,.85,an(o/30,n/30+5,3))*ot(360,420,e)*(1-ot(520,560,e)),a-=6.5*ot(470,720,e),a}const Ei={quayU:332};function sx(e,t,o,n){const a=1.6+.08*(an(o/20,n/20,2)-.5),i=ot(Ei.quayU,Ei.quayU+8,e);return a*(1-i)-9*i}function rx(e,t){return e+60*(an(t/150+3,1.7,2)-.5)}function lx(e,t,o,n){const a=rx(e,t),i=.6+.5*(an(o/45,n/45,3)-.5),s=ot(330,352,a)*(1-ot(520,548,a)),r=ot(640,665,a)*(1-ot(800,830,a));let l=Qs(i,-4.5,Math.max(s,r));return l+=4*ot(830,1100,a)*an(o/120,n/120,3),l}const cx=[tx,ox,nx,ax,ix,sx,lx],Ni=new Float64Array(yl);function ux(e,t,o){let n=0,a=0;for(let i=0;i<yl;i++){if(o[i]<.004)continue;const s=$o[i];n+=o[i]*cx[i](l1(s,e,t),c1(s,e,t),e,t),a+=o[i]}return a>0?n/a:0}function Js(e,t){const o=Nu(e,t),n=Math.hypot(e,t),a=un+Math.max(0,n-760)*.08;if(!(o>a))return ka;u1(r1(e,t),Ni);let i=ux(e,t,Ni);return i>0&&(i*=1-.85*ot(1100,$l,n)),ka+ot(a,a+Jy,o)*i}const Pp=(e,t)=>Pn-Js(e,t);function z2(e,t){const o=$o[Un.poppy],n=l1(o,e,t),a=c1(o,e,t),i=40-(n-300)*.45+30*(an(e/90,t/90,3)-.5);return ot(i-25,i+25,a)*(.55+.45*an(e/25+4,t/25,3))*ot(260,300,n)*(1-ot(640,700,n))}function fx(e,t){const o=$o[Un.garden],n=l1(o,e,t),a=Math.abs(c1(o,e,t));return ot(Mn.pathHalf+.3,Mn.pathHalf+1.2,a)*(1-ot(7.5,10,a))*ot(262,280,n)*(1-ot(425,435,n))}const P2=[[.5,.035,.03],[.6,.42,.03],[.55,.15,.25],[.52,.06,.03],[.24,.07,.34],[.6,.57,.5],[.07,.13,.04]];function px(e,t){return Math.abs(t-Ko.canalV)<11||Math.abs(e-Ko.canalU)<11?0:ot(268,292,e)*(1-ot(860,900,e))*(1-ot(200,230,Math.abs(t)))}const dx=e=>Math.floor((e+2006)/Ko.stripe);function hx(e){let t=performance.now();return async o=>{const n=performance.now();(o||n-t>28)&&(await e.yieldFrame(),t=performance.now())}}function Wn(e,t,o){return dr(e,t)!=="ringMonet"?!1:Nu(e,t)>o}const Zo=e=>(+e).toFixed(5),xd=(e,t)=>`vec2(${Zo(e)}, ${Zo(t)})`,mx=e=>`vec3(${Zo(e[0])}, ${Zo(e[1])}, ${Zo(e[2])})`;function vx(){const e=[Gi.gap,-Gi.gap,180-Gi.gap,-(180-Gi.gap)].map(n=>{const a=n*nn;return`  { vec2 ru = ${xd(Math.sin(a),Math.cos(a))}; if (dot(p, ru) > 0.0) d = min(d, abs(p.x * ru.y - p.y * ru.x)); }`}).join(`
`),t=$o.map((n,a)=>`  ${a?"else ":""}if (i == ${a}) sc = ${xd(n.su,n.cu)};`).join(`
`),o=$o.map((n,a)=>`  ${a?"else ":""}if (i == ${a}) s = ${Zo(n.s)};`).join(`
`);return`
float moSeamD(vec2 p) {
  float d = abs(length(p) - ${Zo(Kc)});
${e}
  return d;
}
vec2 moSC(int i) {
  vec2 sc = vec2(0.0, 1.0);
${t}
  return sc;
}
float moHalfW(int i) {
  float s = 8.0;
${o}
  return s;
}
vec2 moUV(vec2 p, vec2 sc) { return vec2(dot(p, sc), p.x * sc.y - p.y * sc.x); }
`}const gx=`
attribute vec4 aBioA;
attribute vec4 aBioB;
attribute vec3 aAux;
varying vec3 vMoW;
varying vec3 vMoN;
varying vec4 vMoA;
varying vec4 vMoB;
varying vec3 vMoX;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vMoW = wp.xyz;
  vMoN = normalize(mat3(modelMatrix) * normal);
  vMoA = aBioA;
  vMoB = aBioB;
  vMoX = aAux;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;function yx(){const e=P2.map((n,a)=>`  ${a?"else ":""}if (k < ${Zo(a+.5)}) c = ${mx(n)};`).join(`
`),t=$o.map((n,a)=>`  ${a?"else ":""}if (i == ${a}) c = texture2D(uMoPal${a}, uv).rgb;`).join(`
`);return`
${$o.map((n,a)=>`uniform sampler2D uMoPal${a};`).join(`
`)}
uniform float uMoAlb;
uniform float uMoReach;
uniform float uMoDabK;
varying vec3 vMoW;
varying vec3 vMoN;
varying vec4 vMoA;
varying vec4 vMoB;
varying vec3 vMoX;
${vx()}
vec3 moPal(int i, vec2 uv) {
  vec3 c = vec3(0.5);
${t}
  return c;
}
vec3 moTulipPal(float k) {
  vec3 c = vec3(0.07, 0.13, 0.04);
${e}
  return c;
}
// one comma-shaped brush dab per cell: x = coverage, y = reveal key, z = colour key
vec3 moDab(vec2 p, float sc, float seed) {
  vec2 q = p / sc;
  vec2 ci = floor(q);
  float best = 0.0;
  float kb = 1.0;
  float cb = 0.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 c = ci + vec2(float(i), float(j));
      float h1 = msHash12(c + seed);
      float h2 = msHash12(c + seed + 17.7);
      float h3 = msHash12(c + seed + 41.3);
      vec2 o = c + vec2(0.2 + 0.6 * h1, 0.2 + 0.6 * h2);
      float an = 0.55 + (h3 - 0.5) * 0.9;
      vec2 d = q - o;
      float ca = cos(an);
      float sa = sin(an);
      vec2 e = vec2(ca * d.x + sa * d.y, -sa * d.x + ca * d.y);
      e.y += 0.35 * e.x * e.x;
      float m = 1.0 - smoothstep(0.40, 0.62, length(e * vec2(0.8, 2.6)));
      m *= 0.75 + 0.25 * msNoise(q * 9.0 + h1 * 7.0);
      if (m > best) { best = m; kb = h3; cb = h1; }
    }
  }
  return vec3(best, kb, cb);
}
vec3 moTulipCol(vec2 p, float dist) {
  vec2 uv = moUV(p, moSC(0));
  float field = smoothstep(268.0, 292.0, uv.x) * (1.0 - smoothstep(860.0, 900.0, uv.x)) * (1.0 - smoothstep(200.0, 230.0, abs(uv.y)));
  if (abs(uv.y - ${Zo(Ko.canalV)}) < 11.0 || abs(uv.x - ${Zo(Ko.canalU)}) < 11.0) field = 0.0;
  float sv = (uv.y + 2006.0) / ${Zo(Ko.stripe)};
  float k = mod(floor(sv), 7.0);
  float fr = fract(sv);
  vec3 fc = moTulipPal(k);
  vec3 leaf = vec3(0.05, 0.10, 0.032);
  vec3 soil = vec3(0.13, 0.10, 0.07) * (0.85 + 0.3 * msNoise(p * 2.3));
  vec3 grass = mix(vec3(0.085, 0.14, 0.045), vec3(0.15, 0.17, 0.065), msNoise(p * 0.05)) * (0.85 + 0.3 * msNoise(p * 1.9));
  float bed = smoothstep(0.03, 0.08, fr) * (1.0 - smoothstep(0.92, 0.97, fr));
  float rows = 0.5 + 0.5 * sin(fr * ${Zo(Ko.stripe)} * 6.2832 / 0.9);
  float bl = smoothstep(0.25, 0.8, rows) * (0.55 + 0.45 * msNoise(p * 3.1));
  bl = mix(bl, 0.66, smoothstep(30.0, 90.0, dist));
  if (k > 5.5) bl = 0.0;
  vec3 bedc = mix(mix(soil, leaf, 0.55 + 0.4 * rows), fc, bl);
  return mix(grass, mix(soil, bedc, bed), field);
}
vec3 moPoppyCol(vec2 p, float dens, float dist) {
  float n1 = msFbm(p * 0.035);
  vec3 g = mix(vec3(0.19, 0.165, 0.20), vec3(0.10, 0.16, 0.05), smoothstep(0.35, 0.65, n1));
  g = mix(g, vec3(0.33, 0.28, 0.12), smoothstep(0.62, 0.8, msFbm(p * 0.02 + 5.0)) * 0.7);
  g *= 0.82 + 0.34 * msNoise(p * 0.45) ;
  vec2 q = p * 2.6;
  vec2 ci = floor(q);
  vec2 off = vec2(msHash12(ci + 3.1), msHash12(ci + 7.9)) - 0.5;
  float dd = length(fract(q) - 0.5 - off * 0.6);
  float d1 = (1.0 - smoothstep(0.12, 0.24, dd)) * step(msHash12(ci), dens * 0.9);
  float red = mix(d1, dens * 0.42, smoothstep(25.0, 80.0, dist));
  return mix(g, vec3(0.52, 0.04, 0.018), clamp(red, 0.0, 1.0));
}
vec3 moGardenCol(vec2 p, float dens, float dist) {
  vec2 uv = moUV(p, moSC(2));
  vec3 lawn = mix(vec3(0.075, 0.13, 0.04), vec3(0.13, 0.16, 0.055), msFbm(p * 0.08)) * (0.85 + 0.3 * msNoise(p * 1.7));
  float path = (1.0 - smoothstep(${Zo(Mn.pathHalf-.1)}, ${Zo(Mn.pathHalf+.3)}, abs(uv.y))) * smoothstep(255.0, 262.0, uv.x) * (1.0 - smoothstep(468.0, 474.0, uv.x));
  vec3 grav = vec3(0.40, 0.34, 0.26) * (0.82 + 0.3 * msNoise(p * 6.0));
  vec2 q = p * 3.0;
  vec2 ci = floor(q);
  float d1 = (1.0 - smoothstep(0.15, 0.32, length(fract(q) - 0.5))) * step(msHash12(ci + 11.0), 0.85);
  vec3 fl = mix(vec3(0.60, 0.20, 0.02), vec3(0.52, 0.045, 0.035), step(0.5, msHash12(ci + 2.0)));
  fl = mix(fl, vec3(0.60, 0.46, 0.05), step(0.78, msHash12(ci + 5.0)));
  float fd = mix(d1, 0.55, smoothstep(30.0, 80.0, dist));
  vec3 border = mix(lawn * 0.7, fl, fd);
  return mix(mix(lawn, border, dens), grav, path);
}
vec3 moCliffCol(vec2 p, float h, float slope) {
  vec3 grass = mix(vec3(0.14, 0.18, 0.055), vec3(0.34, 0.29, 0.10), smoothstep(0.45, 0.75, msFbm(p * 0.03)));
  grass = mix(grass, vec3(0.28, 0.19, 0.21), smoothstep(0.7, 0.85, msFbm(p * 0.05 + 9.0)) * 0.5);
  grass *= 0.8 + 0.4 * msNoise(p * 1.3);
  float bandN = h * 0.55 + msNoise(p * 0.05) * 0.6;
  vec3 chalk = vec3(0.64, 0.62, 0.54) * (0.85 + 0.15 * msNoise(vec2(p.x + p.y, h * 3.0)));
  float flint = smoothstep(0.44, 0.5, fract(bandN)) * (1.0 - smoothstep(0.5, 0.56, fract(bandN)));
  chalk = mix(chalk, vec3(0.21, 0.20, 0.19), flint * 0.7);
  vec3 c = mix(grass, chalk, smoothstep(0.32, 0.55, slope));
  float peb = (1.0 - smoothstep(0.4, 2.5, h)) * step(-3.0, h);
  return mix(c, vec3(0.35, 0.33, 0.29) * (0.8 + 0.4 * msNoise(p * 5.0)), peb * 0.8);
}
vec3 moTideCol(vec2 p, float h, out float wet) {
  vec3 dry = vec3(0.48, 0.43, 0.33) * (0.9 + 0.2 * msNoise(p * 2.0));
  wet = 1.0 - smoothstep(-0.9, 0.4, h);
  vec3 c = mix(dry, vec3(0.23, 0.21, 0.17), wet);
  float weed = smoothstep(0.62, 0.75, msFbm(p * 0.07 + 2.0)) * (1.0 - smoothstep(-0.6, 1.0, h));
  c = mix(c, vec3(0.09, 0.10, 0.045), weed * 0.8);
  c *= 1.0 + 0.08 * sin(dot(p, vec2(0.9, 0.4)) * 3.0 + msNoise(p * 0.5) * 4.0) * wet;
  return c;
}
vec3 moQuayCol(vec2 p, float h) {
  vec2 uv = moUV(p, moSC(5));
  float row = floor(uv.x / 1.2);
  vec2 bl = vec2(uv.x / 1.2, uv.y / 0.65 + row * 0.5);
  float joint = smoothstep(0.0, 0.07, fract(bl.x)) * smoothstep(0.0, 0.05, fract(bl.y));
  vec3 st = mix(vec3(0.26, 0.25, 0.25), vec3(0.32, 0.29, 0.26), msHash12(floor(bl)));
  st *= 0.72 + 0.28 * joint;
  return mix(vec3(0.15, 0.14, 0.12), st, smoothstep(0.3, 1.1, h));
}
void main() {
  vec2 p = vMoW.xz;
  vec3 white = msWhiteGround(p);
  float sd = moSeamD(p);
  vec3 col = white;
  if (sd > ${Zo(kp)}) {
    float dist = length(vMoW - cameraPosition);
    float h = vMoW.y - uMsGroundY;
    vec3 n = normalize(vMoN);
    float slope = 1.0 - clamp(n.y, 0.0, 1.0);
    vec3 nn = normalize(n + vec3(msNoise(p * 1.3) - 0.5, 0.0, msNoise(p * 1.3 + 5.0) - 0.5) * 0.12 * (1.0 - smoothstep(20.0, 120.0, dist)));
    float wet = 0.0;
    float tw = 0.0;
    vec3 alb = vec3(0.0);
    if (vMoA.x > 0.01) alb += vMoA.x * moTulipCol(p, dist);
    if (vMoA.y > 0.01) alb += vMoA.y * moPoppyCol(p, vMoX.y, dist);
    if (vMoA.z > 0.01) alb += vMoA.z * moGardenCol(p, vMoX.z, dist);
    if (vMoA.w > 0.01) alb += vMoA.w * moCliffCol(p, h, slope);
    if (vMoB.x > 0.01) { alb += vMoB.x * moTideCol(p, h, tw); wet = tw * vMoB.x; }
    if (vMoB.y > 0.01) alb += vMoB.y * moQuayCol(p, h);
    float wIce = vMoB.z;
    alb += wIce * vec3(0.55);
    // under water: dark silt
    float sub = 1.0 - smoothstep(${Zo(yd-.6)}, ${Zo(yd+.15)}, h);
    alb = mix(alb, vec3(0.07, 0.075, 0.065), sub);
    wet = max(wet, sub);
    float sh = clamp(vMoX.x, 0.0, 1.0);
    float ao = 1.0 - 0.3 * smoothstep(0.2, 0.8, slope);
    vec3 rlc = msLight(alb * uMoAlb, nn, sh, ao);
    // winter snow bank: the white ground itself, a touch cooler, shaded by slope
    vec3 snow = white * vec3(0.965, 0.985, 1.02) * (1.0 - 0.22 * slope) * mix(0.9, 1.0, sh);
    rlc = mix(rlc, snow, wIce * (1.0 - sub));
    // wet sand and pools mirror the sky a little
    vec3 V = normalize(cameraPosition - vMoW);
    vec3 R = reflect(-V, nn);
    R.y = abs(R.y);
    float fr = 0.02 + 0.98 * pow(1.0 - clamp(dot(nn, V), 0.0, 1.0), 5.0);
    rlc = mix(rlc, msSky(R) * 0.9, clamp(fr * wet * 0.7, 0.0, 0.6));
    float t = clamp((sd - ${Zo(kp)}) / uMoReach, 0.0, 1.0);
    if (t < 0.97) {
      int bi = 0;
      float bw = vMoA.x;
      if (vMoA.y > bw) { bw = vMoA.y; bi = 1; }
      if (vMoA.z > bw) { bw = vMoA.z; bi = 2; }
      if (vMoA.w > bw) { bw = vMoA.w; bi = 3; }
      if (vMoB.x > bw) { bw = vMoB.x; bi = 4; }
      if (vMoB.y > bw) { bw = vMoB.y; bi = 5; }
      if (vMoB.z > bw) { bw = vMoB.z; bi = 6; }
      vec2 luv = moUV(p, moSC(bi));
      float ut = clamp(0.5 + luv.y / max(length(p) * moHalfW(bi) * 0.0419, 1.0), 0.03, 0.97);
      vec3 d1 = moDab(p, 1.7 * uMoDabK, 0.0);
      vec3 d2 = moDab(p, 0.72 * uMoDabK, 31.0);
      float c1 = d1.x * step(d1.y, t * 1.3 - 0.04);
      float c2 = d2.x * step(d2.y, t * 1.15 - 0.12);
      vec3 pc = c2 > c1 ? moPal(bi, vec2(ut, 0.05 + 0.6 * d2.z)) : moPal(bi, vec2(ut, 0.05 + 0.6 * d1.z));
      float cov = max(c1, c2);
      vec3 paintR = msLight(pc * 0.9, vec3(0.0, 1.0, 0.0), 1.0, 1.0);
      paintR = mix(paintR, rlc, smoothstep(0.35, 0.85, t));
      cov = max(cov, smoothstep(0.55, 0.93, t));
      col = mix(white, paintR, clamp(cov, 0.0, 1.0));
    } else {
      col = rlc;
    }
    col = mix(col, uMsFog.rgb, smoothstep(1050.0, ${Zo($l)}, length(p)) * 0.9);
  }
  gl_FragColor = vec4(msSafe(msFog(col, vMoW)), 1.0);
${sn}
}
`}const xx=`
attribute float aDepth;
varying vec3 vMoW;
varying float vMoD;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vMoW = wp.xyz;
  vMoD = aDepth;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,bx=`
uniform vec3 uMoSun2;
uniform float uMoSunK;
uniform float uMoGlint;
varying vec3 vMoW;
varying float vMoD;
float moWaveH(vec2 p, float t) {
  float h = sin(dot(p, vec2(0.11, 0.05)) + t * 0.9) * 0.5;
  h += sin(dot(p, vec2(-0.07, 0.13)) + t * 1.1) * 0.35;
  h += sin(dot(p, vec2(0.23, -0.17)) + t * 1.7) * 0.18;
  h += msNoise(p * 0.35 + t * 0.12) * 0.5;
  h += msNoise(p * 1.1 - t * 0.2) * 0.22;
  return h;
}
void main() {
  vec2 p = vMoW.xz;
  float a = degrees(atan(p.x, p.y));
  float wSea = smoothstep(98.0, 110.0, a) * (1.0 - smoothstep(133.0, 140.0, a));
  float wHar = smoothstep(133.0, 140.0, a) * (1.0 - smoothstep(148.0, 153.0, a));
  float wRiv = smoothstep(148.0, 153.0, a);
  float wCan = 1.0 - smoothstep(45.0, 70.0, a);
  float amp = 0.10 + wSea * 0.5 + wHar * 0.1 - wRiv * 0.07 - wCan * 0.03;
  float t = uTime;
  float e = 0.6;
  float h0 = moWaveH(p, t);
  float hx = moWaveH(p + vec2(e, 0.0), t);
  float hz = moWaveH(p + vec2(0.0, e), t);
  vec3 n = normalize(vec3(-(hx - h0) / e * amp, 1.0, -(hz - h0) / e * amp));
  float dist = length(vMoW - cameraPosition);
  n = normalize(mix(n, vec3(0.0, 1.0, 0.0), smoothstep(150.0, 900.0, dist) * 0.7));
  vec3 V = normalize(cameraPosition - vMoW);
  vec3 R = reflect(-V, n);
  R.y = abs(R.y) + 0.002;
  R = normalize(R);
  vec3 sky = msSky(R);
  sky = mix(sky, sky * vec3(1.08, 0.86, 0.78), wHar * uMoSunK);
  float fres = 0.02 + 0.98 * pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 5.0);
  vec3 deep = vec3(0.025, 0.07, 0.08);
  deep = mix(deep, vec3(0.06, 0.075, 0.10), wHar);
  deep = mix(deep, vec3(0.08, 0.09, 0.10), wRiv);
  deep = mix(deep, vec3(0.04, 0.07, 0.05), wCan);
  vec3 body = msLight(deep, vec3(0.0, 1.0, 0.0), 1.0, 1.0);
  vec3 c = mix(body, sky * 0.92, clamp(fres * 0.95 + 0.05, 0.0, 1.0));
  float sp = pow(max(dot(R, uMsSunDir), 0.0), 300.0);
  c += uMsSunColor * min(sp * 3.0, 1.0) * uMoGlint;
  vec2 sh = normalize(uMoSun2.xz + vec2(1e-5));
  vec2 rh = normalize(R.xz + vec2(1e-5));
  float lat = 1.0 - dot(sh, rh);
  float streak = exp(-lat * 900.0) * (1.0 - smoothstep(0.0, 0.3, R.y));
  float spark = smoothstep(0.55, 0.9, msNoise(p * vec2(0.9, 2.5) + t * 0.7));
  c += vec3(1.0, 0.42, 0.12) * streak * (0.15 + 0.75 * spark) * wHar * uMoSunK * 0.8;
  float dd = clamp(vMoD, 0.0, 1.0);
  vec3 shore = msLight(vec3(0.20, 0.19, 0.15), vec3(0.0, 1.0, 0.0), 1.0, 1.0);
  c = mix(mix(shore, c, 0.55), c, smoothstep(0.0, 1.0, dd));
  float foam = (1.0 - smoothstep(0.05, 0.45, vMoD)) * smoothstep(0.45, 0.7, msNoise(p * 0.8 + vec2(t * 0.3, 0.0))) * (0.3 + 0.7 * wSea);
  c = mix(c, msLight(vec3(0.6, 0.61, 0.6), vec3(0.0, 1.0, 0.0), 1.0, 1.0), clamp(foam, 0.0, 1.0) * 0.6);
  c = mix(c, c * 0.8 + vec3(0.10, 0.11, 0.12), wRiv * smoothstep(0.6, 0.8, msFbm(p * 0.04 + vec2(t * 0.01, 0.0))) * 0.5);
  c = mix(c, uMsFog.rgb, smoothstep(1000.0, ${Zo($l)}, length(p)) * 0.85);
  c = msFog(c, vMoW);
  gl_FragColor = vec4(msSafe(c), mix(0.55, 1.0, smoothstep(0.0, 0.9, vMoD)));
${sn}
}
`,wx=`
attribute vec3 aCol;
attribute float aMask;
#ifdef MO_TINT
attribute vec4 aTint;
#endif
uniform float uMoWind;
uniform float uMoNear;
varying vec3 vMoW;
varying vec3 vMoN;
varying vec3 vMoC;
void main() {
  vec4 lp = vec4(position, 1.0);
  vec3 nn = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
  nn = mat3(instanceMatrix) * nn;
#endif
  vec4 wp = modelMatrix * lp;
  vec3 tint = vec3(1.0);
  float sw = 0.0;
#ifdef MO_TINT
  tint = aTint.rgb;
  sw = aTint.w;
#endif
  float bend = sw * position.y * position.y;
  float ph = wp.x * 0.07 + wp.z * 0.15;
  wp.x += bend * sin(uTime * 1.3 + ph) * 0.08 * uMoWind;
  wp.z += bend * cos(uTime * 1.1 + ph * 0.8) * 0.06 * uMoWind;
#ifdef MO_FLOE
  wp.y += sin(uTime * 0.4 + ph * 3.0) * 0.03;
#endif
  vMoW = wp.xyz;
  vMoN = normalize(mat3(modelMatrix) * nn);
  vMoC = aCol * mix(vec3(1.0), tint, aMask);
  gl_Position = projectionMatrix * viewMatrix * wp;
#ifdef MO_FAR
  if (length(wp.xyz - cameraPosition) > uMoNear) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
#endif
}
`,Mx=`
uniform float uMoAlb;
varying vec3 vMoW;
varying vec3 vMoN;
varying vec3 vMoC;
void main() {
  vec3 n = normalize(vMoN);
  if (!gl_FrontFacing) n = -n;
  vec3 alb = vMoC * uMoAlb;
#ifdef MO_LEAF
  alb *= 0.72 + 0.5 * msNoise(vMoW.xz * 1.7 + vMoW.y * 1.3);
#endif
  vec3 c = msLight(alb, n, 1.0, 1.0);
#ifdef MO_TRANS
  c += alb * uMsSunColor * max(dot(-n, uMsSunDir), 0.0) * 0.3;
#endif
  gl_FragColor = vec4(msSafe(msFog(c, vMoW)), 1.0);
${sn}
}
`,bd=`
attribute vec4 aMist;
varying vec3 vMoW;
varying vec4 vMoM;
varying vec2 vMoUv;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vMoW = wp.xyz;
  vMoM = aMist;
  vMoUv = uv;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Lx=`
uniform float uMoMist;
varying vec3 vMoW;
varying vec4 vMoM;
varying vec2 vMoUv;
void main() {
  float vy = vMoUv.y;
  float prof = smoothstep(0.0, 0.15, vy) * (1.0 - smoothstep(0.3, 1.0, vy));
  float ends = smoothstep(0.0, 0.14, vMoUv.x) * (1.0 - smoothstep(0.86, 1.0, vMoUv.x));
  float n = msFbm(vec2((vMoW.x + vMoW.z) * 0.018 + uTime * 0.03, vMoW.y * 0.05 - uTime * 0.008));
  float dc = length(vMoW - cameraPosition);
  float dens = prof * ends * smoothstep(0.2, 0.8, n + 0.12) * vMoM.a * uMoMist * smoothstep(12.0, 70.0, dc);
  vec3 V = normalize(vMoW - cameraPosition);
  vec3 c = mix(uMsFog.rgb, msSky(normalize(vec3(V.x, 0.05, V.z) + vec3(1e-4))), 0.4) * vMoM.rgb;
  c += uMsSunColor * pow(max(dot(V, uMsSunDir), 0.0), 6.0) * 0.05;
  gl_FragColor = vec4(msSafe(msFog(c, vMoW)), clamp(dens, 0.0, 0.88));
${sn}
}
`,Ax=`
uniform vec3 uMoSun2;
uniform float uMoSunK;
varying vec3 vMoW;
varying vec4 vMoM;
varying vec2 vMoUv;
void main() {
  vec3 d = normalize(vMoW - cameraPosition);
  float mu = max(dot(d, uMoSun2), 0.0);
  float hz = 1.0 - smoothstep(0.0, 0.35, d.y);
  vec3 warm = mix(vec3(0.93, 0.60, 0.50), vec3(0.97, 0.70, 0.52), hz);
  vec3 lav = vec3(0.68, 0.67, 0.79);
  vec3 c = mix(lav, warm, clamp(pow(mu, 6.0) * 0.8 + hz * 0.35, 0.0, 1.0));
  c = mix(msSky(d), c, 0.8);
  c += vec3(1.0, 0.45, 0.15) * (0.22 * pow(mu, 40.0) + 0.45 * pow(mu, 400.0));
  float disc = smoothstep(0.99984, 0.99992, mu);
  c = mix(c, vec3(1.25, 0.42, 0.10), disc);
  float cl = msFbm(vec2(atan(d.x, d.z) * 22.0, d.y * 46.0 + uTime * 0.002));
  c = mix(c, c * vec3(0.86, 0.83, 0.9), smoothstep(0.55, 0.75, cl) * 0.5 * (1.0 - disc));
  float edge = smoothstep(0.0, 0.2, vMoUv.x) * (1.0 - smoothstep(0.8, 1.0, vMoUv.x)) * (1.0 - smoothstep(0.4, 1.0, vMoUv.y));
  gl_FragColor = vec4(msSafe(c), clamp(edge * uMoSunK, 0.0, 1.0));
${sn}
}
`,kx=`
varying vec3 vMoW;
varying vec3 vMoN;
varying vec2 vMoUv;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vMoW = wp.xyz;
  vMoN = normalize(mat3(modelMatrix) * normal);
  vMoUv = uv;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Sx=`
uniform sampler2D uMoMap;
uniform float uMoAlb;
varying vec3 vMoW;
varying vec3 vMoN;
varying vec2 vMoUv;
void main() {
  vec3 n = normalize(vMoN);
  if (!gl_FrontFacing) n = -n;
  vec3 alb = texture2D(uMoMap, vMoUv).rgb * 0.82 * uMoAlb;
  if (!gl_FrontFacing) alb = vec3(0.5, 0.46, 0.38) * uMoAlb;
  vec3 c = msLight(alb, n, 1.0, 1.0) * 1.05;
  gl_FragColor = vec4(msSafe(msFog(c, vMoW)), 1.0);
${sn}
}
`;function ao(e,t,o,n=1){let a=t.index?t.toNonIndexed():t;a!==t&&t.dispose();for(const c of Object.keys(a.attributes))c!=="position"&&c!=="normal"&&a.deleteAttribute(c);a.attributes.normal||a.computeVertexNormals();const i=a.attributes.position,s=a.attributes.normal,r=i.count,l=new Float32Array(r*3),u=new Float32Array(r);for(let c=0;c<r;c++){const f=typeof o=="function"?o(i.getX(c),i.getY(c),i.getZ(c),s.getX(c),s.getY(c),s.getZ(c)):o;l[c*3]=f[0],l[c*3+1]=f[1],l[c*3+2]=f[2],u[c]=typeof n=="function"?n(i.getX(c),i.getY(c),i.getZ(c)):n}return a.setAttribute("aCol",new e.BufferAttribute(l,3)),a.setAttribute("aMask",new e.BufferAttribute(u,1)),a.morphAttributes={},a}const Wa={m:null,q:null,e:null,v:null,s:null};function jt(e,t,o=[0,0,0],n=[0,0,0],a=[1,1,1]){return Wa.m||Object.assign(Wa,{m:new e.Matrix4,q:new e.Quaternion,e:new e.Euler,v:new e.Vector3,s:new e.Vector3}),Wa.e.set(n[0],n[1],n[2],"YXZ"),Wa.q.setFromEuler(Wa.e),Wa.m.compose(Wa.v.set(o[0],o[1],o[2]),Wa.q,Wa.s.set(a[0],a[1],a[2])),t.applyMatrix4(Wa.m),t}function $a(e){const t=e.filter(Boolean),o=El(t,!1);for(const n of t)n.dispose();return o}function $u(e,t,o,n,a,i=[0,0,0]){const s=t.index?t.toNonIndexed():t,r=s.attributes.position,l=r.count,u=new Float32Array(l*3);for(let c=0;c<l;c++){const f=r.getX(c),h=r.getY(c),m=r.getZ(c),d=Math.hypot(f-i[0],h-i[1],m-i[2])||1,p=(f-i[0])/d,v=(h-i[1])/d,g=(m-i[2])/d,x=1+o*(an(f*n+a,m*n+h*n*.7,3)-.5)*2;r.setXYZ(c,i[0]+p*d*x,i[1]+v*d*x,i[2]+g*d*x),u[c*3]=p,u[c*3+1]=v,u[c*3+2]=g}return s.setAttribute("normal",new e.BufferAttribute(u,3)),s}function zx(e,t,o,n){const a=t/2,i=o/2,s=[-a,0,i,a,0,i,a,n,0,-a,0,i,a,n,0,-a,n,0,a,0,-i,-a,0,-i,-a,n,0,a,0,-i,-a,n,0,a,n,0,-a,0,-i,-a,0,i,-a,n,0,a,0,i,a,0,-i,a,n,0],r=new e.BufferGeometry;return r.setAttribute("position",new e.BufferAttribute(new Float32Array(s),3)),r.computeVertexNormals(),r}function Px(e){const t=[.1,.085,.07],o=ao(e,jt(e,new e.CylinderGeometry(.03,.05,.5,6,1,!0),[0,.25,0]),t,0),n=[[0,.72,0,.42,.36],[.2,.6,.1,.3,.27],[-.18,.63,-.12,.3,.28],[.03,.9,-.05,.27,.22]],a=[o];return n.forEach(([i,s,r,l,u],c)=>{let f=new e.IcosahedronGeometry(1,1);f=$u(e,f,.22,1.8,c*7.1),jt(e,f,[i,s,r],[0,c,0],[l,u,l]),a.push(ao(e,f,(h,m,d,p,v)=>{const g=.5+.5*(v*.5+.5);return[.085*g,.13*g,.045*g]},1))}),$a(a)}function Tx(e){const t=ao(e,jt(e,new e.CylinderGeometry(.012,.025,.35,5,1,!0),[0,.175,0]),[.11,.095,.08],0);let o=$u(e,new e.IcosahedronGeometry(1,1),.25,2.6,3.3);jt(e,o,[0,.58,0],[0,0,0],[.11,.44,.11]);const n=ao(e,o,(a,i,s,r,l)=>{const u=.55+.45*(l*.5+.5);return[.08*u,.12*u,.045*u]},1);return $a([t,n])}function Cx(e){let t=$u(e,new e.IcosahedronGeometry(1,0),.3,2,5.5);return jt(e,t,[0,.32,0],[0,0,0],[.55,.38,.55]),ao(e,t,(o,n,a,i,s)=>{const r=.55+.45*(s*.5+.5);return[.12*r,.15*r,.05*r]},1)}function Ix(e){const t=ao(e,jt(e,new e.PlaneGeometry(.012,.4),[0,.2,0]),[.06,.12,.035],0),o=ao(e,jt(e,new e.PlaneGeometry(.05,.22),[.02,.11,0],[0,.6,.35]),[.07,.13,.05],0),n=ao(e,jt(e,new e.CylinderGeometry(.034,.02,.075,5,1,!0),[0,.43,0]),(a,i)=>{const s=.75+.25*(i-.39)/.075;return[s,s,s]},1);return $a([t,o,n])}function Fx(e){const t=ao(e,jt(e,new e.PlaneGeometry(.008,.5),[0,.25,0],[0,0,.08]),[.08,.12,.05],0),o=ao(e,jt(e,new e.CylinderGeometry(.045,.012,.035,5,1,!0),[.02,.5,0]),(a,i)=>{const s=.7+.3*(i-.48)/.035;return[s,s,s]},1),n=ao(e,jt(e,new e.CircleGeometry(.011,4),[.02,.492,0],[-Math.PI/2,0,0]),[.02,.02,.02],0);return $a([t,o,n])}function Ex(e){const t=ao(e,jt(e,new e.CylinderGeometry(.016,.024,2.2,4,1,!0),[0,1.1,0]),[.08,.13,.04],0),o=ao(e,jt(e,new e.PlaneGeometry(.28,.2),[.12,1.1,0],[0,.4,-.5]),[.07,.12,.035],0),n=ao(e,jt(e,new e.PlaneGeometry(.26,.18),[-.11,1.55,.02],[0,-.5,.5]),[.07,.12,.035],0),a=ao(e,jt(e,new e.CylinderGeometry(.12,.08,.05,8,1,!1),[0,2.22,.02],[Math.PI/2-.35,0,0]),[.09,.12,.04],0),i=ao(e,jt(e,new e.CircleGeometry(.27,12),[0,2.24,.06],[-.35,0,0]),(r,l,u)=>{const c=.8+.2*Bs(Math.floor(Math.atan2(l-2.24,r)*4),3);return[.62*c,.4*c,.03]},1),s=ao(e,jt(e,new e.CircleGeometry(.13,8),[0,2.245,.075],[-.35,0,0]),[.12,.07,.025],0);return $a([t,o,n,a,i,s])}function Nx(e){const t=new e.CylinderGeometry(1,1,.28,9,1,!1).toNonIndexed(),o=t.attributes.position;for(let n=0;n<o.count;n++){const a=o.getX(n),i=o.getZ(n),s=Math.atan2(i,a),r=.75+.45*Bs(Math.round((s+Math.PI)*9/(2*Math.PI))%9,17);Math.hypot(a,i)>.01&&o.setXYZ(n,a*r,o.getY(n),i*r)}return t.computeVertexNormals(),ao(e,t,(n,a,i,s,r)=>r>.5?[.7,.72,.74]:[.36,.42,.46],1)}function $x(e){let t=$u(e,new e.IcosahedronGeometry(1,1),.35,1.4,9.1);return jt(e,t,[0,.25,0],[0,0,0],[1,.62,.85]),ao(e,t,(o,n,a,i,s)=>{const r=1-ot(-.1,.35,n),l=.7+.3*(s*.5+.5);return[Qs(.3,.1,r)*l,Qs(.28,.11,r)*l,Qs(.25,.05,r)*l]},1)}function hr(e){const t=[],o=(c,f,h,m,d,p,v=0,g=0)=>t.push(ao(e,jt(e,new e.BoxGeometry(c,f,h),m,[v,d,g]),p,0)),n=(c,f,h,m,d,p,v=[0,0,0],g=!1)=>t.push(ao(e,jt(e,new e.CylinderGeometry(c,f,h,m,1,g),d,v),p,0)),a=(c,f,h,m,d,p=[0,0,0])=>t.push(ao(e,jt(e,new e.ConeGeometry(c,f,h),m,p),d,0)),i=(c,f,h,m=[1,1,1])=>t.push(ao(e,jt(e,new e.IcosahedronGeometry(c,1),f,[0,0,0],m),h,0)),s=(c,f,h,m,d,p)=>t.push(ao(e,jt(e,zx(e,c,f,h),m,[0,d,0]),p,0));return{P:t,box:o,cyl:n,cone:a,ball:i,roof:s,house:(c,f,h,m,d,p,v,g,x=0,b=null)=>{o(m,p,d,[c,f+p/2,h],x,v),s(m+.8,d+1,b??d*.42,[c,f+p,h],x,g);const A=x?d:m,y=x?m:d,w=Math.max(2,Math.floor((x?d:m)/3.2));for(let M=0;M<w;M++){const L=(M+.5)/w-.5;for(const k of[1,-1]){const z=x?[k*(m/2+.03),0,L*d]:[L*m,0,k*(d/2+.03)];o(x?.06:.9,1.25,x?.9:.06,[c+z[0],f+p*.62,h+z[2]],0,[.05,.055,.07])}}return o(.9,.9,.9,[c+(x?0:m*.3),f+p+(b??d*.42)*.7,h+(x?m*.3:0)],0,[.2,.12,.09]),{type:"box",min:[c-A/2-.3,h-y/2-.3],max:[c+A/2+.3,h+y/2+.3]}},figure:(c,f,h,m,d,p,v,g=0)=>(a(.36*m,1*m,8,[c,f+.5*m,h],d),n(.13*m,.17*m,.5*m,6,[c,f+1.22*m,h],p),i(.11*m,[c,f+1.58*m,h],[.42,.3,.24]),n(.2*m,.2*m,.03*m,8,[c,f+1.66*m,h],v),n(.08*m,.1*m,.12*m,6,[c,f+1.72*m,h],v),{type:"circle",center:[c,h],radius:.45*m}),parasol:(c,f,h,m,d=.3,p=0)=>{n(.012,.012,1.1,4,[c,f+1.25,h],[.12,.1,.08],[d,p,0]),a(.62,.28,10,[c+Math.sin(p)*Math.sin(d)*.55,f+1.85,h+Math.cos(p)*Math.sin(d)*.55],m,[d,p,0])}}}function f1(e,t,o){const n=[e];let a=e;for(;a<t-1e-6;)a=Math.min(t,a+o(a)),n.push(a);return n}const Rx=()=>f1(Kc,gl,e=>{let t=1.5+(e-Kc)*.0075;return e>470&&e<590&&(t=Math.min(t,2.3)),t}),_x=()=>f1(gl,$l,e=>14+(e-gl)*.05);async function wd(e,t,o,n,a){const i=t.length,s=(o+1)*i,r=new Float32Array(s*3),l=new Float32Array(s*4),u=new Float32Array(s*4),c=new Float32Array(s*3),f=new Float64Array(yl),h=[];for(let p=0;p<=o;p++)h.push(Float64Array.from(u1(An+(w0-An)*p/o,f)));for(let p=0;p<i;p++){const v=t[p];for(let g=0;g<=o;g++){const x=An+(w0-An)*g/o,b=p*(o+1)+g,A=v*Math.sin(x*nn),y=v*Math.cos(x*nn);r[b*3]=A,r[b*3+1]=Js(A,y),r[b*3+2]=y;const w=h[g];l[b*4]=w[0],l[b*4+1]=w[1],l[b*4+2]=w[2],l[b*4+3]=w[3],u[b*4]=w[4],u[b*4+1]=w[5],u[b*4+2]=w[6],u[b*4+3]=0,c[b*3]=1,a&&(c[b*3+1]=w[1]>.01?z2(A,y):0,c[b*3+2]=w[2]>.01?fx(A,y):0)}await n()}const m=new Uint32Array((i-1)*o*6);let d=0;for(let p=0;p<i-1;p++)for(let v=0;v<o;v++){const g=p*(o+1)+v,x=g+o+1;m[d++]=g,m[d++]=x,m[d++]=g+1,m[d++]=g+1,m[d++]=x,m[d++]=x+1}return{pos:r,bA:l,bB:u,aux:c,idx:m,rings:t,nc:o}}function Md(e,t){const o=new e.BufferGeometry;return o.setAttribute("position",new e.BufferAttribute(t.pos,3)),o.setAttribute("aBioA",new e.BufferAttribute(t.bA,4)),o.setAttribute("aBioB",new e.BufferAttribute(t.bB,4)),o.setAttribute("aAux",new e.BufferAttribute(t.aux,3)),o.setIndex(new e.BufferAttribute(t.idx,1)),o.computeVertexNormals(),o.computeBoundingSphere(),o}function Dx(e){const t=e.rings.length-1,o=e.nc,n=e.pos;for(let a=0;a<=o;a++){if(a%3===0)continue;const i=Math.floor(a/3)*3,s=Math.min(o,i+3),r=(a-i)/(s-i),l=t*(o+1)+a,u=t*(o+1)+i,c=t*(o+1)+s;for(let f=0;f<3;f++)n[l*3+f]=n[u*3+f]+(n[c*3+f]-n[u*3+f])*r}}function Cr(e,t,o,n,a){const i=Math.hypot(t,o),s=r1(t,o),r=e.nc,l=e.rings;if(i<Kc||i>gl)return;const u=(w0-An)/r,c=n/i/nn,f=Math.max(0,Math.floor((s-c-An)/u)),h=Math.min(r,Math.ceil((s+c-An)/u));let m=0,d=l.length-1;for(;m<d;){const p=m+d>>1;l[p]<i-n?m=p+1:d=p}for(let p=m;p<l.length&&l[p]<=i+n;p++)for(let v=f;v<=h;v++){const g=p*(r+1)+v,x=Math.hypot(e.pos[g*3]-t,e.pos[g*3+2]-o);x>=n||(e.aux[g*3]*=1-a*(1-ot(n*.35,n,x)))}}async function Wx(e,t){const n=f1(255,$l,p=>3+(p-255)*.02),a=n.length,i=new Float32Array(151*a),s=new Float32Array(151*a*3);for(let p=0;p<a;p++){for(let v=0;v<=150;v++){const g=An+(w0-An)*v/150,x=p*151+v,b=n[p]*Math.sin(g*nn),A=n[p]*Math.cos(g*nn);i[x]=Pp(b,A),s[x*3]=b,s[x*3+1]=Pn,s[x*3+2]=A}await t()}const r=[];for(let p=0;p<a-1;p++)for(let v=0;v<150;v++){const g=p*151+v,x=g+150+1;Math.max(i[g],i[g+1],i[x],i[x+1])<=-.3||r.push(g,x,g+1,g+1,x,x+1)}const l=new e.BufferGeometry;l.setAttribute("position",new e.BufferAttribute(s,3)),l.setAttribute("aDepth",new e.BufferAttribute(i,1)),l.setIndex(r),l.computeBoundingSphere();const u=Fu.radius-4,c=[];let f=[];const h=p=>{const v=[];for(const[g,x]of p.lo)v.push(Sp(g,x));for(let g=p.hi.length-1;g>=0;g--)v.push(Sp(p.hi[g][0],p.hi[g][1]));v.length>=4&&c.push({type:"polygon",points:v,kind:"water",message:"扑通——掉进了莫奈的水里，回到岸上。"})};for(let p=0;p<150;p++){const v=An+(w0-An)*p/150+.05,g=An+(w0-An)*(p+1)/150-.05,x=[];let b=-1;for(let y=0;y<a;y++){const w=y*151+p,M=Math.min(i[w],i[w+1])>1&&n[y]<=u;M&&b<0&&(b=n[y]),!M&&b>=0&&(x.push([b,n[y-1]]),b=-1)}b>=0&&x.push([b,Math.min(u,n[a-1])]);const A=[];for(const y of x){if(y[1]-y[0]<2)continue;const w=f.findIndex(L=>!L.used&&Math.max(L.last[0],y[0])<Math.min(L.last[1],y[1]));let M;w>=0?(M=f[w],M.used=!0):M={lo:[],hi:[]},M.lo.push([v,y[0]+1],[g,y[0]+1]),M.hi.push([v,y[1]-1],[g,y[1]-1]),M.last=y,A.push(M)}for(const y of f)y.used||h(y);for(const y of A)y.used=!1;f=A}for(const p of f)h(p);const m=$o[Un.tulip],d=(p,v,g,x)=>({type:"polygon",points:[Ze(m,p,g),Ze(m,v,g),Ze(m,v,x),Ze(m,p,x)],kind:"water",message:"运河的水有点凉，回到堤上。"});return c.push(d(320,975,Ko.canalV-3.2,Ko.canalV+3.2),d(Ko.canalU-3.2,Ko.canalU+3.2,-80,140)),{geo:l,hazards:c}}function Gx(e,t){const o=[],n=[],a=[],i=[];for(const r of t){const l=Math.max(8,Math.round((r.a1-r.a0)*2.2)),u=o.length/3;for(let c=0;c<=l;c++){const f=r.a0+(r.a1-r.a0)*c/l,h=r.r+6*Math.sin(c*.9+r.r),[m,d]=Sp(f,h),p=Math.max(Js(m,d),Pn)-1.5;for(let v=0;v<2;v++)o.push(m,p+v*r.h,d),n.push(c/l,v),a.push(r.tint[0],r.tint[1],r.tint[2],r.alpha);if(c<l){const v=u+c*2;i.push(v,v+2,v+1,v+1,v+2,v+3)}}}const s=new e.BufferGeometry;return s.setAttribute("position",new e.Float32BufferAttribute(o,3)),s.setAttribute("uv",new e.Float32BufferAttribute(n,2)),s.setAttribute("aMist",new e.Float32BufferAttribute(a,4)),s.setIndex(i),s.computeBoundingSphere(),s}function Vx(e){const l=[],u=[],c=[],f=[];for(let m=0;m<=14;m++){const d=(-2+34*m/14)*nn;for(let p=0;p<=40;p++){const v=(124+38*p/40)*nn;if(l.push(1380*Math.cos(d)*Math.sin(v),ka+1380*Math.sin(d),1380*Math.cos(d)*Math.cos(v)),u.push(p/40,m/14),c.push(1,1,1,1),p<40&&m<14){const g=m*41+p;f.push(g,g+40+1,g+1,g+1,g+40+1,g+40+2)}}}const h=new e.BufferGeometry;return h.setAttribute("position",new e.Float32BufferAttribute(l,3)),h.setAttribute("uv",new e.Float32BufferAttribute(u,2)),h.setAttribute("aMist",new e.Float32BufferAttribute(c,4)),h.setIndex(f),h.computeBoundingSphere(),h}function Ox(e,t,o,n){const a=new e.InstancedMesh(t,o,Math.max(1,n.length)),i=new e.Matrix4,s=new e.Quaternion,r=new e.Euler,l=new e.Vector3,u=new e.Vector3,c=new Float32Array(Math.max(1,n.length)*4);return n.forEach((f,h)=>{r.set(f.rx||0,f.ry||0,f.rz||0,"YXZ"),s.setFromEuler(r),i.compose(l.set(f.x,f.y,f.z),s,u.set(f.s[0],f.s[1],f.s[2])),a.setMatrixAt(h,i);const m=f.tint||[1,1,1];c[h*4]=m[0],c[h*4+1]=m[1],c[h*4+2]=m[2],c[h*4+3]=f.sway||0}),a.count=n.length,t.setAttribute("aTint",new e.InstancedBufferAttribute(c,4)),a.instanceMatrix.needsUpdate=!0,a.computeBoundingSphere(),a}function rl(e,t,o,n){const a=new e.BoxGeometry(t,n,o,8,1,2).toNonIndexed(),i=a.attributes.position;for(let s=0;s<i.count;s++){const r=i.getX(s)/(t/2),l=i.getY(s);let u=i.getZ(s)*(1-.6*Math.pow(Math.abs(r),3));l<0&&(u*=.55),i.setXYZ(s,i.getX(s),l+(Math.abs(r)>.8&&l>0?.25*n:0),u)}return a.computeVertexNormals(),a}function qx(e,t){const o=hr(e),n=[.065,.07,.085],a=[.09,.09,.1];if(t)o.P.push(ao(e,jt(e,rl(e,22,5,3.5),[0,.8,0]),n,0)),o.box(8,2.4,3.6,[-2,3.5,0],0,a),o.cyl(.8,.8,5.5,8,[0,7.2,0],[.08,.06,.06]),o.cyl(.1,.16,13,5,[6.5,8,0],a),o.cyl(.1,.16,11,5,[-8,7,0],a);else{o.P.push(ao(e,jt(e,rl(e,16,4.2,3),[0,.6,0]),n,0));for(const[i,s]of[[-5,17],[0,20],[5,18]]){o.cyl(.13,.2,s,5,[i,1.5+s/2,0],a);for(const r of[.4,.62,.82])o.box(.14,.14,7-r*3,[i,1.5+s*r,0],0,a)}o.cyl(.1,.15,7,4,[10,3.6,0],a,[0,0,-1.2])}return $a(o.P)}function Ux(e){const t=hr(e);t.cyl(5.4,5.6,3.2,8,[0,1.6,0],[.26,.11,.07]),t.cyl(3,4.4,12,8,[0,9.2,0],[.17,.14,.1]),t.cyl(5.8,5.8,.25,16,[0,3.4,0],[.2,.16,.12]),t.cone(3.6,3.6,8,[0,17,0],[.09,.08,.08]),t.box(1.3,1.4,2.4,[0,15.4,3.1],0,[.2,.16,.12]),t.box(1.4,2.2,.12,[0,1.1,5.45],0,[.05,.045,.04]);for(let o=0;o<4;o++){const n=o*Math.PI/2+.4;t.box(.9,1.1,.1,[Math.sin(n)*3.7,8+o*1.6,Math.cos(n)*3.7],n,[.06,.06,.07])}return $a(t.P)}function Bx(e){const t=hr(e);for(let o=0;o<4;o++){const n=o*Math.PI/2,a=Math.sin(n),i=Math.cos(n);t.box(.35,11.5,.3,[-a*5.75,i*5.75,0],0,[.3,.26,.2],0,n),t.box(1.9,9.5,.06,[-a*6.3+i*1.1,i*6.3+a*1.1,-.12],0,[.36,.33,.27],0,n)}return t.cyl(.6,.6,.8,8,[0,0,.2],[.12,.1,.08],[Math.PI/2,0,0]),$a(t.P)}function Hx(e){const t=hr(e),o=[.24,.17,.11];return t.box(.045,1.95,.045,[-.42,.95,.12],0,o,-.12,.2),t.box(.045,1.95,.045,[.42,.95,.12],0,o,-.12,-.2),t.box(.045,1.9,.045,[0,.9,-.32],0,o,.32,0),t.box(1,.05,.09,[0,.72,.14],0,o),t.box(.6,.04,.05,[0,1.98,.02],0,o),$a(t.P)}async function jx(e){const{THREE:t}=e,o=e.quality==="low",n=hx(e),a=e.random(28077),i=(E,V)=>E+(V-E)*a(),s=new t.Group;s.name="ringMonet";const r=[],l=[],u=[],c=[];let f=!1;const h=new t.DataTexture(new Uint8Array([214,212,204,255]),1,1);h.colorSpace=t.SRGBColorSpace,h.needsUpdate=!0;const m={uMoAlb:{value:ca.albedo},uMoReach:{value:ca.dabReach},uMoDabK:{value:ca.dabScale},uMoWind:{value:1},uMoNear:{value:ca.flowerNear},uMoSun2:{value:new t.Vector3(0,.05,-1)},uMoSunK:{value:ca.sunrise},uMoGlint:{value:ca.glint},uMoMist:{value:ca.mist}};$o.forEach((E,V)=>{m["uMoPal"+V]={value:h}});const d=(...E)=>Object.fromEntries(E.map(V=>[V,m[V]])),p=jn(t,e,{uniforms:d("uMoAlb","uMoReach","uMoDabK",...$o.map((E,V)=>"uMoPal"+V)),vertexShader:gx,fragmentShader:yx(),polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),v=jn(t,e,{uniforms:d("uMoSun2","uMoSunK","uMoGlint"),vertexShader:xx,fragmentShader:bx,transparent:!0,depthWrite:!0}),g=(E,V=t.FrontSide)=>jn(t,e,{uniforms:d("uMoAlb","uMoWind","uMoNear"),vertexShader:wx,fragmentShader:Mx,defines:E,side:V}),x=g({MO_TINT:1,MO_TRANS:1,MO_FAR:1},t.DoubleSide),b=g({MO_TINT:1,MO_LEAF:1,MO_TRANS:1}),A=g({MO_TINT:1,MO_FLOE:1}),y=g({MO_TINT:1}),w=g({},t.DoubleSide),M=jn(t,e,{uniforms:d("uMoMist"),vertexShader:bd,fragmentShader:Lx,transparent:!0,depthWrite:!1,side:t.DoubleSide}),L=jn(t,e,{uniforms:d("uMoSun2","uMoSunK"),vertexShader:bd,fragmentShader:Ax,transparent:!0,depthWrite:!1,side:t.DoubleSide}),k=o?240:330,z=await wd(t,Rx(),k,n,!0);Dx(z);const G=await wd(t,_x(),k/3,n,!1);await n(!0);const N=(E,V)=>Js(E,V),Z=Qy.dir,Y=.55/Math.max(.2,Z[1]),se={round:[],poplar:[],bush:[]},C=(E,V,ee,ie,ue,ne={})=>{if(!Wn(V,ee,un+8))return;const pe=N(V,ee)-.15*ie*.05;if(pe<Pn+.15)return;const De=E==="poplar"?1:i(.85,1.15);se[E].push({x:V,y:pe,z:ee,s:[ie*De*(ne.wx||1),ie*(ne.sy||1),ie*De*(ne.wx||1)],ry:i(0,6.283),tint:ue,sway:E==="bush"?.6:1.6});const Je=E==="poplar"?ie*.13:E==="bush"?ie*.6:ie*.45*(ne.wx||1);Cr(z,V-Z[0]*Y*ie,ee-Z[2]*Y*ie,Je*1.25+1,E==="bush"?.35:.5),Cr(z,V,ee,Je*.7+.5,.25),E!=="bush"&&r.push({type:"circle",center:[V,ee],radius:E==="poplar"?.45:.6})},R=()=>[i(.85,1.15),i(.9,1.12),i(.85,1.1)],I=hr(t),ae=hr(t),oe=[],H=(E,V)=>a()<ot(un+4,un+75,Nu(E,V)),fe=(o?.5:1)*ca.flowers,X=$o[Un.tulip],O=Ze(X,Ko.mill[0],Ko.mill[1]),$e=N(O[0],O[1]),qe=Math.atan2(-O[0],-O[1]);{const E=jt(t,Ux(t),[O[0],$e-.3,O[1]],[0,qe,0]);I.P.push(E)}r.push({type:"circle",center:O,radius:5.9}),Cr(z,O[0]-Z[0]*Y*16,O[1]-Z[2]*Y*16,9,.45);for(const[E,V,ee,ie,ue]of[[452,-60,0,9,6.5],[404,-66,Math.PI/2,8,6],[468,44,0,10,7]]){const[ne,pe]=Ze(X,E,V);Wn(ne,pe,un+20)&&(r.push(I.house(ne,N(ne,pe)-.3,pe,ie,ue,4.2,[.3,.12,.075],[.11,.1,.1],ee,3.6)),Cr(z,ne-Z[0]*Y*5,pe-Z[2]*Y*5,7,.4))}for(let E=300;E<=860;E+=16){const[V,ee]=Ze(X,E,Ko.canalV+10);C("poplar",V,ee,i(17,22),R())}for(let E=-150;E<=160;E+=9){const[V,ee]=Ze(X,890+i(-6,6),E);C("round",V,ee,i(9,13),R())}for(let E=0;E<10;E++){const[V,ee]=Ze(X,i(440,480),i(-80,-40));C("round",V,ee,i(8,12),R())}const ve=[];for(let E=0,V=0;E<5200*fe&&V<4e4;V++){const ee=i(272,470),ie=i(-120,120);if(px(ee,ie)<.6)continue;const ue=dx(ie),ne=ue%7;if(ne===6)continue;const pe=ie+2006-ue*Ko.stripe;if(pe<1.6||pe>Ko.stripe-1.6)continue;const De=ue*Ko.stripe-2006+Math.round((pe-.225)/.9)*.9+.225+i(-.06,.06),[Je,nt]=Ze(X,ee,De);if(!Wn(Je,nt,un+6)||!H(Je,nt))continue;const vt=P2[ne],Uo=i(.85,1.15);ve.push({x:Je,y:N(Je,nt)-.02,z:nt,s:[1,i(.85,1.25),1],ry:i(0,6.283),tint:[vt[0]*Uo,vt[1]*Uo,vt[2]*Uo],sway:1.9,u:ee,v:De}),E++}u.push({id:"mo-windmill",label:"推一把风车的翼板",position:[O[0],$e+1.4,O[1]],radius:7,use(){return q=12,"风车的翼板呼呼地转起来，郁金香田里卷起一阵彩色的风。"}}),await n(!0);const Ge=$o[Un.poppy];for(let E=-130;E<=150;E+=10){const V=655+12*Math.sin(E/40),[ee,ie]=Ze(Ge,V+i(-4,4),E+i(-3,3));C("round",ee,ie,i(10,15),R())}for(let E=0;E<16;E++){const[V,ee]=Ze(Ge,600+i(-25,25),115+i(-25,25));C("round",V,ee,i(9,14),[i(.7,.9),i(.8,.95),i(.8,.95)])}{const[E,V]=Ze(Ge,612,92);C("round",E,V,22,R(),{sy:1.15,wx:.8})}for(let E=0;E<8;E++){const[V,ee]=Ze(Ge,i(520,640),i(150,175));C("poplar",V,ee,i(20,26),R())}for(let E=-150;E<=150;E+=12){const[V,ee]=Ze(Ge,960+i(-20,20),E);C("round",V,ee,i(11,16),[.8,.85,.9])}{const[E,V]=Ze(Ge,700,-60);Wn(E,V,un+20)&&r.push(I.house(E,N(E,V)-.4,V,11,7,5,[.5,.45,.37],[.44,.21,.19],0,3.4))}{const[E,V]=Ze(Ge,318,22),ee=N(E,V);r.push(I.figure(E,ee,V,1,[.24,.27,.33],[.06,.06,.07],[.6,.58,.52])),I.parasol(E,ee,V,[.12,.2,.36],.35,qe);const[ie,ue]=Ze(Ge,316.6,23.6);r.push(I.figure(ie,N(ie,ue),ue,.62,[.1,.1,.12],[.12,.12,.14],[.5,.42,.2]));const[ne,pe]=Ze(Ge,590,70),De=N(ne,pe);r.push(I.figure(ne,De,pe,1,[.08,.08,.1],[.05,.05,.06],[.1,.1,.1])),I.parasol(ne,De,pe,[.07,.07,.09],.2,0),r.push(I.figure(ne+.9,N(ne+.9,pe),pe,.62,[.1,.09,.09],[.08,.08,.08],[.42,.36,.18])),u.push({id:"mo-parasol",label:"向撑蓝伞的卡米耶问好",position:[E,ee+1.2,V],radius:2.5,use(){return Ie=4,"一阵夏风吹过罂粟坡，卡米耶按住了蓝伞，小让在花丛里笑。"}})}const Pe=[];for(let E=0,V=0;E<5200*fe&&V<6e4;V++){const ee=i(272,480),ie=i(-120,150),[ue,ne]=Ze(Ge,ee,ie);if(a()>z2(ue,ne)||!Wn(ue,ne,un+6)||!H(ue,ne))continue;const pe=i(.8,1.15);Pe.push({x:ue,y:N(ue,ne)-.02,z:ne,s:[i(.8,1.2),i(.75,1.3),i(.8,1.2)],ry:i(0,6.283),tint:[.52*pe,.04*pe,.02*pe],sway:2,u:ee,v:ie}),E++}await n(!0);const je=$o[Un.garden],U=je.c*nn,Re=[];for(const E of[1,-1])for(let V=266;V<=428;V+=.7/fe){const ee=E*i(Mn.pathHalf+1,Mn.pathHalf+4.8),[ie,ue]=Ze(je,V+i(-.2,.2),ee);!Wn(ie,ue,un+6)||!H(ie,ue)||Re.push({x:ie,y:N(ie,ue)-.05,z:ue,s:[1,i(.85,1.2),1],ry:U+(E>0?-Math.PI/2:Math.PI/2)+i(-.6,.6),tint:[1,i(.85,1.12),1],sway:.26})}{const[E,V]=Ze(je,Mn.houseU+2,0);r.push(I.house(E,N(E,V)-.4,V,15,9,8,[.5,.46,.39],[.16,.18,.22],Math.PI/2,4.2)),Cr(z,E-Z[0]*Y*9,V-Z[2]*Y*9,11,.45);let ee=Mn.stairU0,ie=Math.round(zp(ee)/.32);for(let pe=Mn.stairU0+.25;pe<=Mn.stairU1+.01;pe+=.25){const De=Math.round(zp(pe)/.32);if(De!==ie||pe>=Mn.stairU1){const Je=(ee+pe)/2,[nt,vt]=Ze(je,Je,0),Uo=N(nt,vt);I.box(Mn.pathHalf*2+.4,1.2,pe-ee+.02,[nt,Uo-.6+.02,vt],U,[.38,.36,.32]),ee=pe,ie=De}}for(const[pe,De]of[[428,3.4],[428,-3.4],[463,3.4],[463,-3.4]]){const[Je,nt]=Ze(je,pe,De),vt=N(Je,nt);I.cyl(.42,.3,.7,10,[Je,vt+.35,nt],[.17,.24,.42]),I.cyl(.43,.43,.12,10,[Je,vt+.5,nt],[.55,.55,.53]),I.ball(.45,[Je,vt+.95,nt],[.42,.05,.035],[1,.7,1]),r.push({type:"circle",center:[Je,nt],radius:.5,top:vt+.75})}const[ue,ne]=Ze(je,300,1.2);r.push(I.figure(ue,N(ue,ne),ne,.6,[.45,.48,.55],[.5,.5,.52],[.5,.45,.3]));for(const pe of[1,-1]){for(let nt=0;nt<3;nt++){const[vt,Uo]=Ze(je,i(474,500),pe*i(13,22));C("round",vt,Uo,i(10,13),R())}const[De,Je]=Ze(je,506,pe*i(6,10));C("poplar",De,Je,i(18,22),R())}for(let pe=0;pe<18;pe++){const[De,Je]=Ze(je,i(540,720),i(-60,60));C("round",De,Je,i(9,13),R())}}await n(!0);const ge=$o[Un.cliff],te=E=>{let V=525;for(let ee=0;ee<3;ee++){const[ie,ue]=Ze(ge,V,E);V=S2(E,ie,ue)}return V};for(let E=0;E<60;E++){const V=i(-70,70),ee=i(330,te(V)-8),[ie,ue]=Ze(ge,ee,V);C("bush",ie,ue,i(1.2,2.6),[i(1,1.25),i(1,1.15),i(.6,.85)])}{const E=te(-55)-40,[V,ee]=Ze(ge,E,-55);Wn(V,ee,un+20)&&r.push(I.house(V,N(V,ee)-.3,ee,5,4.5,3.2,[.4,.37,.32],[.16,.14,.13],0,2.2));const ie=te(-12)-9,[ue,ne]=Ze(ge,ie,-12),pe=N(ue,ne);r.push(I.figure(ue,pe,ne,1,[.6,.58,.53],[.55,.53,.5],[.5,.45,.36])),I.parasol(ue,pe,ne,[.46,.08,.05],.3,1);const[De,Je]=Ze(ge,ie-1.2,-13.6),nt=N(De,Je);r.push(I.figure(De,nt,Je,1,[.28,.3,.38],[.2,.2,.25],[.5,.48,.42])),I.parasol(De,nt,Je,[.52,.48,.42],.25,.6)}const ht=[];for(let E=0;E<40;E++){const V=i(-80,80),ee=te(V)+i(8,24),[ie,ue]=Ze(ge,ee,V);if(!Wn(ie,ue,un+10))continue;const ne=i(.8,2.6);ht.push({x:ie,y:N(ie,ue)-.2*ne,z:ue,s:[ne,ne*i(.7,1.1),ne],ry:i(0,6.283),tint:[2.05,2.05,1.95]})}const _t=$o[Un.tide];for(let E=0,V=0;E<130&&V<1500;V++){const[ee,ie]=Ze(_t,i(350,560),i(-50,50)),ue=N(ee,ie)-ka;if(ue<-3||ue>.6||!Wn(ee,ie,un+10))continue;const ne=i(.5,2.4)*(a()<.15?1.8:1),pe=N(ee,ie)-.25*ne;ht.push({x:ee,y:pe,z:ie,s:[ne,ne*i(.6,1),ne*i(.8,1.2)],ry:i(0,6.283),tint:[i(.85,1.1),i(.85,1.05),i(.8,1)]}),ne>1.2&&r.push({type:"circle",center:[ee,ie],radius:ne*.75,top:pe+ne*.62*.9+.25*ne}),E++}for(const[E,V,ee]of[[322,-14,.4],[327,-8,1.1]]){const[ie,ue]=Ze(_t,E,V),ne=N(ie,ue);I.P.push(ao(t,jt(t,rl(t,5.5,1.8,.9),[ie,ne+.3,ue],[0,ee,.12]),[.13,.1,.08],0)),r.push({type:"circle",center:[ie,ue],radius:2,top:ne+.8})}{const[E,V]=Ze(_t,345,12);r.push(I.figure(E,N(E,V),V,.95,[.1,.1,.12],[.08,.08,.09],[.1,.1,.1]))}await n(!0);const it=$o[Un.sunrise],Wt=it.c*nn;{const[E,V]=Ze(it,Ei.quayU+.8,0);I.box(92,8,1.6,[E,ka+1.6-4,V],Wt,[.21,.2,.2]);for(let ne=-40;ne<=40;ne+=10){const[pe,De]=Ze(it,Ei.quayU-1.2,ne);I.cyl(.24,.3,.7,7,[pe,ka+1.6+.35,De],[.08,.08,.09]),r.push({type:"circle",center:[pe,De],radius:.35,top:ka+1.95})}for(const[ne,pe,De,Je,nt]of[[300,-48,20,9,9],[296,46,16,9,8]]){const[vt,Uo]=Ze(it,ne,pe);Wn(vt,Uo,un+12)&&r.push(I.house(vt,N(vt,Uo)-.3,Uo,De,Je,nt,[.17,.16,.17],[.12,.11,.12],0,3))}for(const ne of[-20,22]){const[pe,De]=Ze(it,Ei.quayU-3,ne),Je=ka+1.6;I.box(.6,15,.6,[pe,Je+7.5,De],Wt,[.09,.09,.1]);const[nt,vt]=Ze(it,Ei.quayU+4,ne);I.box(.5,.5,17,[(pe+nt)/2,Je+15.5,(De+vt)/2],Wt,[.09,.09,.1],-.35),r.push({type:"circle",center:[pe,De],radius:.6})}for(let ne=Ei.quayU+2;ne<470;ne+=6){const[pe,De]=Ze(it,ne+3,-38);I.box(3.2,.3,6.1,[pe,Pn+2.2,De],Wt,[.2,.16,.12]);for(const Je of[-1.4,1.4]){const[nt,vt]=Ze(it,ne+3,-38+Je);I.cyl(.15,.17,6,5,[nt,Pn-1,vt],[.1,.08,.07])}}const ee=[[420,-30,.4,!1],[520,25,-.3,!1],[640,-60,1.2,!1],[470,62,2.6,!0],[760,10,-.2,!0],[880,-80,.9,!1]];for(const[ne,pe,De,Je]of ee){const[nt,vt]=Ze(it,ne,pe);Pp(nt,vt)<2||I.P.push(jt(t,qx(t,Je),[nt,Pn,vt],[0,Wt+De,0]))}for(const[ne,pe,De]of[[392,-8,.6],[455,20,-.4]]){const[Je,nt]=Ze(it,ne,pe);ae.P.push(ao(t,jt(t,rl(t,4.6,1.3,.6),[Je,Pn+.15,nt],[0,Wt+De,0]),[.045,.045,.055],0)),ae.figure(Je,Pn+.35,nt,.8,[.05,.05,.06],[.05,.05,.06],[.05,.05,.06]),ae.cyl(.03,.03,3.2,4,[Je+.6,Pn+1.2,nt],[.05,.05,.05],[0,0,.6])}for(const[ne,pe]of[[900,130],[930,140],[880,150],[960,120]]){const[De,Je]=Ze(it,ne,pe);!Wn(De,Je,un+20)||N(De,Je)<Pn+.4||I.cyl(1.4,1.9,34,8,[De,N(De,Je)+16,Je],[.13,.12,.13])}const[ie,ue]=Ze(it,325,0);u.push({id:"mo-sunrise",label:"等太阳再升高一点",position:[ie,N(ie,ue)+1.2,ue],radius:3,use(){return mt=mt>=9?2.4:mt+2.2,mt>3?"橙红的太阳又升高了一点，光带在港口的水面上碎成一片。":"太阳沉回晨雾里，港口又只剩下蓝灰的桅杆影子。"}})}await n(!0);const bt=$o[Un.ice],Ut=[.16/.08,.14/.12,.16/.045];for(let E=-160;E<=160;E+=5.5){const V=592-60*(an(E/150+3,1.7,2)-.5),[ee,ie]=Ze(bt,V+i(-6,6),E);if(N(ee,ie)-ka<.2)continue;const ue=i(.85,1.15);C("poplar",ee,ie,i(20,28),[Ut[0]*ue,Ut[1]*ue,Ut[2]*ue])}for(let E=0;E<9;E++){const[V,ee]=Ze(bt,i(312,324),i(-60,60));C("round",V,ee,i(5,7),[1.6,.95,2.2],{sy:.85,wx:.75})}const co=[];for(let E=0,V=0;E<(o?300:520)&&V<4e3;V++){const[ee,ie]=Ze(bt,i(345,800),i(-150,150));if(Pp(ee,ie)<.6||!Wn(ee,ie,un+20))continue;const ue=1.2+4.5*a()*a(),ne=i(.95,1.05);co.push({x:ee,y:Pn+.03,z:ie,s:[ue,i(.7,1.2),ue*i(.7,1.3)],ry:i(0,6.283),tint:[ne,ne,ne*1.01]}),E++}{const[E,V]=Ze(bt,334,18);I.P.push(ao(t,jt(t,rl(t,5,1.4,.6),[E,N(E,V)+.2,V],[0,bt.c*nn+1.2,.08]),[.1,.08,.07],0));const[ee,ie]=Ze(bt,860,-20);Wn(ee,ie,un+20)&&N(ee,ie)>Pn+.4&&I.house(ee,N(ee,ie)-.3,ie,9,6,5,[.32,.3,.31],[.22,.21,.23],0,3);const[ue,ne]=Ze(bt,318,0);u.push({id:"mo-mist",label:"对着河面呵一口气",position:[ue,N(ue,ne)+1.2,ne],radius:3,use(){return to=to>.3?.15:ca.mist,to<.3?"晨雾慢慢散开，白杨岛从雾里浮出来，浮冰顺着塞纳河漂远。":"雾又合拢了，河面上只剩下珍珠灰的光。"}})}const mo=Hx(t),Tt={tulip:"荷兰的春天，条带一样的花田一直铺到风车脚下。",poppy:"一八七三年的夏天，卡米耶撑着蓝伞从红色的坡上走下来。",garden:"韦特伊的花园，向日葵夹着小路一直通到台阶上的家。",cliff:"海风从崖下吹上来，两位女士站在草坡的尽头。",tide:"潮水退得很远，礁石和湿沙在灰蓝的光里发亮。",sunrise:"勒阿弗尔港的清晨，一轮小小的橙红太阳刚升出雾。",ice:"冬末的塞纳河在解冻，浮冰带着雾一起漂走。"};$o.forEach(E=>{const[V,ee]=Ze(E,E.key==="tulip"?300:292,6);if(!Wn(V,ee,un+4))return;const ie=Math.max(N(V,ee),Pn+.2),ue=E.c*nn+Math.PI;I.P.push(jt(t,mo.clone(),[V,ie,ee],[0,ue,0])),r.push({type:"circle",center:[V,ee],radius:.55}),oe.push({b:E,x:V,y:ie,z:ee,ry:ue}),u.push({id:"mo-easel-"+E.key,label:`端详画架上的《${E.title}》`,position:[V,ie+1.3,ee],radius:2.2,use(){return`《${E.title}》就画在你眼前这片风景里——${Tt[E.key]}`}})}),c.push(mo),await n(!0);const on=new t.Mesh(Md(t,z),p);on.name="moTerrainNear";const Jt=new t.Mesh(Md(t,G),p);Jt.name="moTerrainFar",s.add(on,Jt),await n(!0);const vo=await Wx(t,n),eo=new t.Mesh(vo.geo,v);eo.name="moWater",eo.renderOrder=2,s.add(eo),l.push(...vo.hazards),await n(!0);const Bt=Px(t),yo=Tx(t),Te=Cx(t),Se=(E,V,ee,ie)=>{if(!ie.length)return null;const ue=Ox(t,V,ee,ie);return ue.name=E,s.add(ue),ue};Se("moTrees",Bt,b,se.round),Se("moPoplars",yo,b,se.poplar),Se("moBushes",Te,b,se.bush),Se("moRocks",$x(t),y,ht),Se("moFloes",Nx(t),A,co),Se("moSunflowers",Ex(t),x,Re);const Ce=[],Ae=(E,V,ee)=>{const ie=new Map;for(const ue of ee){const ne=(ue.u<335?0:ue.u<400?1:2)*2+(ue.v<0?0:1);ie.has(ne)||ie.set(ne,[]),ie.get(ne).push(ue)}for(const[ue,ne]of ie){const pe=Se(E+ue,V.clone(),x,ne);if(!pe)continue;let De=0,Je=0;for(const vt of ne)De+=vt.x,Je+=vt.z;De/=ne.length,Je/=ne.length;let nt=0;for(const vt of ne)nt=Math.max(nt,Math.hypot(vt.x-De,vt.z-Je));Ce.push({m:pe,cx:De,cz:Je,rr:nt})}c.push(V)};Ae("moTulips",Ix(t),ve),Ae("moPoppies",Fx(t),Pe),await n(!0);const we=new t.Mesh($a(I.P),w);we.name="moProps",s.add(we);const _e=ae.P.length?new t.Mesh($a(ae.P),w):null;_e&&(_e.name="moBoats",s.add(_e));const _=new t.Mesh(Bx(t),w);_.name="moSails";const J=new t.Group;J.position.set(O[0]+Math.sin(qe)*4.4,$e-.3+15.4,O[1]+Math.cos(qe)*4.4),J.rotation.y=qe,J.add(_),s.add(J);const xe=[];for(let E=An+2;E<w0-13;E+=9){u1(E+6,Ni);const V=Ni[Un.tide]+Ni[Un.sunrise]+Ni[Un.ice];xe.push({a0:E,a1:E+12,r:i(250,266),h:i(10,16),alpha:.22+.5*V+.2*Ni[Un.cliff],tint:[1,1,1]})}for(let E=0;E<9;E++){const V=i(145,155);xe.push({a0:V,a1:Math.min(w0-2,V+i(6,12)),r:i(360,760),h:i(18,34),alpha:.75,tint:[.98,.99,1]})}for(let E=0;E<7;E++){const V=i(131,143);xe.push({a0:V,a1:V+i(6,10),r:i(420,980),h:i(16,30),alpha:.6,tint:[1,.95,.91]})}for(let E=0;E<5;E++){const V=i(100,128);xe.push({a0:V,a1:V+i(6,10),r:i(700,1050),h:i(12,20),alpha:.4,tint:[1,1,1]})}for(let E=0;E<4;E++){const V=i(20,70);xe.push({a0:V,a1:V+i(8,12),r:i(850,1100),h:14,alpha:.3,tint:[1,1,1]})}const he=new t.Mesh(Gx(t,xe),M);he.name="moMist",he.renderOrder=3,s.add(he);const We=new t.Mesh(Vx(t),L);We.name="moSunriseSky",We.renderOrder=1,We.frustumCulled=!1,s.add(We);const ft=new t.TextureLoader;let Qe=1;try{const E=e.renderer&&e.renderer.capabilities;Qe=E?Math.min(4,typeof E.getMaxAnisotropy=="function"?E.getMaxAnisotropy():E.maxAnisotropy||1):1}catch{Qe=1}const Ct=new t.PlaneGeometry(1,1);c.push(Ct);const Nt=Object.fromEntries(oe.map(E=>[E.b.key,E]));$o.forEach((E,V)=>{const ee=Nt[E.key];let ie=null;if(ee){const ue=jn(t,e,{uniforms:{uMoMap:{value:h},uMoAlb:m.uMoAlb},vertexShader:kx,fragmentShader:Sx,side:t.DoubleSide});ie=new t.Mesh(Ct,ue),ie.name="moCanvas-"+E.key;const ne=Math.sin(ee.ry),pe=Math.cos(ee.ry);ie.position.set(ee.x+ne*.16,ee.y+1.36,ee.z+pe*.16),ie.rotation.set(-.12,ee.ry,0,"YXZ"),ie.scale.set(1.1,.85,1),s.add(ie)}ft.load(R3(E.id),ue=>{if(f){ue.dispose();return}ue.colorSpace=t.SRGBColorSpace,ue.anisotropy=Qe;const ne=ue.image;if(ie){ie.material.uniforms.uMoMap.value=ue;const De=ne&&ne.width?ne.height/ne.width:.78;ie.scale.set(De>1?1.1/De:1.1,De>1?1.1:1.1*De,1)}const pe=new t.Texture(ne);pe.colorSpace=t.SRGBColorSpace,pe.generateMipmaps=!1,pe.minFilter=t.LinearFilter,pe.magFilter=t.LinearFilter,pe.needsUpdate=!0,m["uMoPal"+V].value=pe,ie||c.push(ue)},void 0,()=>{})});const st={tris:0,draws:0};s.traverse(E=>{if(!E.isMesh||!E.geometry)return;const V=E.geometry,ee=(V.index?V.index.count:V.attributes.position.count)/3;st.tris+=Math.round(ee*(E.isInstancedMesh?E.count:1)),st.draws+=1});const wt=(E,V)=>{const ee=Math.hypot(E,V),ie=ee<=gl?z:G,ue=ie.rings,ne=ie.nc;if(ee<ue[0]||ee>ue[ue.length-1])return Js(E,V);const pe=(r1(E,V)-An)/((w0-An)/ne);if(!(pe>=0&&pe<=ne))return Js(E,V);const De=Math.min(ne-1,Math.floor(pe)),Je=pe-De;let nt=0,vt=ue.length-2;for(;nt<vt;){const n0=nt+vt+1>>1;ue[n0]<=ee?nt=n0:vt=n0-1}const Uo=nt,t0=(ee-ue[Uo])/Math.max(1e-6,ue[Uo+1]-ue[Uo]),ya=ie.pos,Ra=Uo*(ne+1)+De,P0=Ra+1,la=Ra+ne+1,T0=la+1,o0=ya[Ra*3+1],C0=ya[P0*3+1],ui=ya[la*3+1],fi=ya[T0*3+1];return Je+t0<=1?o0+Je*(C0-o0)+t0*(ui-o0):fi+(1-Je)*(ui-fi)+(1-t0)*(C0-fi)};let St=0,q=0,Ie=0,rt=3,mt=3,to=ca.mist;const ko=146*nn,uo=()=>{const E=rt*nn;m.uMoSun2.value.set(Math.cos(E)*Math.sin(ko),Math.sin(E),Math.cos(E)*Math.cos(ko))};return uo(),{group:s,update(E,V,ee){const ie=Math.min(.1,Math.max(0,Number(V)||0));if(q=Math.max(0,q-ie),Ie=Math.max(0,Ie-ie*.3),St+=ie*ca.windmill*(1+2.5*Math.min(1,q/3)),_.rotation.z=St,m.uMoWind.value=1+1.6*Math.min(1,Ie),rt+=(mt-rt)*Math.min(1,ie*.5),uo(),m.uMoMist.value+=(to-m.uMoMist.value)*Math.min(1,ie*.4),_e&&(_e.position.y=Math.sin((Number(E)||0)*.7)*.06),ee&&ee.position){const ue=ee.position;for(const ne of Ce)ne.m.visible=Math.hypot(ue.x-ne.cx,ue.z-ne.cz)-ne.rr<ca.chunkNear}},setZone(E){s.visible=E!=="inside"},setExploring(){},explore:{heightAt(E,V){return dr(E,V)==="ringMonet"?wt(E,V):null},blockers:r,hazards:l,interactables:u},stats:st,dispose(){f=!0,Nl(s,[...c,Bt,yo,Te,h])}}}const Ir=[["interior",ey],["exterior",Sy],["whiteland",Ey],["ringVangogh",Xy],["ringMonet",jx]];async function Kx(e,t={}){const o=N3(e),n=new e.Group;n.name="museum";const a=typeof t.yieldFrame=="function"?t.yieldFrame:async()=>{},i={THREE:e,L:gp,shared:o,yieldFrame:a,random:y=>xp(y),manager:t.manager||null,glow:t.glow||null,renderer:t.renderer||null,quality:t.quality==="low"?"low":"high"},s={},r=typeof t.onProgress=="function"?t.onProgress:null,l={interior:"内饰",exterior:"大会堂外观",whiteland:"纯白之地与天空",ringVangogh:"梵高画境",ringMonet:"莫奈画境"},u={};for(let y=0;y<Ir.length;y++){const[w,M]=Ir[y];try{r&&r({key:w,label:l[w]||w,index:y,total:Ir.length})}catch{}const L=performance.now();try{const k=await M(i);k&&k.group&&(k.group.name=k.group.name||w,n.add(k.group)),s[w]=k||null}catch(k){console.error(`[museum] ${w} 构建失败，已跳过`,k),s[w]=null}u[w]=Math.round(performance.now()-L),await a()}console.info("[museum] 各模块构建耗时（ms）",u);const c=()=>Ir.map(([y])=>s[y]).filter(Boolean),f=(y,w)=>{const M=dr(y,w);return M==="interior"||M==="exterior"?h0:Fl},h=(y,w)=>{const M=s[dr(y,w)];let L=null;try{L=M&&M.explore&&typeof M.explore.heightAt=="function"?M.explore.heightAt(y,w):null}catch{L=null}return Number.isFinite(L)?L:f(y,w)};o.state.heightAt=h;const m=y=>c().flatMap(w=>w.explore&&Array.isArray(w.explore[y])?w.explore[y]:[]),d={spawn:[...ml.position],spawnTarget:[...ml.target],eyeHeight:1.6,speed:3,flyCeiling:60,flyCeilingAt:r2,heightAt:h,bounds:{...Fu},edge:{style:"mist",width:40},get blockers(){return m("blockers")},get hazards(){return m("hazards")},get interactables(){return m("interactables")}};let p=null,v=!0,g=!1;function x(y){const w=s.interior;if(!w||!w.group||!y)return;const M=y.position,L=g||p!=="outside"||M.z>18&&M.z<460&&Math.abs(M.x)<200;if(L!==v){v=L;for(const k of w.group.children)k.isLight||(k.visible=L)}}function b(y){if(y!==p){p=y,o.state.zone=p,o.uniforms.uZone.value=p==="inside"?0:1;for(const w of c())try{w.setZone&&w.setZone(p)}catch(M){console.error("[museum] setZone",M)}}}b("inside");const A=()=>{const y={};for(const[w]of Ir)y[w]=s[w]&&s[w].stats?s[w].stats:null;return y};return console.info("[museum] 模块自估",A()),{group:n,shared:o,modules:s,explore:d,layout:gp,get zone(){return p},setZone:b,timings:u,forceInteriorVisible(y){g=!!y,y&&(v=!1,x({position:{x:0,y:0,z:0}}))},update(y,w,M){const L=o.state;L.clock=y,L.dt=$3(w),L.camera=M||null,o.uniforms.uTime.value=y,M&&(b(Vc(M.position)),x(M));for(const k of c())try{k.update&&k.update(y,L.dt,M)}catch(z){console.error("[museum] update",z)}},setWalker(y){o.state.walker=y||null;const w=s.whiteland;try{w&&w.setWalker&&w.setWalker(y&&Vc([y.x,y.y+1,y.z])==="outside"?y:null)}catch(M){console.error("[museum] setWalker",M)}},setExploring(y){o.state.exploring=!!y,o.uniforms.uExplore.value=y?1:0;for(const w of c())try{w.setExploring&&w.setExploring(!!y)}catch(M){console.error("[museum] setExploring",M)}},stats:A,dispose(){for(const y of c())try{y.dispose&&y.dispose()}catch(w){console.error("[museum] dispose",w)}}}}const Ld=.16,Yx=.32,Xx=70,Ad=360,Zx=[3.9,-22.2],hf=-.3;function Qx(){return new Promise(e=>{let t=!1;const o=()=>{t||(t=!0,e())};try{requestAnimationFrame(o)}catch{}setTimeout(o,50)})}function Jx(e){const t=new Map;for(const o of e.children){if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material)||o.material.transparent||o.material.isShaderMaterial||o.userData.keep||o.userData.type)continue;const n=`${o.material.uuid}:${o.receiveShadow}:${o.castShadow}:${Object.keys(o.geometry.attributes).sort().join(",")}:${!!o.geometry.index}`;t.has(n)||t.set(n,[]),t.get(n).push(o)}for(const o of t.values()){if(o.length<3)continue;const n=o.map(s=>{s.updateMatrix();const r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();for(const l of Object.keys(r.attributes))["position","normal","uv"].includes(l)||r.deleteAttribute(l);return r.applyMatrix4(s.matrix)}),a=El(n);if(n.forEach(s=>s.dispose()),!a)continue;const i=new lo(a,o[0].material);i.name="批次化的画框与画灯",i.receiveShadow=o[0].receiveShadow,i.castShadow=o[0].castShadow,e.remove(...o),e.add(i),o.forEach(s=>s.geometry.dispose())}}function kd(e,t){t.updateMatrixWorld(!0);for(const o of[...t.children])!o.isMesh||o.isInstancedMesh||o.userData.type||o.material.transparent||(o.applyMatrix4(t.matrixWorld),e.add(o))}function eb(){const e=document.createElement("canvas");e.width=128,e.height=256;const t=e.getContext("2d"),o=t.createRadialGradient(64,-30,6,64,70,230);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.28,"rgba(255,255,255,0.62)"),o.addColorStop(.62,"rgba(255,255,255,0.18)"),o.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=o,t.fillRect(0,0,128,256);const n=t.createLinearGradient(0,0,128,0);n.addColorStop(0,"rgba(0,0,0,1)"),n.addColorStop(.2,"rgba(0,0,0,0)"),n.addColorStop(.8,"rgba(0,0,0,0)"),n.addColorStop(1,"rgba(0,0,0,1)"),t.globalCompositeOperation="destination-out",t.fillStyle=n,t.fillRect(0,0,128,256);const a=new Cu(e);return a.colorSpace=Na,a}function tb(){const e=new Fn;e.name="museum-fallback";const t=new lo(new Ks(No.x1-No.x0,80),new ro({color:"#5a5248",roughness:.6}));return t.rotation.x=-Math.PI/2,t.position.set(0,h0,-11),e.add(t),{group:e,modules:{},zone:"inside",explore:{spawn:[...ml.position],spawnTarget:[...ml.target],eyeHeight:1.6,speed:3,flyCeiling:12,heightAt:()=>h0,bounds:{...Fu},edge:{style:"mist",width:40},blockers:[],hazards:[],interactables:[]},update(){},setZone(){},setWalker(){},setExploring(){},stats:()=>({}),dispose(){t.geometry.dispose(),t.material.dispose()}}}async function ob(e,t,o={}){var Jt,vo,eo,Bt,yo;const n=new Fn;n.name="memorial-gallery";const a=typeof o.yieldFrame=="function"?o.yieldFrame:Qx,i=new li(e),s=Math.min(8,((eo=(vo=(Jt=o.renderer)==null?void 0:Jt.capabilities)==null?void 0:vo.getMaxAnisotropy)==null?void 0:eo.call(vo))||8),r=new Fn;r.name="大展厅挂画",n.add(r);const l={frame:new ro({color:"#80673d",metalness:.77,roughness:.3}),brass:new ro({color:"#ab8d59",metalness:.8,roughness:.27}),mountBack:new ro({color:"#182028",roughness:.75}),mountMat:new ro({color:"#bcb29b",roughness:.9}),lamp:new Pi({color:"#ffe3b4"})},u=eb(),c={vangogh:new Pi({map:u,color:"#ffd59a",transparent:!0,opacity:Ld,depthWrite:!1,blending:al,toneMapped:!0}),monet:new Pi({map:u,color:"#f3e6cf",transparent:!0,opacity:Ld,depthWrite:!1,blending:al,toneMapped:!0})},f=[],h=[],m=new pn(.045,.05,1,14),d=(Te,Se,Ce,Ae)=>{const we=Ye.clamp(Se*.55,.9,2.4),_e=Ce/2+.38,_=.44,J=new lo(m,l.brass);J.scale.set(1,we,1),J.rotation.z=Math.PI/2,J.position.set(0,_e,_),Te.add(J),Go(Te,[we*.92,.014,.05],[0,_e-.05,_+.01],l.lamp);for(const he of[-.36,.36])Go(Te,[.028,.028,_+.2],[he*we,_e+.02,(_-.2)/2],l.brass);const xe=new lo(new Ks(Se+2,Ce+2.8),c[Ae]||c.vangogh);xe.position.set(0,.45,-.185),xe.renderOrder=2,Te.add(xe)},p=(Te,Se,Ce,Ae,we,_e=["#e4d9c3","#b0b8b9"])=>{bp(Te,Ae,[0,-Ce/2-.58,.09],Math.min(Se,2.7),{size:43,color:_e[0]}),bp(Te,we,[0,-Ce/2-.85,.09],Math.min(Se,2.9),{size:30,color:_e[1]})},v=(Te,Se,Ce,Ae=.095,we=.065,_e=.027,_=[0,.13])=>{for(const J of _){const xe=Se+.39-J,he=Ce+.39-J,We=J?_e:we;for(const ft of[-1,1])Go(Te,[xe,We,Ae],[0,ft*he/2,.08],J?l.brass:l.frame),Go(Te,[We,he,Ae],[ft*xe/2,0,.08],J?l.brass:l.frame)}const cx=(Se+.39)/2,cy=(Ce+.39)/2;for(const sx of[-1,1])for(const sy of[-1,1]){Go(Te,[.13,.13,Ae+.028],[sx*cx,sy*cy,.085],l.brass);const gem=new lo(new Xr(.034,10,8),l.brass);gem.position.set(sx*cx,sy*cy,.135),Te.add(gem)}},g=Te=>{const Se=new Fn;return Se.position.set(...Te.position),Se.rotation.y=Te.rotation,r.add(Se),Se},x=Te=>{const Se=g(Te);Se.name=Te.id;const Ce=Te.width,Ae=Ce/Te.ratio;Go(Se,[Ce+.48,Ae+.48,.14],[0,0,-.05],l.mountBack),Go(Se,[Ce+.28,Ae+.28,.05],[0,0,.035],l.mountMat);const we=i.load(Te.image);we.colorSpace=Na,we.anisotropy=s;const _e=new Pi({map:we,toneMapped:!1}),_=new lo(new Ks(Ce,Ae),_e);_.position.z=.085,_.userData={type:"painting",index:Te.index},Se.add(_),h[Te.index]=_,f.push(_),v(Se,Ce,Ae),p(Se,Ce,Ae,`${String(Te.no??Te.index+1).padStart(2,"0")}  /  ${Te.title}`,`${Te.english}  ·  ${Te.year}`),d(Se,Ce,Ae,Te.wing==="monet"?"monet":"vangogh"),kd(r,Se)};en.forEach(x);const b=g(tn);b.name="the-seventh-room";const A=tn.width,y=A/tn.ratio;Go(b,[A+.52,y+.52,.16],[0,0,-.06],new ro({color:"#1b2024",roughness:.68})),Go(b,[A+.34,y+.34,.06],[0,0,.04],new ro({color:"#d9d1bf",roughness:.9}));const w=document.createElement("canvas");w.width=1024,w.height=Math.round(1024/tn.ratio);const M=w.getContext("2d");let L=!!Qn();const k=Te=>{const Se=w.width,Ce=w.height;if(M.clearRect(0,0,Se,Ce),Te!=null&&Te.canvas){const Ae=Math.max(Se/Te.canvas.width,Ce/Te.canvas.height),we=Te.canvas.width*Ae,_e=Te.canvas.height*Ae;M.fillStyle="#151a1d",M.fillRect(0,0,Se,Ce),M.drawImage(Te.canvas,(Se-we)/2,(Ce-_e)/2,we,_e)}else{const Ae=M.createLinearGradient(0,0,Se,Ce);Ae.addColorStop(0,"#f0e8d8"),Ae.addColorStop(.52,"#e8dfcd"),Ae.addColorStop(1,"#dcd2bd"),M.fillStyle=Ae,M.fillRect(0,0,Se,Ce);const we=xp(1853);for(let _=0;_<2100;_++)M.fillStyle=`rgba(${118+we()*64},${108+we()*58},${88+we()*48},${.018+we()*.032})`,M.fillRect(we()*Se,we()*Ce,1+we()*2.3,1+we()*2.1);M.strokeStyle="rgba(166,136,84,.26)",M.lineWidth=2,M.strokeRect(Se*.06,Ce*.08,Se*.88,Ce*.84);M.strokeStyle="rgba(166,136,84,.13)",M.lineWidth=1,M.strokeRect(Se*.075,Ce*.10,Se*.85,Ce*.80);M.fillStyle="rgba(166,136,84,.34)",M.beginPath();for(let si=0;si<8;si++){const sa=-Math.PI/2+si*Math.PI/4,sr=si%2===0?34:9;si?M.lineTo(Se*.5+Math.cos(sa)*sr,Ce*.41+Math.sin(sa)*sr):M.moveTo(Se*.5+Math.cos(sa)*sr,Ce*.41+Math.sin(sa)*sr)}M.closePath(),M.fill();M.fillStyle="rgba(116,94,58,.52)",M.font="600 18px Georgia,serif",M.textAlign="center",M.fillText("ATELIER PRIVÉ  ·  TABULA RASA",Se*.5,Ce*.54);M.fillStyle="rgba(128,104,68,.42)",M.font="24px \"Noto Serif SC\",\"STSong\",serif",M.fillText("素 纸 未 染  ·  落 笔 成 境",Se*.5,Ce*.62);M.strokeStyle="rgba(150,124,88,.18)",M.lineWidth=2.2,M.beginPath(),M.moveTo(Se*.32,Ce*.74),M.bezierCurveTo(Se*.42,Ce*.68,Se*.56,Ce*.79,Se*.68,Ce*.72),M.stroke();const _e=M.createRadialGradient(Se/2,Ce/2,Math.min(Se,Ce)*.18,Se/2,Ce/2,Math.max(Se,Ce)*.72);_e.addColorStop(0,"rgba(80,60,30,0)"),_e.addColorStop(1,"rgba(60,44,24,.16)"),M.fillStyle=_e,M.fillRect(0,0,Se,Ce)}};k(Qn());const z=new Cu(w);z.colorSpace=Na,z.anisotropy=s;const G=new Pi({map:z,toneMapped:!1}),N=new lo(new Ks(A,y),G);N.position.z=.085,N.userData={type:"painting",index:6,fantasy:!0},b.add(N),h.push(N),f.push(N),v(b,A,y,.09,.055,.022,[0,.11]),p(b,A,y,"07  /  素幅 · 幻想","TABULA RASA  ·  落笔成境",["#f2e5cb","#cbbda2"]),d(b,A,y,"vangogh"),kd(r,b);const Z=k3(b,t,"#f2d7a0",[0,0,.3],3.4,.07);_n.forEach(x),Jx(r);const Y={mount:b,mesh:N,texture:z,canvas:w,refresh(){L=!!Qn(),k(Qn()),z.needsUpdate=!0}};await a();const[se,C,R]=Dc.position,I=new Fn;I.name="大展厅钢琴",n.add(I);const ae=new lo(new pn(3.05,3.12,.09,96),new ro({color:"#182530",roughness:.3,metalness:.35}));ae.position.set(se,h0+.045,R-.65),ae.receiveShadow=!0,I.add(ae);const oe=new lo(new Ti(3.06,.014,6,128),l.brass);oe.rotation.x=Math.PI/2,oe.position.set(se,h0+.1,R-.65),I.add(oe);const stR=3.34,stAngs=[Math.PI*.84,Math.PI*1.08,Math.PI*1.32,Math.PI*1.56],stVel=new ro({color:"#5c1824",roughness:.85,metalness:.06}),stPts=[];stAngs.forEach(ang=>{const sx=se+Math.cos(ang)*stR,sz=(R-.65)+Math.sin(ang)*stR;const base=new lo(new pn(.12,.17,.06,18),l.brass);base.position.set(sx,h0+.03,sz),I.add(base);const pole=new lo(new pn(.022,.026,.88,12),l.brass);pole.position.set(sx,h0+.48,sz),I.add(pole);const cap=new lo(new Xr(.048,14,10),l.brass);cap.position.set(sx,h0+.95,sz),I.add(cap);stPts.push(new F(sx,h0+.84,sz))});for(let ri=0;ri<stPts.length-1;ri++){const aP=stPts[ri],bP=stPts[ri+1],mP=aP.clone().lerp(bP,.5);mP.y-=.24;const rope=new lo(new Hl(new q0([aP,aP.clone().lerp(mP,.5).setY(aP.y-.16),mP,bP.clone().lerp(mP,.5).setY(bP.y-.16),bP]),20,.022,8,!1),stVel);I.add(rope)}const H=S3();H.group.position.set(se,C,R),H.group.rotation.y=-.34,I.add(H.group),f.push(...H.hitTargets);const fe=new I5("#f7dbad",Xx,26,.42,.9,1.8);fe.position.set(se,No.height-2.4,R+.2),fe.target.position.set(se,.5,R-.8),fe.castShadow=!0,fe.shadow.mapSize.set(1024,1024),fe.shadow.bias=-3e-4,I.add(fe,fe.target);const[X,O]=Zx,$e=new Fn;$e.name="大展厅留声机",n.add($e);const qe=new lo(new pn(.98,1.02,.08,72),new ro({color:"#182530",roughness:.3,metalness:.35}));qe.position.set(X,h0+.04,O),qe.receiveShadow=!0,$e.add(qe);const ve=new lo(new Ti(.99,.01,5,96),l.brass);ve.rotation.x=Math.PI/2,ve.position.set(X,h0+.085,O),$e.add(ve);const Ge=I3();Ge.group.position.set(X,h0+.08,O),Ge.group.rotation.y=hf,$e.add(Ge.group),f.push(...Ge.hitTargets);const Pe=new F(Math.sin(hf),0,Math.cos(hf)),je=new F(Pe.z,0,-Pe.x),U={position:[X+Pe.x*5+je.x*1.1,3.3,O+Pe.z*5+je.z*1.1],target:[X,1.9,O],fov:46},Re=new F5("#c9d6e2","#6c5a48",Yx);Re.position.set(0,No.height,-24),n.add(Re);const ge=new ur,te=xp(18),ht=new Float32Array(Ad*3);for(let Te=0;Te<Ad;Te++)ht[Te*3]=No.x0+1+te()*(No.x1-No.x0-2),ht[Te*3+1]=.4+te()*(No.height-2.4),ht[Te*3+2]=No.z0+1+te()*(Ys.z1-No.z0-2);ge.setAttribute("position",new Qp(ht,3));const _t=new E5(ge,new N5({color:"#ebd59e",size:.088,map:t,transparent:!0,opacity:.48,blending:al,depthWrite:!1}));_t.name="大展厅微尘",n.add(_t),await a();let it;try{it=await Kx(Jp,{manager:e,glow:t,yieldFrame:a,renderer:o.renderer||null,quality:o.quality,onProgress:o.onProgress||null})}catch(Te){console.error("[gallery] 馆没能建起来，用兜底地面",Te),it=tb()}n.add(it.group);const Wt=new Fn;Wt.name="gallery-front",n.add(Wt);const bt={type:"circle",center:[se,R-.4],radius:1.9},Ut={type:"circle",center:[X,O],radius:1.05},co=it.explore,mo={...co,get blockers(){return[...co.blockers||[],bt,Ut]},get hazards(){return[...co.hazards||[]]},get interactables(){return[...co.interactables||[]]}},Tt={halfW:No.x1,backZ:No.z0,frontZ:Ys.z1,height:No.height,grand:No,entrance:Ys},on=((yo=(Bt=it.modules)==null?void 0:Bt.interior)==null?void 0:yo.floor)||null;return{group:n,piano:H,hitTargets:f,paintingMeshes:h,floor:on,fantasy:Y,front:Wt,explore:mo,room:Tt,museum:it,hang:r,phonograph:Ge,phonographSpot:[X,O],phonographView:U,update(Te,Se,Ce){try{it.update(Te,Se,Ce)}catch(we){console.error("[gallery] museum.update",we)}const Ae=it.zone!=="outside";_t.visible=Ae,Ae&&(_t.position.y=Math.sin(Te*.16)*.2),Z.material.opacity=L?.035:.062+Math.sin(Te*.7)*.024,H.update(Se),Ge.update(Se)},dispose(){try{it.dispose()}catch(Te){console.error(Te)}for(const Te of[r,I,$e])Te.traverse(Se=>{Se.geometry&&Se.geometry.dispose(),Se.material&&Se!==N&&(Array.isArray(Se.material)?Se.material:[Se.material]).forEach(Ce=>{Ce.map&&Ce.map!==t&&Ce.map.dispose(),Ce.dispose()})});ge.dispose(),_t.material.dispose(),u.dispose(),z.dispose(),G.dispose(),Object.values(l).forEach(Te=>Te.dispose())}}}const nb={"starry-night":()=>hn(()=>import("./starry-night-W8rF1lkd.js"),__vite__mapDeps([0,1])),"almond-blossom":()=>hn(()=>import("./almond-blossom-BKmL1CIM.js"),__vite__mapDeps([2,1])),"starry-night-over-the-rhone":()=>hn(()=>import("./starry-night-over-the-rhone-D5z1S8XU.js"),__vite__mapDeps([3,1])),"wheatfield-with-crows":()=>hn(()=>import("./wheatfield-with-crows-OYoJx-Zw.js"),__vite__mapDeps([4,1])),sunflowers:()=>hn(()=>import("./sunflowers-CCO_7EZd.js"),__vite__mapDeps([5,1])),"cafe-terrace-at-night":()=>hn(()=>import("./cafe-terrace-at-night-wvDUZmzN.js"),__vite__mapDeps([6,1]))},ab={"impression-sunrise":()=>hn(()=>import("./impression-sunrise-DOxiep4O.js"),__vite__mapDeps([7,1])),"poppy-field-argenteuil":()=>hn(()=>import("./poppy-field-argenteuil-D5vH9xpF.js"),__vite__mapDeps([8,1])),"garden-vetheuil":()=>hn(()=>import("./garden-vetheuil-B1C2yPlD.js"),__vite__mapDeps([9,1])),"cliff-walk-pourville":()=>hn(()=>import("./cliff-walk-pourville-Ch2Nqca9.js"),__vite__mapDeps([10,1])),"low-tide-pourville":()=>hn(()=>import("./low-tide-pourville-C7985OIZ.js"),__vite__mapDeps([11,1])),"tulip-fields-windmill":()=>hn(()=>import("./tulip-fields-windmill-BvFi8u2m.js"),__vite__mapDeps([12,1])),"ice-floes-morning-mist":()=>hn(()=>import("./ice-floes-morning-mist-B8GO8nh6.js"),__vite__mapDeps([13,1]))},Tp=e=>nb[e]||ab[e];function T2(e){return Tp(e)?Tp(e)():Promise.resolve(null)}async function ib(e,t,o){const{createScene:n}=await Tp(e)(),a=await Promise.resolve(o?n(t,o):n(t));return a.group.name=`${e}-world`,a}const sb="./ambience/",Sd=1.12,rb=.6,lb=1.5,zd=2.5,Jr={"starry-night":{label:"夜风 · 远处蟋蟀 · 偶尔犬吠与教堂钟",layers:[{file:"wind-night",gain:.3},{file:"crickets-far",gain:.15},{file:"crickets-near",gain:.05,pan:-.45,lowpass:6e3}],accents:[{files:["dog-far-1","dog-far-2"],gain:.09,every:[40,95],pan:[-.8,.8],rate:[.95,1.04],lowpass:1300},{files:["bell-far"],gain:.08,every:[110,220],pan:[-.35,.35],rate:[.97,1]}]},"almond-blossom":{label:"春日鸟鸣 · 湖水轻拍 · 微风",layers:[{file:"meadow-birds",gain:.3},{file:"water-lap",gain:.15},{file:"wind-night",gain:.09}],accents:[{files:["bird-1","bird-2","bird-3"],gain:.11,every:[12,32],pan:[-.85,.85],rate:[.96,1.05]}]},sunflowers:{label:"高地的风 · 云雀 · 蜜蜂",layers:[{file:"skylark-field",gain:.24},{file:"bees",gain:.14},{file:"wind-gusty",gain:.1}],accents:[{files:["bee-1","bee-2","bee-3"],gain:.1,every:[16,38],pan:[-.9,.9],rate:[.94,1.06],sweep:!0},{files:["lark-1","lark-2","lark-3"],gain:.08,every:[28,60],pan:[-.6,.6],rate:[.97,1.03]}]},"cafe-terrace-at-night":{label:"露天咖啡座低语 · 杯碟轻响 · 远处手风琴",layers:[{file:"cafe-murmur",gain:.24,lowpass:5200},{file:"cafe-cups",gain:.13},{file:"crickets-far",gain:.04}],accents:[{files:["accordion-far-1","accordion-far-2"],gain:.08,every:[70,140],pan:[-.55,.55],rate:[.99,1.01]}]},"starry-night-over-the-rhone":{label:"罗纳河水 · 夜风 · 岸边水声与远处钟声",layers:[{file:"river",gain:.34,lowpass:4200},{file:"wind-night",gain:.15},{file:"water-lap",gain:.08,pan:.35},{file:"crickets-far",gain:.05,pan:-.3}],accents:[{files:["bell-far"],gain:.05,every:[140,260],pan:[-.6,.6],rate:[.95,.99],lowpass:1500},{files:["dog-far-1","dog-far-2"],gain:.05,every:[80,170],pan:[-.9,.9],rate:[.95,1.03],lowpass:1100}]},"wheatfield-with-crows":{label:"风过麦浪 · 远雷 · 鸦鸣",layers:[{file:"wind-gusty",gain:.32},{file:"meadow-birds",gain:.07,lowpass:5e3}],accents:[{files:["crow-1","crow-2","crow-3","crow-4"],gain:.12,every:[14,36],pan:[-.85,.85],rate:[.95,1.04]},{files:["thunder-far-1","thunder-far-2","thunder-far-3"],gain:.2,every:[45,110],pan:[-.4,.4],rate:[.9,1]}]},"impression-sunrise":{label:"晨港水声 · 轻风 · 远处钟声",layers:[{file:"water-lap",gain:.26},{file:"river",gain:.12,lowpass:2200},{file:"wind-night",gain:.1}],accents:[{files:["bell-far"],gain:.06,every:[90,180],pan:[-.6,.6],rate:[.95,.99],lowpass:1600}]},"poppy-field-argenteuil":{label:"初夏草坡 · 云雀 · 蜜蜂",layers:[{file:"meadow-birds",gain:.26},{file:"skylark-field",gain:.14},{file:"wind-gusty",gain:.07}],accents:[{files:["bee-1","bee-2","bee-3"],gain:.08,every:[18,42],pan:[-.9,.9],rate:[.94,1.06],sweep:!0}]},"garden-vetheuil":{label:"树荫鸟鸣 · 花间蜜蜂 · 微风",layers:[{file:"meadow-birds",gain:.28},{file:"bees",gain:.08},{file:"wind-night",gain:.07}],accents:[{files:["bird-1","bird-2","bird-3"],gain:.1,every:[12,30],pan:[-.85,.85],rate:[.96,1.05]}]},"cliff-walk-pourville":{label:"崖顶海风 · 远处浪声 · 云雀",layers:[{file:"wind-gusty",gain:.26},{file:"water-lap",gain:.14,lowpass:2600},{file:"skylark-field",gain:.07}],accents:[{files:["lark-1","lark-2","lark-3"],gain:.07,every:[30,70],pan:[-.6,.6],rate:[.97,1.03]}]},"low-tide-pourville":{label:"退潮浪声 · 海风",layers:[{file:"water-lap",gain:.3},{file:"wind-gusty",gain:.12},{file:"river",gain:.06,lowpass:1800}],accents:[]},"tulip-fields-windmill":{label:"平原的风 · 云雀 · 河水",layers:[{file:"wind-gusty",gain:.22},{file:"skylark-field",gain:.14},{file:"river",gain:.07,lowpass:3e3}],accents:[{files:["lark-1","lark-2","lark-3"],gain:.07,every:[24,56],pan:[-.6,.6],rate:[.97,1.03]}]},"ice-floes-morning-mist":{label:"冬河流水 · 冷风 · 远钟",layers:[{file:"river",gain:.24,lowpass:2600},{file:"wind-night",gain:.14}],accents:[{files:["bell-far"],gain:.05,every:[120,240],pan:[-.5,.5],rate:[.94,.98],lowpass:1300}]},fantasy:{label:"柔和的风与水 · 风铃",layers:[{file:"wind-night",gain:.2},{file:"river",gain:.24,lowpass:1500}],accents:[{files:["chimes-1","chimes-2","chimes-3","chimes-4"],gain:.08,every:[18,42],pan:[-.6,.6],rate:[.94,1.02]}]}},mf=Object.freeze(Object.keys(Jr)),cb=18,ub=34,fb=3,pb=1e3,db=6,vf=new Map,gf=(e,t,o,n)=>Number.isFinite(e)?Math.min(o,Math.max(t,e)):n;function yf(e,t=64){const o=`${e}:${t}`;if(!vf.has(o)){const n=new Float32Array(t);for(let a=0;a<t;a++){const i=a/(t-1);n[a]=e?Math.sin(i*Math.PI/2):Math.cos(i*Math.PI/2)}vf.set(o,n)}return vf.get(o)}function C2(e,t){const o=e.value;if(typeof e.cancelAndHoldAtTime=="function")try{e.cancelAndHoldAtTime(t);return}catch{}e.cancelScheduledValues(0),e.setValueAtTime(o,t)}function hb(e,t,o,n){C2(e,o),e.linearRampToValueAtTime(t,o+Math.max(.02,n))}function mb(e,t){return new Promise((o,n)=>{let a=!1;const i=r=>{a||(a=!0,o(r))},s=r=>{a||(a=!0,n(r))};try{const r=e.decodeAudioData(t,i,s);r&&typeof r.then=="function"&&r.then(i,s)}catch(r){s(r)}})}const vb=160*1024*1024;function gb(e,t,{base:o=sb,fetchImpl:n,random:a=Math.random,setIntervalImpl:i,clearIntervalImpl:s,cacheBytes:r=vb}={}){const l=n||(typeof fetch=="function"?fetch.bind(globalThis):null),u=i||((C,R)=>setInterval(C,R)),c=s||(C=>clearInterval(C)),f=new Map,h=new Map,m=Number.isFinite(r)&&r>0?r:1/0;let d=0;const p=e.createGain();p.gain.value=Sd,p.connect(t);let v=!1,g=null,x=!1;const b=(C,R)=>C+(R-C)*a(),A=C=>C&&Number.isFinite(C.length)?C.length*(C.numberOfChannels||1)*4:0,y=()=>{const C=new Set;return g&&(g.layers.forEach(R=>C.add(R.spec.file)),g.accents.forEach(R=>R.spec.files.forEach(I=>C.add(I)))),C},w=()=>{if(m===1/0)return;let C=0;for(const I of h.values())C+=I;if(C<=m)return;const R=y();for(const I of[...f.keys()]){if(C<=m)break;R.has(I)||!h.has(I)||(C-=h.get(I),h.delete(I),f.delete(I),d++)}},M=C=>{if(f.has(C)){const I=f.get(C);return f.delete(C),f.set(C,I),I}const R=(async()=>{if(!l)return null;const I=await l(`${o}${C}.m4a`);if(!I||I.ok===!1)throw new Error(`ambience ${C}: HTTP ${I==null?void 0:I.status}`);return mb(e,await I.arrayBuffer())})().catch(()=>null);return f.set(C,R),R.then(I=>{f.get(C)===R&&I&&(h.set(C,A(I)),w())}),R},L=C=>{if(typeof e.createStereoPanner!="function")return null;const R=e.createStereoPanner();return R.pan.value=gf(C,-1,1,0),R},k=(C,R,{lowpass:I,pan:ae}={})=>{const oe=e.createGain();oe.gain.value=R;let H=oe;const fe=[oe];if(I){const O=e.createBiquadFilter();O.type="lowpass",O.frequency.value=I,O.Q.value=.5,H.connect(O),H=O,fe.push(O)}const X=ae===void 0?null:L(ae);return X&&(H.connect(X),H=X,fe.push(X)),H.connect(C),{input:oe,nodes:fe,panner:X}};function z(C){const R=Jr[C],I=e.currentTime,ae=e.createGain();ae.gain.value=0,ae.gain.setValueCurveAtTime(yf(!0),I,zd),ae.connect(p);const oe={id:C,bus:ae,layers:[],accents:[],voices:new Set,stopped:!1,timer:null};return R.layers.forEach(H=>{const fe={spec:H,buffer:null,next:0,link:k(ae,H.gain,H)};oe.layers.push(fe),M(H.file).then(X=>{oe.stopped||!X||(fe.buffer=X,fe.next=e.currentTime+.05,N(oe,fe,!0))})}),R.accents.forEach(H=>{const[fe,X]=H.every;oe.accents.push({spec:H,next:I+b(fe*.35,X*.6),last:null}),H.files.forEach(M)}),oe.timer=u(()=>Y(oe),pb),oe}function G(C,R,I){const ae={source:R,nodes:I};C.voices.add(ae),R.onended=()=>{C.voices.delete(ae);try{R.disconnect()}catch{}I.forEach(oe=>{try{oe.disconnect()}catch{}})}}function N(C,R,I=!1){const ae=R.buffer;if(!ae||C.stopped)return;const oe=ae.duration,H=Math.min(.15,oe*.01),fe=Math.max(1,oe-H*2),X=Math.min(fe,b(cb,ub)),O=Math.min(fb,X/3),$e=H+b(0,Math.max(0,fe-X)),qe=Math.max(R.next,e.currentTime+.02),ve=e.createBufferSource();ve.buffer=ae;const Ge=e.createGain();Ge.gain.value=0;const Pe=I?Math.min(X/2,O+1):O;Ge.gain.setValueCurveAtTime(yf(!0),qe,Pe),Ge.gain.setValueCurveAtTime(yf(!1),qe+X-O,O),ve.connect(Ge).connect(R.link.input),ve.start(qe,$e,X),G(C,ve,[Ge]),R.next=qe+X-O}function Z(C,R){const I=R.spec,ae=I.files.length>1?I.files.filter(H=>H!==R.last):I.files,oe=ae[Math.floor(a()*ae.length)%ae.length];R.last=oe,M(oe).then(H=>{if(!H||C.stopped)return;const fe=b(I.pan[0],I.pan[1]),X=k(C.bus,I.gain*b(.6,1),{lowpass:I.lowpass,pan:fe}),O=e.createBufferSource();O.buffer=H,O.playbackRate.value=b(I.rate[0],I.rate[1]);const $e=e.currentTime+.05;if(I.sweep&&X.panner){const qe=H.duration/O.playbackRate.value;X.panner.pan.setValueAtTime(gf(fe,-1,1,0),$e),X.panner.pan.linearRampToValueAtTime(gf(-fe*.6,-1,1,0),$e+qe)}O.connect(X.input),O.start($e),G(C,O,X.nodes)})}function Y(C){if(C.stopped)return;const R=e.currentTime;C.layers.forEach(I=>{I.buffer&&I.next-R<db&&N(C,I)}),C.accents.forEach(I=>{if(R<I.next)return;const[ae,oe]=I.spec.every;I.next=R+b(ae,oe),Z(C,I)})}function se(C,R=zd){if(!C||C.stopped)return;C.stopped=!0,c(C.timer);const I=e.currentTime;C2(C.bus.gain,I),C.bus.gain.linearRampToValueAtTime(0,I+Math.max(.05,R));const ae=I+R+.1;C.voices.forEach(({source:H})=>{try{H.stop(ae)}catch{}});const oe=()=>{C.layers.forEach(H=>H.link.nodes.forEach(fe=>{try{fe.disconnect()}catch{}}));try{C.bus.disconnect()}catch{}};if(C.voices.size){let H=C.voices.size;C.voices.forEach(fe=>{const X=fe.source.onended;fe.source.onended=O=>{X==null||X(O),--H===0&&oe()}})}else setTimeout(oe,(R+.2)*1e3)}return{get world(){return(g==null?void 0:g.id)??null},get ducked(){return v},get output(){return p},get cacheInfo(){let C=0;for(const R of h.values())C+=R;return{files:h.size,pending:f.size-h.size,mb:Math.round(C/1048576*10)/10,budgetMb:m===1/0?null:Math.round(m/1048576),evictions:d}},has:C=>Object.prototype.hasOwnProperty.call(Jr,C),preload(C){var R;(R=Jr[C])==null||R.layers.forEach(I=>M(I.file))},setWorld(C){if(x)return;const R=C&&Object.prototype.hasOwnProperty.call(Jr,C)?C:null;((g==null?void 0:g.id)??null)!==R&&(se(g),g=R?z(R):null)},setDuck(C){x||v===!!C||(v=!!C,hb(p.gain,Sd*(v?rb:1),e.currentTime,lb))},stop(C){se(g,C),g=null},dispose(){x||(se(g,.3),g=null,x=!0,setTimeout(()=>{try{p.disconnect()}catch{}},600))}}}class yb{constructor(t={}){this.options=t||{},this.background=!1,this.backgroundTimer=0,this.context=null,this.voices=new Map,this.sustain=!1,this.muted=!1,this.ambient=null,this.ambience=null,this.ambienceWant=null,this.ambienceDucked=!1}get ambienceIds(){return mf}get ambienceWorld(){var t;return((t=this.ambience)==null?void 0:t.world)??null}async init(){if(!this.context){const t=window.AudioContext||window.webkitAudioContext;if(!t)return!1;const o=this.context=new t;this.master=o.createGain(),this.master.gain.value=this.muted?0:.64;const n=o.createDynamicsCompressor();n.threshold.value=-18,n.knee.value=18,n.ratio.value=5,this.analyser=o.createAnalyser(),this.analyser.fftSize=256,this.outputSamples=new Float32Array(this.analyser.fftSize),this.master.connect(n).connect(this.analyser).connect(o.destination),this.reverb=o.createConvolver();const a=Math.floor(o.sampleRate*3.5),i=o.createBuffer(2,a,o.sampleRate);for(let r=0;r<2;r++){const l=i.getChannelData(r);for(let u=0;u<a;u++)l[u]=(Math.random()*2-1)*Math.exp(-u/o.sampleRate*2.4)*.32}this.reverb.buffer=i;const s=o.createGain();s.gain.value=.25,this.reverb.connect(s).connect(this.master);try{this.ambience=gb(o,this.master,{cacheBytes:this.options.ambienceCacheBytes}),this.ambienceDucked&&this.ambience.setDuck(!0),this.ambienceWant&&this.ambience.setWorld(this.ambienceWant)}catch{this.ambience=null}}return this.context.state==="suspended"&&await this.context.resume(),!0}get outputLevel(){if(!this.analyser)return 0;this.analyser.getFloatTimeDomainData(this.outputSamples);let t=0;for(let o=0;o<this.outputSamples.length;o++){const n=Math.abs(this.outputSamples[o]);n>t&&(t=n)}return t}get cacheInfo(){var t;return((t=this.ambience)==null?void 0:t.cacheInfo)??null}preloadAmbience(t){if(!this.ambience||!mf.includes(t))return!1;try{return this.ambience.preload(t),!0}catch{return!1}}setBackground(t){const o=this.context,n=!!t;if(!(!o||!this.master||this.background===n))if(this.background=n,clearTimeout(this.backgroundTimer),n){try{this.master.gain.setTargetAtTime(0,o.currentTime,.08)}catch{}this.backgroundTimer=setTimeout(()=>{this.background&&o.state==="running"&&o.suspend().catch(()=>{})},450)}else{const a=o.state==="suspended"?o.resume():Promise.resolve();Promise.resolve(a).catch(()=>{}).then(()=>{if(!this.background)try{this.master.gain.setTargetAtTime(this.muted?0:.64,o.currentTime,.15)}catch{}})}}noteOn(t,o=.7){if(!this.context)return;o=Math.max(.05,Math.min(1,Number(o)||.7));this.release(t,!0);const n=this.context,a=n.currentTime,i=r3(t),s=n.createGain(),r=n.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(Math.min(14e3,i*(6+9*o)),a),r.frequency.exponentialRampToValueAtTime(Math.min(6200,i*(2.1+1.5*o)),a+1.8),s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(o*.16,a+.007),s.gain.exponentialRampToValueAtTime(o*.095,a+.17);const l=Math.max(1.3,7-t*.046);s.gain.exponentialRampToValueAtTime(1e-4,a+l),s.connect(r),r.connect(this.master),r.connect(this.reverb);const u=[];[1,.46,.21,.13,.07,.035].forEach((m,d)=>{const p=d+1;if(i*p>n.sampleRate/2-100)return;const v=n.createOscillator(),g=n.createGain();v.type="sine",v.frequency.value=i*p*Math.sqrt(1+8e-5*p**2),v.detune.value=d%2?1.5:-1,g.gain.value=m/1.945,v.connect(g).connect(s),v.start(a),v.stop(a+Math.min(8,l+.3)),u.push({oscillator:v,partial:g})});const f={gain:s,tone:r,oscillators:u,held:!0},h=u[0];h&&(h.oscillator.onended=()=>{u.forEach(({oscillator:m,partial:d})=>{m.disconnect(),d.disconnect()}),s.disconnect(),r.disconnect(),this.voices.get(t)===f&&this.voices.delete(t)}),this.voices.set(t,f)}noteOff(t){const o=this.voices.get(t);o&&(o.held=!1,this.sustain||this.release(t))}release(t,o=!1){const n=this.voices.get(t);if(!n||!this.context)return;const a=this.context.currentTime;C2(n.gain.gain,a),n.gain.gain.setTargetAtTime(0,a,o?.02:.12),n.oscillators.forEach(({oscillator:i})=>i.stop(a+(o?.12:.7))),this.voices.delete(t)}setSustain(t){this.sustain=t,t||this.voices.forEach((o,n)=>{o.held||this.release(n)})}setMuted(t){this.muted=t,this.master&&!this.background&&this.master.gain.setTargetAtTime(t?0:.64,this.context.currentTime,.15)}allOff(){this.voices.forEach((t,o)=>this.release(o)),this.setSustain(!1)}setAmbience(t,o,n){var i;const a=t&&typeof n=="string"&&mf.includes(n)?n:null;this.ambienceWant=a,(i=this.ambience)==null||i.setWorld(a)}setAmbienceDuck(t){var o;this.ambienceDucked=!!t,(o=this.ambience)==null||o.setDuck(this.ambienceDucked)}}const xb=e=>new F(...e),ra=e=>new q0(e.map(xb),!1,"centripetal"),I2=e=>{const t=Ye.clamp(e,0,1);return t+t*t-t*t*t},qt=(e,t)=>Math.min(88,e+Math.max(0,1/t.aspect-1)*14),p1=(e,t)=>{const o=t*(e.length-1),n=Math.min(e.length-2,Math.floor(o));return Ye.lerp(e[n],e[n+1],Ye.smoothstep(o-n,0,1))},Pd=new WeakMap;function F2(e,t,o,n,a,i,s,r=I2){let l=Pd.get(o);if((!l||l.key!==a)&&(l={key:a,position:ra([...n.positions,o.position]),target:ra([...n.targets,o.target]),fovs:[...n.fovs,o.fov]},Pd.set(o,l)),s||i>=1)e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e);else{const u=r(i);l.position.getPoint(u,e.position),l.target.getPoint(u,t),e.fov=qt(p1(l.fovs,u),e),e.up.set(Math.sin((n.roll||0)*Math.sin(u*Math.PI*2)),1,0).normalize()}e.updateProjectionMatrix()}const xf=new F(0,1,0),Td=new F,bf=new F,wf=new F,Mf=new F,Cd=new WeakMap;function bb(e,t,o){let n=Cd.get(e);return n||Cd.set(e,n={}),(!n[o]||n[o].profile!==t)&&(n[o]={profile:t,position:ra([...t.positions,e.position]),target:ra([...t.targets,e.target]),fovs:[...t.fovs,e.fov]}),n[o]}function S0(e,t,o){if(Td.subVectors(t,e.position).normalize(),bf.crossVectors(Td,xf),!o||bf.lengthSq()<1e-8){e.up.copy(xf);return}e.up.copy(xf).addScaledVector(bf.normalize(),Math.tan(o)).normalize()}function E2(e,t,o,n,a,i,s,r){const l=Ye.clamp(Number.isFinite(s)?s:1,0,1);if(!a)return F2(e,t,o,n,i,l,r);if(r||l>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix();return}wf.set(0,0,0),Mf.set(0,0,0);const u=bb(o,n,i),c=a(l,wf,Mf);u.position.getPoint(c.s,e.position).add(wf),u.target.getPoint(c.s,t).add(Mf),e.fov=qt(p1(u.fovs,c.s)+(c.fov||0),e),S0(e,t,c.bank||0),e.updateProjectionMatrix()}const N2={name:"星月夜",duration:15,positions:[[13,6.6,32],[28,15,32],[34,31,15],[21,34,35]],targets:[[6,8,-8],[-6,22,-34],[-10,62,-145],[-1,32,-60]],fovs:[67,61,70,60],roll:-.046},wb=e=>e*e*e*(e*(e*6-15)+10);function $2(e,t,o,n,a){const i=Ye.clamp(Number.isFinite(n)?n:1,0,1),s=a?0:1,r=(1-wb(i))*s,l=(1-Ye.smoothstep(i,.22,.78))*s,u=i>=1?0:Math.sin(Math.PI*i)*s;e.position.set(o.position[0]-2.2*r+Math.sin(i*Math.PI*2)*.22*u,o.position[1]-.9*r+.16*u,o.position[2]+3.6*r),t.set(o.target[0]-3*r,o.target[1]-9*l,o.target[2]),e.fov=qt(o.fov,e)+1.5*r,e.up.set(-.012*r,1,0).normalize(),e.updateProjectionMatrix()}const Mb=`
vec3 arrivalStarry(vec3 live, vec2 uv, float p, float envelope){
  float paint = smoothstep(0.80, 1.0, p);
  float lum = inkLuma(live);
  vec2 px = uv * resolution;
  // canvas: linen weave + static grain, only on still-bare canvas
  float weave = sin(px.x * 1.9) * sin(px.y * 1.9 + sin(px.x * 0.31) * 0.6);
  float grain = inkHash(floor(px)) - 0.5;
  float bare = 1.0 - smoothstep(0.02, 0.22, lum);
  vec3 col = live + (vec3(0.006, 0.010, 0.018) * weave + vec3(0.016, 0.018, 0.024) * grain) * bare * (1.0 - paint);
  // silver ink edges over the half-finished underpainting
  vec2 d = 1.25 / resolution;
  float edge = length(vec2(
    inkLuma(texture2D(tDiffuse, uv + vec2(d.x, 0.0)).rgb) - inkLuma(texture2D(tDiffuse, uv - vec2(d.x, 0.0)).rgb),
    inkLuma(texture2D(tDiffuse, uv + vec2(0.0, d.y)).rgb) - inkLuma(texture2D(tDiffuse, uv - vec2(0.0, d.y)).rgb)));
  float edgeK = smoothstep(0.05, 0.18, p) * (1.0 - smoothstep(0.55, 0.86, p));
  col += vec3(0.42, 0.60, 0.86) * clamp(edge * 2.6, 0.0, 1.0) * 0.16 * edgeK;
  // a breath of moonlight travelling with the pen: the land front, then the sky front
  float gx = ((p - 0.03) / 0.28 - 0.024) / 0.94;
  float sx = ((p - 0.30) / 0.22 - 0.024) / 0.94;
  float horizon = smoothstep(0.30, 0.46, uv.y);
  float gk = smoothstep(0.02, 0.06, p) * (1.0 - smoothstep(0.30, 0.38, p));
  float sk = smoothstep(0.29, 0.33, p) * (1.0 - smoothstep(0.54, 0.62, p));
  float qg = (uv.x - gx) / 0.10;
  float qs = (uv.x - sx - (uv.y - 0.5) * 0.08) / 0.10;
  float bandG = exp(-qg * qg) * (1.0 - horizon) * gk;
  float bandS = exp(-qs * qs) * horizon * sk;
  col += vec3(0.030, 0.045, 0.070) * (bandG + bandS) * (0.6 + 0.4 * clamp(envelope, 0.0, 1.0));
  // vignette that opens as the painting completes
  float vig = 1.0 - smoothstep(0.30, 0.92, length((uv - 0.5) * vec2(1.0, 0.86)));
  col *= mix(1.0, 0.80 + 0.20 * vig, 1.0 - paint);
  return mix(col, live, paint);
}
`,Lb=Object.freeze(Object.defineProperty({__proto__:null,camera:$2,glsl:Mb,profile:N2},Symbol.toStringTag,{value:"Module"})),Ru={name:"花信 · 随风入镜湖",duration:14.5,positions:[[26,1.25,4],[15,1.05,15],[4.5,1.6,21.5],[-2.2,4.6,25.4],[-5.6,10.4,25.2],[-2.6,15,30.5],[5.5,8.6,41]],targets:[[6,2,22],[-4,3.4,26],[-9,6.2,27],[-10,10,26.5],[-6,9,0],[-4,6,-20],[-3,5.5,-6]],fovs:[70,64,58,54,60,57,54],roll:.06},Ab=e=>Ye.clamp(e,0,1);function kb(e,t,o){const n=I2(e),a=1-n;t.set(Math.sin(e*9.1)*.08,Math.sin(e*7.3+1)*.06+Math.sin(e*21)*.05*(1-Ab(e/.3)),Math.cos(e*8.2)*.08).multiplyScalar(a),o.set(0,0,0);const i=Ru.roll*Math.sin(n*Math.PI*2)*a,s=-3*Math.exp(-Math.pow((n-.43)/.07,2))*a;return{s:n,bank:i,fov:s}}function R2(e,t,o,n,a){E2(e,t,o,Ru,kb,"arrival-almond-lake",n,a)}const Sb=`
float almondPetalShape(vec2 q){
  q.x *= 1.0 + q.y * 0.35;
  float d = length(q * vec2(1.65, 1.0)) - 0.5;
  float notch = (1.0 - smoothstep(0.0, 0.09, abs(q.x))) * smoothstep(0.3, 0.5, q.y);
  return d + notch * 0.09;
}
vec3 arrivalAlmond(vec3 live, vec2 uv, float p, float envelope){
  float aspect = resolution.x / resolution.y;
  float blurAmt = 1.0 - smoothstep(0.03, 0.4, p);
  vec3 acc = live;
  float wsum = 1.0;
  if (blurAmt > 0.002) {
    float rad = blurAmt * 10.0;
    for (int i = 0; i < 12; i++) {
      float fi = float(i);
      float a = fi * 2.39996 + 0.5;
      float r = sqrt((fi + 0.5) / 12.0) * rad;
      vec2 o = vec2(cos(a), sin(a)) * r / resolution;
      acc += texture2D(tDiffuse, uv + o).rgb;
      wsum += 1.0;
    }
  }
  vec3 color = acc / wsum;
  float veil = 1.0 - smoothstep(0.0, 0.36, p);
  vec3 pearl = vec3(0.93, 0.95, 0.94) * (0.55 + 0.45 * inkLuma(color));
  color = mix(color, pearl + color * 0.3, veil * 0.5);
  vec2 lp = uv - vec2(0.32, 0.74);
  lp.x *= aspect;
  float leak = exp(-dot(lp, lp) * 2.2);
  color += vec3(1.0, 0.78, 0.55) * leak * 0.13 * envelope;
  vec3 petalsCol = vec3(0.0);
  float petalsA = 0.0;
  for (int i = 0; i < 16; i++) {
    float fi = float(i);
    float h1 = fract(sin(fi * 12.9898 + 1.3) * 43758.5453);
    float h2 = fract(sin(fi * 78.233 + 2.1) * 12543.123);
    float h3 = fract(sin(fi * 39.425 + 0.7) * 24634.6345);
    float tx = fract(p * (1.1 + h1 * 0.9) + h2);
    vec2 c = vec2(-0.2 + tx * 1.45, 0.12 + h3 * 0.8 + sin(tx * 6.0 + fi) * 0.07 - tx * 0.22);
    float size = 0.035 + h1 * 0.085;
    vec2 q = (uv - c) * vec2(aspect, 1.0) / size;
    float ang = tx * (3.0 + h2 * 4.0) + fi;
    float ca = cos(ang);
    float sa = sin(ang);
    q = vec2(ca * q.x - sa * q.y, sa * q.x + ca * q.y);
    float soft = 0.05 + h1 * 0.32;
    float a = 1.0 - smoothstep(-soft, soft, almondPetalShape(q));
    a *= smoothstep(0.0, 0.1, tx) * (1.0 - smoothstep(0.85, 1.0, tx)) * (0.35 + 0.4 * h3);
    petalsCol += mix(vec3(1.0, 0.94, 0.95), vec3(0.98, 0.77, 0.83), h2) * a;
    petalsA += a;
  }
  float pa = clamp(petalsA, 0.0, 1.0) * (1.0 - smoothstep(0.6, 0.86, p)) * smoothstep(0.02, 0.1, p);
  vec3 pcol = petalsCol / max(petalsA, 0.001);
  color = mix(color, pcol * (0.9 + 0.24 * leak), pa * 0.8);
  float bar = 0.11 * (1.0 - smoothstep(0.45, 0.85, p));
  float lb = smoothstep(bar, bar + 0.004, uv.y) * smoothstep(bar, bar + 0.004, 1.0 - uv.y);
  color *= lb;
  vec2 vq = (uv - 0.5) * vec2(aspect, 1.0);
  color *= 1.0 - dot(vq, vq) * 0.35 * envelope;
  color += (inkHash(uv * resolution + fract(uTime) * 91.0) - 0.5) * 0.02 * envelope;
  return color;
}
`,zb=Object.freeze(Object.defineProperty({__proto__:null,camera:R2,glsl:Sb,profile:Ru},Symbol.toStringTag,{value:"Module"})),_2=[[-48,46,150],[-40,38,126],[-27,27,96],[-14,18,66],[-5,12,44],[-.6,8.9,31]],D2=[[-18,2,60],[-14,2,40],[-10,2,10],[-8,2,-25],[-6,2,-55],[-5,2,-70]],d1={name:"云端俯冲 晨雾散开",duration:13,positions:_2.map(e=>e.slice()),targets:D2.map(e=>e.slice()),fovs:[64,58,54],roll:.02},xl=e=>e<0?0:e>1?1:e,Id=(e,t,o)=>{const n=xl((o-e)/(t-e));return n*n*(3-2*n)};function Pb(e){const t=1-xl(e);return 1-t*t*t*(1+2*xl(e))}function Fd(e,t,o){const n=e.length,a=3,i=n-a,s=c=>Math.min(Math.max(c-a,0),i),r=xl(t)*i,l=Math.min(Math.floor(r)+a,n-1),u=[];for(let c=0;c<=a;c++)u.push(e[c+l-a].slice());for(let c=1;c<=a;c++)for(let f=a;f>=c;f--){const h=f+l-a,m=s(h+a-c+1)-s(h),d=m>0?(r-s(h))/m:0;for(let p=0;p<3;p++)u[f][p]=(1-d)*u[f-1][p]+d*u[f][p]}return o.set(u[a][0],u[a][1],u[a][2])}let Fr=null;function Tb(e){const t=e.position.join(",")+"|"+e.target.join(",");return Fr&&Fr.key===t||(Fr={key:t,pos:[..._2,e.position.slice()],tgt:[...D2,e.target.slice()]}),Fr}function Cb(e,t,o,n,a){const i=xl(Number.isFinite(n)?n:1);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix();return}const s=Tb(o),r=Pb(i);Fd(s.pos,r,e.position),Fd(s.tgt,r,t);const l=o.fov+(64-o.fov)*(1-Id(0,1,r));e.fov=qt(l,e);const u=Id(.15,.8,r),c=Math.sin(Math.PI*u);S0(e,t,d1.roll*c*c),e.updateProjectionMatrix()}const W2=`
float sfArrNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = inkHash(i);
  float b = inkHash(i + vec2(1.0, 0.0));
  float c = inkHash(i + vec2(0.0, 1.0));
  float d = inkHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float sfArrFbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) { s += a * sfArrNoise(p); p = p * 2.02 + vec2(5.3, -3.7); a *= 0.5; }
  return s / 0.9375;
}
vec3 arrivalSunflowers(vec3 live, vec2 uv, float p, float envelope) {
  float aspect = resolution.x / max(resolution.y, 1.0);
  vec2 q = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
  float n1 = sfArrFbm(q * 2.6 + vec2(uTime * 0.05, -uTime * 0.02));
  float n2 = sfArrFbm(q * 6.0 - vec2(uTime * 0.08, uTime * 0.01));
  float open = smoothstep(0.0, 0.85, p);
  float field = n1 * 0.75 + n2 * 0.25 + length(q) * 0.35 - 0.2;
  float th = mix(-0.3, 1.4, open);
  float veil = smoothstep(th - 0.25, th + 0.05, field);
  vec2 px = vec2(1.0) / max(resolution, vec2(1.0));
  float rad = 5.0 + 11.0 * veil;
  vec3 blur = live * 0.2;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398 + 0.4;
    vec2 o = vec2(cos(a), sin(a)) * px * rad * (0.6 + 0.4 * float(i - (i / 2) * 2));
    blur += texture2D(tDiffuse, clamp(uv + o, vec2(0.001), vec2(0.999))).rgb * 0.1;
  }
  float bl = inkLuma(blur);
  vec3 mistC = mix(blur, vec3(bl) * vec3(1.02, 0.975, 0.94), 0.35) * 0.92 + vec3(0.03, 0.027, 0.028);
  mistC = min(mistC, max(blur, vec3(0.05)) * 1.08);
  vec3 c = mix(live, mistC, veil * 0.86);
  c = mix(c, blur, (1.0 - smoothstep(0.0, 0.5, p)) * 0.3 * (1.0 - veil));
  c *= mix(vec3(1.0), vec3(1.03, 0.995, 0.95), envelope * 0.7);
  float vig = 1.0 - smoothstep(0.5, 1.1, length(q));
  c *= mix(1.0, 0.85 + 0.15 * vig, envelope);
  c += vec3((inkHash(floor(uv * resolution) + floor(uTime * 24.0)) - 0.5) * 0.015 * envelope);
  c = max(c, vec3(0.0));
  c = (c == c) ? c : vec3(0.0);
  return clamp(c, vec3(0.0), vec3(16.0));
}
`,Ib=Object.freeze(Object.defineProperty({__proto__:null,camera:Cb,glsl:W2,profile:d1},Symbol.toStringTag,{value:"Module"})),_u={name:"金线织夜 · 灯火开幕",duration:12.5,positions:[[12,40,56],[17,22,42],[14.5,6.5,30],[11,3.5,23.5],[6.8,3,19.5]],targets:[[-6,52,-70],[-4,16,-40],[-3.5,4.8,-8],[-3.2,3.5,.5],[-2,3.1,-5]],fovs:[68,62,57,54,53],roll:.06},Er=[0,.17,.34,.52,.72,1],Ed=[0,.2,.4,.6,.8,1],Nd=[1,1.15,1.15,1.1,.85,0];function Fb(e){const t=Ye.clamp(e,0,1);let o=0;for(;o<Er.length-2&&t>Er[o+1];)o++;const n=Er[o+1]-Er[o],a=(t-Er[o])/n,i=a*a,s=i*a;return(2*s-3*i+1)*Ed[o]+(s-2*i+a)*n*Nd[o]+(-2*s+3*i)*Ed[o+1]+(s-i)*n*Nd[o+1]}function Eb(e,t,o){const n=Fb(e),a=1-n,i=-_u.roll*Math.sin(Math.PI*n)*(.6+.4*Math.sin(e*Math.PI*2));return t.set(Math.sin(e*9)*.18*a*a,Math.sin(e*6.3+.7)*.22*a*a,0),o.set(Math.sin(e*4.1)*.6*a*a,0,0),{s:n,bank:i,fov:0}}function Nb(e,t,o,n,a){E2(e,t,o,_u,Eb,"arrival-cafe-golden-weave",n,a)}const G2=`
vec3 cafeArrSafe(vec3 c){
  if(any(isnan(c))||any(isinf(c))) c=vec3(0.0);
  return min(max(c,vec3(0.0)),vec3(16.0));
}
vec3 cafeArrTap(vec2 uv){
  return cafeArrSafe(texture2D(tDiffuse,clamp(uv,vec2(0.0),vec2(1.0))).rgb);
}
vec3 cafeArrBright(vec3 c){
  float l=inkLuma(c);
  return c*smoothstep(0.5,1.5,l);
}
vec3 arrivalCafe(vec3 liveIn, vec2 uv, float p, float envelope){
  vec3 live=cafeArrSafe(liveIn);
  vec2 px=1.0/resolution;
  vec2 cc=uv-0.5;
  float early=1.0-smoothstep(0.0,0.45,p);
  float ig=p-0.505;
  float flash=exp(-ig*ig/0.0012);
  vec2 ca=cc*0.006*early;
  vec3 base=live;
  base.r=cafeArrTap(uv-ca).r;
  base.b=cafeArrTap(uv+ca).b;
  vec3 halo=vec3(0.0);
  for(int i=0;i<12;i++){
    float fi=float(i);
    float a=fi*2.3999632;
    float r=9.0+mod(fi,3.0)*11.0;
    halo+=cafeArrBright(cafeArrTap(uv+vec2(cos(a),sin(a))*r*px));
  }
  halo*=1.0/12.0;
  vec3 streak=vec3(0.0);
  for(int i=1;i<=8;i++){
    float fi=float(i);
    float d=fi*fi*2.4;
    float w=1.0/(1.0+fi*0.6);
    streak+=(cafeArrBright(cafeArrTap(uv+vec2(d,0.0)*px))+cafeArrBright(cafeArrTap(uv-vec2(d,0.0)*px)))*w;
  }
  streak*=0.16;
  vec3 col=base*(1.0+0.12*early);
  col+=vec3(0.012,0.02,0.045)*early;
  col+=halo*(0.34*envelope+0.22*early)*vec3(1.0,0.9,0.74);
  col+=streak*(0.2*envelope+0.85*flash)*vec3(0.78,0.86,1.0);
  col+=live*vec3(1.0,0.78,0.45)*flash*0.42;
  float g=inkHash(floor(uv*resolution/3.0)+vec2(floor(uTime*8.0),0.0));
  col+=cafeArrBright(live)*step(0.986,g)*envelope*0.5;
  return cafeArrSafe(col);
}
`,$b=Object.freeze(Object.defineProperty({__proto__:null,camera:Nb,glsl:G2,profile:_u},Symbol.toStringTag,{value:"Module"})),Rb=.09,_b=.26,mr={name:"星图序曲 · 北斗点灯",duration:15,positions:[[-40,92,-238],[-31,70,-160],[-20,42,-60],[-10,20,-8]],targets:[[-120,280,-800],[-60,200,-700],[-14,8,-175],[-10,4,-57]],fovs:[40,46,58,64],roll:.04},Y0=Math.PI/180,V2=e=>Math.min(1,Math.max(0,e)),Lf=(e,t,o)=>{const n=V2((o-e)/(t-e));return n*n*n*(n*(n*6-15)+10)},Af=900,Db=[[-23,12.5],[-24,19.5],[-14.5,21],[-13,14.5],[-5,18.5],[3,20.5],[11,24]],Yc=Db.map(([e,t])=>{const o=e*Y0,n=t*Y0;return new F(Math.sin(o)*Math.cos(n)*Af,Math.sin(n)*Af,-Math.cos(o)*Math.cos(n)*Af+20)}),kf=Yc.reduce((e,t)=>e.add(t),new F).multiplyScalar(1/Yc.length),tc=(...e)=>e.reduce((t,o)=>t.add(Yc[o]),new F).multiplyScalar(1/e.length),Sf=[0,.13,.2,.28,.36,.5],zf=[tc(0,1,2,3),tc(1,0),tc(3,2),Yc[4],tc(5,6),kf.clone()].map(e=>e.clone().sub(kf).multiplyScalar(.45).add(kf)),vs=new F,$d=new F,Rd=new F,Pf=new F,Tf=new F(0,1,0);function s0(e,t,o=0,n=null){const a=e.length-1,i=[],s=[];for(let d=0;d<a;d++)i.push(e[d+1]-e[d]),s.push((t[d+1]-t[d])/i[d]);const r=new Array(a+1).fill(0),l=new Array(a+1).fill(0),u=new Array(a+1).fill(0),c=new Array(a+1).fill(0);n===null?l[0]=1:(l[0]=i[0]/3,u[0]=i[0]/6,c[0]=s[0]-n);for(let d=1;d<a;d++)r[d]=i[d-1]/6,l[d]=(i[d-1]+i[d])/3,u[d]=i[d]/6,c[d]=s[d]-s[d-1];r[a]=i[a-1]/6,l[a]=i[a-1]/3,c[a]=o-s[a-1];for(let d=1;d<=a;d++){const p=r[d]/l[d-1];l[d]-=p*u[d-1],c[d]-=p*c[d-1]}const f=new Array(a+1).fill(0);f[a]=c[a]/l[a];for(let d=a-1;d>=0;d--)f[d]=(c[d]-u[d]*f[d+1])/l[d];const h=e[0],m=e[a];return d=>{if(d<=h)return t[0];if(d>=m)return t[a];let p=0;for(;p<a-1&&d>e[p+1];)p++;const v=e[p+1]-d,g=d-e[p],x=i[p];return(f[p]*v*v*v+f[p+1]*g*g*g)/(6*x)+(t[p]/x-f[p]*x/6)*v+(t[p+1]/x-f[p+1]*x/6)*g}}const _d=new WeakMap;function Wb(e){const t=e.position.join(",")+"|"+e.target.join(",")+"|"+e.fov;let o=_d.get(e);if(o&&o.key===t)return o;const n=e.position,a=e.target,i=a[0]-n[0],s=a[1]-n[1],r=a[2]-n[2],l=Math.hypot(i,s,r)||1,u=Math.atan2(i,-r)/Y0,c=Math.asin(s/l)/Y0,f=[...mr.positions,[n[0]-5,n[1]+3,n[2]-9],n],h=[0,.36,.52,.68,.86,1],m=[.33,.46,.56,.66,.8,1],d=[0,.34,.5,.62,.8,1];return o={key:t,L:l,px:s0(h,f.map(p=>p[0])),py:s0(h,f.map(p=>p[1])),pz:s0(h,f.map(p=>p[2])),yaw:s0(m,[-3,-6,-6.5,-5,-4.4,u]),pitch:s0(m,[21,8,-11,-17,-6,c]),fov:s0(d,[...mr.fovs,e.fov+3,e.fov]),ax:s0(Sf,zf.map(p=>p.x)),ay:s0(Sf,zf.map(p=>p.y)),az:s0(Sf,zf.map(p=>p.z))},_d.set(e,o),o}function Gb(e,t,o){if(Rd.subVectors(t,e.position).normalize(),Pf.crossVectors(Rd,Tf),!o||Pf.lengthSq()<1e-8){e.up.copy(Tf);return}e.up.copy(Tf).addScaledVector(Pf.normalize(),Math.tan(o)).normalize()}function Vb(e,t,o,n,a){const i=V2(Number.isFinite(n)?n:1);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix();return}const s=Wb(o);e.position.set(s.px(i),s.py(i),s.pz(i)),vs.set(s.ax(i),s.ay(i),s.az(i)).sub(e.position);const r=Math.atan2(vs.x,-vs.z)/Y0,l=Math.atan2(vs.y,Math.hypot(vs.x,vs.z))/Y0,u=Lf(.33,.5,i),c=(1-i)*(1-i),f=i*mr.duration,h=(r*(1-u)+s.yaw(i)*u+Math.sin(f*.9+.4)*.3*c)*Y0,m=(l*(1-u)+s.pitch(i)*u+Math.sin(f*.7+1.9)*.2*c)*Y0;$d.set(Math.sin(h)*Math.cos(m),Math.sin(m),-Math.cos(h)*Math.cos(m)),t.copy(e.position).addScaledVector($d,s.L);const d=mr.roll*Math.sin(Math.PI*Lf(.38,.95,i))+.01*Math.sin(f*.8)*(1-Lf(.3,.5,i))*Math.sin(Math.PI*i);Gb(e,t,d),e.fov=qt(s.fov(i),e),e.updateProjectionMatrix()}const O2=`
vec3 rhoneArrTap(vec2 q){
  return texture2D(tDiffuse, clamp(q, vec2(0.001), vec2(0.999))).rgb;
}
vec3 rhoneArrHot(vec2 q, float thr){
  vec3 c = rhoneArrTap(q);
  return max(c - vec3(thr), vec3(0.0));
}
vec3 rhoneArrGlare(vec2 q, vec2 px){
  vec3 acc = vec3(0.0);
  for (int i = 1; i <= 4; i++) {
    float k = float(i);
    float wgt = exp(-k * 0.65);
    vec2 o1 = vec2(k * k * 2.6, 0.0) * px;
    vec2 o2 = vec2(k * 2.4, k * 2.4) * px;
    vec2 o3 = vec2(k * 2.4, -k * 2.4) * px;
    acc += (rhoneArrHot(q + o1, 1.5) + rhoneArrHot(q - o1, 1.5)) * wgt * 0.5;
    acc += (rhoneArrHot(q + o2, 2.0) + rhoneArrHot(q - o2, 2.0) + rhoneArrHot(q + o3, 2.0) + rhoneArrHot(q - o3, 2.0)) * wgt * 0.12;
  }
  return acc;
}
float rhoneArrSpark(vec2 q, float scale, float speed, float density, float seed){
  vec2 g = q * scale + vec2(sin(q.y * 3.0 + seed) * 0.6, uTime * speed);
  vec2 gi = floor(g);
  vec2 gf = fract(g) - 0.5;
  float hs = inkHash(gi + seed);
  vec2 off = vec2(inkHash(gi + seed + 7.1), inkHash(gi + seed + 3.7)) - 0.5;
  float dd = length(gf - off * 0.6);
  float tw = 0.55 + 0.45 * sin(uTime * 5.0 + hs * 40.0);
  return (1.0 - smoothstep(0.0, 0.06 + 0.04 * hs, dd)) * step(1.0 - density, hs) * tw;
}
vec3 arrivalRhone(vec3 live, vec2 uv, float p, float envelope){
  vec2 px = 1.0 / resolution;
  float aspect = resolution.x / max(resolution.y, 1.0);
  // 1) the painting's swirl unwinds into the living sky
  float twist = 1.0 - smoothstep(0.0, 0.22, p);
  vec2 ctr = vec2(0.5, 0.56);
  vec2 c = uv - ctr;
  c.x *= aspect;
  float r = length(c);
  float ang = twist * 1.7 * exp(-r * 2.0);
  float ca = cos(ang);
  float sa = sin(ang);
  vec2 cw = vec2(ca * c.x - sa * c.y, sa * c.x + ca * c.y);
  cw.x /= aspect;
  vec2 w = ctr + cw;
  w += vec2(sin(uv.y * 64.0 + uTime * 1.3), cos(uv.x * 48.0 - uTime * 1.1)) * 0.0018 * twist;
  // 2) speed: zoom streaks and a little chromatic fringe while the camera dives
  float speedAmt = smoothstep(0.42, 0.5, p) * (1.0 - smoothstep(0.6, 0.72, p));
  vec3 base = rhoneArrTap(w);
  if (speedAmt > 0.001) {
    vec2 rad = (uv - 0.5) * 0.004 * speedAmt;
    base.r = rhoneArrTap(w + rad).r;
    base.b = rhoneArrTap(w - rad).b;
    vec3 zb = vec3(0.0);
    for (int i = 1; i <= 6; i++) {
      zb += rhoneArrTap(w - (uv - 0.5) * float(i) * 0.004 * speedAmt);
    }
    base = mix(base, zb / 6.0, 0.4 * speedAmt);
  }
  // 3) richer night without lifting the blacks: a touch of saturation, no additive fill
  float l = inkLuma(base);
  vec3 color = base * (1.0 + 0.06 * envelope);
  color = max(mix(vec3(inkLuma(color)), color, 1.0 + 0.12 * envelope), vec3(0.0));
  // 4) star glare: thin streak + faint cross, only on the hottest pixels (Dipper cores, lamps)
  float glareAmt = smoothstep(0.08, 0.22, p) * (1.0 - smoothstep(0.78, 0.96, p));
  color += rhoneArrGlare(w, px) * vec3(1.0, 0.93, 0.78) * glareAmt * 0.16;
  // 5) faint starlight shafts toward the Dipper while it ignites, and a soft swell when all seven shine
  float fq = (p - 0.37) / 0.03;
  float flash = exp(-fq * fq);
  float rayAmt = smoothstep(0.1, 0.24, p) * (1.0 - smoothstep(0.42, 0.56, p)) + 0.6 * flash;
  if (rayAmt > 0.001) {
    vec2 dv = (vec2(0.5, 0.62) - w) * 0.05;
    vec2 q = w;
    vec3 rays = vec3(0.0);
    for (int i = 0; i < 8; i++) {
      q += dv;
      rays += rhoneArrHot(q, 1.3) * (1.0 - float(i) * 0.1);
    }
    color += rays * vec3(0.8, 0.96, 0.86) * 0.022 * rayAmt;
  }
  color += color * flash * 0.08 * smoothstep(0.3, 1.2, l);
  // 6) a sparse golden shimmer drifting down with the falling stars
  float dustAmt = smoothstep(0.38, 0.46, p) * (1.0 - smoothstep(0.62, 0.78, p));
  if (dustAmt > 0.001) {
    vec2 sq = vec2(uv.x * aspect, uv.y);
    float sp = rhoneArrSpark(sq, 22.0, 2.4, 0.07, 1.3) + 0.8 * rhoneArrSpark(sq, 11.0, 1.4, 0.04, 23.1);
    color += vec3(1.0, 0.86, 0.52) * sp * dustAmt * 0.14 * (1.0 - smoothstep(0.55, 0.95, uv.y) * 0.5);
  }
  // 7) no light leaks any more: only a whisper of lamp warmth low on the frame, and a deeper vignette
  vec2 vc = uv - 0.5;
  float leakG = exp(-dot(uv - vec2(1.05, -0.05), uv - vec2(1.05, -0.05)) * 3.6) * smoothstep(0.5, 0.7, p);
  color += vec3(0.32, 0.2, 0.07) * leakG * envelope * 0.05;
  color *= 1.0 - dot(vc, vc) * 0.5 * envelope;
  return color;
}
`,Ob=Object.freeze(Object.defineProperty({__proto__:null,IGNITE_SPAN:_b,IGNITE_START:Rb,camera:Vb,glsl:O2,profile:mr},Symbol.toStringTag,{value:"Module"})),qb=11.5,Nr=.4,q2=[[-30,34,262],[-22,26,224],[-14,18.5,186],[-7,12.5,148],[-1,8.6,112],[4,6.4,82],[4.2,5.2,58],[2.6,4.3,38]],U2={name:"掠过麦田 沿小路滑翔 线描随航线铺开",duration:qb,positions:q2.map(e=>e.slice()),targets:[[-18,10,120],[-6,4,60],[0,3,0],[-1.5,3.2,-40]],fovs:[64,61,58],roll:0},h1=e=>e<0?0:e>1?1:e,Cf=(e,t,o)=>{const n=h1((o-e)/(t-e));return n*n*(3-2*n)};function B2(e){const t=h1(e),o=1-Nr,n=Nr+o*.5;if(t<=Nr)return t/n;const a=(t-Nr)/o,i=a*a*a*a;return(Nr+o*(a-(i*a*a-3*i*a+2.5*i)))/n}let gi=null;function Ub(e){const t=e.position;if(gi&&gi.x===t[0]&&gi.y===t[1]&&gi.z===t[2])return gi;const o=new q0([...q2,t].map(a=>new F(a[0],a[1],a[2])),!1,"centripetal");o.arcLengthDivisions=1200;const n=Math.max(.001,o.getLength());return gi={x:t[0],y:t[1],z:t[2],c:o,len:n,endT:o.getTangentAt(1,new F)},gi}const $r=new F,oc=new F,wa=new F,Rr=new F,Bb=16;function H2(e,t,o,n,a){const i=Ub(t),s=B2(e);i.c.getPointAt(s,$r);const r=s+Bb/i.len;r<=1?i.c.getPointAt(r,oc):oc.copy(i.c.getPointAt(1,oc)).addScaledVector(i.endT,(r-1)*i.len),wa.subVectors(oc,$r),wa.lengthSq()<1e-10&&wa.copy(i.endT),wa.normalize(),wa.y-=.17*(1-Cf(.2,.72,e)),wa.normalize(),Rr.fromArray(t.target).sub($r);const l=Math.max(1e-6,Rr.length());Rr.multiplyScalar(1/l);const u=Cf(.45,.97,e);wa.lerp(Rr,u),wa.lengthSq()<1e-10&&wa.copy(Rr),wa.normalize();const c=40+(l-40)*u;return o.copy($r),n.copy($r).addScaledVector(wa,c),a.set(0,1,0),t.fov+(64-t.fov)*(1-Cf(0,.96,e))}function Hb(e,t,o,n,a){const i=h1(Number.isFinite(n)?n:1);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix();return}const s=H2(i,o,e.position,t,e.up);e.fov=qt(s,e),e.updateProjectionMatrix()}const j2=`
vec3 arrivalWheat(vec3 live, vec2 uv, float p, float envelope){
  float paint = smoothstep(0.80, 1.0, p);
  float lum = inkLuma(live);
  vec2 px = uv * resolution;
  float weave = sin(px.x * 1.7) * sin(px.y * 1.7 + sin(px.x * 0.29) * 0.6);
  float grain = inkHash(floor(px)) - 0.5;
  float bare = 1.0 - smoothstep(0.015, 0.16, lum);
  vec3 col = live + (vec3(0.008, 0.009, 0.014) * weave + vec3(0.018, 0.017, 0.020) * grain) * bare * (1.0 - paint);
  vec2 c = uv - vec2(0.5);
  c.x *= resolution.x / max(resolution.y, 1.0);
  float vig = 1.0 - smoothstep(0.35, 1.05, length(c));
  col *= mix(1.0, 0.84 + 0.16 * vig, (1.0 - paint) * clamp(envelope * 1.5, 0.0, 1.0));
  return max(mix(col, live, paint), vec3(0.0));
}
`,jb=Object.freeze(Object.defineProperty({__proto__:null,camera:Hb,flightS:B2,glsl:j2,pose:H2,profile:U2},Symbol.toStringTag,{value:"Module"})),Kb={1:Ib,2:$b,3:Ob,4:jb},K2={1:d1,2:_u,3:mr,4:U2};function Y2(e,t,o,n,a,i){return Kb[n].camera(e,t,o,a,i)}const Yb=[W2,G2,O2,j2].join(`
`),Xb=Object.freeze(Object.defineProperty({__proto__:null,camera:Y2,glsl:Yb,profiles:K2},Symbol.toStringTag,{value:"Module"})),Zb={name:"光影落定",duration:3.8},Dd=new WeakMap;function Qb(e){let t=Dd.get(e);if(!t){const o=new F().fromArray(e.position),n=new F().fromArray(e.target),a=o.clone().sub(n),i=Math.max(4,a.length());a.normalize();const s=new F().crossVectors(a,new F(0,1,0));s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize();const r=o.clone().addScaledVector(a,i*.26).addScaledVector(s,i*.05);r.y+=i*.07;const l=o.clone().addScaledVector(a,i*.1).addScaledVector(s,i*.02);l.y+=i*.025,t={positions:[r.toArray(),l.toArray()],targets:[n.clone().add(new F(0,i*.035,0)).toArray(),n.clone().add(new F(0,i*.01,0)).toArray()],fovs:[e.fov+5,e.fov+1.5],roll:.012},Dd.set(e,t)}return t}function Jb(e,t,o,n,a){F2(e,t,o,Qb(o),"arrival-monet-placeholder",n,a)}const X2=Object.freeze(Object.defineProperty({__proto__:null,camera:Jb,profile:Zb},Symbol.toStringTag,{value:"Module"})),ew={view:{position:[0,4.1,0],target:[0,11.82,-120],fov:50},mill:{x:-25,z:-67,r0:4,h:10.6,stageR:6.2,hubY:11.8,R:7.2,hub:[-24.3124,11.8,-63.8747],hubWorld:[-24.3124,11.914,-63.8747],F:[.21486,.97664]},waterY:-.42,sunDir:[.0779,.3089,-.9479]},v0=[{t:0,pos:[.35,4.06,-.8],tgt:[-.4,11.7,-120],fov:49.5,bank:0},{t:2.4,pos:[.12,4,-2.45],tgt:[-1.5,11.4,-120],fov:49,bank:0},{t:5,pos:[-.55,3.9,-5.4],tgt:[-5.5,10.8,-118],fov:48,bank:0},{t:7,pos:[-3.3,3.55,-14.5],tgt:[-16.5,9.8,-86],fov:46.5,bank:-.01},{t:8.6,pos:[-8.2,3.3,-29.5],tgt:[-22.5,10.2,-70],fov:46,bank:-.025},{t:9.9,pos:[-11.6,3.7,-42.5],tgt:[-24.4,10.6,-67],fov:47,bank:-.04},{t:10.9,pos:[-14.68,4.8,-52.26],tgt:[-24.8,10.8,-66.6],fov:49,bank:-.06},{t:12,pos:[-8.31,6,-60.26],tgt:[-24.9,10.9,-66.8],fov:50,bank:-.07},{t:13.1,pos:[-7.39,6.6,-70.74],tgt:[-25,10.8,-67.2],fov:51,bank:-.05},{t:14.2,pos:[-12.27,6.4,-79.73],tgt:[-25,10.4,-67.5],fov:52,bank:-.02},{t:15.4,pos:[-1.5,4.8,-87],tgt:[-24,9.6,-72],fov:53,bank:.03},{t:16.7,pos:[13.5,2.5,-78],tgt:[-22,8.6,-84],fov:55,bank:.05},{t:18.2,pos:[21.5,2,-54],tgt:[-14,8,-104],fov:55,bank:.03},{t:20,pos:[20,3.4,-27],tgt:[-4,10.2,-117],fov:52.5,bank:.012},{t:22,pos:[8.6,4.05,-6.6],tgt:[-.8,11.4,-119.5],fov:50.6,bank:.003}],Qi=24,tw={name:"花带回旋 · 入画",duration:Qi,positions:v0.map(e=>e.pos),targets:v0.map(e=>e.tgt),fovs:v0.map(e=>e.fov),roll:.07},ni=e=>Math.min(1,Math.max(0,e)),qa=(e,t,o)=>{const n=ni((o-e)/(t-e));return n*n*(3-2*n)};function nc(e,t,o=!0){const n=e.length,a=[],i=[],s=new Array(n).fill(0);for(let r=0;r<n-1;r++)a[r]=e[r+1]-e[r],i[r]=(t[r+1]-t[r])/a[r];for(let r=1;r<n-1;r++)if(i[r-1]*i[r]<=0)s[r]=0;else{const l=2*a[r]+a[r-1],u=a[r]+2*a[r-1];s[r]=(l+u)/(l/i[r-1]+u/i[r])}return s[0]=i[0],s[n-1]=o?0:i[n-2],r=>{if(r<=e[0])return t[0];if(r>=e[n-1])return t[n-1];let l=0;for(;l<n-2&&r>e[l+1];)l++;const u=(r-e[l])/a[l],c=u*u,f=c*u;return(2*f-3*c+1)*t[l]+(f-2*c+u)*a[l]*s[l]+(-2*f+3*c)*t[l+1]+(f-c)*a[l]*s[l+1]}}function ow(e,t,o){const n=e.length-1,a=new Float64Array(e.length),i=[];for(let s=-t;s<=t;s++)i.push(Math.exp(-.5*(s/o)**2));for(let s=0;s<=n;s++){let r=0,l=0;for(let c=-t;c<=t;c++){const f=s+c;f<0||f>n||(r+=e[f]*i[c+t],l+=i[c+t])}const u=qa(0,1,Math.min(s,n-s)/t);a[s]=e[s]+(r/l-e[s])*u}return a}const $i=2400,nw=.32,Wd=new WeakMap;function Z2(e){const t=[...e.position,...e.target,e.fov].join(",");let o=Wd.get(e);if(o&&o.key===t)return o;const n=[...v0.map(b=>b.t/Qi),1],a=[...v0.map(b=>b.pos),e.position],i=[...v0.map(b=>b.tgt),e.target],s=a.length,r=ra(a),l=ra(i),u=b=>{b.arcLengthDivisions=(s-1)*240;const A=b.getLengths(b.arcLengthDivisions),y=A[A.length-1],w=a.map((M,L)=>A[L*240]/y);return w[0]=0,w[s-1]=1,{sig:w,tot:y}},c=u(r),f=u(l),h=nc(n,c.sig),m=nc(n,f.sig),d=[[],[],[],[],[],[]],p=new F;for(let b=0;b<=$i;b++){const A=b/$i;r.getPointAt(ni(h(A)),p),d[0].push(p.x),d[1].push(p.y),d[2].push(p.z),l.getPointAt(ni(m(A)),p),d[3].push(p.x),d[4].push(p.y),d[5].push(p.z)}const v=nw/Qi*$i,g=Math.ceil(v*3),x=d.map(b=>ow(b,g,v));for(let b=0;b<3;b++)x[b][0]=a[0][b],x[b+3][0]=i[0][b],x[b][$i]=e.position[b],x[b+3][$i]=e.target[b];return o={key:t,track:x,length:c.tot,fov:nc(n,[...v0.map(b=>b.fov),e.fov]),bank:nc(n,[...v0.map(b=>b.bank),0])},Wd.set(e,o),o}function Gd(e,t,o,n){const a=ni(t)*$i,i=Math.min($i-1,Math.floor(a)),s=a-i,r=e.track;return n.set(r[o][i]+(r[o][i+1]-r[o][i])*s,r[o+1][i]+(r[o+1][i+1]-r[o+1][i])*s,r[o+2][i]+(r[o+2][i+1]-r[o+2][i])*s)}function aw(e){return{length:Z2(e).length,keyTimes:[...v0.map(o=>o.t),Qi]}}const Xc={uTulipArt:{value:null},uTulipArtInfo:{value:new Yo(1.26,0,1.2,0)},uTulipEye:{value:new F(0,4.1,0)},uTulipFwd:{value:new F(0,0,-1)},uTulipRight:{value:new F(.82,0,0)},uTulipUp:{value:new F(0,.47,0)},uTulipRib:{value:new Yo(8,.18,0,0)},uTulipRib2:{value:new Yo(0,14,1.5,0)},uTulipInk:{value:new Yo(8,0,0,1)}},iw="./paintings/tulip-fields-windmill.jpg";let $s=0,_r=0,Vd=0;function sw(){if($s===0&&($s=1,!(typeof document>"u")))try{const e=new li().load(iw,t=>{const o=t.image,n=o&&(o.naturalWidth||o.width),a=o&&(o.naturalHeight||o.height);n>0&&a>0&&(Xc.uTulipArtInfo.value.x=n/a),Xc.uTulipArt.value=t,$s=2},void 0,()=>{$s=3});e.colorSpace=Na,e.anisotropy=4}catch{$s=3}}const ll=512,If=e=>.35+.95*qa(7,13.4,e)-.65*qa(14.6,18.5,e),Ff=(()=>{const e=new Float64Array(ll+1),t=Qi/ll;for(let o=1;o<=ll;o++){const n=(o-1)*t,a=o*t;e[o]=e[o-1]+(If(n)+4*If((n+a)/2)+If(a))/6*t}return e})();function rw(e){const t=ni(e)*ll,o=Math.min(ll-1,Math.floor(t));return Ff[o]+(Ff[o+1]-Ff[o])*(t-o)}function Q2(e){const t=ni(e)*Qi,o=ni((t-14.2)/4.3),n=Math.pow(o,2.2),a=26*qa(6.6,10.2,t)+70*o,i=qa(17.4,19.2,t);return{radius:8+190*n,slope:.18+.5*o,spin:rw(e),strength:qa(6.4,7.6,t)*(1-qa(17.6,19.4,t)),top:a,pitch:14+46*o,width:1.5+6.5*o,frag:.92*qa(14.9,18.2,t),inkRadius:(8+190*n)*(1+4*i),inkTop:a-.6+600*i,inkGate:qa(6.5,7.3,t),flood:qa(18.2,19.3,t)}}const yi=new F,gs=new F,Od=new F;function qd(e,t,o,n){const a=Xc,i=Number.isFinite(o.exposure)&&o.exposure>0?o.exposure:.82;a.uTulipArtInfo.value.z=.98/i,$s===2?n<.06?_r=1:_r=Math.min(1,_r+Math.max(0,n-Vd)*Qi/.5):_r=0,Vd=n,a.uTulipArtInfo.value.y=_r,yi.subVectors(t,e.position),yi.lengthSq()<1e-10&&yi.set(0,0,-1),yi.normalize(),gs.crossVectors(yi,e.up),gs.lengthSq()<1e-10&&gs.set(1,0,0),gs.normalize(),Od.crossVectors(gs,yi).normalize();const r=Number.isFinite(e.aspect)&&e.aspect>0?e.aspect:16/9,l=Math.tan(Ye.degToRad(Number.isFinite(e.fov)?e.fov:50)*.5),u=l*r;a.uTulipEye.value.copy(e.position),a.uTulipFwd.value.copy(yi),a.uTulipRight.value.copy(gs).multiplyScalar(u),a.uTulipUp.value.copy(Od).multiplyScalar(l);const c=Q2(n);a.uTulipRib.value.set(c.radius,c.slope,c.spin,c.strength),a.uTulipRib2.value.set(c.top,c.pitch,c.width,c.frag),a.uTulipInk.value.set(c.inkRadius,c.inkTop,c.inkGate,c.flood)}const Ud=new F;function lw(e,t,o,n,a){sw();const i=ni(Number.isFinite(n)?n:1);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix(),qd(e,t,o,1);return}const s=Z2(o);Gd(s,i,0,e.position),Gd(s,i,3,t);const r=(1-i)*(1-i);Ud.set(Math.sin(i*13.1+.4)*.025,Math.sin(i*9.3+1.2)*.018,Math.cos(i*11.7)*.025).multiplyScalar(r),e.position.add(Ud),e.fov=qt(s.fov(i),e),S0(e,t,s.bank(i)),e.updateProjectionMatrix(),qd(e,t,o,i)}const cw=`
// ---- Tulip Fields with the Rijnsburg Windmill: arrival "ribbons of the tulip fields" (pencil world, colour carried by the ribbons).
// Globals from the pass: tDiffuse, resolution, amount, uEntrance, uTime, inkHash(vec2), inkLuma(vec3).
// Every top-level helper and constant carries the tulip prefix. Nothing here adds light above the painting
// or the frame itself: the canvas, the ribbons and the slat edges use the painting gain of the transition
// with shading factors <= 1 (ribbon sheen at most x1.05); blurs are normalised averages; grain is zero-mean.
uniform sampler2D uTulipArt;
uniform vec4 uTulipArtInfo;
uniform vec3 uTulipEye;
uniform vec3 uTulipFwd;
uniform vec3 uTulipRight;
uniform vec3 uTulipUp;
uniform vec4 uTulipRib;
uniform vec4 uTulipRib2;
uniform vec4 uTulipInk;

const vec3 TULIP_HUB = vec3(-24.3124, 11.914, -63.8747);
const vec2 TULIP_AXIS = vec2(-25.0, -67.0);
const vec3 TULIP_SUN = vec3(0.0779, 0.3089, -0.9479);
const float TULIP_FC = 0.98006658;
const float TULIP_FS = 0.19866933;
// warm ivory paper and graphite (linear, before the painting gain); the paper sits below the live average
const vec3 TULIP_PAPER = vec3(0.6038, 0.5583, 0.4479);
const vec3 TULIP_LEAD = vec3(0.046, 0.043, 0.04);

// sine-free hash for per-pixel grain: stays well distributed at pixel coordinates in float32
float tulipHash(vec2 q) {
  vec3 p3 = fract(vec3(q.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// value noise on the inkHash lattice, 0..1 (small lattice coordinates only)
float tulipNoise(vec2 x) {
  vec2 i = floor(x);
  vec2 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float a = inkHash(i);
  float b = inkHash(i + vec2(1.0, 0.0));
  float c = inkHash(i + vec2(0.0, 1.0));
  float d = inkHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// value noise on the sine-free hash, for large (pixel-scale) lattice coordinates
float tulipNoiseP(vec2 x) {
  vec2 i = floor(x);
  vec2 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float a = tulipHash(i);
  float b = tulipHash(i + vec2(1.0, 0.0));
  float c = tulipHash(i + vec2(0.0, 1.0));
  float d = tulipHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float tulipEase(float x) {
  float t = clamp(x, 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

// terrain of the scene, close enough for anchoring: the painter's swell plus the slow undulation (layout.js)
float tulipGround(vec2 xz) {
  vec2 q = (xz - vec2(2.0, 6.0)) / vec2(40.0, 32.0);
  return 2.13 * exp(-0.5 * dot(q, q)) + 0.18 * sin(xz.x * 0.021 + 1.3) * sin(xz.y * 0.017 + 0.4);
}

// distance along the view ray to the ground (fixed-point iteration on the height field), 1e6 = sky
float tulipGroundHit(vec3 ro, vec3 rd) {
  if (rd.y > -0.0008) return 1.0e6;
  float t = ro.y / -rd.y;
  for (int i = 0; i < 3; i++) {
    vec3 hp = ro + rd * t;
    t = max((ro.y - tulipGround(hp.xz)) / -rd.y, 0.0);
  }
  return min(t, 1.0e6);
}

// Ray against the ribbon funnel around the mill axis (radius = a + b * height). Sorted hit distances.
vec2 tulipFunnel(vec3 ro, vec3 rd, float a, float b) {
  vec2 o = ro.xz - TULIP_AXIS;
  float k = a + b * ro.y;
  float A = dot(rd.xz, rd.xz) - b * b * rd.y * rd.y;
  float B = 2.0 * (dot(o, rd.xz) - b * rd.y * k);
  float C = dot(o, o) - k * k;
  float disc = B * B - 4.0 * A * C;
  if (disc < 0.0 || abs(A) < 1.0e-5) return vec2(-1.0);
  float sq = sqrt(disc);
  float t1 = (-B - sq) / (2.0 * A);
  float t2 = (-B + sq) / (2.0 * A);
  return vec2(min(t1, t2), max(t1, t2));
}

// the tapering mill tower (r 4.1 at the foot, about 2.5 under the cap) as an occluder for the ribbons
float tulipTowerHit(vec3 ro, vec3 rd) {
  vec2 th = tulipFunnel(ro, rd, 4.1, -0.15);
  float y0 = ro.y + rd.y * th.x;
  float y1 = ro.y + rd.y * th.y;
  if (th.x > 0.0 && y0 > -1.0 && y0 < 13.0) return th.x;
  if (th.y > 0.0 && y1 > -1.0 && y1 < 13.0) return th.y;
  return 1.0e6;
}

// the painting covers the frame like the transition does (same crop, same gain); before the texture
// has arrived a painterly grade of the live frame stands in
vec2 tulipArtUv(vec2 uv, float aspect) {
  float pa = max(uTulipArtInfo.x, 0.1);
  vec2 q = uv - 0.5;
  q.x *= min(1.0, aspect / pa);
  q.y *= min(1.0, pa / aspect);
  return q + 0.5;
}
vec3 tulipFauxPaint(vec3 c) {
  float l = inkLuma(c);
  vec3 sat = max(mix(vec3(l), c, 1.3), vec3(0.0));
  vec3 tint = mix(vec3(0.93, 0.98, 1.07), vec3(1.04, 1.0, 0.93), smoothstep(0.05, 0.5, l));
  return sat * tint / max(inkLuma(tint), 0.0001);
}

// Canvas slats turned over by the gust from the mill. x = painted face coverage, y = face shade,
// z = canvas edge coverage, w = shadow the turning slat casts on the real scene.
vec4 tulipSlats(vec3 rd, float tg, float p, float pixAng) {
  vec3 hd = normalize(TULIP_HUB - uTulipEye);
  float front = -0.05 + 1.85 * pow(clamp((p - 0.1) / 0.19, 0.0, 1.0), 1.6);
  float a = 0.0;
  float b = 0.0;
  float fp = 0.0;
  float side = 1.0;
  vec2 cid = vec2(0.0);
  vec3 cdir = rd;
  if (tg < 4000.0) {
    // ground: rows run along the real tulip rows (FIELD_A), 2.4 m wide, cut into 7.5 m lengths
    vec3 hp = uTulipEye + rd * tg;
    float fu = hp.x * TULIP_FC + hp.z * TULIP_FS;
    float fv = -hp.x * TULIP_FS + hp.z * TULIP_FC;
    float row = floor(fv / 2.4);
    float off = inkHash(vec2(row, 11.0)) * 7.5;
    float col = floor((fu + off) / 7.5);
    a = fract(fv / 2.4) - 0.5;
    b = fract((fu + off) / 7.5) - 0.5;
    float cu = (col + 0.5) * 7.5 - off;
    float cv = (row + 0.5) * 2.4;
    vec2 cxz = vec2(cu * TULIP_FC - cv * TULIP_FS, cu * TULIP_FS + cv * TULIP_FC);
    cdir = normalize(vec3(cxz.x, tulipGround(cxz) + 0.4, cxz.y) - uTulipEye);
    float ev = -uTulipEye.x * TULIP_FS + uTulipEye.z * TULIP_FC;
    side = ev >= cv ? 1.0 : -1.0;
    fp = tg * pixAng / max(-rd.y, 0.004) / 2.4;
    cid = vec2(row, col);
  } else {
    // sky: long strokes rising to the right, like the brushwork of the 1886 sky
    float az = atan(rd.x, -rd.z);
    float el = asin(clamp(rd.y, -1.0, 1.0));
    float cr = 0.85;
    float sr = 0.53;
    float su = az * cr + el * sr;
    float sv = -az * sr + el * cr;
    float row = floor(sv / 0.05);
    float off = inkHash(vec2(row, 23.0)) * 0.2;
    float col = floor((su + off) / 0.2);
    a = fract(sv / 0.05) - 0.5;
    b = fract((su + off) / 0.2) - 0.5;
    float cu = (col + 0.5) * 0.2 - off;
    float cv = (row + 0.5) * 0.05;
    float caz = cu * cr - cv * sr;
    float cel = cu * sr + cv * cr;
    cdir = vec3(sin(caz) * cos(cel), sin(cel), -cos(caz) * cos(cel));
    side = -1.0;
    fp = pixAng / 0.05;
    cid = vec2(row, col) + vec2(311.0, 173.0);
  }
  float jit = inkHash(cid * 0.731 + 4.3);
  float ang = acos(clamp(dot(cdir, hd), -1.0, 1.0));
  float local = clamp((front - ang) / 0.3 - jit * 0.55, 0.0, 1.0);
  float th = tulipEase(local) * 1.5707963;
  float ct = cos(th);
  float s2 = sin(2.0 * th);
  float fray = (tulipNoise(vec2(b * 7.0, jit * 40.0)) - 0.5) * 0.08 * sin(th);
  float e = 0.012 + fp * 0.7;
  // an unturned slat overlaps its neighbours by the AA width, so the canvas shows no seams before the gust
  float hw = (max(0.5 * ct + fray, 0.0) + e * ct) * (1.0 - step(0.999, local));
  float aa = abs(a);
  float face = (1.0 - smoothstep(hw - e, hw + e, aa)) * clamp(hw / e, 0.0, 1.0);
  float sa = a * side;
  float ew = 0.13 * s2;
  float edge = smoothstep(hw - e, hw + e, sa) * (1.0 - smoothstep(hw + ew - e, hw + ew + e, sa)) * step(0.02, s2);
  float sw = 0.34 * s2;
  float shadow = 0.24 * s2 * smoothstep(hw - e, hw + e, sa) * (1.0 - smoothstep(hw + sw - e * 3.0, hw + sw + e, sa));
  // far away the slats shrink below a pixel: fall back to a soft per-pixel turn of the same wave
  float far = smoothstep(0.28, 0.65, fp);
  if (far > 0.0) {
    float angP = acos(clamp(dot(rd, hd), -1.0, 1.0));
    float n = tulipNoise(rd.xz * 60.0 + rd.y * 17.0);
    float lp = clamp((front - angP) / 0.3 - n * 0.55, 0.0, 1.0);
    float faceS = 1.0 - smoothstep(0.25, 0.95, lp);
    face = mix(face, faceS, far);
    edge *= 1.0 - far;
    shadow *= 1.0 - far;
    ct = mix(ct, 1.0 - 0.4 * lp, far);
  }
  return vec4(face, 0.62 + 0.38 * ct, edge, shadow);
}

vec3 tulipBandColor(float k) {
  // the four bands of the 1886 field (sRGB): vermilion, chrome yellow, rose and white, crimson-violet
  vec3 c = k < 0.5 ? vec3(0.78, 0.2, 0.12) : (k < 1.5 ? vec3(0.88, 0.7, 0.22) : (k < 2.5 ? vec3(0.9, 0.62, 0.66) : vec3(0.6, 0.24, 0.4)));
  return c * c;
}

// One ribbon layer of the funnel at distance t along the ray. rgb = colour, a = coverage.
vec4 tulipRibbon(vec3 ro, vec3 rd, float t, float pixAng) {
  vec3 hp = ro + rd * t;
  vec2 q = hp.xz - TULIP_AXIS;
  float rad = max(length(q), 0.001);
  vec3 nc = vec3(q.x / rad, 0.0, q.y / rad);
  float phi = atan(q.y, q.x);
  float pitch = max(uTulipRib2.y, 0.5);
  float width = uTulipRib2.z;
  float spin = uTulipRib.z;
  // material coordinate: m turns around the axis (periodic), s = helix phase; four ribbons per pitch
  float m = (phi + spin) / 6.2831853;
  float s = hp.y / pitch - m;
  float sN = fract(s) * 4.0;
  float k = floor(sN);
  float circ = 6.2831853 * rad;
  float cosA = circ / sqrt(circ * circ + pitch * pitch);
  float perp = (fract(sN) - 0.5) * pitch * 0.25 * cosA;
  // twist about its own centre line: the visible width follows |cos(psi)|, a sliver stays when edge-on
  float psi = 12.5663706 * m + 1.7 * k + 0.6 * spin;
  float cpsi = cos(psi);
  float hw = 0.5 * width * (0.14 + 0.86 * abs(cpsi));
  float facing = abs(dot(rd, nc));
  float fpM = t * pixAng / max(facing, 0.25) + 0.015;
  float cover = 1.0 - smoothstep(hw - fpM, hw + fpM, abs(perp));
  // breaking into petals as the funnel opens
  float frag = uTulipRib2.w;
  float g = fract(m * 11.0 + k * 0.37);
  float len = 1.0 - 0.78 * frag;
  float xl = (g / len) * 2.0 - 1.0;
  float vn = perp / max(hw, 0.001);
  float shape = mix(abs(vn), length(vec2(xl, vn)), frag);
  float piece = smoothstep(0.0, 0.015, g) * (1.0 - smoothstep(len - 0.015, len, g));
  cover *= mix(1.0, piece * (1.0 - smoothstep(0.82, 1.0, shape)), smoothstep(0.0, 0.08, frag));
  // ribbons grow up from the field; frayed tips; fade when very close to the lens or very far away
  float top = uTulipRib2.x;
  float fr = tulipNoise(nc.xz * 3.0 + vec2(k * 5.1, spin * 0.2));
  float tipY = top - 2.5 * fr;
  cover *= 1.0 - smoothstep(tipY - 1.6, tipY, hp.y);
  cover *= smoothstep(0.15, 0.8, hp.y);
  cover *= smoothstep(1.2, 7.0, t) * (1.0 - smoothstep(170.0, 330.0, t));
  if (cover < 0.002) return vec4(0.0);
  // ribbon normal: the funnel normal turned by the twist about the ribbon (binormal ~ up)
  vec3 n = normalize(nc * cpsi + vec3(0.0, 1.0, 0.0) * sin(psi));
  float frontFace = dot(n, -rd) >= 0.0 ? 1.0 : 0.0;
  vec3 nf = n * (frontFace > 0.5 ? 1.0 : -1.0);
  vec3 band = tulipBandColor(k);
  float gain = uTulipArtInfo.z;
  // the painted face carries a strip of the painting's own field band; the back is the flower colour,
  // still with the brushwork of the strip (its luma relative to the band) so it never reads as flat plastic
  float by = k < 0.5 ? 0.13 : (k < 1.5 ? 0.335 : (k < 2.5 ? 0.375 : 0.235));
  float u = 0.3 + 0.66 * abs(fract(m + 0.21 * k + (frontFace > 0.5 ? 0.0 : 0.5)) * 2.0 - 1.0);
  vec3 art = textureLod(uTulipArt, vec2(u, clamp(by + perp / max(width, 0.1) * 0.05, 0.01, 0.99)), 1.5).rgb * gain;
  vec3 paintF = mix(band * gain * 1.05, art, uTulipArtInfo.y);
  float bl = max(inkLuma(band * gain), 0.0001);
  float rel = clamp(inkLuma(art) / bl, 0.6, 1.35);
  vec3 paintB = band * gain * 0.85 * mix(1.0, rel, 0.6 * uTulipArtInfo.y);
  vec3 col = frontFace > 0.5 ? paintF : paintB;
  float diff = max(dot(nf, TULIP_SUN), 0.0);
  float trans = max(dot(-nf, TULIP_SUN), 0.0);
  float light = 0.56 + 0.3 * diff + 0.14 * trans;
  light *= dot(nc, -rd) < 0.0 ? 0.82 : 1.0;
  float sheen = pow(max(dot(reflect(rd, nf), TULIP_SUN), 0.0), 20.0);
  light *= 1.0 + 0.05 * sheen;
  light *= 1.0 + 0.035 * sin(perp / max(width, 0.1) * 70.0 + k * 2.0);
  return vec4(col * light, cover);
}

// ---- the pencil world (what the turned slats reveal) and the colour the ribbons bring back

// displayed lightness of a linear HDR colour, close to the ACES output of the frame (0 black .. 1 white)
float tulipTone(vec3 c) {
  float x = clamp(inkLuma(c), 0.0, 64.0) * 0.98 / max(uTulipArtInfo.z, 0.05);
  float y = x * (2.51 * x + 0.03) / (x * (2.43 * x + 0.59) + 0.14);
  return sqrt(clamp(y, 0.0, 1.0));
}

// tooth of the paper, in screen space (the paper is the picture plane), 0..1
float tulipTooth(vec2 px) {
  return 0.6 * tulipNoiseP(px * 0.45) + 0.4 * tulipNoiseP(px * 1.3 + 17.0);
}

// One hatching layer, anchored in the world. c = anchor coordinates (metres on the ground, radians in the sky),
// nrm = unit normal of the strokes in that plane, fpn = anchor units per pixel across the strokes.
// The stroke spacing stays about 5.5 px at any distance: two octaves of the same strokes are blended,
// so strokes in between fade in as the camera comes closer (like a tonal art map), never a pop.
float tulipHatch(vec2 c, vec2 nrm, float fpn, float dark, float th, float seed) {
  float a = smoothstep(th, th + 0.3, dark);
  if (a < 0.001) return 0.0;
  float fp = max(fpn, 1.0e-6);
  float lv = clamp(log2(5.5 * fp), -24.0, 24.0);
  float n0 = floor(lv);
  float f = lv - n0;
  float s0 = exp2(n0);
  float x = dot(c, nrm);
  float y = dot(c, vec2(-nrm.y, nrm.x));
  // strokes come in patches, as a hand lays them; the darker the tone the more the patches close up
  // (each octave has its own patches, blended like the strokes, so nothing pops between octaves)
  float pe0 = 0.62 - 0.55 * dark;
  float pe1 = 0.8 - 0.4 * dark;
  float a0 = smoothstep(pe0, pe1, tulipNoiseP(vec2(x, y) / (s0 * 18.0) + seed * 0.37));
  float a1 = smoothstep(pe0, pe1, tulipNoiseP(vec2(x, y) / (s0 * 36.0) + seed * 0.37));
  float hw = mix(0.22, 0.85, smoothstep(th, th + 0.5, dark));
  float d0 = abs(fract(x / s0) - 0.5) * s0 / fp;
  float d1 = abs(fract(x / (2.0 * s0)) - 0.5) * 2.0 * s0 / fp;
  float l0 = 1.0 - smoothstep(hw - 0.6, hw + 0.6, d0);
  float l1 = 1.0 - smoothstep(hw - 0.6, hw + 0.6, d1);
  // pressure along each stroke: the lead lifts and bears down, now and then breaks
  float p0 = tulipNoiseP(vec2(y / (s0 * 7.0), x / s0 + seed));
  float p1 = tulipNoiseP(vec2(y / (s0 * 14.0), x / (2.0 * s0) + seed));
  float b0 = smoothstep(0.12, 0.4, p0);
  float b1 = smoothstep(0.12, 0.4, p1);
  return mix(l0 * (0.35 + 0.6 * p0) * b0 * a0, l1 * (0.35 + 0.6 * p1) * b1 * a1, f) * a;
}

// The pencil drawing of the live frame. rgb = drawing, a = graphite coverage (lines + hatching).
vec4 tulipSketch(vec3 live, vec2 uv, vec3 rd, float tg, float pixAng, vec2 res, float tooth) {
  vec2 o = 1.5 / res;
  float ta = tulipTone(texture2D(tDiffuse, clamp(uv + vec2(-o.x, o.y), vec2(0.0), vec2(1.0))).rgb);
  float tb = tulipTone(texture2D(tDiffuse, clamp(uv + vec2(o.x, o.y), vec2(0.0), vec2(1.0))).rgb);
  float tc = tulipTone(texture2D(tDiffuse, clamp(uv + vec2(-o.x, -o.y), vec2(0.0), vec2(1.0))).rgb);
  float td = tulipTone(texture2D(tDiffuse, clamp(uv + vec2(o.x, -o.y), vec2(0.0), vec2(1.0))).rgb);
  float t0 = tulipTone(live);
  float gx = (tb + td) - (ta + tc);
  float gy = (ta + tb) - (tc + td);
  float grad = sqrt(gx * gx + gy * gy);
  float v = (2.0 * t0 + ta + tb + tc + td) / 6.0;
  float dark = pow(clamp((0.96 - v) / 0.8, 0.0, 1.0), 0.85);
  // contour only where the tone breaks clearly (silhouettes, horizon, rows), not on fine texture
  float cont = smoothstep(0.14, 0.4, grad);
  cont *= cont * (0.62 + 0.38 * tulipNoiseP(uv * res * 0.07 + 5.0));
  float h1 = 0.0;
  float h2 = 0.0;
  float h3 = 0.0;
  if (tg < 1.0e5) {
    // ground: strokes along the tulip rows, across them, then diagonal; the footprint ellipse of the pixel
    // on the ground gives the scale across each stroke direction
    vec3 hp = uTulipEye + rd * tg;
    float fa = tg * pixAng;
    float fb = fa / max(-rd.y, 0.03);
    vec2 fw = rd.xz / max(length(rd.xz), 0.0001);
    vec2 sd = vec2(-fw.y, fw.x);
    vec2 n1 = vec2(-TULIP_FS, TULIP_FC);
    vec2 n2 = vec2(TULIP_FC, TULIP_FS);
    vec2 n3 = vec2(0.55254, 0.83348);
    h1 = tulipHatch(hp.xz, n1, length(vec2(fa * dot(n1, sd), fb * dot(n1, fw))), dark, 0.1, 0.0);
    h2 = tulipHatch(hp.xz, n2, length(vec2(fa * dot(n2, sd), fb * dot(n2, fw))), dark, 0.4, 31.0);
    h3 = tulipHatch(hp.xz, n3, length(vec2(fa * dot(n3, sd), fb * dot(n3, fw))), dark, 0.66, 67.0);
  } else {
    // sky: anchored to the view direction (azimuth measured from -x, so the seam is behind every shot)
    vec2 c = vec2(atan(-rd.z, -rd.x), asin(clamp(rd.y, -1.0, 1.0)));
    h1 = tulipHatch(c, vec2(0.86603, -0.5), pixAng, dark, 0.1, 0.0);
    h2 = tulipHatch(c, vec2(0.34202, 0.93969), pixAng, dark, 0.4, 31.0);
    h3 = tulipHatch(c, vec2(0.98481, 0.17365), pixAng, dark, 0.66, 67.0);
  }
  float hatch = 1.0 - (1.0 - h1) * (1.0 - h2) * (1.0 - h3);
  float cov = clamp(1.0 - (1.0 - cont * 0.85) * (1.0 - hatch * 0.82), 0.0, 1.0);
  float gain = uTulipArtInfo.z;
  vec3 paper = TULIP_PAPER * gain * (0.965 + 0.07 * tooth) * (1.0 - 0.3 * smoothstep(0.3, 1.0, dark));
  vec3 lead = TULIP_LEAD * gain;
  // graphite catches on the tooth of the paper
  vec3 col = mix(paper, lead, clamp(cov * (0.7 + 0.3 * tooth), 0.0, 0.92));
  return vec4(col, cov);
}

// Colour brought back by the ribbons at world point q (fp = metres per pixel there).
// x = wash of colour, y = pencil cleared (lags the wash by about four edge widths).
vec2 tulipInkAt(vec3 q, float fp, float kr) {
  vec2 d2 = q.xz - TULIP_AXIS;
  float dist = length(d2);
  vec2 nc = d2 / max(dist, 0.001);
  float rad = (uTulipInk.x + uTulipRib.y * max(q.y, 0.0)) * kr;
  // bleeding edge anchored in the world (angle round the mill and height), larger as the funnel opens,
  // with a finer streaky term like the dragged edge of a loaded brush
  float n = 0.55 * tulipNoise(nc * 2.4 + vec2(q.y * 0.11, 3.7)) + 0.3 * tulipNoise(nc * 6.5 + vec2(9.1, q.y * 0.27))
          + 0.15 * tulipNoise(nc * 19.0 + vec2(q.y * 0.9, 1.3));
  // the ribbons are the brush: the colour runs a little further out where a ribbon is passing
  float phi = atan(d2.y, d2.x);
  float hs = fract((q.y / max(uTulipRib2.y, 0.5) - (phi + uTulipRib.z) / 6.2831853) * 4.0);
  float scal = 1.0 - abs(hs - 0.5) * 2.0;
  float sd = rad - dist + (n - 0.5) * (1.6 + 0.08 * rad) + scal * scal * (0.8 + 0.02 * rad);
  float w = max(0.2 + 0.008 * rad, 1.5 * fp);
  float tip = uTulipInk.y - 2.2 * n;
  float g = uTulipInk.z * (1.0 - smoothstep(tip - 2.0, tip, q.y));
  // a fairly crisp wet edge, with a pale bloom of thinned pigment running a few widths further out
  float wet = max(smoothstep(-w, w, sd), 0.22 * smoothstep(-4.0 * w, -0.5 * w, sd));
  return vec2(wet, smoothstep(0.0, 4.0 * w, sd)) * g;
}

// The scene point of a pixel is where the ray meets the ground; the sky, the tower and the sails are taken
// where the ray crosses the upright plane through the mill axis that faces the camera, so whatever is seen
// inside the funnel counts as inside. Union of both.
vec2 tulipInk(vec3 rd, float tg, float pixAng) {
  vec2 ink = vec2(0.0);
  vec2 ce = uTulipEye.xz - TULIP_AXIS;
  float dc = max(length(ce), 0.001);
  float den = dot(rd.xz, ce / dc);
  float tpl = den < -0.0001 ? dc / -den : 1.0e7;
  if (tg < 1.0e5) ink = tulipInkAt(uTulipEye + rd * tg, tg * pixAng / max(-rd.y, 0.05), 1.0);
  // on the plane the funnel's outline lies a little wider than its radius (tangent seen from the eye): widen to it, capped
  float r0 = uTulipInk.x + uTulipRib.y * 10.0;
  float kr = clamp(dc / sqrt(max(dc * dc - r0 * r0, 0.0001)), 1.0, 1.25);
  if (tpl < tg && tpl < 1.0e5) ink = max(ink, tulipInkAt(uTulipEye + rd * tpl, tpl * pixAng, kr));
  return ink;
}

// soft highlight shoulder (hue kept, only ever darkens)
vec3 tulipShoulder(vec3 c, float k) {
  float mx = max(max(c.r, c.g), c.b);
  float over = max(mx - 0.72, 0.0);
  float mm = 0.72 + over / (1.0 + 2.4 * over);
  float ratio = mx > 0.72 ? mm / mx : 1.0;
  return c * mix(1.0, ratio, k);
}

vec3 arrivalTulip(vec3 live, vec2 uv, float p, float envelope) {
  if (p >= 0.999) return live;
  vec2 res = max(resolution, vec2(1.0));
  float aspect = res.x / res.y;
  float pixAng = 2.0 * length(uTulipUp) / res.y;
  vec3 rd = normalize(uTulipFwd + (uv.x * 2.0 - 1.0) * uTulipRight + (uv.y * 2.0 - 1.0) * uTulipUp);
  float tg = tulipGroundHit(uTulipEye, rd);
  float tooth = tulipTooth(uv * res);

  // 3b) where the ribbons have brought the colour back: x = wash, y = pencil cleared
  vec2 ink = vec2(0.0);
  if (uTulipInk.z > 0.001) ink = tulipInk(rd, tg, pixAng);
  if (uTulipInk.w > 0.001) {
    float fl = tulipEase(uTulipInk.w * 1.6 - 0.6 * tooth);
    ink = max(ink, vec2(fl));
  }
  // the wash granulates on the tooth of the paper along its edge
  float wash = clamp(ink.x + (tooth - 0.5) * 2.4 * ink.x * (1.0 - ink.x), 0.0, 1.0);
  vec3 color = live;

  // 4) the colour wave rushing through the lens: faint radial streaks at the frame edges (averages only),
  //    only where the colour is back (the drawing is not motion blurred)
  float rush = smoothstep(0.6, 0.65, p) * (1.0 - smoothstep(0.72, 0.78, p));
  if (rush > 0.001 && wash > 0.01) {
    vec2 dc = uv - vec2(0.5);
    float jit = tulipHash(floor(uv * res) + 7.0);
    vec3 acc = vec3(0.0);
    for (int i = 0; i < 6; i++) {
      float fi = float(i) + jit;
      acc += texture2D(tDiffuse, clamp(uv - dc * (0.003 + 0.005 * fi) * rush, vec2(0.0), vec2(1.0))).rgb;
    }
    float edge = smoothstep(0.25, 0.8, length(dc * vec2(aspect, 1.0)));
    color = mix(color, acc / 6.0, edge * rush * 0.8);
  }

  // 1) + 2) the painting, then its canvas slats turned over by the gust from the mill
  vec4 sl = vec4(0.0, 1.0, 0.0, 0.0);
  if (p < 0.3) sl = tulipSlats(rd, tg, p, pixAng);

  // the pencil world behind the canvas; the colour washes over it, the pencil lines stay a moment longer
  if (ink.y < 0.999 && sl.x < 0.999) {
    vec4 sk = tulipSketch(live, uv, rd, tg, pixAng, res, tooth);
    vec3 c = mix(sk.rgb, color, wash);
    color = mix(c, TULIP_LEAD * uTulipArtInfo.z, sk.w * wash * (1.0 - ink.y) * 0.75);
  }
  // pigment gathers at the drying edge of the wash (darkening only)
  color *= 1.0 - 0.13 * smoothstep(0.1, 0.55, wash) * (1.0 - ink.y);

  if (p < 0.3) {
    float field = 1.0 - smoothstep(0.38, 0.5, uv.y);
    float breeze = field * (0.45 + 0.55 * smoothstep(0.04, 0.11, p)) * (1.0 - smoothstep(0.18, 0.28, p));
    vec2 wob = vec2(0.0016 * sin(uv.y * 150.0 - uTime * 3.1 + uv.x * 9.0), 0.0011 * sin(uv.x * 38.0 + uv.y * 60.0 - uTime * 2.3)) * breeze;
    vec3 art = texture2D(uTulipArt, clamp(tulipArtUv(uv + wob, aspect), vec2(0.002), vec2(0.998))).rgb * uTulipArtInfo.z;
    art = mix(tulipFauxPaint(live), art, uTulipArtInfo.y);
    vec3 linen = vec3(0.3, 0.24, 0.16) * uTulipArtInfo.z * 0.8;
    vec3 c = color * (1.0 - sl.w);
    c = mix(c, linen * (0.55 + 0.45 * sl.y), sl.z);
    color = mix(c, art * sl.y, sl.x);
  }

  // 3) the ribbons of the tulip fields whirling round the mill, then flung open through the lens
  float rs = uTulipRib.w;
  if (rs > 0.001) {
    vec2 th = tulipFunnel(uTulipEye, rd, uTulipRib.x, uTulipRib.y);
    float occ = min(tg, tulipTowerHit(uTulipEye, rd));
    float top = uTulipRib2.x + 1.0;
    float y1 = uTulipEye.y + rd.y * th.y;
    if (th.y > 0.05 && th.y < occ && y1 < top) {
      vec4 r1 = tulipRibbon(uTulipEye, rd, th.y, pixAng);
      color = mix(color, r1.rgb, r1.a * rs * 0.9);
    }
    float y0 = uTulipEye.y + rd.y * th.x;
    if (th.x > 0.05 && th.x < occ && y0 < top) {
      vec4 r0 = tulipRibbon(uTulipEye, rd, th.x, pixAng);
      color = mix(color, r0.rgb, r0.a * rs);
    }
  }

  // highlight shoulder while the frame is painterly (canvas and ribbons), eased out before the hand-back
  float shoulder = 0.6 * smoothstep(0.0, 0.05, p) * (1.0 - smoothstep(0.7, 0.86, p));
  if (shoulder > 0.001) color = tulipShoulder(color, shoulder);

  // cinema letterbox: slides in after the transition, opens as the camera settles on the painter's view
  float bar = clamp((1.0 - aspect / 2.39) * 0.5, 0.0, 0.12) * smoothstep(0.1, 0.17, p) * (1.0 - smoothstep(0.8, 0.95, p));
  if (bar > 0.0005) {
    float ep = 1.5 / res.y;
    color *= smoothstep(bar - ep, bar + ep, uv.y) * smoothstep(bar - ep, bar + ep, 1.0 - uv.y);
  }

  // light vignette and fine 24 fps film grain (zero-mean), both following the envelope
  vec2 vq = (uv - 0.5) * vec2(aspect, 1.0);
  color *= max(1.0 - 0.2 * envelope * dot(vq, vq), 0.0);
  float frame = floor(mod(uTime * 24.0, 61.0));
  float grain = tulipHash(floor(uv * res) + frame * vec2(37.0, 11.0)) - 0.5;
  color *= 1.0 + grain * 0.03 * envelope;

  // hand back to the live frame, then guard against NaN / Inf (half-float buffer + bloom)
  color = mix(color, live, smoothstep(0.84, 1.0, p));
  float sumc = color.r + color.g + color.b;
  if (!(sumc >= 0.0 && sumc < 100000.0)) color = live;
  sumc = color.r + color.g + color.b;
  if (!(sumc >= 0.0 && sumc < 100000.0)) color = vec3(0.0);
  return clamp(color, vec3(0.0), vec3(64.0));
}
`,J2=Object.freeze(Object.defineProperty({__proto__:null,camera:lw,glsl:cw,profile:tw,reference:ew,ribbonState:Q2,timeline:aw,uniforms:Xc},Symbol.toStringTag,{value:"Module"})),uw={view:{position:[0,6.4,24],target:[9,4.2,-80],fov:50},waterY:0,sun:{az:.262,el0:-.045,el1:.168},quay:{x:-47,top:2.4},landing:{x0:-7,x1:7,z0:22,z1:38,top:1.3},ships:{x:-40.6,z:[-35,-80,-125]},sculler:[2,-8]},Du=25,Zc=.262,Bd=-.045,fw=.168,bl=e=>Math.min(1,Math.max(0,e)),m1=(e,t,o)=>{const n=bl((o-e)/(t-e));return n*n*(3-2*n)},pw=e=>Bd+(fw-Bd)*m1(.02,.92,e),U0=[{t:0,pos:[-6,2.7,3.5],tgt:[13.5,3.2,-78],fov:36,bank:0},{t:3.3,pos:[-5.3,3.1,6.8],tgt:[12.8,3.5,-79],fov:38,bank:0},{t:6.8,pos:[-4,3.8,10.8],tgt:[11.8,3.9,-80],fov:41,bank:0},{t:9.9,pos:[-2.6,4.4,14.4],tgt:[10.8,4.1,-80],fov:44,bank:0},{t:12,pos:[-1.9,4.6,15.9],tgt:[10.4,4.1,-80],fov:45,bank:0},{t:13.1,pos:[-1.5,4.6,15.6],tgt:[10.6,4,-80],fov:45.5,bank:0},{t:14.5,pos:[1.5,4,10],tgt:[14,3.2,-82],fov:47,bank:.01},{t:15.5,pos:[5.5,3,1.5],tgt:[20,2.6,-90],fov:49,bank:.03},{t:16.5,pos:[9,2.3,-9],tgt:[26,2.4,-100],fov:51,bank:.05},{t:17.5,pos:[12.4,2,-21],tgt:[32,3,-110],fov:52,bank:.03},{t:18.4,pos:[14.3,2.2,-28.5],tgt:[35,4.2,-117],fov:50,bank:0},{t:19.3,pos:[15,2.6,-31.5],tgt:[35.5,5.4,-119],fov:47,bank:0},{t:20.6,pos:[11.5,4.8,-19.5],tgt:[26,5,-110],fov:46,bank:-.03},{t:22,pos:[5,6.3,0],tgt:[15,4.6,-94],fov:47.5,bank:-.01},{t:23.3,pos:[1.3,6.45,15.5],tgt:[10,4.3,-84],fov:49.5,bank:0}],dw=Du,ev={name:"滴墨成画 · 勾勒融港",duration:Du,positions:U0.map(e=>e.pos),targets:U0.map(e=>e.tgt),fovs:U0.map(e=>e.fov),roll:.05};function ac(e,t,o=!1){const n=e.length,a=[],i=[],s=new Array(n).fill(0);for(let r=0;r<n-1;r++)a[r]=e[r+1]-e[r],i[r]=(t[r+1]-t[r])/a[r];for(let r=1;r<n-1;r++)if(i[r-1]*i[r]<=0)s[r]=0;else{const l=2*a[r]+a[r-1],u=a[r]+2*a[r-1];s[r]=(l+u)/(l/i[r-1]+u/i[r])}return s[0]=i[0],s[n-1]=0,i[0]*s[0]<0&&(s[0]=0),o&&n>2&&(s[n-2]=3*i[n-2]),r=>{if(r<=e[0])return t[0];if(r>=e[n-1])return t[n-1];let l=0;for(;l<n-2&&r>e[l+1];)l++;const u=(r-e[l])/a[l],c=u*u,f=c*u;return(2*f-3*c+1)*t[l]+(f-2*c+u)*a[l]*s[l]+(-2*f+3*c)*t[l+1]+(f-c)*a[l]*s[l+1]}}const g0=2048,hw=3,Hd=new WeakMap;function mw(e,t,o){const n=e.length-1,a=new Float64Array(e.length),i=[];for(let s=-t;s<=t;s++)i.push(Math.exp(-.5*(s/o)**2));for(let s=0;s<=n;s++){let r=0,l=0;for(let c=-t;c<=t;c++){const f=s+c;f<0||f>n||(r+=e[f]*i[c+t],l+=i[c+t])}const u=m1(0,1,Math.min(s,n-s)/t);a[s]=e[s]+(r/l-e[s])*u}return a}function tv(e){const t=[...e.position,...e.target,e.fov].join(",");let o=Hd.get(e);if(o&&o.key===t)return o;const n=[...U0.map(A=>A.pos),e.position],a=[...U0.map(A=>A.tgt),e.target],i=n.length,s=ra(n),r=ra(a);s.arcLengthDivisions=(i-1)*240;const l=s.getLengths(s.arcLengthDivisions),u=l[l.length-1],c=n.map((A,y)=>l[y*240]/u);c[0]=0,c[i-1]=1,r.arcLengthDivisions=(i-1)*240;const f=r.getLengths(r.arcLengthDivisions),h=f[f.length-1],m=a.map((A,y)=>f[y*240]/h);m[0]=0,m[i-1]=1;const d=ac(c,m),p=[[],[],[],[],[],[]],v=new F;for(let A=0;A<=g0;A++){const y=A/g0;s.getPointAt(y,v),p[0].push(v.x),p[1].push(v.y),p[2].push(v.z),r.getPointAt(bl(d(y)),v),p[3].push(v.x),p[4].push(v.y),p[5].push(v.z)}const g=hw/(u/g0),x=Math.ceil(g*3),b=p.map(A=>mw(A,x,g));for(let A=0;A<3;A++)b[A][g0]=e.position[A],b[A+3][g0]=e.target[A];return o={key:t,sig:c,total:u,track:b,fov:ac(c,[...U0.map(A=>A.fov),e.fov]),bank:ac(c,[...U0.map(A=>A.bank),0])},o.warp=ac(U0.map(A=>A.t/dw).concat(1),c,!0),Hd.set(e,o),o}const ov=(e,t)=>bl(e.warp(bl(t)))*g0;function jd(e,t,o,n){const a=Math.min(g0-1,Math.max(0,Math.floor(t))),i=Math.min(1,Math.max(0,t-a)),s=e.track;return n.set(s[o][a]+(s[o][a+1]-s[o][a])*i,s[o+1][a]+(s[o+1][a+1]-s[o+1][a])*i,s[o+2][a]+(s[o+2][a+1]-s[o+2][a])*i)}function vw(e){const t=tv(e);return{length:t.total,keyTimes:t.sig.map(o=>{let n=0,a=1;for(let i=0;i<48;i++){const s=(n+a)/2;ov(t,s)/g0<o?n=s:a=s}return n*ev.duration})}}const R0=(e,t,o)=>new F(e,t,o),Ri={uImpArt:{value:null},uImpArtInfo:{value:new Yo(0,1280/1019,.98,0)},uImpCamPos:{value:R0(0,6.4,24)},uImpCamF:{value:R0(0,0,-1)},uImpCamR:{value:R0(.83,0,0)},uImpCamU:{value:R0(0,.466,0)},uImpViewPos:{value:R0(0,6.4,24)},uImpViewF:{value:R0(0,0,-1)},uImpViewR:{value:R0(.6,0,0)},uImpViewU:{value:R0(0,1.07,0)},uImpDrops:{value:Array.from({length:16},()=>new Yo(-10,-10,0,2))},uImpSun:{value:new Yo(-10,-10,-10,-10)}};let Kd=0;function gw(){if(!Kd&&(Kd=1,!(typeof document>"u"||typeof window>"u")))try{new li().load("./paintings/impression-sunrise.jpg",t=>{t.colorSpace=Na,t.generateMipmaps=!1,t.minFilter=Z1,t.magFilter=Z1,t.wrapS=t.wrapT=$5,t.needsUpdate=!0;const o=t.image,n=o&&(o.naturalWidth||o.width),a=o&&(o.naturalHeight||o.height);n>0&&a>0&&(Ri.uImpArtInfo.value.y=n/a),Ri.uImpArt.value=t,Ri.uImpArtInfo.value.x=1},void 0,()=>{Ri.uImpArtInfo.value.x=0})}catch{Ri.uImpArtInfo.value.x=0}}const yw=[2,.6,-7.8],io=e=>e/Du,Yd=[{p:io(2.3),sun:!0,r:.075},{p:io(3),boat:!0,r:2.5},{p:io(3.6),at:[9,0,-42],r:8},{p:io(4.1),at:[-37,16,-90],r:13},{p:io(4.55),at:[96,13,-166],r:26},{p:io(5.05),at:[-12.2,.8,-21.4],r:3.4},{p:io(5.4),dir:[-.32,.13],r:.13},{p:io(5.75),at:[-40.6,14,-125],r:15},{p:io(6.15),at:[27,.8,-96],r:6},{p:io(6.5),at:[31,.5,-60],r:5},{p:io(6.85),dir:[.62,.2],r:.14},{p:io(7.2),at:[-9,0,-4],r:2.6},{p:io(7.55),at:[-28,.8,-50],r:4.5},{p:io(7.9),dir:[.1,.3],r:.16},{p:io(8.3),at:[12,0,-16],r:5},{p:io(8.65),at:[0,0,-130],r:20}],Xd=.076;function xw(e,t){const o=1-m1(.12,1,e),n=9*o*o;return t.set(2-Math.cos(Xd)*n,1,-7.83+Math.sin(Xd)*n)}const W0=new F,Ai=new F,Cp=new F,ic=new F,Gn=new F,_0=new F,ys=new F,Zd=new F,bw=new F(0,1,0),Dr=(e,t)=>Number.isFinite(e)?e:t;function Ef(e,t,o){return o.set(Math.sin(e)*Math.cos(t),Math.sin(t),-Math.cos(e)*Math.cos(t))}function Nf(e,t,o,n,a){ic.subVectors(n,e);const i=ic.dot(W0);return i>.3?(a[0]=.5+.5*ic.dot(Ai)/(i*t),a[1]=.5+.5*ic.dot(Cp)/(i*o),a[2]=i,a):(a[0]=-10,a[1]=-10,a[2]=0,a)}const Ga=[0,0,0];function Qd(e,t,o,n,a){const i=Ri,s=e.position;W0.subVectors(t,s),W0.lengthSq()<1e-10&&W0.set(0,0,-1),W0.normalize(),Ai.crossVectors(W0,e.up),Ai.lengthSq()<1e-10&&Ai.set(1,0,0),Ai.normalize(),Cp.crossVectors(Ai,W0);const r=Number.isFinite(e.aspect)&&e.aspect>0?e.aspect:16/9,l=Math.tan(Ye.degToRad(Dr(e.fov,50))*.5),u=l*r;i.uImpCamPos.value.copy(s),i.uImpCamF.value.copy(W0),i.uImpCamR.value.copy(Ai).multiplyScalar(u),i.uImpCamU.value.copy(Cp).multiplyScalar(l),_0.fromArray(o.target).sub(Gn.fromArray(o.position)),_0.lengthSq()<1e-10&&_0.set(0,0,-1),_0.normalize(),ys.crossVectors(_0,bw),ys.lengthSq()<1e-10&&ys.set(1,0,0),ys.normalize(),Zd.crossVectors(ys,_0);const c=Math.tan(Ye.degToRad(Dr(qt(o.fov,e),50))*.5),f=c*r,h=i.uImpArtInfo.value.y>0?i.uImpArtInfo.value.y:1280/1019,m=Math.min(1,r/h),d=Math.min(1,h/r);i.uImpViewPos.value.fromArray(o.position),i.uImpViewF.value.copy(_0),i.uImpViewR.value.copy(ys).multiplyScalar(.5*m/f),i.uImpViewU.value.copy(Zd).multiplyScalar(.5*d/c);const p=Dr(o.exposure,.82);i.uImpArtInfo.value.z=.8/Math.min(2,Math.max(.3,p));const v=pw(n);for(let x=0;x<Yd.length;x++){const b=Yd[x],A=i.uImpDrops.value[x];let y=b.r;b.sun||b.dir?(b.sun?Ef(Zc,Math.max(v,.008),Gn):Ef(b.dir[0],b.dir[1],Gn),Gn.multiplyScalar(1500).add(s),Nf(s,u,l,Gn,Ga)):(b.boat?xw(n,Gn):Gn.fromArray(b.at),Nf(s,u,l,Gn,Ga),y=Ga[2]>0?b.r/(Ga[2]*l)*.5:0),A.set(Ga[0],Ga[1],Ga[2]>0?Math.min(.5,Math.max(.015,y)):0,b.p)}Ef(Zc,v,Gn).multiplyScalar(1500).add(s),Nf(s,u,l,Gn,Ga),i.uImpSun.value.x=Ga[0],i.uImpSun.value.y=Ga[1],Gn.fromArray(yw).sub(i.uImpViewPos.value);const g=Math.max(Gn.dot(_0),.5);i.uImpSun.value.z=Math.min(1,Math.max(0,Dr(.5+Gn.dot(i.uImpViewR.value)/g,.45))),i.uImpSun.value.w=Math.min(1,Math.max(0,Dr(.5+Gn.dot(i.uImpViewU.value)/g,.3)))}const Jd=new F;function ww(e,t,o,n,a){gw();const i=bl(Number.isFinite(n)?n:1),s=tv(o);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix(),Qd(e,t,o,i);return}const r=ov(s,i),l=r/g0;jd(s,r,0,e.position),jd(s,r,3,t);const u=(1-i)*(1-i);Jd.set(Math.sin(i*10.7+.6)*.03,Math.sin(i*7.9+1.7)*.02,Math.cos(i*9.3+.2)*.03).multiplyScalar(u),e.position.add(Jd),e.fov=qt(s.fov(l),e),S0(e,t,s.bank(l)),e.updateProjectionMatrix(),Qd(e,t,o,i)}const zt=e=>{const t=(+e).toFixed(5);return t.indexOf(".")>=0?t:t+".0"},ct={DUR:zt(Du),BC_END:zt(io(12.25)),GROW0:zt(io(8.5)),GROW1:zt(io(12)),FILL_I:zt(io(9.75)),FILL_C:zt(io(10.5)),SK0:zt(12.6),SKW:zt(3.3),PEN0:zt(.42),PEN1:zt(.36),ORD_R:zt(1.25),W_V:zt(.04),L_V:zt(.26),W_H:zt(.05),L_H:zt(.45),LINE_LO:zt(.2),LINE_HI:zt(.6),DLY_NEAR:zt(.1),DLY_FAR:zt(.8),SIDE:zt(.9),FADE:zt(.5),BRIS:zt(.45),HOLD0:zt(.9),HOLD1:zt(2),WA0:zt(14.9),WAS:zt(1.8),WAF:zt(1.1),FL0:zt(io(17.2)),FL1:zt(io(17.9)),LF0:zt(io(17.8)),LF1:zt(io(18.6)),SK_END:zt(io(18.7)),INK:"vec3(0.1, 0.115, 0.16)",DAB0:zt(io(19.4)),DABS:zt(io(1.7)),SIN_AZ:zt(Math.sin(Zc)),COS_AZ:zt(Math.cos(Zc))},Mw=`
// ---- Impression, Sunrise (Le Havre, 1872): arrival look "ink drops become the painting, the harbour's own
// lines are sketched over it in ink and it melts into the harbour". Globals from the pass: tDiffuse, resolution, amount, uEntrance, uTime,
// inkHash(vec2), inkLuma(vec3). The uImp* uniforms are declared here and written by camera() every frame.
// Every top-level helper carries the impression prefix. Nothing here adds light above the frame itself: the fog
// paper is capped by the frame's own mean luma (and 0.3), ink only darkens, the painting is shown a little below the
// transition's gain, the strokes on the water take the luma of the water under them, the ink lines and the shoulder only darken.
uniform sampler2D uImpArt;
uniform vec4 uImpArtInfo;
uniform vec3 uImpCamPos;
uniform vec3 uImpCamF;
uniform vec3 uImpCamR;
uniform vec3 uImpCamU;
uniform vec3 uImpViewPos;
uniform vec3 uImpViewF;
uniform vec3 uImpViewR;
uniform vec3 uImpViewU;
uniform vec4 uImpDrops[16];
uniform vec4 uImpSun;

// sine-free hash, well distributed for lattice and pixel coordinates in float32
float impressionHash(vec2 q) {
  vec3 p3 = fract(vec3(q.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

// value noise, 0..1
float impressionNoise(vec2 x) {
  vec2 i = floor(x);
  vec2 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float a = impressionHash(i);
  float b = impressionHash(i + vec2(1.0, 0.0));
  float c = impressionHash(i + vec2(0.0, 1.0));
  float d = impressionHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// three octaves, normalised to 0..1
float impressionFbm(vec2 x) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * impressionNoise(x);
    x = x * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v / 0.875;
}

// world-space view ray of this pixel (camera basis written by camera(), right / up pre-scaled by tan of the half fov)
vec3 impressionRay(vec2 uv) {
  vec2 n = uv * 2.0 - 1.0;
  return normalize(uImpCamF + n.x * uImpCamR + n.y * uImpCamU);
}

// The painting as Monet saw it, projected from the painter's eye (view) onto a proxy of the world: the water plane
// y = 0, or a far shell 900 m out. Seen from view it is exact (cover-fitted like the transition); as the camera
// moves, the painted boats and the light path stay on the real water. Outside the painter's frame it is mirrored.
vec2 impressionArtUv(vec2 uv) {
  vec3 dir = impressionRay(uv);
  float t = 900.0;
  if (dir.y < -0.0005) t = min(t, max(uImpCamPos.y, 0.05) / -dir.y);
  vec3 d = uImpCamPos + dir * t - uImpViewPos;
  float z = max(dot(d, uImpViewF), 0.5);
  vec2 a = vec2(0.5) + vec2(dot(d, uImpViewR), dot(d, uImpViewU)) / z;
  a = vec2(1.0) - abs(vec2(1.0) - mod(a, vec2(2.0)));
  return clamp(a, vec2(0.002), vec2(0.998));
}

// stand-in while the painting is still loading: the live frame with Monet's cobalt shadows and apricot lights
// (tint normalised to unit luma: hue only)
vec3 impressionGrade(vec3 c) {
  float l = inkLuma(c);
  vec3 tint = mix(vec3(0.86, 1.0, 1.1), vec3(1.1, 0.98, 0.9), smoothstep(0.05, 0.5, l));
  tint /= inkLuma(tint);
  return max(mix(vec3(l), c, 1.12), vec3(0.0)) * tint;
}

vec3 impressionArt(vec2 uv) {
  if (uImpArtInfo.x < 0.5) return impressionGrade(texture2D(tDiffuse, clamp(uv, vec2(0.001), vec2(0.999))).rgb);
  return texture2D(uImpArt, impressionArtUv(uv)).rgb * uImpArtInfo.z;
}

// mean colour of the frame from five fixed taps (identical for every pixel); each tap is clamped so the sun disc
// cannot lift it
vec3 impressionKey() {
  vec3 k = min(texture2D(tDiffuse, vec2(0.5, 0.62)).rgb, vec3(0.8));
  k += min(texture2D(tDiffuse, vec2(0.22, 0.42)).rgb, vec3(0.8));
  k += min(texture2D(tDiffuse, vec2(0.78, 0.42)).rgb, vec3(0.8));
  k += min(texture2D(tDiffuse, vec2(0.3, 0.8)).rgb, vec3(0.8));
  k += min(texture2D(tDiffuse, vec2(0.7, 0.8)).rgb, vec3(0.8));
  return k * 0.2;
}

// the fog paper: blue-grey mist at most as bright as the frame's own mean (and never above 0.3), darker toward the
// water, slowly drifting; the harbour shows through only as a faint ghost
vec3 impressionPaper(vec2 uv, vec3 live, float kl, float aspect) {
  vec3 fog = vec3(0.8, 0.93, 1.1);
  fog /= inkLuma(fog);
  float n = impressionFbm(vec2(uv.x * aspect * 1.7 + uTime * 0.015, uv.y * 3.6 + 2.0));
  float l = min(kl, 0.3) * mix(0.72, 1.04, smoothstep(0.05, 0.85, uv.y)) * (0.86 + 0.28 * n);
  vec3 ghost = min(live, vec3(l * 1.5));
  return mix(fog * l, ghost, 0.12);
}

// minimalist ink of the live frame: three soft washes from the luma relative to the frame mean, plus a dry-brush
// line where the luma turns (masts, yards, rigging, hulls). 0 = bare paper, 1 = full ink.
float impressionInkDensity(vec2 uv, vec3 live, float kl, vec2 o) {
  float lx1 = inkLuma(texture2D(tDiffuse, uv + vec2(o.x, 0.0)).rgb);
  float lx0 = inkLuma(texture2D(tDiffuse, uv - vec2(o.x, 0.0)).rgb);
  float ly1 = inkLuma(texture2D(tDiffuse, uv + vec2(0.0, o.y)).rgb);
  float ly0 = inkLuma(texture2D(tDiffuse, uv - vec2(0.0, o.y)).rgb);
  float g = length(vec2(lx1 - lx0, ly1 - ly0)) / (kl + 0.01);
  float line = smoothstep(0.05, 0.25, g);
  float dens = 1.0 - clamp(inkLuma(live) / (kl * 0.95 + 0.002), 0.0, 1.0);
  float wash = 0.22 * smoothstep(0.32, 0.48, dens) + 0.3 * smoothstep(0.58, 0.7, dens) + 0.36 * smoothstep(0.8, 0.9, dens);
  return clamp(wash + line * 0.75, 0.0, 1.0);
}

// One ink drop d = (screen uv, radius in screen heights, landing p), pinned to the world by camera(). q is the pixel
// in aspect-corrected screen units. Accumulates: ink cover, colour cover (the painting wicking in), the wet tide line
// at the colour front, the splash ripple, and the vermilion share (drop 0 is the sun).
void impressionDrop(vec2 q, vec4 d, float idx, float p, float grow, float aspect, inout float ink, inout float blot, inout float colr, inout float rim, inout float rip, inout float verm) {
  float age = (p - d.w) * ${ct.DUR};
  float R = d.z;
  if (age < -0.3 || R <= 0.0) return;
  vec2 v = q - vec2(d.x * aspect, d.y);
  float dist = length(v);
  if (dist > R * 2.9 * grow + 0.02) return;
  // the bead about to fall
  if (age < 0.0) {
    float k = smoothstep(-0.3, 0.0, age);
    float rbd = R * (0.04 + 0.09 * k);
    float bead0 = (1.0 - smoothstep(rbd * 0.75, rbd, dist)) * k;
    ink = max(ink, bead0);
    blot = max(blot, bead0);
    if (idx < 0.5) verm = max(verm, bead0);
    return;
  }
  vec2 nv = dist > 0.00001 ? v / dist : vec2(1.0, 0.0);
  float burst = 1.0 - exp(-age * 8.0);
  float rb = R * (0.16 + 0.84 * burst) * (1.0 + 0.1 * min(age, 6.0)) * grow;
  float Rg = R * grow;
  float m = 1.0;
  if (dist > rb * 0.55) {
    // crown: sharp spikes thrown out at the impact, rounding off as the ink soaks into the paper
    float s1 = impressionNoise(nv * 2.6 + vec2(idx * 7.13, idx * 3.71));
    float s2 = impressionNoise(nv * 7.0 + vec2(idx * 1.93, 5.0));
    float s1q = s1 * s1;
    float s2q = s2 * s2 * s2;
    float spike = max(s1q * s1q * 1.5, s2q * s2q * 2.2);
    float spikeK = 0.5 * exp(-age * 0.8) + 0.1;
    float wob = impressionFbm(v / Rg * 2.4 + vec2(idx * 5.3, 1.7)) - 0.5;
    float edgeR = rb * (0.9 + 0.32 * wob + spikeK * spike);
    float feather = Rg * (0.012 + 0.05 * min(age, 3.0) / 3.0);
    m = 1.0 - smoothstep(edgeR - feather, edgeR + feather, dist);
    // satellite droplets flung around the crown
    float ang = atan(nv.y, nv.x);
    float cell = floor((ang / 6.2831853 + 0.5) * 13.0);
    float hs = impressionHash(vec2(cell, idx * 1.37 + 11.0));
    float hr = impressionHash(vec2(cell + 31.0, idx + 0.5));
    float ca = ((cell + 0.25 + 0.5 * hs) / 13.0 - 0.5) * 6.2831853;
    vec2 sc = vec2(cos(ca), sin(ca)) * rb * (1.18 + 0.85 * hr);
    float sr = Rg * (0.02 + 0.04 * hs) * (0.4 + 0.6 * burst);
    if (hs > 0.35) m = max(m, 1.0 - smoothstep(sr * 0.7, sr, length(v - sc)));
    // ink running down the wet paper from the lower rim
    float cw = Rg * 0.11;
    float colm = floor(v.x / cw);
    float hd = impressionHash(vec2(colm + 7.0, idx * 2.3 + 1.0));
    if (hd > 0.6 && v.y < 0.0) {
      float xc = (colm + 0.3 + 0.4 * impressionHash(vec2(colm, idx + 5.0))) * cw;
      float er = edgeR * edgeR * 0.75 - xc * xc;
      if (er > 0.0) {
        float yb = -sqrt(er);
        float runLen = Rg * (0.2 + 3.0 * (hd - 0.6)) * smoothstep(0.3, 4.5, age);
        float tt = (yb - v.y) / max(runLen, 0.0001);
        float w = cw * 0.15 * (1.0 - 0.4 * clamp(tt, 0.0, 1.0));
        float run = (tt > 0.0 && tt < 1.0) ? 1.0 - smoothstep(w * 0.6, w, abs(v.x - xc)) : 0.0;
        float bead = 1.0 - smoothstep(w * 1.2, w * 1.55, length(v - vec2(xc, yb - runLen)));
        m = max(m, max(run, bead * step(0.002, runLen)));
      }
    }
  }
  // the splash ring running out over the wet paper
  if (age < 0.9) {
    float rr = Rg * (0.25 + age * 2.6);
    float x = (dist - rr) / (R * 0.05 + 0.004);
    rip += sin(x * 2.2) * exp(-x * x * 0.35) * (1.0 - age / 0.9);
  }
  ink = max(ink, m);
  // the drop's own ink: a dark blot at the impact that thins out as it blooms (the drawing shows through),
  // and a darker dried edge where the stain stops
  blot = max(blot, m * (0.12 + 0.8 * exp(-age * 0.7)));
  blot = max(blot, m * (1.0 - m) * 2.8 * (0.35 + 0.65 * exp(-age * 0.25)));
  if (idx < 0.5) verm = max(verm, m);
  // some 3 s after the drop, the painting's colour wicks out from its heart and fills the stain, with a darker
  // tide line at the wet front
  float cAge = age - 3.0;
  if (cAge > 0.0) {
    float cg = smoothstep(0.0, 3.0, cAge);
    float cc = 1.0;
    if (dist > rb * cg * 0.7) {
      float cn = impressionFbm(v / Rg * 3.1 + vec2(idx * 2.9, 8.0)) - 0.5;
      float rc = rb * cg * (1.0 + 0.45 * cn);
      float cf = Rg * 0.03;
      cc = 1.0 - smoothstep(rc - cf, rc + cf * 0.4, dist);
      float e = (dist - rc) / cf;
      rim = max(rim, exp(-e * e) * (1.0 - smoothstep(0.75, 1.0, cg)) * m / grow);
    }
    colr = max(colr, min(cc, m));
  }
}

// The painting at a given art uv (the graded live frame while the painting is still loading)
vec3 impressionArtAt(vec2 uv, vec2 a) {
  if (uImpArtInfo.x < 0.5) return impressionGrade(texture2D(tDiffuse, clamp(uv, vec2(0.001), vec2(0.999))).rgb);
  return texture2D(uImpArt, clamp(a, vec2(0.002), vec2(0.998))).rgb * uImpArtInfo.z;
}

// One family of pen strokes laid on the painted canvas (art coords, aspect corrected, so they stay on the world).
// xy.x runs across the strokes, xy.y along them. The lanes meander a little; each lane is cut into strokes of
// length L with their own start, and the pen runs along each stroke in a fraction of a second. Strokes start at the
// seed and spread outward (ew stretches the order ellipse). flip > 0.5 lets half of the strokes run backward.
// Returns x = time the pen passes this point (s), y = 0 at the middle .. 1 at the edge of the stroke,
// z = 0..1 along the stroke, w = stroke id.
vec4 impressionLane(vec2 xy, float W, float L, float fam, vec2 seed, vec2 ew, float flip) {
  float wob = impressionNoise(vec2(xy.y * 1.7 + fam * 5.0, xy.x * 0.9)) - 0.5;
  float x = xy.x / W + 0.9 * wob;
  float li = floor(x);
  float fx = x - li;
  float off = impressionHash(vec2(li, fam + 2.0));
  float y = xy.y / L + off;
  float si = floor(y);
  float fy = y - si;
  float h = impressionHash(vec2(li * 1.37 + si * 7.11, fam + 3.0));
  float h2 = impressionHash(vec2(si * 0.91 + 4.0, li * 0.53 + fam));
  vec2 cen = vec2((li + 0.5) * W, (si + 0.5 - off) * L) - seed;
  float ord = clamp(length(cen * ew) / ${ct.ORD_R}, 0.0, 1.0);
  ord *= ord;
  float ts = ${ct.SK0} + ${ct.SKW} * (0.7 * ord + 0.3 * h);
  float dur = ${ct.PEN0} + ${ct.PEN1} * h2;
  float s = (flip > 0.5 && h2 > 0.5) ? 1.0 - fy : fy;
  // the body of the brush: a little off the lane centre, full in the middle, pointed at both ends
  float prof = pow(max(sin(3.14159265 * fy), 0.0), 0.7);
  float acr = abs(fx - 0.5 - 0.18 * (h2 - 0.5)) * 2.0 / (0.3 + 0.7 * prof);
  return vec4(ts + s * dur, acr, s, h);
}

// How far the paint has melted under one family of strokes at time tsec (s). It opens right behind the pen next
// to the drawn lines (nearL = 1) and later away from them, from the middle of the brush out to its dry, bristled
// sides, so every stroke opens like a leaf of wet paint.
float impressionMeltOf(vec4 s, float tsec, float nearL, float n, float bristle) {
  float sy = min(s.y, 1.6);
  float tm = s.x + mix(${ct.DLY_FAR}, ${ct.DLY_NEAR}, nearL) * (0.75 + 0.5 * n) + ${ct.SIDE} * sy * sy;
  return smoothstep(tm, tm + ${ct.FADE}, tsec + ${ct.BRIS} * (bristle - 0.5));
}

// The sketch that melts the painting into the harbour. The harbour's own lines come from the live frame (fine
// diagonal taps for the contour, a wider cross for the shape around it): 8 taps of the live frame and 1 of the
// painting per pixel. Returns rgb = picture, a = how much of the painting has melted.
vec4 impressionSketch(vec3 live, vec2 uv, float p, float px, vec2 res) {
  float tsec = p * ${ct.DUR};
  vec2 a = impressionArtUv(uv);
  float ar = uImpArtInfo.y > 0.0 ? uImpArtInfo.y : 1.256;
  vec2 A = vec2(a.x * ar, a.y);
  vec2 O = vec2(uImpSun.z * ar, uImpSun.w);
  // the strokes are laid by hand: the canvas is bent a little, the two families lean a few degrees
  vec2 Wc = A + 0.12 * vec2(impressionNoise(A * 2.3 + vec2(11.0, 1.0)), impressionNoise(A * 2.3 + vec2(3.0, 17.0)))
              + 0.08 * vec2(impressionNoise(A * 1.6 + vec2(5.0, 9.0)), impressionNoise(A * 1.6 + vec2(21.0, 2.0))) - 0.1;
  mat2 rotV = mat2(0.99755, 0.06994, -0.06994, 0.99755);
  mat2 rotH = mat2(0.99875, -0.04998, 0.04998, 0.99875);
  vec2 cV = rotV * Wc;
  vec2 cH = (rotH * Wc).yx;
  vec2 oV = rotV * O;
  vec2 oH = (rotH * O).yx;
  vec2 o1 = vec2(1.25 * px) / res;
  vec2 o2 = vec2(5.0 * px) / res;
  float la = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(-o1.x, o1.y), vec2(0.0), vec2(1.0))).rgb);
  float lb = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(o1.x, o1.y), vec2(0.0), vec2(1.0))).rgb);
  float lc = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(-o1.x, -o1.y), vec2(0.0), vec2(1.0))).rgb);
  float ld = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(o1.x, -o1.y), vec2(0.0), vec2(1.0))).rgb);
  float e0 = inkLuma(texture2D(tDiffuse, clamp(uv - vec2(o2.x, 0.0), vec2(0.0), vec2(1.0))).rgb);
  float e1 = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(o2.x, 0.0), vec2(0.0), vec2(1.0))).rgb);
  float e2 = inkLuma(texture2D(tDiffuse, clamp(uv - vec2(0.0, o2.y), vec2(0.0), vec2(1.0))).rgb);
  float e3 = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(0.0, o2.y), vec2(0.0), vec2(1.0))).rgb);
  float inv = 1.0 / (clamp((la + lb + lc + ld) * 0.25, 0.0, 4.0) + 0.035);
  float gx = clamp(((lb + ld) - (la + lc)) * inv, -8.0, 8.0);
  float gy = clamp(((la + lb) - (lc + ld)) * inv, -8.0, 8.0);
  float g1 = sqrt(gx * gx + gy * gy);
  float g2 = min(length(vec2(e1 - e0, e3 - e2)) * inv, 8.0);
  float nearL = smoothstep(0.12, 0.5, max(g1 * 0.8, g2));
  float wV = smoothstep(0.3, 0.7, abs(gx) / (abs(gx) + abs(gy) + 0.0001));
  // two families of strokes: up the masts, cranes and chimneys; along the hulls, quays and the horizon
  vec4 sV = impressionLane(cV, ${ct.W_V}, ${ct.L_V}, 1.0, oV, vec2(1.0, 1.6), 0.0);
  vec4 sH = impressionLane(cH, ${ct.W_H}, ${ct.L_H}, 2.0, oH, vec2(1.6, 1.0), 1.0);
  float n = impressionNoise(A * 9.0 + 3.0);
  // the upright strokes only melt the paint along the upright things they draw; everywhere else the paint
  // opens in Monet's own long horizontal strokes, and a last soft wash spreads out from the seed
  float mV = impressionMeltOf(sV, tsec, nearL, n, impressionNoise(vec2(cV.x * 230.0, cV.y * 7.0))) * smoothstep(0.15, 0.55, nearL);
  float mH = impressionMeltOf(sH, tsec, nearL, n, impressionNoise(vec2(cH.x * 230.0, cH.y * 7.0)));
  float rp = clamp(length((A - O) * vec2(1.0, 1.6)) / ${ct.ORD_R}, 0.0, 1.0);
  float wash = smoothstep(0.0, 1.0, (tsec - (${ct.WA0} + ${ct.WAS} * rp * rp + 0.8 * (n - 0.5))) / ${ct.WAF});
  float m = max(max(mV, mH), wash);
  // the line: drawn where the pen of its own family has passed, a little heavier right at the pen tip,
  // with the pressure of a hand along it
  float dV = tsec - sV.x;
  float dH = tsec - sH.x;
  float gate = mix(smoothstep(0.0, 0.04, dH), smoothstep(0.0, 0.04, dV), wV);
  float tip = mix(1.0 - smoothstep(0.0, 0.14, dH), 1.0 - smoothstep(0.0, 0.14, dV), wV) * gate;
  float pr = 0.55 + 0.6 * impressionNoise(A * 22.0 + 7.0);
  float lineK = smoothstep(${ct.LINE_LO}, ${ct.LINE_HI}, g1 * pr);
  lineK = max(lineK, smoothstep(${ct.LINE_LO} * 0.6, ${ct.LINE_HI} * 0.6, g1) * tip);
  float tL = mix(sH.x, sV.x, step(0.5, wV));
  // a contour never melts before it is drawn
  float lk = smoothstep(0.2, 0.6, lineK);
  m = mix(m, min(m, smoothstep(tL + 0.1, tL + 0.1 + ${ct.FADE}, tsec)), lk);
  // whatever is left melts by the end of the sketch
  m = max(m, smoothstep(${ct.FL0}, ${ct.FL1}, p + 0.012 * (n - 0.5)));
  float life = (1.0 - smoothstep(tL + ${ct.HOLD0}, tL + ${ct.HOLD1}, tsec)) * (1.0 - smoothstep(${ct.LF0}, ${ct.LF1}, p));
  float ink = clamp(lineK * gate * life, 0.0, 1.0) * 0.85;
  // the paint is dragged a touch along the stroke as it melts, and its wet edge darkens
  float sm = clamp(m * (1.0 - m) * 4.0, 0.0, 1.0);
  vec2 dirA = mV > mH ? vec2(0.0, 1.0) : vec2(1.0 / ar, 0.0);
  vec3 art = impressionArtAt(uv, a - dirA * 0.008 * sm);
  art *= 1.0 - 0.16 * sm;
  vec3 c = mix(art, live, clamp(m, 0.0, 1.0));
  c *= 1.0 - 0.12 * nearL * sm;
  c = mix(c, c * ${ct.INK}, ink);
  return vec4(c, clamp(m, 0.0, 1.0));
}

// Monet's short horizontal dashes laid on the real water (world metres, y = 0): rows run across the sun azimuth,
// dense and warm on the light path, sparse and cool elsewhere; two sizes cross-faded by their on-screen thickness so
// far rows never shimmer. Their luma follows the water under them. Returns premultiplied colour and coverage.
vec4 impressionWaterDabs(vec3 dir, float p, float liveL, vec2 res) {
  if (dir.y > -0.003) return vec4(0.0);
  float t = uImpCamPos.y / -dir.y;
  if (t > 150.0) return vec4(0.0);
  vec2 cam = uImpCamPos.xz;
  vec2 hp = cam + dir.xz * t;
  vec2 S = vec2(${ct.SIN_AZ}, -${ct.COS_AZ});
  vec2 T = vec2(${ct.COS_AZ}, ${ct.SIN_AZ});
  float along = dot(hp, S);
  float across = dot(hp, T);
  float fwd = dot(hp - cam, S);
  float lat = dot(hp - cam, T) / (1.0 + 0.09 * max(fwd, 0.0));
  float band = exp(-lat * lat);
  float pxRow = uImpCamPos.y / (t * t) * res.y / (2.0 * length(uImpCamU));
  float w0 = smoothstep(2.0, 4.5, pxRow * 0.9);
  float w1 = (1.0 - w0) * smoothstep(2.0, 4.5, pxRow * 2.7);
  vec4 acc = vec4(0.0);
  for (int k = 0; k < 2; k++) {
    float sc = k == 0 ? 1.0 : 3.0;
    float wk = k == 0 ? w0 : w1;
    if (wk < 0.001) continue;
    float wid = 0.9 * sc;
    float len = 3.4 * sc;
    float row = floor(along / wid);
    float off = impressionHash(vec2(row, 9.0 + sc));
    float cx = across / len + off;
    float cell = floor(cx);
    vec2 l = vec2(fract(cx), fract(along / wid));
    float id = impressionHash(vec2(cell, row) * 0.731 + sc);
    float id2 = impressionHash(vec2(row, cell) * 0.513 + 3.0 + sc);
    float keep = step(mix(0.6, 0.12, band), id);
    float body = smoothstep(0.0, 0.18, l.x) * (1.0 - smoothstep(0.55 + 0.35 * id2, 0.98, l.x)) * (1.0 - smoothstep(0.2, 0.42, abs(l.y - 0.5)));
    float life = 1.0 - smoothstep(0.0, 0.015, p - (${ct.DAB0} + ${ct.DABS} * id));
    vec3 warm = mix(vec3(1.0, 0.2, 0.08), vec3(1.0, 0.46, 0.2), id2);
    vec3 cool = mix(vec3(0.1, 0.3, 0.34), vec3(0.18, 0.34, 0.5), id2);
    vec3 pal = mix(cool, warm, smoothstep(0.25, 0.75, band));
    pal /= inkLuma(pal);
    float L = clamp(liveL * mix(0.85, 1.0, band), 0.01, 0.6);
    float cov = body * keep * life * wk;
    acc += vec4(pal * L * cov, cov);
  }
  return acc * (1.0 - smoothstep(70.0, 140.0, t));
}

// Soft highlight shoulder: the sun disc, its glitter path and lit fog roll off instead of clipping to white.
// Hue is kept (one scale for all three channels); it only ever darkens.
vec3 impressionShoulder(vec3 c, float k) {
  float m = max(max(c.r, c.g), c.b);
  float over = max(m - 0.7, 0.0);
  float mm = 0.7 + over / (1.0 + 2.4 * over);
  float ratio = m > 0.7 ? mm / m : 1.0;
  return c * mix(1.0, ratio, k);
}

vec3 arrivalImpression(vec3 live, vec2 uv, float p, float envelope) {
  if (p >= 0.999) return live;
  vec2 res = max(resolution, vec2(1.0));
  float aspect = res.x / res.y;
  float px = res.y / 1080.0;
  vec3 color = live;

  if (p < ${ct.BC_END}) {
    // 1) fog paper, 2) ink drops bursting on it, 3) the painting wicking in until the frame is the painting
    vec3 key = impressionKey();
    float kl = max(inkLuma(key), 0.004);
    vec3 paper = impressionPaper(uv, live, kl, aspect);
    float ink = 0.0;
    float blot = 0.0;
    float colr = 0.0;
    float rim = 0.0;
    float rip = 0.0;
    float verm = 0.0;
    float gk = smoothstep(${ct.GROW0}, ${ct.GROW1}, p);
    float grow = 1.0 + 4.5 * gk * gk;
    vec2 q = vec2(uv.x * aspect, uv.y);
    for (int i = 0; i < 16; i++) {
      impressionDrop(q, uImpDrops[i], float(i), p, grow, aspect, ink, blot, colr, rim, rip, verm);
    }
    float fn = impressionFbm(vec2(uv.x * aspect * 2.0, uv.y * 2.0) + 4.0);
    ink = max(ink, smoothstep(0.0, 0.04, p - ${ct.FILL_I} - fn * 0.03));
    colr = max(colr, smoothstep(0.0, 0.03, p - ${ct.FILL_C} - fn * 0.03));
    rim *= 1.0 - smoothstep(${ct.GROW1} - 0.03, ${ct.GROW1}, p);
    vec3 c = paper;
    if (ink > 0.001) {
      float dens = impressionInkDensity(uv, live, kl, vec2(1.6 * px) / res);
      vec3 rice = mix(paper, vec3(inkLuma(paper)), 0.3) * 1.06;
      vec3 inkImg = mix(rice, rice * vec3(0.1, 0.13, 0.22), max(dens * 0.92, clamp(blot, 0.0, 1.0) * 0.95));
      vec3 vc = vec3(2.76, 0.55, 0.25) * inkLuma(rice) * 0.8;
      vec3 vImg = mix(vc, vc * 0.35, max(dens * 0.6, clamp(blot, 0.0, 1.0) * 0.3));
      c = mix(paper, mix(inkImg, vImg, clamp(verm, 0.0, 1.0)), clamp(ink, 0.0, 1.0));
    }
    if (colr > 0.001) c = mix(c, impressionArt(uv), clamp(colr, 0.0, 1.0));
    c *= (1.0 - 0.2 * clamp(rim, 0.0, 1.0)) * (1.0 + 0.045 * clamp(rip, -1.0, 1.0));
    color = c;
  } else if (p < 0.88) {
    // 4) the sketch: the harbour's own lines are drawn stroke by stroke on the painting in dark ink, and behind each
    // pen the paint melts along the stroke into the real harbour; 5) what is left of the painting: its strokes
    // settle on the real water where it has melted, then sink into the glitter
    vec3 c = live;
    float m = 1.0;
    if (p < ${ct.SK_END}) {
      vec4 sk = impressionSketch(live, uv, p, px, res);
      c = sk.rgb;
      m = sk.a;
    }
    float wd = smoothstep(0.6, 1.0, m) * (1.0 - smoothstep(0.84, 0.875, p));
    if (wd > 0.001) {
      vec4 dab = impressionWaterDabs(impressionRay(uv), p, inkLuma(live), res);
      if (dab.a > 0.001) c = mix(c, dab.rgb / dab.a, clamp(dab.a, 0.0, 1.0) * wd);
    }
    color = c;
  }

  // highlight shoulder while the camera looks into the light; eased out before the hand-back
  float shoulder = 0.6 * smoothstep(0.0, 0.05, p) * (1.0 - smoothstep(0.74, 0.92, p));
  if (shoulder > 0.001) color = impressionShoulder(color, shoulder);

  // cinema letterbox that opens as the camera settles on the painter's view
  float bar = clamp((1.0 - aspect / 2.39) * 0.5, 0.0, 0.12) * (1.0 - smoothstep(0.76, 0.95, p));
  if (bar > 0.0005) {
    float ep = 1.5 / res.y;
    color *= smoothstep(bar - ep, bar + ep, uv.y) * smoothstep(bar - ep, bar + ep, 1.0 - uv.y);
  }

  // light vignette and fine 24 fps film grain (zero-mean), both following the envelope
  vec2 vq = (uv - 0.5) * vec2(aspect, 1.0);
  color *= max(1.0 - 0.2 * envelope * dot(vq, vq), 0.0);
  float frame = floor(mod(uTime * 24.0, 61.0));
  float grain = impressionHash(floor(uv * res) + frame * vec2(37.0, 11.0)) - 0.5;
  color *= 1.0 + grain * 0.03 * envelope;

  // hand back to the live frame, then guard against NaN / Inf (half-float buffer + bloom)
  color = mix(color, live, smoothstep(0.86, 1.0, p));
  float sumc = color.r + color.g + color.b;
  if (!(sumc >= 0.0 && sumc < 100000.0)) color = live;
  sumc = color.r + color.g + color.b;
  if (!(sumc >= 0.0 && sumc < 100000.0)) color = vec3(0.0);
  return clamp(color, vec3(0.0), vec3(64.0));
}
`,nv=Object.freeze(Object.defineProperty({__proto__:null,camera:ww,glsl:Mw,profile:ev,reference:uw,timeline:vw,uniforms:Ri},Symbol.toStringTag,{value:"Module"})),wl=25,Lw="./paintings/cliff-walk-pourville.jpg",Ji={view:{position:[1.5,32.181,3],target:[-12.944,26.222,-54.93],fov:42},parasol:[-.395,32.412,-18.225],strollers:{woman:[0,30.21,-17.9],child:[-.8,29.87,-16.9]},wind:[.62,.78],plateauY:29.8,seaY:0},Aa={front:[.8,4.6],dissolve:[.25,.9],trail:1.35,takeoff:6.2,blur:[6.4,8,20.2,21.4],shutter:1/48},B0=[{t:0,pos:[1.5,32.181,3],yaw:14,pitch:-5.68,fov:42,bank:0},{t:2.2,pos:[1.433,32.153,2.73],yaw:14.05,pitch:-5.55,fov:41.3,bank:0},{t:4.4,pos:[1.351,32.12,2.401],yaw:14.3,pitch:-5.2,fov:40.4,bank:0},{t:5.6,pos:[1.187,32.15,1.745],yaw:15,pitch:-4.6,fov:40.6,bank:0},{t:6.8,pos:[.45,32.6,-.4],yaw:19,pitch:-4.5,fov:43,bank:-.02},{t:8,pos:[-1.9,33.8,-5],yaw:30,pitch:-8,fov:47,bank:-.06},{t:9.1,pos:[-6,35.3,-9.3],yaw:47,pitch:-15,fov:51,bank:-.13},{t:10.2,pos:[-13.5,37.8,-14],yaw:64,pitch:-12,fov:54,bank:-.12},{t:11.2,pos:[-23,42,-18],yaw:76,pitch:10,fov:56,bank:-.07},{t:12.2,pos:[-31.5,51.5,-20.8],yaw:80,pitch:58,fov:58,bank:.04},{t:13,pos:[-35.6,58.6,-22.2],yaw:52,pitch:40,fov:60,bank:.5},{t:13.7,pos:[-36.6,60.2,-23],yaw:5,pitch:-8,fov:59,bank:.42},{t:14.4,pos:[-36.4,55,-24.2],yaw:-32,pitch:-46,fov:58,bank:.25},{t:15.3,pos:[-35.4,36,-26.6],yaw:-50,pitch:-56,fov:60,bank:.08},{t:16.2,pos:[-33.2,13,-29.6],yaw:-58,pitch:-26,fov:62,bank:.02},{t:17,pos:[-30.6,3.6,-31.8],yaw:-66,pitch:4,fov:61,bank:0},{t:17.8,pos:[-27.8,8.5,-32.8],yaw:-72,pitch:40,fov:59,bank:0},{t:18.6,pos:[-27.5,22,-33.2],yaw:-76,pitch:52,fov:57,bank:0},{t:19.4,pos:[-26.8,35,-33.4],yaw:-78,pitch:14,fov:55,bank:0},{t:20.3,pos:[-20.5,38.6,-30.2],yaw:-62,pitch:-12,fov:52,bank:.05},{t:21.4,pos:[-9.5,35.8,-25.8],yaw:-128,pitch:-14,fov:48,bank:.1},{t:22.5,pos:[-6,34,-13.6],yaw:-45,pitch:-9.5,fov:45,bank:.03},{t:23.7,pos:[-.6,33,-3.6],yaw:6,pitch:-6.6,fov:43,bank:0},{t:wl,pos:null,yaw:null,pitch:null,fov:null,bank:0}],$f=.14,Aw={name:"云影过崖 · 失速回旋",duration:wl,positions:B0.slice(0,-1).map(e=>e.pos),targets:B0.slice(0,-1).map(e=>{const t=iv(e.yaw,e.pitch,[0,0,0]);return[e.pos[0]+t[0]*40,e.pos[1]+t[1]*40,e.pos[2]+t[2]*40]}),fovs:B0.slice(0,-1).map(e=>e.fov),roll:.03};function av(e){return Math.min(1,Math.max(0,e))}function Rf(e,t,o){const n=av((o-e)/(t-e));return n*n*(3-2*n)}function f0(e,t){return Number.isFinite(e)?e:t}function iv(e,t,o){const n=e*Math.PI/180,a=t*Math.PI/180,i=Math.cos(a);return o[0]=-Math.sin(n)*i,o[1]=Math.sin(a),o[2]=-Math.cos(n)*i,o}function eh(e,t,o,n){const a=e.length,i=t[0].length,s=[];for(let r=0;r<a;r++){if(r===0){s.push(o?o.slice():new Array(i).fill(0));continue}if(r===a-1){s.push(new Array(i).fill(0));continue}const l=e[r]-e[r-1],u=e[r+1]-e[r],c=[];for(let f=0;f<i;f++){const h=(t[r][f]-t[r-1][f])/l,m=(t[r+1][f]-t[r][f])/u;c.push((h*u+m*l)/(l+u))}s.push(c)}return(r,l)=>{r=Math.min(e[a-1],Math.max(e[0],r));let u=0;for(;u<a-2&&r>e[u+1];)u++;const c=e[u+1]-e[u],f=(r-e[u])/c,h=f*f,m=h*f,d=2*m-3*h+1,p=m-2*h+f,v=-2*m+3*h,g=m-h;for(let x=0;x<i;x++)l[x]=d*t[u][x]+p*c*s[u][x]+v*t[u+1][x]+g*c*s[u+1][x];return l}}const th=new WeakMap;function kw(e){let t=th.get(e);if(t)return t;const o=e.position,n=e.target,a=f0(e.fov,42),i=n[0]-o[0],s=n[1]-o[1],r=n[2]-o[2],l=Math.hypot(i,s,r)||1,u=Math.asin(Math.max(-1,Math.min(1,s/l)))*180/Math.PI;let c=Math.atan2(-i,-r)*180/Math.PI;const f=B0[B0.length-2].yaw;for(;c-f>180;)c-=360;for(;c-f<-180;)c+=360;const h=B0.map(v=>v.t),m=B0.map(v=>v.pos||o),d=B0.map(v=>v.pos?[v.yaw,v.pitch,v.fov,v.bank||0]:[c,u,a,0]),p=[i/l*$f,s/l*$f,r/l*$f];return t={pos:eh(h,m,p),ang:eh(h,d,null),len:l,vfov:a,buf:[0,0,0],a:[0,0,0,0],d:[0,0,0]},th.set(e,t),t}function sv(e,t,o,n){e.pos(t,e.buf),o.set(e.buf[0],e.buf[1],e.buf[2]),e.ang(t,e.a),iv(e.a[0],e.a[1],e.d),n.set(o.x+e.d[0]*e.len,o.y+e.d[1]*e.len,o.z+e.d[2]*e.len)}const Qc={uCliffArt:{value:null},uCliffArtInfo:{value:new Yo(1599/1280,0,1.225,0)},uCliffEye:{value:new F(1.5,32.181,3)},uCliffFwd:{value:new F(0,0,-1)},uCliffRight:{value:new F(.68,0,0)},uCliffUp:{value:new F(0,.38,0)},uCliffPEye:{value:new F(1.5,32.181,3)},uCliffPF:{value:new F(-.2407,-.0993,-.9655)},uCliffPR:{value:new F(1,0,0)},uCliffPU:{value:new F(0,1,0)},uCliffPrevEye:{value:new F(1.5,32.181,3)},uCliffPrevF:{value:new F(0,0,-1)},uCliffPrevR:{value:new F(1,0,0)},uCliffPrevU:{value:new F(0,1,0)},uCliffClock:{value:new Yo(1e3,0,0,0)}};let Rs=0,Wr=0,oh=0;function Sw(){if(Rs===0&&(Rs=1,!(typeof document>"u")))try{const e=new li().load(Lw,t=>{const o=t.image,n=o&&(o.naturalWidth||o.width),a=o&&(o.naturalHeight||o.height);n>0&&a>0&&(Qc.uCliffArtInfo.value.x=n/a),Qc.uCliffArt.value=t,Rs=2},void 0,()=>{Rs=3});e.colorSpace=Na,e.anisotropy=8}catch{Rs=3}}const Jc=new F(0,1,0),G0=new F,p0=new F,xs=new F,nh=new F,_f=new F,ah=new F,Gr=new F,Df=new F;function Wf(e,t,o,n,a,i){n.subVectors(t,e),n.lengthSq()<1e-12&&n.set(0,0,-1),n.normalize(),a.crossVectors(n,o),a.lengthSq()<1e-10&&a.crossVectors(n,Jc),a.lengthSq()<1e-10&&a.set(1,0,0),a.normalize(),i.crossVectors(a,n).normalize()}function zw(e,t,o,n){return G0.subVectors(t,e).normalize(),p0.crossVectors(G0,Jc),n.copy(Jc),o&&p0.lengthSq()>=1e-8&&n.addScaledVector(p0.normalize(),Math.tan(o)).normalize(),n}function ih(e,t,o,n,a,i){const s=Qc,r=Number.isFinite(o&&o.exposure)&&o.exposure>0?o.exposure:.8;s.uCliffArtInfo.value.z=.98/r,Rs===2&&!!s.uCliffArt.value?n<.04?Wr=1:Wr=Math.min(1,Wr+Math.max(0,n-oh)*wl/.6):Wr=0,oh=n,s.uCliffArtInfo.value.y=Wr;const u=Number.isFinite(e.aspect)&&e.aspect>0?e.aspect:16/9;Wf(e.position,t,e.up,G0,p0,xs);const c=Math.tan(Ye.degToRad(f0(e.fov,42))*.5),f=c*u;s.uCliffEye.value.copy(e.position),s.uCliffFwd.value.copy(G0),s.uCliffRight.value.copy(p0).multiplyScalar(f),s.uCliffUp.value.copy(xs).multiplyScalar(c),_f.fromArray(o.position),ah.fromArray(o.target),Wf(_f,ah,Jc,G0,p0,xs);const h=Math.max(.2,f0(s.uCliffArtInfo.value.x,1599/1280)),m=Math.tan(Ye.degToRad(qt(f0(o.fov,42),e))*.5),d=m*u;let p,v;if(d/m>=h?(p=d,v=d/h):(v=m,p=m*h),s.uCliffPEye.value.copy(_f),s.uCliffPF.value.copy(G0),s.uCliffPR.value.copy(p0).multiplyScalar(1/p),s.uCliffPU.value.copy(xs).multiplyScalar(1/v),!a||!i){s.uCliffPrevEye.value.copy(e.position),s.uCliffPrevF.value.copy(s.uCliffFwd.value),s.uCliffPrevR.value.copy(s.uCliffRight.value).multiplyScalar(1/(f*f)),s.uCliffPrevU.value.copy(s.uCliffUp.value).multiplyScalar(1/(c*c)),s.uCliffClock.value.set(1e3,0,0,0);return}const g=n*wl,x=Math.max(0,g-Aa.shutter);sv(i,x,Gr,Df);const b=qt(f0(i.a[2],i.vfov),e),A=f0(i.a[3],0);zw(Gr,Df,A,nh),Wf(Gr,Df,nh,G0,p0,xs);const y=Math.tan(Ye.degToRad(b)*.5),w=y*u;s.uCliffPrevEye.value.copy(Gr),s.uCliffPrevF.value.copy(G0),s.uCliffPrevR.value.copy(p0).multiplyScalar(1/w),s.uCliffPrevU.value.copy(xs).multiplyScalar(1/y);const M=Aa.blur,L=Rf(M[0],M[1],g)*(1-Rf(M[2],M[3],g)),k=e.position.distanceTo(Gr)/Math.max(.001,g-x);s.uCliffClock.value.set(g,1,L,L*Rf(5,24,f0(k,0)))}const bs=new F,ws=new F;function Pw(e,t,o,n,a){Sw();const i=av(Number.isFinite(n)?n:1);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix(),ih(e,t,o,1,!1,null);return}const s=i*wl,r=kw(o);sv(r,s,bs,ws),(!Number.isFinite(bs.x+bs.y+bs.z)||!Number.isFinite(ws.x+ws.y+ws.z))&&(bs.fromArray(o.position),ws.fromArray(o.target)),e.position.copy(bs),t.copy(ws),e.fov=qt(f0(r.a[2],r.vfov),e),S0(e,t,f0(r.a[3],0)),e.updateProjectionMatrix(),ih(e,t,o,i,!0,r)}const Bo=e=>{const t=(+e).toFixed(5);return t.includes(".")?t:t+".0"},sc=[[-140,280],[-92,170],[-62,108],[-42,72],[-29,46],[-19,24],[-12.5,9],[-8.8,1.5],[-6.6,-5],[-5,-9.5],[-4.2,-13.5],[-4.8,-16.6],[-6.8,-18.6],[-11,-21],[-16,-23.6],[-19.6,-28],[-20.4,-34],[-17.4,-41],[-11,-48],[-2.5,-56],[9,-66],[22,-80],[36,-97],[52,-118],[72,-146],[100,-186],[138,-240],[190,-312],[262,-410]],Tw=(()=>{const e=[];for(let t=0;t<sc.length-1;t++){const[o,n]=sc[t],[a,i]=sc[t+1],s=(a-o)/(i-n);t<sc.length-2?e.push(`  if (z > ${Bo(i)}) return ${Bo(o)} + (z - (${Bo(n)})) * ${Bo(s)};`):e.push(`  return ${Bo(o)} + (z - (${Bo(n)})) * ${Bo(s)};`)}return e.join(`
`)})(),sh=Math.hypot(Ji.wind[0],Ji.wind[1]),rc=[Ji.wind[0]/sh,Ji.wind[1]/sh],Cw=`
uniform sampler2D uCliffArt;
uniform vec4 uCliffArtInfo;
uniform vec3 uCliffEye;
uniform vec3 uCliffFwd;
uniform vec3 uCliffRight;
uniform vec3 uCliffUp;
uniform vec3 uCliffPEye;
uniform vec3 uCliffPF;
uniform vec3 uCliffPR;
uniform vec3 uCliffPU;
uniform vec3 uCliffPrevEye;
uniform vec3 uCliffPrevF;
uniform vec3 uCliffPrevR;
uniform vec3 uCliffPrevU;
uniform vec4 uCliffClock;
float cliffHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float cliffNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = cliffHash(i);
  float b = cliffHash(i + vec2(1.0, 0.0));
  float c = cliffHash(i + vec2(0.0, 1.0));
  float d = cliffHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
float cliffFbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    s += a * cliffNoise(p);
    p = mat2(1.62, 1.18, -1.18, 1.62) * p + 17.3;
    a *= 0.5;
  }
  return s / 0.875;
}
// coast proxy: land is where x > cliffCoastX(z)
float cliffCoastX(float z) {
${Tw}
}
float cliffSide(vec3 q) {
  return q.x - cliffCoastX(q.z);
}
// first entry into the land solid along E + D * [ta, tb] (inside the slab sea < y < plateau); -1 if none
float cliffMarch(vec3 E, vec3 D, float ta, float tb) {
  float prevT = ta;
  float hitT = -1.0;
  for (int i = 1; i <= 12; i++) {
    float f = float(i) / 12.0;
    float tc = ta + (tb - ta) * f * f;
    if (cliffSide(E + D * tc) > 0.0) {
      float lo = prevT;
      float hi = tc;
      for (int j = 0; j < 5; j++) {
        float mid = 0.5 * (lo + hi);
        if (cliffSide(E + D * mid) > 0.0) { hi = mid; } else { lo = mid; }
      }
      hitT = hi;
      break;
    }
    prevT = tc;
  }
  return hitT;
}
// proxy world point seen along a view ray: plateau top plane, sea plane, cliff walls on the coast line; w = 0 for sky
vec4 cliffProxy(vec3 E, vec3 D) {
  float PY = ${Bo(Ji.plateauY)};
  float FAR = 1500.0;
  float dy = abs(D.y) < 1e-5 ? 1e-5 : D.y;
  float tP = (PY - E.y) / dy;
  float tS = (${Bo(Ji.seaY)} - E.y) / dy;
  float ta = 0.0;
  if (E.y >= PY) {
    if (dy >= 0.0) return vec4(E + D * FAR, 0.0);
    vec3 top = E + D * tP;
    if (tP < FAR && cliffSide(top) > 0.0) return vec4(top, 1.0);
    ta = tP;
  }
  float tb = dy < 0.0 ? min(tS, FAR) : min(tP, FAR);
  float sea = step(dy, 0.0) * step(tS, FAR);
  if (ta >= tb) return vec4(E + D * FAR, 0.0);
  float th = cliffMarch(E, D, ta, tb);
  if (th > 0.0) return vec4(E + D * th, 1.0);
  if (sea > 0.5) return vec4(E + D * tb, 1.0);
  return vec4(E + D * FAR, 0.0);
}
`,Iw=.045,Fw=`
vec3 arrivalCliff(vec3 live, vec2 uv, float p, float envelope) {
  float t = uCliffClock.x;
  float on = uCliffClock.y;
  if (on < 0.5) return live;
  vec2 ndc = uv * 2.0 - 1.0;
  vec3 D = normalize(uCliffFwd + ndc.x * uCliffRight + ndc.y * uCliffUp);
  vec4 hp = cliffProxy(uCliffEye, D);
  vec3 X = hp.xyz;
  // motion blur: reproject the proxy point into the camera of (t - shutter), 6 taps along the trail
  vec3 dq = X - uCliffPrevEye;
  float zq = dot(dq, uCliffPrevF);
  vec2 prevUv = 0.5 + 0.5 * vec2(dot(dq, uCliffPrevR), dot(dq, uCliffPrevU)) / max(zq, 1e-3);
  vec2 vel = (uv - prevUv) * step(0.05, zq);
  float vl = length(vel);
  vel *= min(1.0, ${Bo(Iw)} / max(vl, 1e-6)) * clamp(uCliffClock.z, 0.0, 1.0);
  vec3 acc = live;
  for (int k = 0; k < 6; k++) {
    float o = (float(k) + 0.5) / 6.0;
    vec2 su = clamp(uv - vel * o, vec2(0.0), vec2(1.0));
    acc += texture2D(tDiffuse, su).rgb;
  }
  vec3 base = acc / 7.0;
  // the painting, projected from the painter's eye onto the proxy (2.5D: it has parallax as soon as we move)
  vec3 dP = X - uCliffPEye;
  float zP = dot(dP, uCliffPF);
  vec2 puv = 0.5 + 0.5 * vec2(dot(dP, uCliffPR), dot(dP, uCliffPU)) / max(zP, 1e-3);
  float inside = step(0.01, zP) * step(0.0, puv.x) * step(puv.x, 1.0) * step(0.0, puv.y) * step(puv.y, 1.0);
  vec3 art = texture2D(uCliffArt, clamp(puv, vec2(0.0005), vec2(0.9995))).rgb;
  float ready = clamp(uCliffArtInfo.y, 0.0, 1.0);
  vec3 paint = mix(base * 0.9, art * uCliffArtInfo.z, ready);
  // cloud shadow front: arrival time from the upwind distance (log mapped: horizon first, the painter's feet last)
  vec2 rel = X.xz - uCliffPEye.xz;
  float dist = length(rel);
  float upw = max(-dot(rel, vec2(${Bo(rc[0])}, ${Bo(rc[1])})), 0.0);
  float across = dot(rel, vec2(${Bo(-rc[1])}, ${Bo(rc[0])}));
  vec2 nq = X.xz * 0.03 / (1.0 + dist / 150.0);
  float en = cliffFbm(nq + vec2(4.1, 7.3)) - 0.5;
  float lw = clamp(log(1.0 + upw / 4.0) / ${Bo(Math.log(1+1500/4))}, 0.0, 1.0);
  float tf = ${Bo(Aa.front[1])} - ${Bo(Aa.front[1]-Aa.front[0])} * lw + en * 0.8 + 0.25 * clamp(across / (20.0 + dist), -1.0, 1.0);
  tf = max(tf, ${Bo(Aa.front[0]-.05)});
  float tr = ${Bo(Aa.trail)} + 0.35 * (cliffNoise(nq * 1.7 + 3.3) - 0.5);
  float shade = smoothstep(tf - 0.05, tf + 0.4, t) * (1.0 - smoothstep(tf + tr, tf + tr + 0.6, t)) * hp.w;
  // in the shadow the paint lets go stroke by stroke (paint luminance + hue + a stroke-shaped noise)
  float th = clamp((t - tf - ${Bo(Aa.dissolve[0])}) / ${Bo(Aa.dissolve[1]-Aa.dissolve[0])}, 0.0, 1.0) * 1.2 - 0.1;
  float la = dot(art, vec3(0.2126, 0.7152, 0.0722));
  float stroke = cliffNoise(puv * vec2(55.0, 150.0) + vec2(la * 3.0, art.r * 2.0));
  float nfield = 0.45 * clamp(la * 1.6, 0.0, 1.0) + 0.2 * clamp(art.r - art.b + 0.5, 0.0, 1.0) + 0.35 * stroke;
  float m = smoothstep(th - 0.045, th + 0.045, nfield) * inside;
  vec3 col = mix(base, paint, m);
  col *= 1.0 - 0.56 * m * (1.0 - m);
  col *= mix(vec3(1.0), vec3(0.58, 0.62, 0.7), clamp(shade, 0.0, 1.0));
  // speed vignette (darken only)
  float vg = smoothstep(0.35, 1.3, length(ndc * vec2(0.9, 1.0)));
  col *= 1.0 - clamp(uCliffClock.w, 0.0, 1.0) * 0.22 * vg;
  col = clamp(col, vec3(0.0), vec3(8.0));
  if (!(col.r == col.r) || !(col.g == col.g) || !(col.b == col.b)) col = live;
  return col;
}
`,Ew=Cw+Fw,rv=Object.freeze(Object.defineProperty({__proto__:null,TL:Aa,camera:Pw,glsl:Ew,profile:Aw,reference:Ji,uniforms:Qc},Symbol.toStringTag,{value:"Module"})),er=24,Nw="./paintings/poppy-field-argenteuil.jpg",mn={block:[7.6,9.3],beat:10.4,spread:10.4,sky:[8.3,10.7],last:18.9,allReal:[20,20.5],inkOff:[19.8,20.6],ghost:[19.6,20.5,21.4,22.8],ghostDry:[20.3,22.6]},Ea={seed:[-22,-41],blockR:13,blockPow:.85,farK:.35,v0:7,vk:.085,skyBlock:.16,skyK:1.5,skyEl:[12,24],jit:.32,penV:[.12,.12],penH:[.3,.35],penL:[.24,.16],loops:.4,chart:[2,2.55,73],npx:4.5,lineLo:.12,lineHi:.34,inkMax:.82,dlyNear:.28,dlyFar:.75,side:.55,fade:.45,bris:.4,wash:[1.05,1.7],hold:[.9,2]},$w={view:{position:[2,2.55,13],target:[-3,2.4,-40],fov:50},seed:{block:Ea.seed,radius:Ea.blockR,chart:Ea.chart},camille:[3.3,-.12,6.9],jean:[2.3,-.06,5.8],upper:[-23,3.85,-35.9],bigTree:[-17.8,4.2,-43.3],easel:[3.6,15.4]},ja=[{t:0,pos:[2,2.55,13],tgt:[-3,2.4,-40],fov:50,bank:0},{t:1.2,pos:[3.6,2.42,10.6],tgt:[1.5,1.9,-30],fov:48,bank:.01},{t:2.3,pos:[7.4,2,6.8],tgt:[8,1.4,-20],fov:46,bank:.02},{t:3.4,pos:[12,1.62,0],tgt:[10,1.5,-30],fov:46,bank:0},{t:4.5,pos:[15,1.72,-10],tgt:[3,2,-36],fov:48,bank:-.04},{t:5.6,pos:[11,1.95,-19.5],tgt:[-10,2.6,-33],fov:50,bank:-.085},{t:6.7,pos:[2,2.2,-23.5],tgt:[-18,3.4,-35],fov:50,bank:-.07},{t:7.8,pos:[-7.5,2.4,-23.5],tgt:[-22,4.6,-38.5],fov:50,bank:-.03},{t:8.9,pos:[-12.6,2.62,-23],tgt:[-23,5.2,-40],fov:53,bank:0},{t:10.4,pos:[-13.7,2.7,-23.3],tgt:[-23.3,5.35,-40.3],fov:57,bank:0},{t:11.4,pos:[-14.6,3.6,-23.8],tgt:[-12,4.6,-52],fov:55,bank:.02},{t:12.5,pos:[-15.4,6.4,-25],tgt:[18,3,-42],fov:50,bank:.05},{t:13.6,pos:[-15,9.2,-24.6],tgt:[10,.5,2],fov:48,bank:.03},{t:14.9,pos:[-9,7.8,-14.2],tgt:[4,.9,7],fov:46,bank:0},{t:16.2,pos:[-.6,5,-3],tgt:[3.4,1.1,7],fov:44,bank:.035},{t:17.4,pos:[7.4,3.4,2.8],tgt:[3.1,1.25,7.1],fov:43,bank:.02},{t:18.8,pos:[8,3,9.2],tgt:[-1,2,-12],fov:46,bank:-.025},{t:20.4,pos:[3.4,2.63,12.3],tgt:[-2.6,2.4,-36],fov:49.3,bank:0}];ja[ja.length-1].t;const Rw={name:"冲进笔触 · 对着原画再描一遍",duration:er,positions:ja.map(e=>e.pos),targets:ja.map(e=>e.tgt),fovs:ja.map(e=>e.fov),roll:.085},Wu=e=>Math.min(1,Math.max(0,e)),In=(e,t,o)=>{const n=Wu((o-e)/(t-e));return n*n*(3-2*n)};function Gf(e,t,o=!1){const n=e.length,a=[],i=[],s=new Array(n).fill(0);for(let r=0;r<n-1;r++)a[r]=e[r+1]-e[r],i[r]=(t[r+1]-t[r])/a[r];for(let r=1;r<n-1;r++){if(i[r-1]*i[r]<=0){s[r]=0;continue}const l=2*a[r]+a[r-1],u=a[r]+2*a[r-1];s[r]=(l+u)/(l/i[r-1]+u/i[r])}return s[0]=i[0],s[n-1]=o?0:i[n-2],r=>{if(!(r>e[0]))return t[0];if(r>=e[n-1])return t[n-1];let l=0;for(;l<n-2&&r>e[l+1];)l++;const u=(r-e[l])/a[l],c=u*u,f=c*u;return(2*f-3*c+1)*t[l]+(f-2*c+u)*a[l]*s[l]+(-2*f+3*c)*t[l+1]+(f-c)*a[l]*s[l+1]}}function lc(e,t){const o=Math.sin(e*127.1+t*311.7)*43758.5453123;return o-Math.floor(o)}const rh=e=>{const t=e|0;return t>e?t-1:t};function Ip(e,t){const o=rh(e),n=rh(t),a=e-o,i=t-n,s=a*a*(3-2*a),r=i*i*(3-2*i),l=lc(o,n),u=lc(o+1,n),c=lc(o,n+1),f=lc(o+1,n+1),h=l+(u-l)*s,m=c+(f-c)*s;return h+(m-h)*r}function lh(e,t,o=4){let n=0,a=.5,i=1,s=0;for(let r=0;r<o;r++)n+=a*Ip(e*i+r*17.3,t*i-r*9.1),s+=a,i*=2.03,a*=.5;return n/s}const ai=[-44,-24],eu=[-8,-76],tu=Math.hypot(eu[0]-ai[0],eu[1]-ai[1]),vr=[(eu[0]-ai[0])/tu,(eu[1]-ai[1])/tu],ou=(()=>{let e=[-vr[1],vr[0]];return(2-ai[0])*e[0]+(13-ai[1])*e[1]<0&&(e=[-e[0],-e[1]]),e})();function _w(e,t){const o=e-ai[0],n=t-ai[1],a=(o*vr[0]+n*vr[1])/tu,i=o*ou[0]+n*ou[1],s=4.5+1.1*Math.min(1.2,Math.max(0,a)),r=Math.pow(Math.max(0,1-Math.max(0,i-3)/36),2.4),l=In(-52,-3,i),u=In(-3,3,i),c=(l+(r-l)*u)*(1-.03*(1-Math.abs(Wu((i+3)/6)*2-1)));return s*c*In(1.6,.95,a)*In(-2.5,-.8,a)}function v1(e,t){let o=_w(e,t)+2.3*In(8,-80,t)+1.3*In(30,120,t);o+=.55*(lh(e*.022+3.1,t*.022-1.7,3)-.5)+.12*(Ip(e*.16,t*.16)-.5);const n=e-5,a=t+15,i=Math.sqrt(n*n+a*a);if(i>200){const s=n/i,r=a/i;o+=In(200,640,i)*(9+34*lh(s*2.3+7.7,r*2.3+3.3,3)+10*Ip(s*9+1,r*9+2))}return o}const Dw=1.42,Ww=.35,Gw=(e,t,o)=>{const n=Math.max(o-Math.abs(e-t),0)/o;return Math.max(e,t)+n*n*o*.25},ch=new WeakMap;function Vw(e){let t=ch.get(e);if(t&&t.vp===e.position&&t.vt===e.target&&t.vf===e.fov)return t;const o=[...ja.map(a=>a.t),er],n=o.length;return t={vp:e.position,vt:e.target,vf:e.fov,pos:ra([...ja.map(a=>a.pos),e.position]),tgt:ra([...ja.map(a=>a.tgt),e.target]),idx:Gf(o,o.map((a,i)=>i/(n-1)),!0),fov:Gf(o,[...ja.map(a=>a.fov),e.fov],!0),bank:Gf(o,[...ja.map(a=>a.bank),0],!0)},ch.set(e,t),t}function lv(e,t,o,n){const a=Wu(e.idx(t));e.pos.getPoint(a,o),e.tgt.getPoint(a,n);const i=v1(o.x,o.z);return Number.isFinite(i)&&(o.y=Gw(o.y,i+Dw,Ww)),a}const Ow=.5;function cv(e){const t=e-mn.beat;return t<-.12||t>2?0:Ow*In(-.12,0,t)*Math.exp(-Math.max(0,t)/.3)}const nu={uPoppyArt:{value:null},uPoppyArtInfo:{value:new Yo(4/3,0,1.15,0)},uPoppyEye:{value:new F(2,2.55,13)},uPoppyFwd:{value:new F(0,0,-1)},uPoppyRight:{value:new F(.83,0,0)},uPoppyUp:{value:new F(0,.47,0)},uPoppyPE:{value:new F(2,2.55,13)},uPoppyPF:{value:new F(0,0,-1)},uPoppyPR:{value:new F(1.2,0,0)},uPoppyPU:{value:new F(0,1.6,0)},uPoppyDraw:{value:new Yo(1e3,1,0,0)},uPoppyVel:{value:new Yo(0,0,0,0)},uPoppyRot:{value:new Yo(0,0,0,0)},uPoppyFx:{value:new Yo(0,0,0,0)}};let _s=0,Vr=0,uh=0;function qw(){if(_s===0&&(_s=1,!(typeof document>"u")))try{const e=new li().load(Nw,t=>{const o=t.image,n=o&&(o.naturalWidth||o.width),a=o&&(o.naturalHeight||o.height);n>0&&a>0&&(nu.uPoppyArtInfo.value.x=n/a),nu.uPoppyArt.value=t,_s=2},void 0,()=>{_s=3});e.colorSpace=Na,e.anisotropy=4}catch{_s=3}}const Uw=.024,Fp=new F(0,1,0),ki=new F,tr=new F,or=new F,Or=new F,fh=new F,ph=new F,dh=new F,hh=new F,mh=new F,vh=new F,gh=new F,Vf=new F,yh=new F;function Mc(e,t,o,n,a,i){n.subVectors(t,e),n.lengthSq()>1e-10||n.set(0,0,-1),n.normalize(),a.crossVectors(n,o),a.lengthSq()>1e-10||a.set(1,0,0),a.normalize(),i.crossVectors(a,n).normalize()}const cc=(e,t)=>Number.isFinite(e)?e:t;function xh(e,t,o,n,a,i){const s=nu,r=Number.isFinite(o&&o.exposure)&&o.exposure>0?o.exposure:.85;s.uPoppyArtInfo.value.z=.98/r,_s===2&&!!s.uPoppyArt.value?n<.05?Vr=1:Vr=Math.min(1,Vr+Math.max(0,n-uh)*er/.5):Vr=0,uh=n,s.uPoppyArtInfo.value.y=Vr,Mc(e.position,t,e.up,ki,tr,or);const u=Number.isFinite(e.aspect)&&e.aspect>0?e.aspect:16/9,c=Math.tan(Ye.degToRad(cc(e.fov,50))*.5),f=c*u;s.uPoppyEye.value.copy(e.position),s.uPoppyFwd.value.copy(ki),s.uPoppyRight.value.copy(tr).multiplyScalar(f),s.uPoppyUp.value.copy(or).multiplyScalar(c),Vf.fromArray(o.position),yh.fromArray(o.target),Mc(Vf,yh,Fp,mh,vh,gh);const h=Math.max(.2,cc(s.uPoppyArtInfo.value.x,4/3)),m=Math.tan(Ye.degToRad(qt(cc(o.fov,50),e))*.5),d=m*u;let p,v;d/m>=h?(p=d,v=d/h):(v=m,p=m*h),s.uPoppyPE.value.copy(Vf),s.uPoppyPF.value.copy(mh),s.uPoppyPR.value.copy(vh).multiplyScalar(1/p),s.uPoppyPU.value.copy(gh).multiplyScalar(1/v);const g=n*er;if(!a){s.uPoppyDraw.value.set(1e3,1,0,0),s.uPoppyVel.value.set(0,0,0,0),s.uPoppyRot.value.set(0,0,0,0),s.uPoppyFx.value.set(0,0,0,0);return}s.uPoppyDraw.value.set(g,In(mn.allReal[0],mn.allReal[1],g),1-In(mn.inkOff[0],mn.inkOff[1],g),1);const x=In(.4,1.4,g)*(1-In(19.5,21,g));let b=0,A=0,y=0,w=0,M=0;if(x>0&&i){lv(i,Math.min(er,g+Uw),Or,fh),Or.sub(e.position),b=Or.dot(ki),A=Or.dot(tr)/f,y=Or.dot(or)/c,Mc(e.position,fh,Fp,ph,dh,hh);const z=Math.max(.2,ki.dot(ph));w=ki.dot(dh)/(z*f),M=ki.dot(hh)/(z*c)}const L=z=>Math.max(-.5,Math.min(.5,cc(z,0)));s.uPoppyVel.value.set(L(b),L(A),L(y),x),s.uPoppyRot.value.set(L(w),L(M),cv(g),0);const k=mn.ghost;s.uPoppyFx.value.set(.36*In(k[0],k[1],g)*(1-In(k[2],k[3],g)),In(mn.ghostDry[0],mn.ghostDry[1],g),0,0)}function Bw(e,t,o,n,a){qw();const i=Wu(Number.isFinite(n)?n:1);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix(),xh(e,t,o,1,!1,null);return}const s=i*er,r=Vw(o);lv(r,s,e.position,t);let l=r.bank(s);const u=cv(s);if(u>1e-4){const c=s-mn.beat;Mc(e.position,t,Fp,ki,tr,or);const f=.035*u*Math.sin(Math.PI*2*7.5*c),h=.022*u*Math.sin(Math.PI*2*5.1*c+1.3);e.position.addScaledVector(or,f).addScaledVector(tr,h),t.addScaledVector(or,f*.4).addScaledVector(tr,h*.4),l+=.011*u*Math.sin(Math.PI*2*6.3*c+.4)}e.fov=qt(r.fov(s),e),S0(e,t,l),e.updateProjectionMatrix(),xh(e,t,o,i,!0,r)}const Me=e=>{const t=(+e).toFixed(5);return t.includes(".")?t:t+".0"},Gu=(e,t)=>{const o=Math.hypot(e,t);return[e/o,t/o]},bh=Gu(2+17.8,13+43.3),wh=Gu(2-3.05,13-6.95),Mh=Gu(2-2.3,13-5.85),uv=v1(Ea.seed[0],Ea.seed[1]),au=Gu(9-Ea.seed[0],-86-Ea.seed[1]),Lh=[-au[1],au[0]],Of=(()=>{const e=[Ea.seed[0]-2,uv+7-2.55,Ea.seed[1]-13],t=Math.hypot(...e);return e.map(o=>o/t)})(),Hw=`
// Poppy field (Monet 1873) arrival: "into the brushstrokes - the painting is traced once more".
// The painting is camera-projected from the painter's eye onto an analytic proxy of the land. An unseen pen then
// traces the world's own lines (edges of the live frame) over it, stroke by stroke, anchored to the world through an
// conformal chart centred 60 m behind the painter; behind each stroke the paint melts into the live frame. First only the
// crest corner in front of the lens, then outward while the camera flies, until everything is real.
uniform sampler2D uPoppyArt;
uniform vec4 uPoppyArtInfo;
uniform vec3 uPoppyEye;
uniform vec3 uPoppyFwd;
uniform vec3 uPoppyRight;
uniform vec3 uPoppyUp;
uniform vec3 uPoppyPE;
uniform vec3 uPoppyPF;
uniform vec3 uPoppyPR;
uniform vec3 uPoppyPU;
uniform vec4 uPoppyDraw;
uniform vec4 uPoppyVel;
uniform vec4 uPoppyRot;
uniform vec4 uPoppyFx;

float poppySs(float a, float b, float x) {
  float t = clamp((x - a) / (b - a), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}
float poppyHash(vec2 q) {
  vec3 p3 = fract(vec3(q.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float poppyNoise(vec2 q) {
  vec2 i = floor(q);
  vec2 f = fract(q);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = poppyHash(i);
  float b = poppyHash(i + vec2(1.0, 0.0));
  float c = poppyHash(i + vec2(0.0, 1.0));
  float d = poppyHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
// the poppy ridge (layout hillAt) plus the meadow tilt towards the tree row; the small noise terms are left out
float poppyHill(vec2 q) {
  vec2 d = q - vec2(-44.0, -24.0);
  float t = dot(d, vec2(${Me(vr[0])}, ${Me(vr[1])})) * ${Me(1/tu)};
  float n = dot(d, vec2(${Me(ou[0])}, ${Me(ou[1])}));
  float hh = 4.5 + 1.1 * clamp(t, 0.0, 1.2);
  float fr = pow(max(1.0 - max(n - 3.0, 0.0) / 36.0, 1.0e-6), 2.4);
  float bk = poppySs(-52.0, -3.0, n);
  float k = poppySs(-3.0, 3.0, n);
  float fall = mix(bk, fr, k) * (1.0 - 0.03 * (1.0 - abs(clamp((n + 3.0) / 6.0, 0.0, 1.0) * 2.0 - 1.0)));
  return hh * fall * poppySs(1.6, 0.95, t) * poppySs(-2.5, -0.8, t);
}
float poppyGround(vec2 q) {
  return poppyHill(q) + 2.3 * poppySs(8.0, -80.0, q.y) + 1.3 * poppySs(30.0, 120.0, q.y);
}
// first hit of the ray with the height field (-1 = none within 400 m)
float poppyMarch(vec3 ro, vec3 rd) {
  float t = 0.1;
  float tp = 0.1;
  float hit = -1.0;
  for (int i = 0; i < 48; i++) {
    vec3 q = ro + rd * t;
    float h = q.y - poppyGround(q.xz);
    if (h < 0.0) { hit = t; break; }
    if (t > 400.0 || (q.y > 45.0 && rd.y > 0.0)) break;
    tp = t;
    t += clamp(max(h * 0.6, t * 0.1), 0.05, 1.5 + 0.25 * t);
  }
  if (hit > 0.0) {
    float a = tp;
    float b = hit;
    for (int j = 0; j < 6; j++) {
      float m = 0.5 * (a + b);
      vec3 q = ro + rd * m;
      if (q.y - poppyGround(q.xz) < 0.0) b = m; else a = m;
    }
    hit = 0.5 * (a + b);
  }
  return hit;
}
// vertical card through c (xz) with unit normal nm (xz); lat = lateral range, yr = height range.
// returns the ray distance (1e6 = miss) and the card coordinates (lateral, y) in lc
float poppyCard(vec3 ro, vec3 rd, vec2 c, vec2 nm, vec2 lat, vec2 yr, out vec2 lc) {
  lc = vec2(9.0);
  float dn = dot(rd.xz, nm);
  if (abs(dn) < 1.0e-5) return 1.0e6;
  float t = dot(c - ro.xz, nm) / dn;
  if (t <= 0.05) return 1.0e6;
  vec3 q = ro + rd * t;
  float l = dot(q.xz - c, vec2(-nm.y, nm.x));
  lc = vec2(l, q.y);
  if (l < lat.x || l > lat.y || q.y < yr.x || q.y > yr.y) return 1.0e6;
  return t;
}
// painter's-eye projection: d = offset from the projector (or a direction); returns (painting uv, depth)
vec3 poppyProj(vec3 d) {
  float z = dot(d, uPoppyPF);
  float iz = 1.0 / max(z, 1.0e-3);
  vec2 q = vec2(dot(d, uPoppyPR), dot(d, uPoppyPU)) * iz;
  return vec3(0.5 + 0.5 * q, z);
}
// deckled edge of the canvas: 1 inside the painting, 0 outside (or behind the painter)
float poppyFrame(vec3 pj, float asp) {
  vec2 e2 = min(pj.xy, 1.0 - pj.xy);
  float e = min(e2.x, e2.y) + (poppyNoise(pj.xy * vec2(asp, 1.0) * 90.0) - 0.5) * 0.008;
  return poppySs(-0.004, 0.006, e) * step(0.02, pj.z);
}
// two rotated grids of elongated paint dabs in painting space.
// returns (dab centre uv, dab hash, inside weight); bristle = streak phase across the dab
vec4 poppyDab(vec2 puv, float asp, out float bristle) {
  vec2 q = vec2(puv.x * asp, puv.y) * 120.0;
  float be = 9.0;
  vec2 bc = puv;
  float bh = poppyHash(floor(q * 0.37) + 7.0);
  bristle = 0.5;
  for (int k = 0; k < 2; k++) {
    float fk = float(k);
    float an = mix(0.42, -0.38, fk);
    float cs = cos(an);
    float sn = sin(an);
    vec2 off = fk * vec2(0.5, 0.37);
    vec2 r = vec2(cs * q.x + sn * q.y, -sn * q.x + cs * q.y) + off;
    vec2 cell = floor(r);
    float h = poppyHash(cell + fk * 19.7);
    vec2 jit = (vec2(h, fract(h * 7.13)) - 0.5) * 0.36;
    vec2 g = fract(r) - 0.5 - jit;
    float e = (g.x * g.x / 0.36 + g.y * g.y / 0.13) * (0.85 + 0.3 * fract(h * 3.7));
    if (e < be) {
      be = e;
      vec2 c = cell + 0.5 + jit - off;
      vec2 cq = vec2(cs * c.x - sn * c.y, sn * c.x + cs * c.y) / 120.0;
      bc = vec2(cq.x / asp, cq.y);
      bh = h;
      bristle = sin(g.y * 48.0 + h * 12.0) * 0.5 + 0.5;
    }
  }
  return vec4(bc, bh, 1.0 - poppySs(0.75, 1.0, be));
}
`,et=Ea,jw=`
// red / green boundary of the field (layout edgeX, simplified polyline in z): poppies grow at x < poppyEdgeX(z)
float poppyEdgeX(float z) {
  float x = -14.0;
  x = mix(x, -3.6, clamp((z + 120.0) / 73.0, 0.0, 1.0));
  x = mix(x, 1.3, clamp((z + 47.0) / 36.0, 0.0, 1.0));
  x = mix(x, 3.8, clamp((z + 11.0) / 25.0, 0.0, 1.0));
  x = mix(x, 1.5, clamp((z - 14.0) / 26.0, 0.0, 1.0));
  x = mix(x, -6.0, clamp((z - 40.0) / 40.0, 0.0, 1.0));
  return x;
}
// When the pen reaches the world point x (seconds; sky = 1: by direction rd only, the sky is at infinity).
// Phase 1: only the crest corner (the upper pair, the big tree, the poppies round them, the sky behind the crown),
// from its centre outward. Phase 2 (after the beat): outward from that corner, faster towards the farm and the tree
// row (the way the camera swings) and faster the farther it goes; the high clouds come last, on the way back.
// nz = world noise in -0.5..0.5.
float poppyOrder(vec3 x, float sky, vec3 rd, float nz) {
  vec2 d = x.xz - vec2(${Me(et.seed[0])}, ${Me(et.seed[1])});
  float yb = max(x.y - ${Me(uv+1)}, 0.0) * 0.45;
  float rb = length(vec3(d.x, yb, d.y));
  float rB = ${Me(et.blockR)} * (1.0 + 0.4 * nz);
  float t1 = ${Me(mn.block[0])} + ${Me(mn.block[1]-mn.block[0])} * pow(clamp(rb / max(rB, 1.0), 1.0e-4, 1.0), ${Me(et.blockPow)});
  float a = dot(d, vec2(${Me(au[0])}, ${Me(au[1])}));
  float b = dot(d, vec2(${Me(Lh[0])}, ${Me(Lh[1])}));
  float re = length(vec3(a > 0.0 ? a * ${Me(et.farK)} : a, yb, b));
  float u = max(re - ${Me(et.blockR*.8)} + 6.0 * nz, 0.0);
  float t2 = ${Me(mn.spread)} + u / (${Me(et.v0)} + ${Me(et.vk)} * u);
  float tg = rb < rB ? t1 : t2;
  float ang = acos(clamp(dot(rd, vec3(${Me(Of[0])}, ${Me(Of[1])}, ${Me(Of[2])})), -1.0, 1.0));
  float aB = ${Me(et.skyBlock)} * (1.0 + 0.6 * nz);
  // the low sky follows round from the corner; the high clouds wait by elevation and are drawn on the way back
  float el = asin(clamp(rd.y, -1.0, 1.0));
  float ts = ang < aB ? ${Me(mn.sky[0])} + 0.9 * ang / max(aB, 0.01)
                      : max(${Me(mn.sky[1])} + ${Me(et.skyK)} * max(ang - ${Me(et.skyBlock)}, 0.0) + 0.5 * nz,
                            ${Me(et.skyEl[0])} + ${Me(et.skyEl[1])} * max(el - 0.06, 0.0) + 0.4 * nz);
  return min(mix(tg, ts, sky), ${Me(mn.last)} + 0.35 * nz);
}
// One family of pen strokes in the angular chart, in units of the stroke width (xy.x across, xy.y along).
// The lanes meander a little; each lane is cut into strokes of length L with their own start.
// Returns x = offset across the stroke (-1..1 at its edge; the body tapers to a point at both ends),
// y = 0..1 along the stroke, z, w = stroke hashes.
vec4 poppyLane(vec2 xy, float L, float fam) {
  float wob = poppyNoise(vec2(xy.y * 0.35 + fam * 5.0, xy.x * 0.21)) - 0.5;
  float x = xy.x + 0.9 * wob;
  float li = floor(x);
  float fx = x - li;
  float off = poppyHash(vec2(li, fam + 2.0));
  float y = xy.y / L + off;
  float si = floor(y);
  float fy = y - si;
  float h = poppyHash(vec2(li * 1.37 + si * 7.11, fam + 3.0));
  float h2 = poppyHash(vec2(si * 0.91 + 4.0, li * 0.53 + fam));
  float prof = pow(max(sin(3.14159265 * fy), 1.0e-4), 0.6);
  float acr = (fx - 0.5 - 0.18 * (h2 - 0.5)) * 2.0 / (0.3 + 0.7 * prof);
  return vec4(acr, fy, h, h2);
}
// A loose loop of one stroke round a poppy corolla, one per jittered cell (q in cell units).
// Returns x = distance from the loop line (cell units, < 0 inside), y = 0..1 round the loop in pen order, z, w = hashes.
vec4 poppyLoop(vec2 q, float fam) {
  vec2 c = floor(q);
  float h = poppyHash(c + fam * 7.3);
  float h2 = poppyHash(c.yx + 11.0 + fam);
  vec2 v = q - (c + 0.5 + (vec2(h, h2) - 0.5) * 0.2);
  float an = atan(v.y, v.x + 1.0e-6);
  float s = fract((an - h * 6.2831853) / 6.2831853);
  float R = (0.22 + 0.06 * h2) * (1.0 + 0.1 * sin(an * 2.0 + h * 9.0) + 0.12 * s);
  return vec4(length(v * vec2(1.0, 1.0 + 0.25 * (h - 0.5))) - R, s, h, h2);
}
// pressure of the hand along a stroke: a heavy blot where the pen lands, an even body, the pen lifting at the end
float poppyPress(float s, float h) {
  return (0.78 + 0.5 * exp(-s * s / 0.008)) * mix(1.0, 0.3, poppySs(0.68, 1.0, s)) * (0.85 + 0.3 * h);
}
// dry brush: bristle streaks along the stroke, breaking up more towards its end
float poppyDry(float acr, float s, float h) {
  float n = poppyNoise(vec2(acr * 3.2 + h * 17.0, s * 3.0 + h * 5.0));
  float th = 0.16 + 0.5 * s * s;
  return poppySs(th, th + 0.22, n);
}
// how long the pen has been past (gate), the darker pen tip, and the ink drying away afterwards
vec3 poppyPen(float tp, float ts) {
  float g = poppySs(0.0, 0.04, ts - tp);
  float tip = (1.0 - poppySs(0.0, 0.14, ts - tp)) * g;
  float life = 1.0 - poppySs(tp + ${Me(et.hold[0])}, tp + ${Me(et.hold[1])}, ts);
  return vec3(g, tip, life);
}
// melt of the paint under one stroke: opens behind the pen next to the drawn lines first, from the belly of the
// brush out to its bristled sides
float poppyMelt(float tp, float ts, float nearL, float acr, float n, float bristle) {
  float sy = min(abs(acr), 1.6);
  float tm = tp + mix(${Me(et.dlyFar)}, ${Me(et.dlyNear)}, nearL) * (0.75 + 0.5 * n) + ${Me(et.side)} * sy * sy;
  return poppySs(tm, tm + ${Me(et.fade)}, ts + ${Me(et.bris)} * (bristle - 0.5));
}
`,Kw=`
// Every stroke at one octave of the chart. A = (azimuth, elevation) from the painter's eye (radians), W = stroke
// width (radians), wpx = the same in pixels. tb = when the pen reaches this point (s), ts = clock, e = live edge
// strength, wv = 1 for an upright edge, nearL = near a strong edge, pk = poppy weight, sk = sky.
// Returns x = ink 0..1, y = melt 0..1.
vec2 poppyStrokes(vec2 A, float W, float wpx, float tb, float ts, float e, float wv, float nearL, float pk, float sk) {
  vec2 q = A / W;
  float n = poppyNoise(q * 0.37 + 3.0);
  // V: quick upright flicks up the grass stems (their upright edges), poppy stalks, trunks, poplars and the figures
  vec4 sv = poppyLane(mat2(0.99756, 0.06976, -0.06976, 0.99756) * q, 5.0, 1.0);
  float tv = tb + ${Me(et.jit*2)} * (sv.z - 0.5) + (sv.y - 0.5) * (${Me(et.penV[0])} + ${Me(et.penV[1])} * sv.w);
  // H: long strokes along the slope, the horizon, the eaves and the cloud banks (half of them run backward)
  vec4 sh = poppyLane(mat2(0.99875, -0.04998, 0.04998, 0.99875) * (q.yx / 1.3), 7.0, 2.0);
  float shy = sh.w > 0.5 ? 1.0 - sh.y : sh.y;
  float th = tb + ${Me(et.jit*2)} * (sh.z - 0.5) + (shy - 0.5) * (${Me(et.penH[0])} + ${Me(et.penH[1])} * sh.w);
  // L: one loop round a poppy corolla
  vec4 sl = poppyLoop(q / 2.6, 3.0);
  float tl = tb + ${Me(et.jit*2)} * (sl.z - 0.5) + (sl.y - 0.5) * (${Me(et.penL[0])} + ${Me(et.penL[1])} * sl.w);
  vec3 pv = poppyPen(tv, ts);
  vec3 ph = poppyPen(th, ts);
  vec3 pl = poppyPen(tl, ts);
  float prV = poppyPress(sv.y, sv.w);
  float prH = poppyPress(shy, sh.w);
  float prL = poppyPress(sl.y, sl.w);
  // the traced lines: the live frame's own edges inside the body of each stroke, heavier where the hand presses
  float eh = e * (1.0 + 1.2 * sk);
  float lv = max(poppySs(${Me(et.lineLo)} / prV, ${Me(et.lineHi)} / prV, e), poppySs(${Me(et.lineLo*.6)}, ${Me(et.lineHi*.6)}, e) * pv.y);
  float lh = max(poppySs(${Me(et.lineLo)} / prH, ${Me(et.lineHi)} / prH, eh), poppySs(${Me(et.lineLo*.6)}, ${Me(et.lineHi*.6)}, eh) * ph.y);
  float bv = (1.0 - poppySs(0.7, 1.0, abs(sv.x))) * step(sv.z, 0.72) * (1.0 - sk);
  float bh = (1.0 - poppySs(0.7, 1.0, abs(sh.x))) * step(sh.z, 0.78);
  float iv = lv * wv * bv * poppyDry(sv.x, sv.y, sv.z) * min(prV, 1.0) * pv.x * pv.z;
  float ih = lh * (1.0 - 0.7 * wv) * bh * poppyDry(sh.x, shy, sh.z) * min(prH, 1.0) * ph.x * ph.z;
  // poppies: the loop itself, a little darker over the red
  float hl = 0.55 * prL;
  float il = (1.0 - poppySs(hl, hl + 0.9, abs(sl.x) * 2.6 * wpx)) * pk * step(sl.z, ${Me(et.loops)}) * poppyDry(sl.x * 4.0, sl.y, sl.z)
             * min(prL, 1.0) * pl.x * pl.z;
  float ink = max(max(iv, ih), il);
  // the melt: the long strokes open the paint everywhere, the upright ones next to their lines, a loop opens the
  // flower inside it as soon as it closes; a last wash makes sure every point has melted soon after its pen time
  float mH = poppyMelt(th, ts, nearL, sh.x, n, poppyNoise(vec2(sh.x * 3.0 + sh.z * 9.0, shy * 6.0)));
  float mV = poppyMelt(tv, ts, nearL, sv.x, n, poppyNoise(vec2(sv.x * 3.0 + sv.z * 9.0, sv.y * 6.0))) * poppySs(0.15, 0.55, nearL) * wv;
  float tlc = tb + ${Me(et.jit*2)} * (sl.z - 0.5) + 0.5 * (${Me(et.penL[0])} + ${Me(et.penL[1])} * sl.w);
  float mL = poppySs(tlc + 0.12, tlc + 0.12 + ${Me(et.fade)}, ts) * step(sl.x, 0.0) * step(sl.z, ${Me(et.loops)}) * pk;
  float wash = poppySs(tb + ${Me(et.wash[0])}, tb + ${Me(et.wash[1])}, ts + 0.3 * (n - 0.5));
  float m = max(max(mH, mV), max(mL, wash));
  // a contour never melts before it is drawn
  float tL = mix(th, tv, step(0.5, wv));
  m = mix(m, min(m, poppySs(tL + 0.1, tL + 0.1 + ${Me(et.fade)}, ts)), poppySs(0.2, 0.6, max(lv * wv, lh)) * (1.0 - wash));
  return vec2(ink, m);
}
`,Yw=`
vec3 arrivalPoppy(vec3 live, vec2 uv, float p, float envelope) {
  vec2 sn = uv * 2.0 - 1.0;
  vec3 ro = uPoppyEye;
  vec3 rd = normalize(uPoppyFwd + sn.x * uPoppyRight + sn.y * uPoppyUp);
  float asp = max(uPoppyArtInfo.x, 0.2);
  // 1) proxy land: height field, the horizon tree row card, the crest grove card
  vec2 lc;
  vec2 lj;
  float tg = poppyMarch(ro, rd);
  float tgg = tg > 0.0 ? tg : 1.0e6;
  float tcard = min(poppyCard(ro, rd, vec2(55.0, -87.6), vec2(0.0, 1.0), vec2(-71.0, 69.0), vec2(-1.0, 14.2), lc),
                    poppyCard(ro, rd, vec2(-17.8, -43.3), vec2(${Me(bh[0])}, ${Me(bh[1])}), vec2(-7.0, 50.0), vec2(-1.0, 22.5), lc));
  float isCard = step(tcard, tgg) * step(tcard, 1.0e5);
  float tb = min(tgg, tcard);
  // figure cards (soft ellipses): Camille with her parasol, and Jean
  float tc = poppyCard(ro, rd, vec2(3.05, 6.95), vec2(${Me(wh[0])}, ${Me(wh[1])}), vec2(-1.05, 1.05), vec2(-0.2, 2.0), lc);
  float tj = poppyCard(ro, rd, vec2(2.3, 5.85), vec2(${Me(Mh[0])}, ${Me(Mh[1])}), vec2(-0.55, 0.55), vec2(-0.2, 1.25), lj);
  vec2 ec = vec2(lc.x / 1.05, (lc.y - 0.85) / 1.15);
  vec2 ej = vec2(lj.x / 0.55, (lj.y - 0.5) / 0.72);
  float ac = tc < tb ? 1.0 - poppySs(0.72, 1.0, dot(ec, ec)) : 0.0;
  float aj = tj < tb ? 1.0 - poppySs(0.72, 1.0, dot(ej, ej)) : 0.0;
  bool jf = aj > 0.0 && tj < tc;
  float tf = jf ? tj : tc;
  float af = jf ? aj : ac;
  // 2) the painter's-eye projection of the canvas: base hit, the land behind a tree card, the figure card
  vec3 xb = ro + rd * min(tb, 1.0e5);
  vec3 xg = ro + rd * min(tgg, 1.0e5);
  vec3 xf = ro + rd * min(tf, 1.0e5);
  vec3 pb = poppyProj(mix(xb - uPoppyPE, rd, step(1.0e5, tb)));
  vec3 pg = poppyProj(mix(xg - uPoppyPE, rd, step(1.0e5, tgg)));
  vec3 pf = poppyProj(xf - uPoppyPE);
  vec2 gx = dFdx(pb.xy);
  vec2 gy = dFdy(pb.xy);
  float gmax = max(length(gx), length(gy));
  float cellPx = 0.00833 / max(gmax, 1.0e-6);
  float gk = min(1.0, 0.004 / max(gmax, 1.0e-6));
  gx *= gk;
  gy *= gk;
  float wq = poppySs(14.0, 30.0, cellPx);
  float bristle;
  vec4 dab = poppyDab(clamp(pb.xy, -2.0, 3.0), asp, bristle);
  vec2 uq = mix(pb.xy, mix(dab.xy, pb.xy, 0.25), wq * dab.w);
  // 3) motion blur from the per-pixel depth: screen shift over the shutter time
  float zf = min(af > 0.5 ? tf : tb, 1.0e5) * max(dot(rd, uPoppyFwd), 0.05);
  vec2 duv = 0.5 * uPoppyVel.w * ((uPoppyVel.x * sn - uPoppyVel.yz) / max(zf, 0.6) + uPoppyRot.xy);
  duv *= min(1.0, 0.035 / max(length(duv), 1.0e-6));
  vec2 dp = gx * (duv.x * resolution.x) + gy * (duv.y * resolution.y);
  dp *= min(1.0, 0.05 / max(length(dp), 1.0e-6));
  // texture reads, all in uniform control flow: painting 5, live 4 (blur 2, edge 2)
  vec2 px1 = vec2(1.25) / max(resolution, vec2(1.0));
  vec3 a0 = textureGrad(uPoppyArt, clamp(uq, 0.001, 0.999), gx, gy).rgb;
  vec3 a1 = textureGrad(uPoppyArt, clamp(uq + 0.5 * dp, 0.001, 0.999), gx, gy).rgb;
  vec3 a2 = textureGrad(uPoppyArt, clamp(uq - 0.5 * dp, 0.001, 0.999), gx, gy).rgb;
  vec3 a3 = textureGrad(uPoppyArt, clamp(pf.xy, 0.001, 0.999), gx, gy).rgb;
  vec3 a4 = textureGrad(uPoppyArt, clamp(pg.xy, 0.001, 0.999), gx, gy).rgb;
  vec3 l1 = texture2D(tDiffuse, clamp(uv + 0.5 * duv, 0.0, 1.0)).rgb;
  vec3 l2 = texture2D(tDiffuse, clamp(uv - 0.5 * duv, 0.0, 1.0)).rgb;
  vec3 lx = texture2D(tDiffuse, clamp(uv + vec2(px1.x, 0.0), 0.0, 1.0)).rgb;
  vec3 ly = texture2D(tDiffuse, clamp(uv + vec2(0.0, px1.y), 0.0, 1.0)).rgb;
  vec3 lb = (live + l1 + l2) / 3.0;
  // tree cards keep only the foliage and the pink roof; painted sky / cloud on a card (bright, grey-blue, not red)
  // falls through to the land or sky behind it, as long as that is still inside the canvas
  float skyish = poppySs(0.2, 0.34, inkLuma(a0)) * poppySs(0.55, 0.8, a0.b / max(a0.g, 1.0e-3)) * (1.0 - poppySs(0.15, 0.3, a0.r - a0.g));
  float keep = 1.0 - skyish * isCard * poppyFrame(pg, asp);
  // 4) the world point this pixel shows (the same point the painting is read from) and its chart, centred 60 m
  // behind the painter: azimuth x elevation on the cards and the sky (the sky by direction only), azimuth x
  // ln(ground distance) on the land - both conformal, so a stroke keeps its shape anywhere. Anchored to the world.
  float tA = af > 0.5 ? tf : mix(tgg, tb, step(0.5, keep));
  float isSky = step(1.0e5, tA);
  float onCard = max(step(0.5, af), isCard * step(0.5, keep)) * (1.0 - isSky);
  vec3 xA = ro + rd * min(tA, 1.0e5);
  vec3 dA = mix(xA - vec3(${Me(et.chart[0])}, ${Me(et.chart[1])}, ${Me(et.chart[2])}), rd, isSky);
  float onG = (1.0 - onCard) * (1.0 - isSky);
  float rh = length(dA.xz);
  vec2 A = vec2(atan(dA.x, -dA.z + 1.0e-6), mix(atan(dA.y, rh + 1.0e-6), log(max(rh, 0.5)), step(0.5, onG)));
  // pixel footprint in the chart (analytic, so silhouettes do not jump octave; grazing ground counts a little
  // longer) and the two octaves of strokes
  float pixAng = 2.0 * length(uPoppyUp) / max(resolution.y, 1.0);
  float fG = min(tA, 1.0e5) / max(mix(length(dA), rh, step(0.5, onG)), 0.3) * mix(1.0, inversesqrt(max(abs(rd.y), 0.05)), step(0.5, onG));
  float fpx = clamp(pixAng * mix(fG, 1.0, isSky), 1.0e-6, 0.05);
  float lvl = log2(fpx * ${Me(et.npx)} / 0.0005);
  float k0 = floor(lvl);
  float fo = lvl - k0;
  float Wa = 0.0005 * exp2(k0 + 1.0);
  float wpa = ${Me(et.npx)} * exp2(1.0 - fo);
  // 5) the live frame's own edges (relative luma gradient) and what kind of place this is
  float L0 = inkLuma(live);
  float Lx = inkLuma(lx);
  float Ly = inkLuma(ly);
  float inv = 1.0 / (clamp((L0 + Lx + Ly) / 3.0, 0.0, 4.0) + 0.035);
  float ex = clamp((Lx - L0) * inv, -8.0, 8.0);
  float ey = clamp((Ly - L0) * inv, -8.0, 8.0);
  float eL = sqrt(ex * ex + ey * ey);
  float wv = poppySs(0.3, 0.7, abs(ex) / (abs(ex) + abs(ey) + 1.0e-4));
  float nearL = poppySs(0.12, 0.5, eL);
  float redL = max((lb.r - max(lb.g, lb.b)) / (lb.r + lb.g + lb.b + 0.02), (a0.r - max(a0.g, a0.b)) / (a0.r + a0.g + a0.b + 0.02));
  float slope = poppySs(-1.5, 4.0, poppyEdgeX(xA.z) - xA.x) * (1.0 - onCard) * (1.0 - isSky);
  float pk = slope * (0.25 + 0.75 * poppySs(0.08, 0.3, redL));
  float nz = mix(poppyNoise(xA.xz * 0.16 + xA.y * 0.11) - 0.5 + 0.5 * (poppyNoise(xA.xz * 0.55 + xA.y * 0.4 + 7.0) - 0.5),
                 poppyNoise(rd.xz / (abs(rd.y) + 0.35) * 6.0) - 0.5, isSky);
  float tpen = poppyOrder(xA, isSky, rd, nz);
  float ts = uPoppyDraw.x;
  vec2 s0 = poppyStrokes(A, Wa, wpa, tpen, ts, eL, wv, nearL, pk, isSky);
  vec2 s1 = poppyStrokes(A, 2.0 * Wa, 2.0 * wpa, tpen, ts, eL, wv, nearL, pk, isSky);
  vec2 sk = mix(s0, s1, fo);
  float mReal = clamp(max(sk.y, uPoppyDraw.y), 0.0, 1.0);
  float ink = clamp(sk.x * uPoppyDraw.z, 0.0, 1.0) * ${Me(et.inkMax)};
  // 6) colours. ebauche (outside the canvas) = umber wash normalised to 0.9 x the live luminance
  float gain = uPoppyArtInfo.z;
  float ready = clamp(uPoppyArtInfo.y, 0.0, 1.0);
  float lum = inkLuma(lb);
  vec3 tint = mix(vec3(0.105, 0.064, 0.036), vec3(0.34, 0.29, 0.22), poppySs(0.0, 0.4, lum));
  float wash = 0.86 + 0.14 * poppyNoise(xA.xz * 0.9 + xA.y * 0.7);
  vec3 eb = tint * ((0.9 * lum + 0.003) * wash / max(inkLuma(tint), 1.0e-3));
  float rough = wq * dab.w;
  float shade = 1.0 - rough * (0.06 * (1.0 - bristle) * poppySs(20.0, 40.0, cellPx) + 0.12 * (1.0 - dab.w));
  float fb = poppyFrame(pb, asp) * ready;
  float fg = poppyFrame(pg, asp) * ready;
  float ff = poppyFrame(pf, asp) * ready;
  vec3 art = (a0 + a1 + a2) * (gain * shade / 3.0);
  vec3 land = mix(mix(eb, a4 * gain, fg), mix(eb, art, fb), keep);
  vec3 painted = mix(land, mix(eb, a3 * gain, ff), af);
  vec3 col = mix(painted, lb, mReal);
  // the wet edge of the melting paint darkens a touch; the ink is umber, deep green over the greens (darkening only)
  col *= 1.0 - 0.1 * clamp(mReal * (1.0 - mReal) * 4.0, 0.0, 1.0);
  float grn = poppySs(0.0, 0.1, (col.g - max(col.r, col.b)) / (col.r + col.g + col.b + 0.02));
  col *= mix(vec3(1.0), mix(vec3(0.4, 0.27, 0.16), vec3(0.2, 0.29, 0.19), grn), ink);
  // 7) at the end the painting is laid back over the world (registered), then dries away dab by dab
  float gm = uPoppyFx.x * poppySs(uPoppyFx.y, uPoppyFx.y + 0.12, dab.z * 0.88 + 0.06) * fb;
  col = mix(col, mix(a4, a0, keep) * gain, gm);
  // the beat when the pen breaks out of the corner (darkening only)
  col *= 1.0 - 0.2 * uPoppyRot.z * poppySs(0.45, 1.35, length(sn * vec2(1.0, 0.8)));
  if (any(isnan(col)) || any(isinf(col))) col = live;
  col = clamp(col, 0.0, 16.0);
  return mix(col, live, poppySs(0.95, 0.995, p));
}
`,Xw=Hw+jw+Kw+Yw,fv=Object.freeze(Object.defineProperty({__proto__:null,TL:mn,TRACE:Ea,camera:Bw,glsl:Xw,groundH:v1,profile:Rw,reference:$w,uniforms:nu},Symbol.toStringTag,{value:"Module"})),A0=16,Zw="./paintings/garden-vetheuil.jpg",bo={light:[0,2.8],push:[.3,3,7.2],gust:[4.2,5.4,8.4,10.4],ajar:[4.6,5.4],fling:[5.9,1.15,.1],streak:[5.8,6.6,8.6,10],lift:[6.4,9.6],end:11.6},Lc={view:{position:[-1.2,1.65,10.5],target:[-.2,4.2,-18],fov:48},door:[0,3.9,-18.6],stairU:.565,focus:[.565,.56]},pv=[[.3,3,23.4],[.2,2.72,21],[-.12,2.3,17.2],[-.72,1.9,13]],Hs=[{t:0,tgt:[.05,4.5,-18.6],fov:30,bank:0},{t:5.8,tgt:[0,4.4,-18.6],fov:31.5,bank:0},{t:7.8,tgt:[-.05,4.25,-18.4],fov:40,bank:-.014},{t:10.5,tgt:[-.15,4.2,-18.2],fov:46.5,bank:.006}],iu=e=>e<0?0:e>1?1:e,Ah=(e,t,o)=>{const n=iu((o-e)/(t-e));return n*n*(3-2*n)},Qw=e=>{const t=iu(e);return t*t*t*(t*(t*6-15)+10)},Jw=(e,t)=>Number.isFinite(e)?e:t,dv=(e,t,o,n,a)=>Ah(e,t,a)*(1-Ah(o,n,a)),Ac=e=>(.32+2.3*dv(5.4,7.4,8.2,13.5,e))*(1-Qw((e-10.5)/5.5));function qf(e,t){const o=e.length,n=[],a=[],i=new Array(o);for(let s=0;s<o-1;s++)n[s]=e[s+1]-e[s],a[s]=(t[s+1]-t[s])/n[s];i[0]=a[0],i[o-1]=0;for(let s=1;s<o-1;s++){const r=2*n[s]+n[s-1],l=n[s]+2*n[s-1];i[s]=a[s-1]*a[s]<=0?0:(r+l)/(r/a[s-1]+l/a[s])}return s=>{if(!(s>e[0]))return t[0];if(s>=e[o-1])return t[o-1];let r=0;for(;r<o-2&&s>e[r+1];)r++;const l=(s-e[r])/n[r],u=l*l,c=u*l;return(2*c-3*u+1)*t[r]+(c-2*u+l)*n[r]*i[r]+(-2*c+3*u)*t[r+1]+(c-u)*n[r]*i[r+1]}}const xi=1600;let D0=null;function e4(e){if(!D0){D0=new Float64Array(xi+1);const a=A0/xi;for(let i=0;i<xi;i++){const s=i*a;D0[i+1]=D0[i]+(Ac(s)+4*Ac(s+a*.5)+Ac(s+a))*a/6}}const t=Math.max(0,Math.min(xi,e/A0*xi)),o=Math.min(xi-1,Math.floor(t)),n=t-o;return(D0[o]+(D0[o+1]-D0[o])*n)/D0[xi]}const kh=new WeakMap;function t4(e){let t=kh.get(e);if(!t){const o=ra([...pv,e.position]);o.arcLengthDivisions=1200;const n=[...Hs.map(i=>i.t),A0],a=[0,1,2].map(i=>qf(n,[...Hs.map(s=>s.tgt[i]),e.target[i]]));t={pos:o,tg:a,fov:qf(n,[...Hs.map(i=>i.fov),e.fov]),bank:qf(n,[...Hs.map(i=>i.bank),0])},kh.set(e,t)}return t}const o4={name:"风启画扉 · 一径入园",duration:A0,positions:pv.map(e=>e.slice()),targets:Hs.map(e=>e.tgt.slice()),fovs:Hs.map(e=>e.fov),roll:0};function n4(e,t,o,n,a){a4();const i=iu(Number.isFinite(n)?n:1);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix(),zh(o,1);return}const s=i*A0,r=t4(o);r.pos.getPointAt(iu(e4(s)),e.position),t.set(r.tg[0](s),r.tg[1](s),r.tg[2](s)),e.fov=qt(r.fov(s),e),S0(e,t,r.bank(s)),e.updateProjectionMatrix(),zh(o,i)}const su={uGardenArt:{value:null},uGardenArtInfo:{value:new Yo(1280/965,0,1.15,0)},uGardenFlow:{value:new Yo(0,0,0,0)}};let Ds=0,qr=0,Sh=0;function a4(){if(Ds===0&&(Ds=1,!(typeof document>"u")))try{const e=new li().load(Zw,t=>{const o=t.image,n=o&&(o.naturalWidth||o.width),a=o&&(o.naturalHeight||o.height);n>0&&a>0&&(su.uGardenArtInfo.value.x=n/a),su.uGardenArt.value=t,Ds=2},void 0,()=>{Ds=3});e.colorSpace=Na,e.anisotropy=4}catch{Ds=3}}const g1=e=>dv(bo.gust[0],bo.gust[1],bo.gust[2],bo.gust[3],e),i4=e=>.05+.62*g1(e);function hv(e,t=[0,0]){const n=Math.max(0,Math.min(A0,e)),a=n/64;let i=0;for(let s=0;s<64;s++)i+=i4((s+.5)*a)*a;return t[0]=.93*i,t[1]=-.3*i,t}const Uf=[0,0];function zh(e,t){const o=su,n=t*A0;hv(n,Uf),o.uGardenFlow.value.set(Uf[0],Uf[1],g1(n),0),Ds===2&&!!o.uGardenArt.value?t<.02?qr=1:qr=Math.min(1,qr+Math.max(0,t-Sh)*A0/.4):qr=0,Sh=t,o.uGardenArtInfo.value.y=qr,o.uGardenArtInfo.value.z=.98/Math.max(.3,Jw(e&&e.exposure,.85)),o.uGardenArtInfo.value.w=n}const Eo=e=>{const t=(+e).toFixed(4);return t.includes(".")?t:t+".0"},Ft={DUR:Eo(A0),FL:Eo(1.8),STAIRU:Eo(Lc.stairU),FOCX:Eo(Lc.focus[0]),FOCY:Eo(Lc.focus[1]),L0:Eo(bo.light[0]),L1:Eo(bo.light[1]),PU0:Eo(bo.push[0]),PU1:Eo(bo.push[1]),PU2:Eo(bo.push[2]),AJ0:Eo(bo.ajar[0]),AJ1:Eo(bo.ajar[1]),FL0:Eo(bo.fling[0]),FLD:Eo(bo.fling[1]),FLL:Eo(bo.fling[2]),DOOREND:Eo(bo.fling[0]+bo.fling[1]+bo.fling[2]+.05),ST0:Eo(bo.streak[0]),ST1:Eo(bo.streak[1]),ST2:Eo(bo.streak[2]),ST3:Eo(bo.streak[3]),LF0:Eo(bo.lift[0]),LF1:Eo(bo.lift[1]),END:Eo(bo.end)},s4=`
// ---- The Artist's Garden at Vetheuil (Monet, 1881): arrival look "the breeze opens the painted doors".
// The painting fills the screen in deep shade, a few large light pools grow on it, it splits along the white
// stair and a summer gust flings the two halves toward the camera like garden doors; the live garden rushes in.
// Globals from the pass: tDiffuse, resolution, amount, uEntrance, uTime, inkHash, inkLuma.
// Every top-level helper carries the garden prefix. Nothing here adds light above the live frame or the
// painting (paintingGain): every factor is a multiply <= 1. No repeated small cells or dots anywhere.
uniform sampler2D uGardenArt;
uniform vec4 uGardenArtInfo;
uniform vec4 uGardenFlow;
float gardenHash(vec2 q) { return fract(sin(dot(q, vec2(41.37, 289.13))) * 23751.4537); }
float gardenNoise(vec2 q) {
  vec2 i = floor(q), f = fract(q), w = f * f * (3.0 - 2.0 * f);
  float a = gardenHash(i), b = gardenHash(i + vec2(1.0, 0.0)), c = gardenHash(i + vec2(0.0, 1.0)), d = gardenHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}
float gardenFbm(vec2 q) {
  float s = 0.5 * gardenNoise(q);
  q = mat2(1.6, 1.2, -1.2, 1.6) * q + vec2(3.1, 1.7);
  s += 0.25 * gardenNoise(q);
  q = mat2(1.6, 1.2, -1.2, 1.6) * q + vec2(-2.3, 4.9);
  s += 0.125 * gardenNoise(q);
  return s / 0.875;
}
float gardenWin(float a, float b, float c, float d, float t) { return smoothstep(a, b, t) * (1.0 - smoothstep(c, d, t)); }
float gardenAspect() { return clamp(resolution.x / max(resolution.y, 1.0), 0.2, 6.0); }
// large, soft leaf-gap light field (0 = shade, 1 = sun); q in half-height screen units, drifts with the wind
float gardenLeaf(vec2 q, float T) {
  vec2 w = q * 1.3 + uGardenFlow.xy;
  vec2 warp = vec2(gardenNoise(w * 0.6 + vec2(0.0, T * 0.06)), gardenNoise(w * 0.6 + vec2(5.2, 1.3 - T * 0.05)));
  return gardenFbm(w + (warp - 0.5) * 1.5 + vec2(T * 0.015, 0.0));
}
// light on the painting: pools grow from the brightest gaps until they join, then soft shadows keep drifting
float gardenPaintLight(vec2 q, float T) {
  float n = gardenLeaf(q, T);
  float thr = 1.05 - 1.3 * smoothstep(${Ft.L0}, ${Ft.L1}, T);
  float pool = smoothstep(thr - 0.18, thr + 0.18, n);
  float res = 0.82 + 0.18 * smoothstep(0.38, 0.64, n);
  float vig = 1.0 - 0.22 * clamp(dot(q, q) * 0.16, 0.0, 1.0);
  return mix(0.12, 1.0, pool) * mix(1.0, res, smoothstep(1.4, 3.0, T)) * vig;
}
// push-in toward the white stair: zoom s and painting-uv center c (clamped so the cover never leaves the canvas)
float gardenZoom(float T) {
  return 1.0 + 0.2 * smoothstep(${Ft.PU0}, 5.0, T) + 0.22 * pow(clamp((T - ${Ft.PU1}) / (${Ft.PU2} - ${Ft.PU1}), 0.0, 1.0), 2.2);
}
// screen point q (x in [-A, A], y in [-1, 1]) -> painting uv, cover fit (as artUv in transitions.js) + push-in
vec2 gardenArtUv(vec2 q, float T) {
  float A = gardenAspect(), pa = clamp(uGardenArtInfo.x, 0.2, 5.0);
  vec2 m = vec2(min(1.0, A / pa), min(1.0, pa / A));
  float s = gardenZoom(T);
  vec2 hw = 0.5 * m / s;
  vec2 c = mix(vec2(0.5), vec2(${Ft.FOCX}, ${Ft.FOCY}), smoothstep(0.5, 4.5, T));
  c = clamp(c, hw, 1.0 - hw);
  return c + vec2(q.x / A, q.y) * hw;
}
vec3 gardenArt(vec2 auv, float bias) { return texture2D(uGardenArt, clamp(auv, 0.002, 0.998), bias).rgb * uGardenArtInfo.z; }
// door angle: a tremble once the seam opens, then the gust flings it (accelerating, right door first)
float gardenTheta(float T, float side) {
  float A = gardenAspect();
  float thEnd = atan(${Ft.FL} / (A * 1.02)) + 0.2;
  float ph = side * 1.7;
  float ajar = 0.2 * smoothstep(${Ft.AJ0}, ${Ft.AJ1}, T) * (0.8 + 0.2 * sin(T * 9.0 + ph) * sin(T * 2.3 + 0.7 + ph));
  float x = clamp((T - ${Ft.FL0} - (1.0 - side) * ${Ft.FLL}) / ${Ft.FLD}, 0.0, 1.0);
  return ajar + (thEnd - ajar) * pow(x, 2.3);
}
// a door hinged at x = -H, width w, swung toward the eye by th (pinhole, focal FL). x = screen x mirrored into
// the left-door frame. Returns (unswung x, depth z, coverage), plus u (distance from the hinge) in uo.
vec3 gardenDoor(float x, float H, float w, float th, float aa, out float uo) {
  float c = cos(th), s = sin(th);
  float den = ${Ft.FL} * c + x * s;
  float u = ${Ft.FL} * (x + H) / max(den, 1.0e-4);
  float z = ${Ft.FL} - u * s;
  float du = aa * ${Ft.FL} * max(${Ft.FL} * c - H * s, 1.0e-3) / max(den * den, 1.0e-6);
  float cov = step(1.0e-4, den) * step(0.06, z) * step(0.0, u) * clamp((w - u) / max(du, 1.0e-6) + 0.5, 0.0, 1.0);
  uo = u;
  return vec3(-H + u, z, cov);
}
// projected inner edge of a door (left-door frame); far left when it has swung past the frustum
float gardenInner(float H, float th) {
  float c = cos(th), s = sin(th), z = ${Ft.FL} - H * s;
  return z > 1.0e-3 ? ${Ft.FL} * (-H + H * c) / z : -1.0e4;
}
// radial speed streak of the live frame (4 extra taps, averaged: no gain)
vec3 gardenStreak(vec3 live, vec2 uv, float k) {
  vec2 d = (uv - vec2(0.5, 0.52)) * k;
  vec3 s = live;
  s += texture2D(tDiffuse, clamp(uv - d * 0.25, 0.001, 0.999)).rgb;
  s += texture2D(tDiffuse, clamp(uv - d * 0.5, 0.001, 0.999)).rgb;
  s += texture2D(tDiffuse, clamp(uv - d * 0.75, 0.001, 0.999)).rgb;
  s += texture2D(tDiffuse, clamp(uv - d, 0.001, 0.999)).rgb;
  return s * 0.2;
}
// the live garden behind the doors: summer shade lifting, drifting leaf shadows, speed streak (all multiplies <= 1)
vec3 gardenWorld(vec3 live, vec2 uv, vec2 q, float T) {
  float sp = gardenWin(${Ft.ST0}, ${Ft.ST1}, ${Ft.ST2}, ${Ft.ST3}, T);
  vec3 base = gardenStreak(live, uv, 0.06 * sp);
  float lift = smoothstep(${Ft.LF0}, ${Ft.LF1}, T);
  float n = smoothstep(0.4, 0.64, gardenLeaf(q * 0.8, T));
  float shade = mix(0.84, 1.0, lift) * mix(1.0, 0.8 + 0.2 * n, 1.0 - smoothstep(8.0, 10.8, T));
  vec3 tint = mix(vec3(0.84, 0.93, 1.0), vec3(1.0), lift);
  vec2 v = uv - 0.5;
  float vig = 1.0 - (1.0 - smoothstep(7.5, 10.8, T)) * 0.3 * clamp(dot(v, v) * 2.2, 0.0, 1.0);
  return base * tint * (shade * vig);
}
`,r4=`
vec3 arrivalGarden(vec3 live, vec2 uv, float p, float envelope) {
  float T = clamp(p, 0.0, 1.0) * ${Ft.DUR};
  if (T >= ${Ft.END}) return live;
  float ready = clamp(uGardenArtInfo.y, 0.0, 1.0);
  float A = gardenAspect();
  vec2 q = vec2((uv.x * 2.0 - 1.0) * A, uv.y * 2.0 - 1.0);
  vec3 col = live;
  if (T < ${Ft.AJ0}) {
    // 1) the painting in deep summer shade: light pools grow and join, the view pushes toward the white stair
    vec3 art = gardenArt(gardenArtUv(q, T), 0.0);
    col = mix(live * 0.06, art, ready) * gardenPaintLight(q, T);
  } else if (T < ${Ft.DOOREND}) {
    // 2) the painting splits on the stair axis; the gust flings both halves toward the camera
    float side = step(0.0, q.x);
    float xm = mix(q.x, -q.x, side);
    float H = A * 1.02;
    float thEnd = atan(${Ft.FL} / H) + 0.2;
    float th = gardenTheta(T, side);
    float span = max(th - gardenTheta(T - 0.045, side), 0.0);
    float aa = (2.0 / max(resolution.y, 1.0)) * smoothstep(0.0, 0.05, th);
    float bias = 1.2 * smoothstep(0.02, 0.12, span);
    vec3 acc = vec3(0.0);
    float cov = 0.0;
    vec2 qc = q;
    float uc = 0.0;
    float zc = ${Ft.FL};
    for (int k = 0; k < 3; k++) {
      float tk = th - span * 0.3 * float(k);
      float uk;
      vec3 d = gardenDoor(xm, H, H, tk, aa, uk);
      vec2 qu = vec2(mix(d.x, -d.x, side), q.y * d.y / ${Ft.FL});
      vec3 art = mix(live * 0.06, gardenArt(gardenArtUv(qu, T), bias), ready);
      acc += art * d.z;
      cov += d.z;
      if (k == 0) { qc = qu; uc = uk; zc = d.y; }
    }
    float covm = cov / 3.0;
    float lit = gardenPaintLight(qc, T);
    float ds = 1.0 - 0.32 * smoothstep(0.15, 0.9, th);
    float rimW = 0.018 * ${Ft.FL} / max(zc, 0.06);
    float rim = 1.0 - 0.55 * (1.0 - smoothstep(0.0, rimW, H - uc)) * smoothstep(0.03, 0.2, th);
    float nf = smoothstep(0.06, 0.55, zc);
    vec3 door = acc / max(cov, 1.0e-4) * (lit * ds * rim * nf);
    float xin = gardenInner(H, th);
    float occ = 1.0 - 0.32 * exp(-max(xm - xin, 0.0) * 6.0) * smoothstep(0.02, 0.15, th) * (1.0 - smoothstep(0.55, 1.0, th / thEnd));
    vec3 world = gardenWorld(live, uv, q, T) * occ;
    col = mix(world, door, clamp(covm, 0.0, 1.0));
  } else {
    // 3) the garden: shade and leaf shadows lift, the rush settles
    col = gardenWorld(live, uv, q, T);
  }
  float sum = col.r + col.g + col.b;
  if (!(sum >= 0.0 && sum < 1.0e4)) col = live;
  return clamp(col, 0.0, 16.0);
}
`,l4=s4+r4,mv=Object.freeze(Object.defineProperty({__proto__:null,TL:bo,camera:n4,glsl:l4,gustAt:g1,profile:o4,reference:Lc,speedAt:Ac,uniforms:su,windDrift:hv},Symbol.toStringTag,{value:"Module"})),c4="./paintings/low-tide-pourville.jpg",vv={view:{position:[0,1.7,0],target:[0,6.202,-119.916],fov:40},artAspect:2400/1770,waterY:0,tideMax:.33,prow:[-14,-470],easel:[.45,1],stool:[1.05,1.8],parasol:[1.95,1.25],paintbox:[1.6,2.35],woman:[[52,-38],[68,-60]],farFigZ:-447},Tn={bankK:.55,bankMax:.22,nodK:.016,nodMax:.055,bankHz:.55,bankZeta:.85,nodHz:1.15,nodZeta:.32,sway:.0022,vignette:.13,vigSpeed:[16,42]},Io={calm:[.25,.9],minT:.75,water0:.95,waterK:2.15,sky0:1.15,skyK:3.9,gustX:.7,cells:.9,fine:.3,pre:.45,life:[.45,.55],jitter:.3,drift:.01,end:8.5},Kn=[[null,null,null,.75,null],[[.12,2,-1.7],[-1,6.6,-120],40.5,.9,null],[[.5,2.08,-4],[-1.6,5.4,-120],42,4,null],[[12,2.2,-21],[3,3.6,-150],50,22,null],[[41,2.3,-49],[40,3.8,-230],54,32,null],[[42,2.35,-108],[16,6,-330],50,42,null],[[18,2.5,-176],[0,10,-420],42,44,null],[[11,2.65,-203],[-4,8,-460],30,0,1.2],[[10.6,2.75,-203.3],[-4,8.5,-460],30.5,.3,null],[[-8,7.5,-205],[-14,26,-470],34,24,null],[[-46,15,-170],[0,22,-460],36,40,null],[[-50,10,-92],[80,4,-120],40,46,null],[[-30,4.6,-10],[1.5,1.6,2],40,30,null],[[-6,2.8,5.2],[1,1.5,1.6],42,9,null],[[1.5,2.4,4],[-4.6,.2,-14],44,1.4,null],[[-1.6,2.15,1.8],[-1.5,5.5,-120],41,2.4,null],[null,null,null,0,null]],gv=e=>Math.min(1,Math.max(0,e)),X0=(e,t,o)=>{const n=gv((o-e)/(t-e));return n*n*(3-2*n)},na=(e,t)=>Number.isFinite(e)?e:t,Ph=9.81;function Ep(e,t,o){const n=e.length,a=(n-1)*t;let i=Math.floor(a),s=a-i;i>=n-1&&(i=n-2,s=1),i<0&&(i=0,s=0);const r=e[i],l=e[i+1],u=i>0?e[i-1]:[2*e[0][0]-e[1][0],2*e[0][1]-e[1][1],2*e[0][2]-e[1][2]],c=i+2<n?e[i+2]:[2*e[n-1][0]-e[n-2][0],2*e[n-1][1]-e[n-2][1],2*e[n-1][2]-e[n-2][2]],f=(g,x)=>(g[0]-x[0])**2+(g[1]-x[1])**2+(g[2]-x[2])**2;let h=Math.pow(f(u,r),.25),m=Math.pow(f(r,l),.25),d=Math.pow(f(l,c),.25);m<1e-4&&(m=1),h<1e-4&&(h=m),d<1e-4&&(d=m);const p=s*s,v=p*s;for(let g=0;g<3;g++){const x=u[g],b=r[g],A=l[g],y=c[g],w=((b-x)/h-(A-x)/(h+m)+(A-b)/m)*m,M=((A-b)/m-(y-b)/(m+d)+(y-A)/d)*m;o[g]=b+w*s+(-3*b+3*A-2*w-M)*p+(2*b-2*A+w+M)*v}return o}const V0=2400;function yv(e){const t=e.length,o=new Float64Array(V0+1),n=[0,0,0],a=[0,0,0];Ep(e,0,n);for(let s=1;s<=V0;s++)Ep(e,s/V0,a),o[s]=o[s-1]+Math.hypot(a[0]-n[0],a[1]-n[1],a[2]-n[2]),n[0]=a[0],n[1]=a[1],n[2]=a[2];const i=[];for(let s=0;s<t;s++){const r=s/(t-1)*V0,l=Math.min(V0-1,Math.floor(r)),u=r-l;i.push(o[l]+(o[l+1]-o[l])*u)}return{pts:e,L:o,keyS:i,total:o[V0]}}function u4(e,t,o){const n=e.L;t=Math.min(e.total,Math.max(0,t));let a=0,i=V0;for(;i-a>1;){const l=a+i>>1;n[l]<=t?a=l:i=l}const s=n[a+1]-n[a],r=s>0?(t-n[a])/s:0;return Ep(e.pts,(a+r)/V0,o)}function y1(e,t,o,n,a){const i=e.length;n=Math.min(e[i-1],Math.max(e[0],n));let s=0;for(;s<i-2&&n>e[s+1];)s++;const r=e[s+1]-e[s],l=(n-e[s])/r,u=l*l,c=u*l,f=2*c-3*u+1,h=c-2*u+l,m=-2*c+3*u,d=c-u;for(let p=0;p<a.length;p++)a[p]=f*t[s][p]+h*r*o[s][p]+m*t[s+1][p]+d*r*o[s+1][p];return a}function f4(e,t){const o=e.length,n=t[0].length,a=[];for(let i=0;i<o;i++){if(i===0||i===o-1){a.push(new Array(n).fill(0));continue}const s=e[i]-e[i-1],r=e[i+1]-e[i],l=[];for(let u=0;u<n;u++){const c=(t[i][u]-t[i-1][u])/s,f=(t[i+1][u]-t[i][u])/r;l.push((c*r+f*s)/(s+r))}a.push(l)}return a}const xv=e=>Kn.map(t=>(t[0]||e).slice()),es=(()=>{const e=yv(xv(vv.view.position)),t=e.keyS,o=[0];for(let n=0;n<Kn.length-1;n++){const a=t[n+1]-t[n],i=Kn[n][4]||2*a/Math.max(Kn[n][3]+Kn[n+1][3],1e-6);o.push(o[n]+i)}return o})(),Ia=+es[es.length-1].toFixed(3),p4=es.map(e=>+e.toFixed(2)),d4={name:"镜中画 · 一阵海风",duration:Ia,positions:Kn.slice(1,-1).map(e=>e[0]),targets:Kn.slice(1,-1).map(e=>e[1]),fovs:Kn.slice(1,-1).map(e=>e[2]),roll:0},Np=120,Th=new WeakMap;function h4(e,t){const o=t[0]-e[0],n=t[1]-e[1],a=t[2]-e[2],i=Math.hypot(o,n,a)||1;return[Math.atan2(o,-a),Math.asin(Math.max(-1,Math.min(1,n/i)))]}function m4(e){let t=Th.get(e);if(t)return t;const o=e.position,n=e.target,a=na(e.fov,40),i=xv(o),s=yv(i),r=Kn.length,l=s.keyS.map(k=>[k]),u=Kn.map(k=>[k[3]]),c=[];let f=null;for(let k=0;k<r;k++){const z=Kn[k][0]||o,G=Kn[k][1]||n,N=h4(z,G);if(f!==null){for(;N[0]-f>Math.PI;)N[0]-=2*Math.PI;for(;N[0]-f<-Math.PI;)N[0]+=2*Math.PI}f=N[0],c.push([N[0],N[1],Kn[k][2]==null?a:Kn[k][2]])}const h=f4(es,c),m=Math.max(1,Math.hypot(n[0]-o[0],n[1]-o[1],n[2]-o[2]));t={path:s,sVals:l,sTans:u,ori:c,oriTans:h,dist:m,s1:[0],o3:[0,0,0],p3:[0,0,0]};const d=Math.ceil(Ia*Np)+1,p=1/Np,v=new Float32Array(d*3),g=new Float64Array((d+2)*3),x=[0,0,0];for(let k=-1;k<=d;k++)bv(t,k*p,x),g[(k+1)*3]=x[0],g[(k+1)*3+1]=x[1],g[(k+1)*3+2]=x[2];let b=0,A=0,y=0,w=0;const M=2*Math.PI*Tn.bankHz,L=2*Math.PI*Tn.nodHz;for(let k=0;k<d;k++){const z=k*p,G=k*3,N=G+3,Z=G+6,Y=(g[Z]-2*g[N]+g[G])/(p*p),se=(g[Z+1]-2*g[N+1]+g[G+1])/(p*p),C=(g[Z+2]-2*g[N+2]+g[G+2])/(p*p),R=(g[Z]-g[G])/(2*p),I=(g[Z+1]-g[G+1])/(2*p),ae=(g[Z+2]-g[G+2])/(2*p),oe=Math.hypot(R,I,ae),H=y1(es,c,h,z,t.o3),fe=Math.sin(H[0])*Math.cos(H[1]),X=-Math.cos(H[0])*Math.cos(H[1]),O=Math.sin(H[1]),$e=-X,qe=fe,ve=Math.hypot($e,qe)||1,Ge=(Y*$e+C*qe)/ve,Pe=Y*fe+se*O+C*X,je=X0(0,1.2,z)*(1-X0(Ia-3,Ia-.4,z)),U=Math.max(-Tn.bankMax,Math.min(Tn.bankMax,Tn.bankK*Math.atan(na(Ge,0)/Ph)))*je,Re=Math.max(-Tn.nodMax,Math.min(Tn.nodMax,Tn.nodK*na(Pe,0)/Ph))*je;for(let ge=0;ge<2;ge++){const te=p/2;A+=(M*M*(U-b)-2*Tn.bankZeta*M*A)*te,b+=A*te,w+=(L*L*(Re-y)-2*Tn.nodZeta*L*w)*te,y+=w*te}v[G]=na(b*je,0),v[G+1]=na(y*je,0),v[G+2]=na(oe,0)}return t.dyn=v,t.N=d,Th.set(e,t),t}function bv(e,t,o){const n=y1(es,e.sVals,e.sTans,t,e.s1)[0];return u4(e.path,n,o)}function v4(e,t,o){const n=Math.max(0,Math.min(e.N-1,t*Np)),a=Math.min(e.N-2,Math.floor(n)),i=n-a,s=e.dyn;for(let r=0;r<3;r++)o[r]=s[a*3+r]+(s[a*3+3+r]-s[a*3+r])*i;return o}const Ml={uLowtideArt:{value:null},uLowtideArtInfo:{value:new Yo(2400/1770,0,1.195,0)},uLowtideEye:{value:new F(0,1.7,0)},uLowtideFwd:{value:new F(0,0,-1)},uLowtideRight:{value:new F(.65,0,0)},uLowtideUp:{value:new F(0,.36,0)},uLowtideVE:{value:new F(0,1.7,0)},uLowtideVF:{value:new F(0,.0375,-.9993)},uLowtideVR:{value:new F(.773,0,0)},uLowtideVU:{value:new F(0,1.05,.04)},uLowtideClock:{value:new Yo(1e3,0,0,0)}};let Ws=0,Ur=0,Ch=0;function g4(){if(Ws===0&&(Ws=1,!(typeof document>"u")))try{const e=new li().load(c4,t=>{const o=t.image,n=o&&(o.naturalWidth||o.width),a=o&&(o.naturalHeight||o.height);n>0&&a>0&&(Ml.uLowtideArtInfo.value.x=n/a),Ml.uLowtideArt.value=t,Ws=2},void 0,()=>{Ws=3});e.colorSpace=Na,e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=n2}catch{Ws=3}}const wv=new F(0,1,0),Ih=new F,Fh=new F,Eh=new F,Bf=new F,Nh=new F,$h=new F,Rh=new F,_h=new F;function Mv(e,t,o,n,a,i){n.subVectors(t,e),n.lengthSq()<1e-12&&n.set(0,0,-1),n.normalize(),a.crossVectors(n,o),a.lengthSq()<1e-10&&a.crossVectors(n,wv),a.lengthSq()<1e-10&&a.set(1,0,0),a.normalize(),i.crossVectors(a,n).normalize()}function y4(e,t){const o=Ml;Bf.fromArray(t.position),Nh.fromArray(t.target),Mv(Bf,Nh,wv,$h,Rh,_h);const n=Number.isFinite(e.aspect)&&e.aspect>0?e.aspect:16/9,a=Math.max(.2,na(o.uLowtideArtInfo.value.x,2400/1770)),i=Math.tan(Ye.degToRad(qt(na(t.fov,40),e))*.5),s=i*n;let r,l;s/i>=a?(r=s,l=s/a):(l=i,r=i*a),o.uLowtideVE.value.copy(Bf),o.uLowtideVF.value.copy($h),o.uLowtideVR.value.copy(Rh).multiplyScalar(.5/r),o.uLowtideVU.value.copy(_h).multiplyScalar(.5/l)}function Dh(e,t,o,n,a,i){const s=Ml,r=Number.isFinite(o&&o.exposure)&&o.exposure>0?o.exposure:.82;s.uLowtideArtInfo.value.z=.98/r,Ws===2&&!!s.uLowtideArt.value?n<.04?Ur=1:Ur=Math.min(1,Ur+Math.max(0,n-Ch)*Ia/.6):Ur=0,Ch=n,s.uLowtideArtInfo.value.y=Ur,Mv(e.position,t,e.up,Ih,Fh,Eh);const u=Number.isFinite(e.aspect)&&e.aspect>0?e.aspect:16/9,c=Math.tan(Ye.degToRad(na(e.fov,40))*.5),f=c*u;if(s.uLowtideEye.value.copy(e.position),s.uLowtideFwd.value.copy(Ih),s.uLowtideRight.value.copy(Fh).multiplyScalar(f),s.uLowtideUp.value.copy(Eh).multiplyScalar(c),y4(e,o),!a){s.uLowtideClock.value.set(1e3,0,0,0);return}const h=n*Ia,m=Tn.vignette*X0(Tn.vigSpeed[0],Tn.vigSpeed[1],na(i,0))*(1-X0(Ia-3,Ia-1,h));s.uLowtideClock.value.set(h,1,m,X0(Io.minT,Io.minT+1,h)*(1-X0(Io.end-1.5,Io.end+1.5,h)))}const Ms=new F,Ls=new F,x4=[0,0,0],bi=[0,0,0],b4=[0,0,0];function w4(e,t,o,n,a){g4();const i=gv(Number.isFinite(n)?n:1);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix(),Dh(e,t,o,1,!1,0);return}const s=i*Ia,r=m4(o);bv(r,s,bi);const l=y1(es,r.ori,r.oriTans,s,x4),u=v4(r,s,b4),c=X0(0,1.2,s)*(1-X0(Ia-3,Ia-.4,s)),f=Math.min(1,u[2]/40),h=Tn.sway*c*(.3+f),m=l[0]+h*.6*Math.sin(s*.83+1.3),d=l[1]+u[1]+h*.5*Math.sin(s*1.37+.4),p=Math.cos(d);Ms.set(bi[0],bi[1],bi[2]),Ls.set(bi[0]+Math.sin(m)*p*r.dist,bi[1]+Math.sin(d)*r.dist,bi[2]-Math.cos(m)*p*r.dist),(!Number.isFinite(Ms.x+Ms.y+Ms.z)||!Number.isFinite(Ls.x+Ls.y+Ls.z))&&(Ms.fromArray(o.position),Ls.fromArray(o.target)),e.position.copy(Ms),t.copy(Ls),e.fov=qt(na(l[2],na(o.fov,40)),e),S0(e,t,na(u[0]+h*Math.sin(s*1.9+2.1),0)),e.updateProjectionMatrix(),Dh(e,t,o,i,!0,u[2])}const po=e=>{const t=(+e).toFixed(5);return t.includes(".")?t:t+".0"},Va=[.026,.0105],M4=`
uniform sampler2D uLowtideArt;
uniform vec4 uLowtideArtInfo;
uniform vec3 uLowtideEye;
uniform vec3 uLowtideFwd;
uniform vec3 uLowtideRight;
uniform vec3 uLowtideUp;
uniform vec3 uLowtideVE;
uniform vec3 uLowtideVF;
uniform vec3 uLowtideVR;
uniform vec3 uLowtideVU;
uniform vec4 uLowtideClock;
float lowtideHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float lowtideNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = lowtideHash(i);
  float b = lowtideHash(i + vec2(1.0, 0.0));
  float c = lowtideHash(i + vec2(0.0, 1.0));
  float d = lowtideHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
// painting uv of the screen point ndc, projected from the painter's eye.
// aux = (unused, ground 0/1, valid 0..1)
vec2 lowtideProject(vec2 ndc, out vec3 aux) {
  vec3 d = uLowtideFwd + ndc.x * uLowtideRight + ndc.y * uLowtideUp;
  vec3 e = uLowtideEye;
  float ground = step(d.y, -0.0001) * step(0.05, e.y);
  float dy = min(d.y, -0.0001);
  vec3 hp = clamp(e + d * (-e.y / dy), vec3(-100000.0), vec3(100000.0));
  vec3 v = mix(d, hp - uLowtideVE, ground);
  float z = dot(v, uLowtideVF);
  vec2 puv = vec2(0.5) + vec2(dot(v, uLowtideVR), dot(v, uLowtideVU)) / max(z, 0.0001);
  vec2 inr = smoothstep(vec2(-0.06), vec2(-0.01), puv) * smoothstep(vec2(-0.06), vec2(-0.01), vec2(1.0) - puv);
  aux = vec3(0.0, ground, step(0.0001, z) * inr.x * inr.y);
  return clamp(puv, vec2(-1.0), vec2(2.0));
}
// elevation (radians) of painting point puv as seen from the painter's eye: < 0 is the sea / the strand, > 0 the sky and cliffs
float lowtideElev(vec2 puv) {
  vec3 dv = uLowtideVF + (puv.x - 0.5) * uLowtideVR / max(dot(uLowtideVR, uLowtideVR), 0.000001)
    + (puv.y - 0.5) * uLowtideVU / max(dot(uLowtideVU, uLowtideVU), 0.000001);
  return atan(dv.y, max(length(dv.xz), 0.00001));
}
// the moment the gust reaches painting point puv: the horizon first (the mirror axis), then outward to the top and to the bottom,
// the left side first, in gust cells
float lowtideGustT(vec2 puv, float el) {
  float ae = abs(el);
  float tw = ${po(Io.water0)} + ${po(Io.waterK)} * pow(clamp(ae / 0.33, 0.0, 1.4), 0.6);
  float ts = ${po(Io.sky0)} + ${po(Io.skyK)} * pow(clamp(ae / 0.4, 0.0, 1.4), 0.7);
  float T = mix(ts, tw, step(el, 0.0)) + ${po(Io.gustX)} * clamp(puv.x, -0.1, 1.1);
  float c = lowtideNoise(puv * vec2(2.6, 6.5) + vec2(3.1, 1.7)) * 0.65 + lowtideNoise(puv * vec2(5.3, 13.0) + vec2(7.0, 2.0)) * 0.35;
  T += ${po(Io.cells)} * (c - 0.5) + ${po(Io.fine)} * (lowtideNoise(puv * vec2(17.0, 45.0) + vec2(1.3, 9.1)) - 0.5);
  return max(T, ${po(Io.minT)});
}
`,L4=`
vec3 arrivalLowtide(vec3 live, vec2 uv, float p, float envelope) {
  float on = uLowtideClock.y;
  float t = uLowtideClock.x;
  vec2 ndc = uv * 2.0 - 1.0;
  vec2 res = max(resolution, vec2(1.0));
  vec3 aux;
  vec3 auxN;
  vec2 puv = lowtideProject(ndc, aux);
  vec2 pdx = lowtideProject(ndc + vec2(2.0 / res.x, 0.0), auxN) - puv;
  vec2 pdy = lowtideProject(ndc + vec2(0.0, 2.0 / res.y), auxN) - puv;
  float fp = clamp(max(length(pdx), length(pdy)), 0.00002, 0.02);
  float el = lowtideElev(puv);
  float wat = step(el, 0.0);
  float age = t - lowtideGustT(puv, el);
  // cat's paw: just before a patch breaks, the still mirror is ruffled by capillary wavelets (refraction) and darkens
  float calm = smoothstep(${po(Io.calm[0])}, ${po(Io.calm[1])}, t);
  float pre = smoothstep(-${po(Io.pre)}, 0.0, age) * calm;
  float band = pre * (1.0 - smoothstep(0.0, 0.9, age));
  float ramp = mix(0.35, 1.0, clamp(-el / 0.33, 0.0, 1.0)) * wat + 0.4 * (1.0 - wat);
  float ph = 6.2831853 * lowtideNoise(puv * vec2(7.0, 26.0) + vec2(-t * 0.5, 0.0));
  float w1 = sin(puv.y * 380.0 + puv.x * 40.0 - t * 9.0 + ph);
  float w2 = sin(puv.y * 830.0 - puv.x * 170.0 - t * 14.0 + 1.7 * ph);
  vec2 refr = vec2(0.3 * w2, 0.65 * w1 + 0.35 * w2) * vec2(0.0011, 0.0019) * pre * ramp;
  // Monet's own short horizontal strokes (brick rows); each one thins, shortens and is carried off to the right by the wind
  float row = floor(puv.y / ${po(Va[1])});
  float rh = lowtideHash(vec2(row, 7.31));
  float cxf = puv.x / ${po(Va[0])} + rh;
  float cix = floor(cxf);
  vec2 cid = vec2(cix, row);
  float h1 = lowtideHash(cid + vec2(0.37, 4.1));
  float h2 = lowtideHash(cid * 1.73 + vec2(11.1, 2.9));
  vec2 cc = vec2((cix + 0.5 - rh) * ${po(Va[0])}, (row + 0.5) * ${po(Va[1])});
  float tc = lowtideGustT(cc, lowtideElev(cc)) + ${po(Io.jitter)} * h1;
  float a = clamp((t - tc) / (${po(Io.life[0])} + ${po(Io.life[1])} * h2), 0.0, 1.0);
  float br = step(0.00001, a);
  float a2 = a * a;
  vec2 dw = vec2(${po(Io.drift)} * a2 * (0.7 + 0.6 * h2), ${po(Io.drift*.12)} * a2 * (h1 - 0.5));
  vec2 q = puv - cc - dw;
  float grow = 1.0 - smoothstep(0.0, 0.2, a);
  float hl = ${po(Va[0]*.5)} * (1.0 - a) * (0.94 + 0.06 * h1) + 2.0 * fp * grow;
  float hw = ${po(Va[1]*.5)} * (1.0 - pow(a, 0.7)) + 2.0 * fp * grow;
  float wob = (lowtideNoise(vec2(q.x * ${po(6/Va[0])} + h1 * 40.0, row * 1.7)) - 0.5) * ${po(Va[1]*.35)} * smoothstep(0.0, 0.3, a) * (1.0 - a);
  hw = max(hw + wob, 0.0);
  float rr = min(hw, hl) * min(1.0, a * 4.0);
  vec2 bq = abs(q) - vec2(hl, hw) + rr;
  float sd = length(max(bq, 0.0)) + min(max(bq.x, bq.y), 0.0) - rr;
  float inS = (1.0 - smoothstep(-fp, fp, sd)) * (1.0 - smoothstep(0.82, 1.0, a));
  float cov = mix(1.0, inS, br);
  // the painting: one sample, the stroke carries its own colour; only ever darkened
  vec2 auv = clamp(puv - dw * br + refr, vec2(0.0005), vec2(0.9995));
  vec3 art = texture2D(uLowtideArt, auv).rgb * uLowtideArtInfo.z;
  float darkA = band * mix(0.06, 0.15, wat);
  art *= vec3(1.0 - darkA, 1.0 - 0.85 * darkA, 1.0 - 0.55 * darkA);
  float ridge = 0.5 + 0.5 * sin(q.y * ${po(18/Va[1])} + h1 * 20.0);
  art *= (1.0 - 0.1 * a) * (1.0 - 0.07 * a * ridge);
  // the real world: the water just uncovered is still ruffled for a moment (refraction + a little darker), then calms
  float rl = uLowtideClock.w * aux.y * smoothstep(0.0, 0.35, age) * exp(-max(age, 0.0) * 0.8);
  vec2 lo = vec2(sin(uv.y * res.y * 0.21 + t * 7.0 + ph), sin(uv.x * res.x * 0.05 + uv.y * res.y * 0.33 - t * 9.0 + ph)) * vec2(1.0, 2.0);
  vec3 liveR = texture2D(tDiffuse, clamp(uv + lo * 1.6 * rl / res, vec2(0.0), vec2(1.0))).rgb;
  vec3 world = liveR * (1.0 - 0.08 * rl);
  float vis = aux.z * uLowtideArtInfo.y;
  vec3 col = mix(world, art, clamp(cov * vis, 0.0, 1.0));
  float k = on * (1.0 - smoothstep(${po(Io.end-.5)}, ${po(Io.end+.5)}, t));
  col = mix(live, col, k);
  // a light vignette while flying fast (darken only)
  col *= 1.0 - on * clamp(uLowtideClock.z, 0.0, 0.5) * smoothstep(0.35, 1.25, length(ndc * vec2(0.85, 1.0)));
  col = clamp(col, vec3(0.0), vec3(8.0));
  if (!(col.r == col.r) || !(col.g == col.g) || !(col.b == col.b)) col = live;
  return col;
}
`,A4=M4+L4,k4=Object.freeze({gust:Io,cell:Va}),Lv=Object.freeze(Object.defineProperty({__proto__:null,EBB:k4,KEY_TIMES:p4,TL:Io,TUNE:Tn,camera:w4,glsl:A4,profile:d4,reference:vv,uniforms:Ml},Symbol.toStringTag,{value:"Module"})),Ll=22,S4="./paintings/ice-floes-morning-mist.jpg",Av={view:{position:[0,2.75,.4],target:[-3.2,3.55,-80],fov:50},artAspect:1781/1111,waterY:0,floeTop:.2,flow:[.963,-.27],isle:[-10,-62],heronPerch:[-4.5,-51.6],jetty:[-16.2,15.15,-7,16.85],boat:[-14.6,18.55]},z4=[[-120,300],[-75,170],[-52,110],[-30,62],[-16,30],[-8.6,14],[-4.4,5],[-2.7,-1.2],[-1.3,-6.4],[2.2,-12.2],[7.6,-16.2],[15.5,-18.9],[28,-22.4],[48,-27.8],[80,-35.6],[125,-45.5],[190,-60],[280,-82],[380,-108],[520,-146]],wo={lead:.7,crack0:.9,crackK:.55,rel0:2,relK:1.1,relJit:2.2,melt:[2.6,1.3],hold:[44,54],land:2.2,color:[.6,4],colorAll:[13,16],drift:[2.6,.2,1.3,4.5],driftHold:[30,46],vignette:[1.5,3.5,13,16],fade:[16.2,18.4]},at={SK0:9.4,SKW:2.8,PEN0:.42,PEN1:.36,ORD_R:1.15,W_V:.04,L_V:.26,W_H:.05,L_H:.45,LINE_LO:.14,LINE_HI:.46,DLY_NEAR:.1,DLY_FAR:.8,SIDE:.9,FADE:.5,BRIS:.45,HOLD0:.9,HOLD1:2,WA0:12.4,WAS:1.6,WAF:1,FL0:14.4,FL1:15.1,LF0:14.9,LF1:15.7,END:15.8,INK:[.17,.16,.22],INKK:.85,SKS:17.5,SEED:[-4,1.6,-57],PLANE:[-5,-57]},H0=[{t:0,pos:null,tgt:null,fov:null,bank:0},{t:2.8,pos:[-1.4,2.5,-7],tgt:[-4.6,3.7,-80],fov:49,bank:0},{t:5.6,pos:[-3,2.2,-17.5],tgt:[-5.4,5.2,-72],fov:47,bank:0},{t:8.4,pos:[-3.6,2.45,-27],tgt:[-5,6.8,-63],fov:45,bank:0},{t:10.8,pos:[-3.9,2.95,-35.5],tgt:[-4.8,8.2,-60],fov:43,bank:.004},{t:12.8,pos:[-3.8,3.45,-41.5],tgt:[-4.4,9.4,-58.5],fov:41.5,bank:.008},{t:14.4,pos:[-2.6,3.7,-45.3],tgt:[-3.6,10.2,-58],fov:41,bank:.014},{t:16.5,pos:[5,3.4,-36.5],tgt:[-4.5,7.6,-62],fov:43,bank:.022},{t:18.7,pos:[5.4,2.9,-17.5],tgt:[-3.5,4.9,-72],fov:46,bank:.008},{t:20.5,pos:[2,2.75,-5.2],tgt:[-3.3,3.7,-80],fov:48.8,bank:0},{t:Ll,pos:null,tgt:null,fov:null,bank:0}],P4=[-.12,-.02,-.6],T4=[-.25,.02,0],C4={name:"解冻 · 薄冰化开，墨线勾出白杨岛",duration:Ll,positions:H0.slice(1,-1).map(e=>e.pos),targets:H0.slice(1,-1).map(e=>e.tgt),fovs:H0.slice(1,-1).map(e=>e.fov),roll:.035},kv=e=>Math.min(1,Math.max(0,e)),ru=(e,t,o)=>{const n=kv((o-e)/(t-e));return n*n*(3-2*n)},M0=(e,t)=>Number.isFinite(e)?e:t;function uc(e,t,o){const n=e.length,a=t[0].length,i=[];for(let s=0;s<n;s++){if(s===0){i.push(o?o.slice():new Array(a).fill(0));continue}if(s===n-1){i.push(new Array(a).fill(0));continue}const r=e[s]-e[s-1],l=e[s+1]-e[s],u=[];for(let c=0;c<a;c++){const f=(t[s][c]-t[s-1][c])/r,h=(t[s+1][c]-t[s][c])/l;u.push((f*l+h*r)/(r+l))}i.push(u)}return(s,r)=>{s=Math.min(e[n-1],Math.max(e[0],s));let l=0;for(;l<n-2&&s>e[l+1];)l++;const u=e[l+1]-e[l],c=(s-e[l])/u,f=c*c,h=f*c,m=2*h-3*f+1,d=h-2*f+c,p=-2*h+3*f,v=h-f;for(let g=0;g<a;g++)r[g]=m*t[l][g]+d*u*i[l][g]+p*t[l+1][g]+v*u*i[l+1][g];return r}}const Wh=new WeakMap;function I4(e){let t=Wh.get(e);if(t)return t;const o=e.position,n=e.target,a=M0(e.fov,50),i=H0.map(h=>h.t),s=H0.map(h=>h.pos||o),r=H0.map(h=>h.tgt||n),l=uc(i,s,P4),u=uc(i,r,T4),c=uc(i,H0.map(h=>[h.fov==null?a:h.fov]),null),f=uc(i,H0.map(h=>[h.bank||0]),null);return t={pos:l,tgt:u,fov:c,bank:f,buf:[0,0,0],one:[0]},Wh.set(e,t),t}function F4(e,t,o,n){e.pos(t,e.buf),o.set(e.buf[0],e.buf[1],e.buf[2]),e.tgt(t,e.buf),n.set(e.buf[0],e.buf[1],e.buf[2])}const Sv=(()=>{const e=z4,t=[];for(let s=0;s<e.length-1;s++){const r=e[Math.max(0,s-1)],l=e[s],u=e[s+1],c=e[Math.min(e.length-1,s+2)],f=Math.max(2,Math.min(10,Math.round(Math.hypot(u[0]-l[0],u[1]-l[1])/4)));for(let h=0;h<f;h++){const m=h/f,d=m*m,p=d*m,v=(g,x,b,A)=>.5*(2*x+(-g+b)*m+(2*g-5*x+4*b-A)*d+(-g+3*x-3*b+A)*p);t.push([v(r[0],l[0],u[0],c[0]),v(r[1],l[1],u[1],c[1])])}}t.push(e[e.length-1].slice());let o=0,n=1/0;t.forEach((s,r)=>{const l=(s[0]+16)**2+(s[1]-30)**2;l<n&&(n=l,o=r)});const a=t.slice(o,o+32).map(s=>s.slice()),i=(s,r)=>{const l=s[0]-r[0],u=s[1]-r[1],c=Math.hypot(l,u)||1;return[s[0]+l/c*400,s[1]+u/c*400]};return a[0]=i(a[0],a[1]),a[31]=i(a[31],a[30]),a})(),Al={uFloesArt:{value:null},uFloesArtInfo:{value:new Yo(1781/1111,0,1.15,.48)},uFloesEye:{value:new F(0,2.75,.4)},uFloesFwd:{value:new F(0,0,-1)},uFloesRight:{value:new F(.83,0,0)},uFloesUp:{value:new F(0,.47,0)},uFloesVE:{value:new F(0,2.75,.4)},uFloesVF:{value:new F(-.04,.01,-.999)},uFloesVR:{value:new F(.6,0,0)},uFloesVU:{value:new F(0,1,0)},uFloesClock:{value:new Yo(1e3,0,0,0)},uFloesFrame:{value:new Yo(0,0,0,0)},uFloesShore:{value:Sv.map(e=>new Ln(e[0],e[1]))}};let Gs=0,Br=0,Gh=0;function E4(){if(Gs===0&&(Gs=1,!(typeof document>"u")))try{const e=new li().load(S4,t=>{const o=t.image,n=o&&(o.naturalWidth||o.width),a=o&&(o.naturalHeight||o.height);n>0&&a>0&&(Al.uFloesArtInfo.value.x=n/a),Al.uFloesArt.value=t,Gs=2},void 0,()=>{Gs=3});e.colorSpace=Na,e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=n2}catch{Gs=3}}const zv=new F(0,1,0),Vh=new F,Oh=new F,qh=new F,As=new F,Hf=new F,Uh=new F,ks=new F,Bh=new F,Hh=new F;function Pv(e,t,o,n,a,i){n.subVectors(t,e),n.lengthSq()<1e-12&&n.set(0,0,-1),n.normalize(),a.crossVectors(n,o),a.lengthSq()<1e-10&&a.crossVectors(n,zv),a.lengthSq()<1e-10&&a.set(1,0,0),a.normalize(),i.crossVectors(a,n).normalize()}function N4(e,t){const o=Al;Hf.fromArray(t.position),Uh.fromArray(t.target),Pv(Hf,Uh,zv,ks,Bh,Hh);const n=Number.isFinite(e.aspect)&&e.aspect>0?e.aspect:16/9,a=Math.max(.2,M0(o.uFloesArtInfo.value.x,1781/1111)),i=Math.tan(Ye.degToRad(qt(M0(t.fov,50),e))*.5),s=i*n;let r,l;s/i>=a?(r=s,l=s/a):(l=i,r=i*a),o.uFloesVE.value.copy(Hf),o.uFloesVF.value.copy(ks),o.uFloesVR.value.copy(Bh).multiplyScalar(.5/r),o.uFloesVU.value.copy(Hh).multiplyScalar(.5/l),As.set(ks.x,0,ks.z),As.lengthSq()<1e-8&&As.set(0,0,-1),As.normalize();const u=Math.max(1e-4,As.dot(o.uFloesVF.value));o.uFloesArtInfo.value.w=M0(.5+As.dot(o.uFloesVU.value)/u,.48),o.uFloesFrame.value.x=Math.atan2(ks.x,-ks.z)}function jh(e,t,o,n,a){const i=Al,s=Number.isFinite(o&&o.exposure)&&o.exposure>0?o.exposure:.85;i.uFloesArtInfo.value.z=.98/s,Gs===2&&!!i.uFloesArt.value?n<.04?Br=1:Br=Math.min(1,Br+Math.max(0,n-Gh)*Ll/.6):Br=0,Gh=n,i.uFloesArtInfo.value.y=Br,Pv(e.position,t,e.up,Vh,Oh,qh);const l=Number.isFinite(e.aspect)&&e.aspect>0?e.aspect:16/9,u=Math.tan(Ye.degToRad(M0(e.fov,50))*.5),c=u*l;if(i.uFloesEye.value.copy(e.position),i.uFloesFwd.value.copy(Vh),i.uFloesRight.value.copy(Oh).multiplyScalar(c),i.uFloesUp.value.copy(qh).multiplyScalar(u),N4(e,o),!a){i.uFloesClock.value.set(1e3,0,0,0);return}const f=n*Ll,h=wo.vignette,m=wo.drift,d=Math.min(m[3],m[1]*Math.pow(Math.max(0,f-m[0]),m[2]));i.uFloesClock.value.set(f,1,ru(h[0],h[1],f)*(1-ru(h[2],h[3],f)),M0(d,0))}const Ss=new F,zs=new F;function $4(e,t,o,n,a){E4();const i=kv(Number.isFinite(n)?n:1);if(a||i>=1){e.position.fromArray(o.position),t.fromArray(o.target),e.up.set(0,1,0),e.fov=qt(o.fov,e),e.updateProjectionMatrix(),jh(e,t,o,1,!1);return}const s=i*Ll,r=I4(o);F4(r,s,Ss,zs),(!Number.isFinite(Ss.x+Ss.y+Ss.z)||!Number.isFinite(zs.x+zs.y+zs.z))&&(Ss.fromArray(o.position),zs.fromArray(o.target)),e.position.copy(Ss),t.copy(zs),e.fov=qt(M0(r.fov(s,r.one)[0],M0(o.fov,50)),e);const l=M0(r.bank(s,r.one)[0],0)+.004*Math.sin(s*.9)*ru(13.5,15.5,s)*(1-ru(17.5,19.5,s));S0(e,t,l),e.updateProjectionMatrix(),jh(e,t,o,i,!0)}const me=e=>{const t=(+e).toFixed(5);return t.includes(".")?t:t+".0"},R4=9,$p=3.4,wi=Math.log(3),js=(()=>{const e=Av.view,t=e.target[0]-e.position[0],o=e.target[2]-e.position[2],n=Math.hypot(t,o)||1;return[t/n,o/n]})(),lu=[-js[1],js[0]],Kh=[((at.SEED[0]-at.PLANE[0])*lu[0]+(at.SEED[2]-at.PLANE[1])*lu[1])/at.SKS,at.SEED[1]/at.SKS],_4=e=>`vec3(${me(e[0])}, ${me(e[1])}, ${me(e[2])})`,Yh=Math.log(wo.hold[0]),Xh=Math.log(wo.hold[1]),D4=`
uniform sampler2D uFloesArt;
uniform vec4 uFloesArtInfo;
uniform vec3 uFloesEye;
uniform vec3 uFloesFwd;
uniform vec3 uFloesRight;
uniform vec3 uFloesUp;
uniform vec3 uFloesVE;
uniform vec3 uFloesVF;
uniform vec3 uFloesVR;
uniform vec3 uFloesVU;
uniform vec4 uFloesClock;
uniform vec4 uFloesFrame;
uniform vec2 uFloesShore[32];
float floesHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
vec2 floesHash2(vec2 p) {
  return vec2(floesHash(p), floesHash(p + vec2(17.31, 41.77)));
}
float floesNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = floesHash(i);
  float b = floesHash(i + vec2(1.0, 0.0));
  float c = floesHash(i + vec2(0.0, 1.0));
  float d = floesHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
vec3 floesRay(vec2 ndc) {
  return uFloesFwd + ndc.x * uFloesRight + ndc.y * uFloesUp;
}
// where a view ray meets the river plane y = 0 (clamped far away when it does not)
vec3 floesHit(vec3 d) {
  vec3 e = uFloesEye;
  vec3 hp = e + d * (max(e.y, 0.05) / max(-d.y, 0.00005));
  return clamp(hp, vec3(-60000.0), vec3(60000.0));
}
// painter-centred log-polar coordinate of a river point: (azimuth * QA, ln r * QB)
vec2 floesQ(vec2 xz) {
  vec2 g = xz - uFloesVE.xz + vec2(0.0001, 0.0);
  float r = max(length(g), 0.6);
  float th = atan(g.x, -g.y) - uFloesFrame.x;
  th = mod(th + 3.14159265, 6.2831853) - 3.14159265;
  return vec2(th * ${me(R4)}, log(r) * ${me($p)});
}
// signed distance to the near waterline polyline (land > 0; the waterline itself is at about 0.6)
float floesShoreSD(vec2 p) {
  float best = 1.0e12;
  float sgn = 1.0;
  for (int i = 0; i < 31; i++) {
    vec2 a = uFloesShore[i];
    vec2 ab = uFloesShore[i + 1] - a;
    float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 0.000001), 0.0, 1.0);
    vec2 w = a + ab * t - p;
    float d2 = dot(w, w);
    if (d2 < best) {
      best = d2;
      sgn = (ab.x * (p.y - a.y) - ab.y * (p.x - a.x)) > 0.0 ? 1.0 : -1.0;
    }
  }
  return sqrt(best) * sgn;
}
// Voronoi floes: returns the distance to the cell border (0 on a crack), cid = the cell id
float floesVoronoi(vec2 x, out vec2 cid) {
  vec2 n = floor(x);
  vec2 f = fract(x);
  vec2 mg = vec2(0.0);
  vec2 mr = vec2(0.0);
  float md = 8.0;
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = 0.15 + 0.7 * floesHash2(n + g);
      vec2 r = g + o - f;
      float dd = dot(r, r);
      if (dd < md) { md = dd; mr = r; mg = g; }
    }
  }
  md = 8.0;
  for (int j = -2; j <= 2; j++) {
    for (int i = -2; i <= 2; i++) {
      vec2 g = mg + vec2(float(i), float(j));
      vec2 o = 0.15 + 0.7 * floesHash2(n + g);
      vec2 r = g + o - f;
      vec2 dr = r - mr;
      if (dot(dr, dr) > 0.00001) md = min(md, dot(0.5 * (mr + r), normalize(dr)));
    }
  }
  cid = n + mg;
  return md;
}
// the vertical curtain hung in front of the island (the proxy of the painted sky, island and far ice, and the
// canvas the pen strokes are laid on): where a view ray meets it, w = 1 when it does in front of the camera
vec4 floesCurtain(vec3 d) {
  vec2 fh = vec2(${me(js[0])}, ${me(js[1])});
  float den = dot(d.xz, fh);
  float tt = dot(vec2(${me(at.PLANE[0])}, ${me(at.PLANE[1])}) - uFloesEye.xz, fh) / max(den, 0.0001);
  float ok = step(0.0001, den) * step(0.0, tt);
  tt = clamp(tt, 0.0, 20000.0);
  return vec4(uFloesEye + d * tt, ok);
}
// stroke-canvas coordinate of a view ray (y up; 1 unit = SKS metres on the curtain): the strokes stay on the world
vec2 floesCanvas(vec3 d) {
  vec2 fh = vec2(${me(js[0])}, ${me(js[1])});
  vec2 c0 = vec2(${me(at.PLANE[0])}, ${me(at.PLANE[1])});
  float tt = clamp(dot(c0 - uFloesEye.xz, fh) / max(dot(d.xz, fh), 0.02), 0.0, 4000.0);
  vec3 q = uFloesEye + d * tt;
  return vec2(dot(q.xz - c0, vec2(${me(lu[0])}, ${me(lu[1])})), q.y) * ${me(1/at.SKS)};
}
// One family of pen strokes laid on the canvas. xy.x runs across the strokes, xy.y along them. The lanes meander a
// little; each lane is cut into strokes of length L with their own start, and the pen runs along each stroke in a
// fraction of a second. Strokes start at the seed and spread outward (ew stretches the order ellipse); flip > 0.5 lets
// half of the strokes run backward. Returns x = time the pen passes (s), y = 0 at the middle .. 1 at the edge of the
// stroke, z = 0..1 along the stroke, w = stroke id.
vec4 floesLane(vec2 xy, float W, float L, float fam, vec2 seed, vec2 ew, float flip) {
  float wob = floesNoise(vec2(xy.y * 1.7 + fam * 5.0, xy.x * 0.9)) - 0.5;
  float x = xy.x / W + 0.9 * wob;
  float li = floor(x);
  float fx = x - li;
  float off = floesHash(vec2(li, fam + 2.0));
  float y = xy.y / L + off;
  float si = floor(y);
  float fy = y - si;
  float h = floesHash(vec2(li * 1.37 + si * 7.11, fam + 3.0));
  float h2 = floesHash(vec2(si * 0.91 + 4.0, li * 0.53 + fam));
  vec2 cen = vec2((li + 0.5) * W, (si + 0.5 - off) * L) - seed;
  float ord = clamp(length(cen * ew) / ${me(at.ORD_R)}, 0.0, 1.0);
  ord *= ord;
  float ts = ${me(at.SK0)} + ${me(at.SKW)} * (0.7 * ord + 0.3 * h);
  float dur = ${me(at.PEN0)} + ${me(at.PEN1)} * h2;
  float s = (flip > 0.5 && h2 > 0.5) ? 1.0 - fy : fy;
  float prof = pow(max(sin(3.14159265 * fy), 0.0), 0.7);
  float acr = abs(fx - 0.5 - 0.18 * (h2 - 0.5)) * 2.0 / (0.3 + 0.7 * prof);
  return vec4(ts + s * dur, acr, s, h);
}
// How far the paint has melted under one family of strokes at time tsec (s): right behind the pen next to the drawn
// lines (nearL = 1), later away from them, from the middle of the brush out to its dry bristled sides.
float floesMeltOf(vec4 s, float tsec, float nearL, float n, float bristle) {
  float sy = min(s.y, 1.6);
  float tm = s.x + mix(${me(at.DLY_FAR)}, ${me(at.DLY_NEAR)}, nearL) * (0.75 + 0.5 * n) + ${me(at.SIDE)} * sy * sy;
  return smoothstep(tm, tm + ${me(at.FADE)}, tsec + ${me(at.BRIS)} * (bristle - 0.5));
}
// The sketch: the world's own lines come from the live frame (fine diagonal taps for the contour, a wider cross for
// the shape around it; 8 taps of the live frame), drawn in cold ink stroke by stroke, and the painting opens along
// the strokes. Returns x = how much of the painting has melted, y = ink, z = wet edge, w = near a line;
// dirV = 1 when the upright strokes lead here.
vec4 floesSketch(vec2 uv, vec3 d, float tsec, vec2 res, out float dirV) {
  vec2 A = floesCanvas(d);
  vec2 O = vec2(${me(Kh[0])}, ${me(Kh[1])});
  vec2 Wc = A + 0.12 * vec2(floesNoise(A * 2.3 + vec2(11.0, 1.0)), floesNoise(A * 2.3 + vec2(3.0, 17.0)))
              + 0.08 * vec2(floesNoise(A * 1.6 + vec2(5.0, 9.0)), floesNoise(A * 1.6 + vec2(21.0, 2.0))) - 0.1;
  mat2 rotV = mat2(0.99755, 0.06994, -0.06994, 0.99755);
  mat2 rotH = mat2(0.99875, -0.04998, 0.04998, 0.99875);
  vec2 cV = rotV * Wc;
  vec2 cH = (rotH * Wc).yx;
  vec2 oV = rotV * O;
  vec2 oH = (rotH * O).yx;
  float px = clamp(res.y / 1080.0, 0.75, 2.0);
  vec2 o1 = vec2(1.25 * px) / res;
  vec2 o2 = vec2(5.0 * px) / res;
  float la = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(-o1.x, o1.y), vec2(0.0), vec2(1.0))).rgb);
  float lb = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(o1.x, o1.y), vec2(0.0), vec2(1.0))).rgb);
  float lc = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(-o1.x, -o1.y), vec2(0.0), vec2(1.0))).rgb);
  float ld = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(o1.x, -o1.y), vec2(0.0), vec2(1.0))).rgb);
  float e0 = inkLuma(texture2D(tDiffuse, clamp(uv - vec2(o2.x, 0.0), vec2(0.0), vec2(1.0))).rgb);
  float e1 = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(o2.x, 0.0), vec2(0.0), vec2(1.0))).rgb);
  float e2 = inkLuma(texture2D(tDiffuse, clamp(uv - vec2(0.0, o2.y), vec2(0.0), vec2(1.0))).rgb);
  float e3 = inkLuma(texture2D(tDiffuse, clamp(uv + vec2(0.0, o2.y), vec2(0.0), vec2(1.0))).rgb);
  float inv = 1.0 / (clamp((la + lb + lc + ld) * 0.25, 0.0, 4.0) + 0.035);
  float gx = clamp(((lb + ld) - (la + lc)) * inv, -8.0, 8.0);
  float gy = clamp(((la + lb) - (lc + ld)) * inv, -8.0, 8.0);
  float g1 = sqrt(gx * gx + gy * gy);
  float g2 = min(length(vec2(e1 - e0, e3 - e2)) * inv, 8.0);
  float nearL = smoothstep(0.12, 0.5, max(g1 * 0.8, g2));
  float wV = smoothstep(0.3, 0.7, abs(gx) / (abs(gx) + abs(gy) + 0.0001));
  // two families: up the poplar trunks, the twigs and their reflections; along the banks, the floes and the mist
  vec4 sV = floesLane(cV, ${me(at.W_V)}, ${me(at.L_V)}, 1.0, oV, vec2(1.0, 1.6), 0.0);
  vec4 sH = floesLane(cH, ${me(at.W_H)}, ${me(at.L_H)}, 2.0, oH, vec2(1.6, 1.0), 1.0);
  float n = floesNoise(A * 9.0 + 3.0);
  float mV = floesMeltOf(sV, tsec, nearL, n, floesNoise(vec2(cV.x * 230.0, cV.y * 7.0))) * smoothstep(0.15, 0.55, nearL);
  float mH = floesMeltOf(sH, tsec, nearL, n, floesNoise(vec2(cH.x * 230.0, cH.y * 7.0)));
  float rp = clamp(length((A - O) * vec2(1.0, 1.6)) / ${me(at.ORD_R)}, 0.0, 1.0);
  float wash = smoothstep(0.0, 1.0, (tsec - (${me(at.WA0)} + ${me(at.WAS)} * rp * rp + 0.8 * (n - 0.5))) / ${me(at.WAF)});
  float m = max(max(mV, mH), wash);
  float dV = tsec - sV.x;
  float dH = tsec - sH.x;
  float gate = mix(smoothstep(0.0, 0.04, dH), smoothstep(0.0, 0.04, dV), wV);
  float tip = mix(1.0 - smoothstep(0.0, 0.14, dH), 1.0 - smoothstep(0.0, 0.14, dV), wV) * gate;
  float pr = 0.55 + 0.6 * floesNoise(A * 22.0 + 7.0);
  float lineK = smoothstep(${me(at.LINE_LO)}, ${me(at.LINE_HI)}, g1 * pr);
  lineK = max(lineK, smoothstep(${me(at.LINE_LO*.6)}, ${me(at.LINE_HI*.6)}, g1) * tip);
  float tL = mix(sH.x, sV.x, step(0.5, wV));
  // a contour never melts before it is drawn
  float lk = smoothstep(0.2, 0.6, lineK);
  m = mix(m, min(m, smoothstep(tL + 0.1, tL + 0.1 + ${me(at.FADE)}, tsec)), lk);
  // whatever is left melts by the end of the sketch
  m = max(m, smoothstep(${me(at.FL0)}, ${me(at.FL1)}, tsec + 0.26 * (n - 0.5)));
  float life = (1.0 - smoothstep(tL + ${me(at.HOLD0)}, tL + ${me(at.HOLD1)}, tsec)) * (1.0 - smoothstep(${me(at.LF0)}, ${me(at.LF1)}, tsec));
  float ink = clamp(lineK * gate * life, 0.0, 1.0) * ${me(at.INKK)};
  float sm = clamp(m * (1.0 - m) * 4.0, 0.0, 1.0);
  dirV = mV > mH ? 1.0 : 0.0;
  return vec4(clamp(m, 0.0, 1.0), ink, sm, nearL);
}
`,W4=`
vec3 arrivalFloes(vec3 live, vec2 uv, float p, float envelope) {
  float on = uFloesClock.y;
  if (on < 0.5) return live;
  float t = uFloesClock.x;
  vec2 res = max(resolution, vec2(1.0));
  vec2 ndc = uv * 2.0 - 1.0;
  vec3 d = floesRay(ndc);
  vec3 dxr = floesRay(ndc + vec2(2.0 / res.x, 0.0));
  vec3 dyr = floesRay(ndc + vec2(0.0, 2.0 / res.y));
  vec3 hp = floesHit(d);
  // the painting's proxy: the river plane, and the curtain in front of the island for whatever lies beyond it
  vec4 cur = floesCurtain(d);
  float wFirst = 1.0 - cur.w * step(length(cur.xyz - uFloesEye) + 0.001, length(hp - uFloesEye));
  float hit = step(d.y, -0.00005) * step(0.05, uFloesEye.y) * wFirst;
  vec3 hpx = floesHit(dxr);
  vec3 hpy = floesHit(dyr);
  float dist = length(hp.xz - uFloesEye.xz);
  float ground = hit * (1.0 - smoothstep(500.0, 1400.0, dist));
  float sd = floesShoreSD(hp.xz);
  float land = smoothstep(0.1, 1.1, sd);
  float water = ground * (1.0 - land);
  // the painted ice sheet drifts downstream once it has cracked (grounded along the shore)
  vec2 flow = vec2(${me(.963)}, ${me(-.27)});
  float rP = length(hp.xz - uFloesVE.xz);
  float drift = uFloesClock.w * smoothstep(0.6, 7.0, -sd) * (1.0 - smoothstep(${me(wo.driftHold[0])}, ${me(wo.driftHold[1])}, rP));
  vec2 wq = hp.xz - flow * drift;
  // project back into the painting through the painter's eye
  vec3 vSky = cur.w > 0.5 ? cur.xyz - uFloesVE : d;
  vec3 v = mix(vSky, vec3(wq.x, 0.0, wq.y) - uFloesVE, ground);
  float vz = dot(v, uFloesVF);
  vec2 puv = vec2(0.5) + vec2(dot(v, uFloesVR), dot(v, uFloesVU)) / max(vz, 0.0001);
  vec2 inr = smoothstep(vec2(-0.01), vec2(-0.002), puv) * smoothstep(vec2(-0.01), vec2(-0.002), vec2(1.0) - puv);
  float inside = step(0.0001, vz) * inr.x * inr.y;
  // the painting thaws first along its own frame edges (no hard cut when the camera turns past them)
  float fe = min(min(puv.x, 1.0 - puv.x), min(puv.y, 1.0 - puv.y));
  float early = 30.0 * max(0.0, 0.05 - fe);
  // log-polar floe cells and the pixel footprint in cell units
  vec2 q = floesQ(wq);
  vec2 qx = floesQ(hpx.xz - flow * drift);
  vec2 qy = floesQ(hpy.xz - flow * drift);
  float nb = step(dxr.y, -0.00005) * step(dyr.y, -0.00005);
  float fp = min(mix(4.0, max(length(qx - q), length(qy - q)), nb * hit), 4.0);
  float fine = 1.0 - smoothstep(0.12, 0.35, fp);
  vec2 cid;
  float edge = floesVoronoi(q, cid);
  edge += (floesNoise(q * 7.0) - 0.5) * 0.06;
  float h1 = floesHash(cid + 3.7);
  float h2 = floesHash(cid + 11.3);
  float lnr = max(q.y / ${me($p)}, ${me(wi-.5)});
  float lnc = max((cid.y + 0.5) / ${me($p)}, ${me(wi-.5)});
  // far out (towards the island) the painted ice holds on by itself and is left for the ink to open
  float holdC = smoothstep(${me(Yh)}, ${me(Xh)}, lnc);
  float holdS = smoothstep(${me(Yh)}, ${me(Xh)}, lnr);
  // 1) crack lines are drawn out from the painter's feet across the river (evenly on screen: log distance)
  float tCrack = ${me(wo.crack0)} + ${me(wo.crackK)} * (lnr - ${me(wi)}) + (floesNoise(q * 1.3) - 0.5) * 0.5 - early;
  tCrack = max(tCrack, 0.5);
  // 2) each floe lets go at its own moment, its rim goes wet and dark, then it shrinks away
  float tRel = ${me(wo.rel0)} + ${me(wo.relK)} * (lnc - ${me(wi)}) + ${me(wo.relJit)} * h1 - early;
  tRel = max(tRel, 0.6) + 12.0 * holdC;
  float dur = ${me(wo.melt[0])} + ${me(wo.melt[1])} * h2;
  float m = clamp((t - tRel) / dur, 0.0, 1.0);
  m = m * m * (3.0 - 2.0 * m);
  float aa = max(0.015, fp * 1.2);
  float w = m * 0.62;
  float aCell = smoothstep(w - aa, w + aa, edge) * (1.0 - smoothstep(0.88, 1.0, m));
  aCell = mix(1.0, aCell, smoothstep(0.0, 0.06, m));
  // far field (cells near or below a couple of pixels): a soft ordered thaw instead of aliased cells
  float tRelS = ${me(wo.rel0+1.2)} + ${me(wo.relK)} * (lnr - ${me(wi)}) + (floesNoise(puv * vec2(90.0, 260.0)) - 0.5) * 2.0 - early;
  tRelS = max(tRelS, 0.6) + 12.0 * holdS;
  float aSoft = 1.0 - smoothstep(tRelS, tRelS + 3.0, t);
  float aWater = mix(aSoft, aCell, fine);
  float tRevW = mix(tRelS + 1.5, tRel + dur * 0.45, fine);
  float crack = (1.0 - smoothstep(aa, 2.0 * aa, edge)) * smoothstep(tCrack, tCrack + 0.35, t) * fine * (1.0 - smoothstep(0.0, 0.25, m));
  float rim = (1.0 - smoothstep(0.0, 0.08 + aa, edge - w)) * smoothstep(0.0, 0.1, m) * fine;
  // 3) the painted snow bank melts like frost, patch by patch
  float frost = floesNoise(hp.xz * 0.9) * 0.6 + floesNoise(hp.xz * 3.1 + 7.0) * 0.4;
  float tLand = ${me(wo.land)} + ${me(wo.relK)} * (lnr - ${me(wi)}) + 1.8 * frost - early;
  tLand = max(tLand, 0.6) + 12.0 * holdS;
  float aLand = 1.0 - smoothstep(tLand, tLand + 0.8, t);
  float rimL = smoothstep(tLand - 0.5, tLand, t) * aLand;
  // 4) the cold green waterline at the painter's feet cracks first, running both ways along the shore
  float wpx = max(length(hpx.xz - hp.xz), length(hpy.xz - hp.xz));
  float lw = max(0.07, wpx * 1.2);
  float tLead = ${me(wo.lead)} + 0.45 * max(lnr - ${me(wi)}, 0.0) - early;
  tLead = max(tLead, 0.5);
  float lead = ground * (1.0 - smoothstep(lw, 2.0 * lw, abs(sd - 0.6))) * smoothstep(tLead, tLead + 0.3, t) * (1.0 - smoothstep(0.6, 1.2, wpx));
  // 5) the painted sky, mist and island hang on the curtain until the ink opens them; only the frame edge softens
  float aSky = mix(1.0, smoothstep(0.0, 0.025, fe), smoothstep(0.8, 3.0, t));
  // 6) the sketch (pen strokes over the live frame's own contours; 8 more taps, only inside its time window)
  float msk = 0.0;
  float ink = 0.0;
  float sm = 0.0;
  float nearL = 0.0;
  float dirV = 0.0;
  if (t > ${me(at.SK0-.05)} && t < ${me(at.END)}) {
    vec4 sk = floesSketch(uv, d, t, res, dirV);
    msk = sk.x;
    ink = sk.y;
    sm = sk.z;
    nearL = sk.w;
  }
  msk = max(msk, step(${me(at.END)}, t));
  // coverage of the painting and the moment each pixel of the world was uncovered
  float alpha0 = mix(aSky, mix(aWater, aLand, land), ground) * inside;
  float alpha = alpha0 * (1.0 - msk);
  float tRev = mix(1000.0, mix(tRevW, tLand + 0.4, land), ground);
  // the painted surface: one texture fetch, darkened only (cracks, wet rims, the green lead, thawing snow, wet ink edge);
  // as it melts under a stroke the paint is dragged a touch along it
  vec2 drag = (dirV > 0.5 ? vec2(0.0, 0.004) : vec2(0.0025, 0.0)) * sm;
  vec3 art = texture2D(uFloesArt, clamp(puv - drag, vec2(0.0005), vec2(0.9995))).rgb * uFloesArtInfo.z;
  float l = inkLuma(live);
  vec3 mono = vec3(l) * vec3(0.95, 0.945, 1.0);
  vec3 paint = mix(mono, art, uFloesArtInfo.y);
  paint *= 1.0 - 0.42 * crack * water;
  paint *= mix(vec3(1.0), vec3(0.80, 0.84, 0.88), rim * 0.75 * water);
  paint *= mix(vec3(1.0), vec3(0.72, 0.87, 0.84), lead * 0.6);
  paint *= 1.0 - 0.12 * rimL * land * ground;
  paint *= 1.0 - 0.16 * sm;
  // the uncovered world is a pearl-grey drawing first; its colour seeps back a moment later
  float ct = smoothstep(tRev + ${me(wo.color[0])}, tRev + ${me(wo.color[1])}, t);
  ct = max(ct, smoothstep(${me(wo.colorAll[0])}, ${me(wo.colorAll[1])}, t));
  ct = max(ct, msk);
  vec3 world = mix(mono, live, ct);
  vec3 col = mix(world, paint, alpha);
  // the wet edge where the paint opens, then the cold ink line on top (both only darken)
  col *= 1.0 - 0.12 * nearL * sm * alpha0;
  col = mix(col, col * ${_4(at.INK)}, ink);
  col *= 1.0 - uFloesClock.z * 0.14 * smoothstep(0.45, 1.3, length(ndc * vec2(0.85, 1.0)));
  col = clamp(col, vec3(0.0), vec3(8.0));
  if (!(col.r == col.r) || !(col.g == col.g) || !(col.b == col.b)) col = live;
  float k = 1.0 - smoothstep(${me(wo.fade[0])}, ${me(wo.fade[1])}, t);
  return mix(live, col, k);
}
`,G4=D4+W4,Tv=Object.freeze(Object.defineProperty({__proto__:null,FS:at,SHORE_NEAR:Sv,TL:wo,camera:$4,glsl:G4,profile:C4,reference:Av,uniforms:Al},Symbol.toStringTag,{value:"Module"})),Cv={"starry-night":0,sunflowers:1,"cafe-terrace-at-night":2,"starry-night-over-the-rhone":3,"wheatfield-with-crows":4,"almond-blossom":5,"tulip-fields-windmill":6,"impression-sunrise":7,"cliff-walk-pourville":8,"poppy-field-argenteuil":9,"garden-vetheuil":10,"low-tide-pourville":11,"ice-floes-morning-mist":12},V4={"tulip-fields-windmill":J2,"impression-sunrise":nv,"cliff-walk-pourville":rv,"poppy-field-argenteuil":fv,"garden-vetheuil":mv,"low-tide-pourville":Lv,"ice-floes-morning-mist":Tv},Iv=e=>oi[e]?V4[oi[e].id]:void 0,Fv={sunflowers:1,"cafe-terrace-at-night":2,"starry-night-over-the-rhone":3,"wheatfield-with-crows":4},O4=e=>e==="starry-night"?N2:e==="almond-blossom"?Ru:K2[Fv[e]],Ev=en.map(e=>O4(e.id)),q4=en.map(e=>Cv[e.id]),Zh=e=>q4[e]??(oi[e]?Cv[oi[e].id]:void 0),U4=e=>Ev[e]||(oi[e]?(Iv(e)||X2).profile:void 0),B4=new F(0,1,0),H4=e=>{const t=Ye.clamp(e,0,1),o=.12;return t<o?t*t/(2*o*(1-o)):t>1-o?1-(1-t)**2/(2*o*(1-o)):(t-o/2)/(1-o)};function j4(e,t,o,n,a,i){var r;if(oi[n])return(Iv(n)||X2).camera(e,t,o,a,i);const s=(r=en[n])==null?void 0:r.id;return s==="starry-night"?$2(e,t,o,a,i):s==="almond-blossom"?R2(e,t,o,a,i):Y2(e,t,o,Fv[s],a,i)}const K4={"star-current":{duration:9.4,positions:[[29,24,35],[36,37,30]],targets:[[-24,65,-130],[4,73,-170]],fov:69,roll:-.045},"village-bell":{duration:8,positions:[[15,22,9],[3,25,2]],targets:[[-8,17,-24],[-8,18,-24]],fov:59,roll:.025},"moon-boats":{duration:11,positions:[[24,8,25],[23,10,38]],targets:[[13,1.1,27],[14,1.1,39]],fov:58,roll:-.026},"meadow-breeze":{duration:11,positions:[[7,7.3,18],[3,5.96,-6]],targets:[[-3,3.49,-6],[-6,.86,-50]],fov:58,roll:.03},"dew-macro":{duration:11,positions:[[-1.61,5.9,18.98],[-1.96,5.84,18.17]],targets:[[-2.26,5.95,17.49],[-2.26,5.93,17.49]],fov:38,roll:-.02},"cloud-drift":{duration:12,positions:[[3,6.99,6],[-4,8.17,-26]],targets:[[-5,3.91,-12],[-18,6,-120]],fov:62,roll:-.03},"lantern-relay":{duration:9,positions:[[13,4.1,17],[5.7,6.1,16]],targets:[[6,5.5,-1],[-5,5,-18]],fov:60,roll:-.032},"coffee-reverie":{duration:8.8,positions:[[.8,2.7,12.7],[-3.1,3.7,13.5]],focusOffset:[[0,1,0],[0,2,0]],fov:38,roll:.025},"fountain-waltz":{duration:9.2,positionOffsets:[[7,3,12],[7,5.5,7]],focusOffset:[[0,1.5,0],[0,1.8,0]],fov:58,roll:-.04},"rhone-constellation":{duration:9,positions:[[10,8,24],[-1,14,23]],targets:[[-30,60,-160],[-20,81,-185]],fov:64,roll:.035},"rhone-lanterns":{duration:12,positions:[[2,2.8,9],[-13,3.9,3]],targets:[[-13,.7,-22],[-22,.6,-40]],fov:61,roll:-.026},"rhone-ripples":{duration:8.5,positions:[[8,5.5,12],[-8,7,8]],targets:[[2,.3,-12],[-7,.3,-21]],fov:62,roll:.043},"wheat-storm":{duration:9,positions:[[11,4.1,7],[-4,6,-1]],targets:[[-8,2.4,-16],[-13,3,-31]],fov:70,roll:-.055},"wheat-murmuration":{duration:9.5,positions:[[12,9,12],[-3,14,8]],targets:[[-10,19,-37],[-12,22,-48]],fov:66,roll:.046},"wheat-sunbreak":{duration:9.5,positions:[[3,8,13],[-9,10,10]],targets:[[-34,26,-83],[-30,18,-70]],fov:64,roll:-.035},"almond-awaken":{duration:10,positions:[[2.5,2.4,33.5],[-1.5,5.6,36.5]],targets:[[-10,8.4,27],[-8.5,9.6,24]],fov:56,roll:.035},"almond-petal-letter":{duration:11,positions:[[13.5,2.2,32],[12.5,5.6,13]],targets:[[6,1.8,23],[-1,5,-6]],fov:60,roll:-.04},"almond-butterfly-bridge":{duration:11.5,positions:[[22,4,22],[24,7.2,2]],targets:[[-3,10,12],[-1,12,3]],fov:62,roll:.03},"fantasy-gestures":{duration:10,positionOffsets:[[11,3.2,17],[-9,4.8,8]],focusOffset:[[0,.1,0],[0,.4,-2]],fov:48,roll:.014},"fantasy-tide":{duration:11,positionOffsets:[[-18,5,18],[15,8,7]],focusOffset:[[0,1,0],[3,2.5,-5]],fov:55,roll:-.022},"fantasy-light":{duration:10.5,positionOffsets:[[45,-8,120],[30,6,100]],focusOffset:[[0,0,0],[0,2,0]],fov:52,roll:.022}},Y4=e=>Array.isArray(e)&&e.length>=3&&e.slice(0,3).every(Number.isFinite),fc=e=>Array.isArray(e)&&e.length>=2&&e.slice(0,2).every(Y4);function X4(e){return!e||!(e.duration>0)||!Number.isFinite(e.fov)||!(fc(e.positions)||fc(e.positionOffsets))||!(fc(e.targets)||fc(e.focusOffset))?null:{roll:0,...e,roll:Number.isFinite(e.roll)?e.roll:0}}function Z4(e,t,o,n){const a=K4[n.id]||X4(n.shot);if(!a)return null;const i=a.targets||a.focusOffset.map(l=>l.map((u,c)=>u+n.position[c])),s=a.positions||a.positionOffsets.map(l=>l.map((u,c)=>u+n.position[c])),r=s[1].map((l,u)=>Ye.lerp(l,o.position[u],.48));return{id:n.id,duration:a.duration,elapsed:0,roll:a.roll,position:ra([e.position.toArray(),...s,r,o.position]),target:ra([t.toArray(),...i,i[1].map((l,u)=>Ye.lerp(l,o.target[u],.45)),o.target]),fovs:[e.fov-Math.max(0,1/e.aspect-1)*14,a.fov,a.fov+3,o.fov+3,o.fov],fromUp:e.up.clone(),view:o,subject:n.focus,subjectVector:new F,subjectSmooth:new F,subjectReady:!1}}function Q4(e,t){if(!e)return!1;let o,n,a;return Array.isArray(e)||ArrayBuffer.isView(e)?[o,n,a]=e:typeof e.x=="number"?{x:o,y:n,z:a}=e:[o,n,a]=[e[0],e[1],e[2]],!Number.isFinite(o)||!Number.isFinite(n)||!Number.isFinite(a)?!1:(t.set(o,n,a),!0)}function J4(e,t,o,n){o.elapsed=Math.min(o.duration,o.elapsed+n);const a=o.elapsed/o.duration,i=H4(a);if(o.position.getPoint(i,e.position),o.target.getPoint(i,t),o.subject){let s=null;try{s=o.subject()}catch{s=null}if(Q4(s,o.subjectVector)&&(o.subjectReady?o.subjectSmooth.lerp(o.subjectVector,1-Math.exp(-Math.max(0,n)*2.6)):(o.subjectSmooth.copy(o.subjectVector),o.subjectReady=!0)),o.subjectReady){const r=Ye.smoothstep(a,.06,.24)*(1-Ye.smoothstep(a,.7,.98));t.lerp(o.subjectSmooth,r)}}return e.fov=qt(p1(o.fovs,i),e),e.up.copy(o.fromUp).lerp(B4,Math.min(i*4,1)),e.up.x+=Math.sin(i*Math.PI*2)*o.roll,e.up.normalize(),e.updateProjectionMatrix(),a===1}const e6=`
      uniform sampler2D tDiffuse;
      uniform float amount,style,styleCode,uEntrance,uTime;
      uniform vec2 resolution;
      varying vec2 vUv;
      float inkHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float inkLuma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}`,t6="varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",Qh=[{name:"starry",codes:[0],mod:Lb,call:"color=arrivalStarry(live,uv,p,envelope);"},{name:"others",codes:[1,2,3,4],mod:Xb,call:"if(styleCode<1.5) color=arrivalSunflowers(live,uv,p,envelope); else if(styleCode<2.5) color=arrivalCafe(live,uv,p,envelope); else if(styleCode<3.5) color=arrivalRhone(live,uv,p,envelope); else color=arrivalWheat(live,uv,p,envelope);"},{name:"almond",codes:[5],mod:zb,call:"color=arrivalAlmond(live,uv,p,envelope);"},{name:"tulip",codes:[6],mod:J2,call:"color=arrivalTulip(live,uv,p,envelope);"},{name:"sunrise",codes:[7],mod:nv,call:"color=arrivalImpression(live,uv,p,envelope);"},{name:"cliff",codes:[8],mod:rv,call:"color=arrivalCliff(live,uv,p,envelope);"},{name:"poppy",codes:[9],mod:fv,call:"color=arrivalPoppy(live,uv,p,envelope);"},{name:"garden",codes:[10],mod:mv,call:"color=arrivalGarden(live,uv,p,envelope);"},{name:"lowtide",codes:[11],mod:Lv,call:"color=arrivalLowtide(live,uv,p,envelope);"},{name:"floes",codes:[12],mod:Tv,call:"color=arrivalFloes(live,uv,p,envelope);"}],o6=e=>`${e6}
      ${e?e.mod.glsl:""}
      void main(){
        vec2 uv=vUv; vec3 live=texture2D(tDiffuse,uv).rgb;
        if(amount>=.999){gl_FragColor=vec4(live,1.);return;}
        float p=amount,envelope=sin(p*3.14159265); vec3 color=live;
        ${e?e.call:""}
        vec3 outc=mix(color,live,smoothstep(.86,1.,p));
        outc*=smoothstep(0.0,0.05,uEntrance);
        gl_FragColor=vec4(outc,1.);
      }`;function n6(){const e={tDiffuse:{value:null},amount:{value:1},style:{value:0},styleCode:{value:0},uEntrance:{value:1},uTime:{value:0},resolution:{value:new Ln(1440,900)}};for(const l of Qh)if(l.mod.uniforms)for(const[u,c]of Object.entries(l.mod.uniforms))e[u]=c;const t=(l,u)=>new _i({name:u,uniforms:e,vertexShader:t6,fragmentShader:o6(l)}),o=t(null,"arrival-passthrough"),n=new Map,a=[o];for(const l of Qh){const u=t(l,`arrival-${l.name}`);a.push(u);for(const c of l.codes)n.set(c,u)}const i=new Iu(o),s=l=>(l===void 0?null:n.get(l))||o;i.materials=a,i.materialFor=l=>s(Zh(Math.round(Number(l))));const r=i.render.bind(i);return i.render=(l,u,c,f,h)=>{e.uTime.value+=Math.min(Number(f)||0,.1);const m=Zh(Math.round(e.style.value));return e.styleCode.value=m??99,i.material=e.amount.value>=.999?o:s(m),r(l,u,c,f,h)},i}function a6(e,t,o){const n=document.createElement("section");n.className="welcome-screen",n.id="welcome-screen",n.setAttribute("aria-label","无墙美术馆 · 入口"),n.innerHTML=`
    <div class="welcome-night" aria-hidden="true"></div><div class="welcome-grain" aria-hidden="true"></div>
    <div class="welcome-border" aria-hidden="true"></div>
    <div class="welcome-meta"><span>MUSÉE SANS MURS</span><span>EXPOSITION PERMANENTE · 1872 — 1894</span></div>
    <div class="welcome-orbit${t.length>6?" many":""}" aria-hidden="true"><i></i><i></i><i></i>${t.map((i,s)=>`<figure style="--n:${s}" data-wing="${i.wing||"vangogh"}"><img src="${i.image}" alt="" decoding="async"/><figcaption>${i.wing==="monet"?`M${String(i.no).padStart(2,"0")}`:String(s+1).padStart(2,"0")} / ${i.year}</figcaption></figure>`).join("")}</div>
    <div class="welcome-copy"><span class="eyebrow">AU-DELÀ DES MURS · DE LA PROVENCE À LA SEINE</span><span class="welcome-word">Sans Murs</span><h1>无墙美术馆</h1><div class="welcome-rule"><i></i><span>1872 — 1894</span><i></i></div><p>画幅不再隔墙相望，每个人都能步入其中。</p><button id="welcome-enter" class="welcome-enter" disabled><span>正在敞开展厅大门</span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M4 12h16m-6-6 6 6-6 6"/></svg></button><small>十三件传世原作 · 向所有人敞开的三维画境</small></div>
    <div class="welcome-bottom"><span>西翼 · 阿尔与圣雷米之夜</span><span>东翼 · 勒阿弗尔与塞纳河之晨</span></div>`,e.append(n);const a=n.querySelector("#welcome-enter");return a.onclick=i=>{a.disabled=!0,i&&i.clientX>0&&i.clientY>0&&(n.dataset.inkX=String(Math.round(i.clientX)),n.dataset.inkY=String(Math.round(i.clientY))),i6(),n.classList.add("departing"),n.setAttribute("aria-hidden","true"),n.inert=!0,o(),setTimeout(()=>n.remove(),2600)},{ready(){a.disabled=!1,a.querySelector("span").textContent="步入无墙美术馆",a.focus({preventScroll:!0})},remove(){n.remove()}}}function i6(e=document){try{const n=new URLSearchParams(location.search).get("fullscreen");if(n==="0"||navigator.webdriver&&n!=="1")return!1}catch{}const t=e.documentElement,o=(t==null?void 0:t.requestFullscreen)||(t==null?void 0:t.webkitRequestFullscreen);if(e.fullscreenElement||e.webkitFullscreenElement||typeof o!="function")return!1;try{const n=o.call(t,{navigationUI:"hide"});return n&&typeof n.catch=="function"&&n.catch(()=>{}),!0}catch{return!1}}const s6=["starry-night","sunflowers","cafe-terrace-at-night","starry-night-over-the-rhone","wheatfield-with-crows","almond-blossom","fantasy"],Jh=['<path d="m12 2 2.8 7.2L22 12l-7.2 2.8L12 22l-2.8-7.2L2 12l7.2-2.8Z"/>','<circle cx="12" cy="12" r="4"/><path d="M12 1v5m0 12v5M1 12h5m12 0h5M4 4l4 4m8 8 4 4M20 4l-4 4M8 16l-4 4"/>','<path d="M6 5h12l-1 13H7ZM9 2h6M9 21h6M18 8c8 0 5 8 0 7"/>','<path d="M12 2C9 8 4 11 4 16a8 8 0 0 0 16 0c0-5-5-8-8-14Z"/>','<path d="M5 22 18 3M11 13C3 13 1 8 3 5c6 0 9 3 8 8Zm1-1c0-7 5-11 10-10 1 5-3 9-10 10Z"/>','<path d="M12 9C3-3-5 14 8 13c-9 10 9 17 7 3 13 2 9-15-3-7Z"/>','<path d="m14 4 6 6-9.5 9.5H4v-6.5L14 4Z"/><path d="M6 18h3"/>'],r6='<path d="M7 2h13v17H7ZM11 2v10m5-10v10M3 8v14m4-3h13"/>',l6=["#e9d8a9","#f1ca6a","#efb16c","#94d8e0","#eac684","#f4cddd","#f3e3b8"],c6=1300;function u6(e,t){return e==="piano"?"piano":String(e==="world"?Math.max(0,s6.indexOf(t||"")):0)}function jf(e,t="rest"){const o=e==="piano"?0:Math.max(0,Math.min(Jh.length-1,Number(e)||0)),n=l6[o],a=e==="piano"?r6:Jh[o],i=t==="hover"?"-3 -3 30 30":t==="grab"?"-6 -6 36 36":"-4 -4 32 32",s=t==="hover"?`fill="${n}" fill-opacity=".3" stroke-width="1.5"`:t==="grab"?`fill="${n}" fill-opacity=".5" stroke-width="1.6"`:'fill="#0b1924" stroke-width="1.25"',l=`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="${i}"><g ${s} stroke="${n}" stroke-linejoin="round">${a}</g><circle cx="12" cy="12" r="${t==="hover"?1.6:1.25}" fill="${n}"/></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(l)}") 16 16`}let pc=null;function f6(){if(pc)return pc;try{if(!matchMedia("(pointer: fine)").matches)return null}catch{return null}const e=document.documentElement,t=document.body;let o="",n=!1,a=0;const i=()=>t.classList.contains("exploring")||t.classList.contains("zen"),s=()=>{const u=!!document.pointerLockElement||i();e.classList.contains("art-cursor-hidden")!==u&&e.classList.toggle("art-cursor-hidden",u)},r=()=>{clearTimeout(a),a=setTimeout(()=>{a=0,n=!0,s()},c6)},l=()=>{const u=u6(t.dataset.mode,t.dataset.world);u!==o&&(o=u,e.style.setProperty("--art-cursor",jf(o,"rest")),e.style.setProperty("--art-cursor-hover",jf(o,"hover")),e.style.setProperty("--art-cursor-grab",jf(o,"grab")),e.dataset.cursorSkin=o),i()?!n&&!a&&r():(n=!1,clearTimeout(a),a=0),s()};return typeof MutationObserver=="function"?new MutationObserver(l).observe(t,{attributes:!0,attributeFilter:["data-world","data-mode","class"]}):setInterval(l,250),window.addEventListener("pointermove",u=>{if(!(u.pointerType&&u.pointerType!=="mouse"&&u.pointerType!=="pen")){if(document.pointerLockElement){s();return}n=!1,s(),i()&&r()}},{passive:!0}),document.addEventListener("pointerlockchange",()=>{n=!1,s(),!document.pointerLockElement&&i()&&r()}),l(),pc={get info(){return{skin:o,hidden:e.classList.contains("art-cursor-hidden"),idle:n,value:e.style.getPropertyValue("--art-cursor")}}},pc}const Nv=.3,$v=3,p6=2,Jn=1.22,Rv=.05,d6=18,h6=5.6,_v=.3,em=.12,cu=8,m6=1.8,v6=["mist","canvas","wind","water"],g6=350,Dv=30,y6=1.5,x6=3.75,b6=4.2,tm=8,Ki=Math.PI*2,Kt=(e,t,o)=>Math.min(o,Math.max(t,e)),Ot=e=>typeof e=="number"?e:Number(e),Ve=e=>Number.isFinite(e);function Xa(e){if(!e)return null;let t,o;if(Array.isArray(e)||ArrayBuffer.isView(e))if(e.length===2)t=Ot(e[0]),o=Ot(e[1]);else if(e.length>=3)t=Ot(e[0]),o=Ot(e[2]);else return null;else if(typeof e=="object")t=Ot(e.x),o=Ot(e.z??e.y);else return null;return Ve(t)&&Ve(o)?[t,o]:null}function cl(e){if(!e)return null;let t;if(Array.isArray(e)||ArrayBuffer.isView(e))t=[Ot(e[0]),Ot(e[1]),Ot(e[2])];else if(typeof e=="object")t=[Ot(e.x),Ot(e.y),Ot(e.z)];else return null;return t.every(Ve)?t:null}function w6(e){if(!e||typeof e!="object")return null;if(e.type==="circle"){const t=Xa(e.center),o=Ot(e.radius);return!t||!(o>0)?null:{type:"circle",cx:t[0],cz:t[1],r:o}}if(e.type==="polygon"){const t=(e.points||[]).map(Xa).filter(Boolean),o=[];for(const c of t){const f=o[o.length-1];(!f||Math.hypot(c[0]-f[0],c[1]-f[1])>1e-9)&&o.push(c)}if(o.length>1){const c=o[0],f=o[o.length-1];Math.hypot(c[0]-f[0],c[1]-f[1])<=1e-9&&o.pop()}if(o.length<3)return null;let n=0;for(let c=0;c<o.length;c++){const f=o[c],h=o[(c+1)%o.length];n+=f[0]*h[1]-h[0]*f[1]}if(n/=2,Math.abs(n)<1e-6)return null;const a=n>0?1:-1,i=[];let s=1/0,r=1/0,l=-1/0,u=-1/0;for(let c=0;c<o.length;c++){const f=o[c],h=o[(c+1)%o.length],m=h[0]-f[0],d=h[1]-f[1],p=m*m+d*d;if(s=Math.min(s,f[0]),l=Math.max(l,f[0]),r=Math.min(r,f[1]),u=Math.max(u,f[1]),p<1e-18)continue;const v=Math.sqrt(p);i.push({ax:f[0],az:f[1],dx:m,dz:d,len2:p,nx:-d/v*a,nz:m/v*a,minX:Math.min(f[0],h[0]),maxX:Math.max(f[0],h[0]),minZ:Math.min(f[1],h[1]),maxZ:Math.max(f[1],h[1])})}return{type:"polygon",points:o,edges:i,area:n,minX:s,minZ:r,maxX:l,maxZ:u}}return null}function M6(e){if(!e||typeof e!="object")return null;if(e.type==="circle"){const t=Xa(e.center),o=Ot(e.radius);if(!t||!(o>0))return null;const[n,a]=t;return{type:"circle",cx:n,cz:a,r:o,minX:n-o,maxX:n+o,minZ:a-o,maxZ:a+o,top:om(e),stamp:0}}if(e.type==="box"){const t=Xa(e.min),o=Xa(e.max);return!t||!o?null:{type:"box",minX:Math.min(t[0],o[0]),maxX:Math.max(t[0],o[0]),minZ:Math.min(t[1],o[1]),maxZ:Math.max(t[1],o[1]),top:om(e),stamp:0}}return null}function om(e){const t=Ot(e.top);return Ve(t)?t:null}function L6(e){if(!e||typeof e!="object")return null;const t=["water","cliff","void"].includes(e.kind)?e.kind:"void",o=typeof e.message=="string"&&e.message.trim()?e.message.trim():"";if(e.type==="circle"){const n=Xa(e.center),a=Ot(e.radius);if(!n||!(a>0))return null;const[i,s]=n;return{type:"circle",cx:i,cz:s,r:a,minX:i-a,maxX:i+a,minZ:s-a,maxZ:s+a,kind:t,message:o}}if(e.type==="box"){const n=Xa(e.min),a=Xa(e.max);return!n||!a?null:{type:"box",minX:Math.min(n[0],a[0]),maxX:Math.max(n[0],a[0]),minZ:Math.min(n[1],a[1]),maxZ:Math.max(n[1],a[1]),kind:t,message:o}}if(e.type==="polygon"){const n=(e.points||[]).map(Xa).filter(Boolean);if(n.length<3)return null;let a=1/0,i=1/0,s=-1/0,r=-1/0;for(const l of n)a=Math.min(a,l[0]),s=Math.max(s,l[0]),i=Math.min(i,l[1]),r=Math.max(r,l[1]);return{type:"polygon",points:n,minX:a,maxX:s,minZ:i,maxZ:r,kind:t,message:o}}return null}function A6(e){const t=v6.includes(e==null?void 0:e.style)?e.style:"mist",o=Ot(e==null?void 0:e.width);return{style:t,width:Ve(o)&&o>0?Kt(o,.3,60):cu}}function k6(e,t){if(!e||typeof e!="object")return null;const o=cl(e.spawn);if(!o)return null;const n=Ot(e.eyeHeight),a=Ve(n)&&n>0?Kt(n,.3,6):1.6,i=typeof e.heightAt=="function"?e.heightAt:null;let s=o[1]-a;if(i)try{const d=Ot(i(o[0],o[2]));Ve(d)&&(s=d)}catch{}const r=(d,p)=>{if(!i)return s;try{const v=Ot(i(d,p));if(Ve(v))return s=v,v}catch{}return s},l=Ot(e.speed),u=Ot(e.flyCeiling),c=typeof e.flyCeilingAt=="function"?e.flyCeilingAt:null,f=Ve(u)&&u>0?Kt(u,2,200):Dv,h=c?(d,p)=>{try{const v=Ot(c(d,p));if(Ve(v)&&v>0)return Kt(v,2,200)}catch{}return f}:null,m=cl(e.spawnTarget)||cl(t==null?void 0:t.target)||[o[0],s+a,o[2]-10];return{spawn:o,eyeHeight:a,heightAt:r,spawnTarget:m,speed:Ve(l)&&l>0?Kt(l,.3,30):$v,flyCeiling:f,flyCeilingAt:h,bounds:w6(e.bounds),blockers:(Array.isArray(e.blockers)?e.blockers:[]).map(M6).filter(Boolean),edge:A6(e.edge),hazards:(Array.isArray(e.hazards)?e.hazards:[]).map(L6).filter(Boolean),interactables:(Array.isArray(e.interactables)?e.interactables:[]).filter(d=>d&&typeof d.use=="function")}}const Z0=4,Wv=(e,t)=>(e+5e4)*1e5+(t+5e4);function S6(e,t=Nv){const o=(e==null?void 0:e.blockers)||[],n={radius:t,bounds:(e==null?void 0:e.bounds)||null,blockers:o,grid:new Map,big:[],query:0,footY:-1/0},a=t+.05;for(const i of o){const s=Math.floor((i.minX-a)/Z0),r=Math.floor((i.maxX+a)/Z0),l=Math.floor((i.minZ-a)/Z0),u=Math.floor((i.maxZ+a)/Z0);if((r-s+1)*(u-l+1)>4096){n.big.push(i);continue}for(let c=s;c<=r;c++)for(let f=l;f<=u;f++){const h=Wv(c,f),m=n.grid.get(h);m?m.push(i):n.grid.set(h,[i])}}return n}function x1(e,t,o,n,a){a.length=0;const i=++e.query;for(const c of e.big)a.push(c);const s=Math.floor((t-n)/Z0),r=Math.floor((t+n)/Z0),l=Math.floor((o-n)/Z0),u=Math.floor((o+n)/Z0);for(let c=s;c<=r;c++)for(let f=l;f<=u;f++){const h=e.grid.get(Wv(c,f));if(h)for(const m of h)m.stamp!==i&&(m.stamp=i,a.push(m))}return a}function b1(e,t,o){let n=!1;for(let a=0,i=e.length-1;a<e.length;i=a++){const s=e[a][0],r=e[a][1],l=e[i][0],u=e[i][1];r>o!=u>o&&t<(l-s)*(o-r)/(u-r)+s&&(n=!n)}return n}function uu(e,t,o){const n=Kt(((t-e.ax)*e.dx+(o-e.az)*e.dz)/e.len2,0,1);return[e.ax+e.dx*n,e.az+e.dz*n]}function kr(e,t,o){const n=e==null?void 0:e.bounds;return n?n.type==="circle"?Math.hypot(t-n.cx,o-n.cz)<=n.r:t<n.minX||t>n.maxX||o<n.minZ||o>n.maxZ?!1:b1(n.points,t,o):!0}const Gv=[];function Vv(e,t){var o;if(t.top!==null&&t.top!==void 0)return t.top;if(!e.flying)return null;if(t.flyTop===void 0){const n=t.type==="circle"?t.cx:(t.minX+t.maxX)/2,a=t.type==="circle"?t.cz:(t.minZ+t.maxZ)/2;let i=NaN;try{i=Ot((o=e.heightAt)==null?void 0:o.call(e,n,a))}catch{}if(!Ve(i))return Ve(e.footY)?e.footY+tm:null;t.flyTop=i+tm}return t.flyTop}function Ov(e,t){const o=Vv(e,t);return o==null||!(e.footY+_v>=o)}function ci(e,t,o,n=.001){if(!Ve(t)||!Ve(o))return!1;const a=e.radius-n,i=e.bounds;if(i)if(i.type==="circle"){if(Math.hypot(t-i.cx,o-i.cz)>i.r-a)return!1}else{if(!kr(e,t,o))return!1;for(const s of i.edges){if(t<s.minX-a||t>s.maxX+a||o<s.minZ-a||o>s.maxZ+a)continue;const[r,l]=uu(s,t,o);if(Math.hypot(t-r,o-l)<a)return!1}}for(const s of x1(e,t,o,e.radius+.1,Gv))if(Ov(e,s))if(s.type==="circle"){if(Math.hypot(t-s.cx,o-s.cz)<s.r+a)return!1}else{const r=Kt(t,s.minX,s.maxX),l=Kt(o,s.minZ,s.maxZ);if(Math.hypot(t-r,o-l)<a)return!1}return!0}function z6(e,t,o,n){if(!e)return null;if(e.type==="circle"){const s=t-e.cx,r=o-e.cz,l=Math.hypot(s,r),u=Math.max(0,e.r-n);return l<=u?null:l<1e-9?[e.cx,e.cz]:[e.cx+s/l*u,e.cz+r/l*u]}if(!(t>=e.minX&&t<=e.maxX&&o>=e.minZ&&o<=e.maxZ&&b1(e.points,t,o))){let s=null,r=1/0,l=null;for(const u of e.edges){const c=uu(u,t,o),f=Math.hypot(t-c[0],o-c[1]);f<r&&(r=f,s=u,l=c)}return s?[l[0]+s.nx*(n+1e-4),l[1]+s.nz*(n+1e-4)]:null}let i=!1;for(const s of e.edges){if(t<s.minX-n||t>s.maxX+n||o<s.minZ-n||o>s.maxZ+n)continue;const[r,l]=uu(s,t,o),u=t-r,c=o-l,f=Math.hypot(u,c);f>=n||(f>1e-9?(t=r+u/f*n,o=l+c/f*n):(t=r+s.nx*n,o=l+s.nz*n),i=!0)}return i?[t,o]:null}function kl(e,t,o){const n=e.radius,a=x1(e,t,o,n+.8,[]);for(let i=0;i<8;i++){let s=!1;for(const l of a)if(Ov(e,l))if(l.type==="circle"){const u=l.r+n;let c=t-l.cx,f=o-l.cz;const h=c*c+f*f;if(h>=u*u-1e-9)continue;let m=Math.sqrt(h);m<1e-9&&(c=1,f=0,m=1),t=l.cx+c/m*u,o=l.cz+f/m*u,s=!0}else{const u=Kt(t,l.minX,l.maxX),c=Kt(o,l.minZ,l.maxZ),f=t-u,h=o-c,m=f*f+h*h;if(m>=n*n-1e-9)continue;if(m>1e-14){const d=Math.sqrt(m);t=u+f/d*n,o=c+h/d*n}else{const d=t-l.minX,p=l.maxX-t,v=o-l.minZ,g=l.maxZ-o,x=Math.min(d,p,v,g);x===d?t=l.minX-n:x===p?t=l.maxX+n:x===v?o=l.minZ-n:o=l.maxZ+n}s=!0}const r=z6(e.bounds,t,o,n);if(r&&(t=r[0],o=r[1],s=!0),!s)break}return{x:t,z:o,ok:ci(e,t,o)}}function qv(e,t,o,n,a){const i=Math.hypot(n,a);if(!(i>1e-9)||!Ve(i))return{x:t,z:o,blocked:!1};const s=t+n,r=o+a,l=Math.max(.02,e.radius*.4),u=Math.min(5e3,Math.ceil(i/l)),c=n/u,f=a/u,h=l*3.2;let m=!1;for(let d=0;d<u;d++){const p=kl(e,t+c,o+f);if(p.ok&&Math.hypot(p.x-t,p.z-o)<=h){t=p.x,o=p.z;continue}m=!0;let v=null,g=1e-7;for(const[x,b]of[[t+c,o],[t,o+f]]){const A=kl(e,x,b);if(!A.ok||Math.hypot(A.x-t,A.z-o)>h)continue;const y=(A.x-t)*c+(A.z-o)*f;y>g&&(g=y,v=A)}if(!v)break;t=v.x,o=v.z}return!m&&Math.hypot(t-s,o-r)>1e-6&&(m=!0),{x:t,z:o,blocked:m}}function P6(e,t,o,n=30){if(ci(e,t,o))return[t,o];const a=kl(e,t,o);if(a.ok)return[a.x,a.z];for(let i=.5;i<=n;i+=.5){const s=Math.max(12,Math.ceil(i*8));for(let r=0;r<s;r++){const l=r/s*Ki,u=kl(e,t+Math.cos(l)*i,o+Math.sin(l)*i);if(u.ok)return[u.x,u.z]}}return null}function fu(e,t,o,n,a){let i=a?Ot(a(t,o)):0;if(Ve(i)||(i=Ve(n)?n:0),!e||!Ve(t)||!Ve(o))return i;const s=typeof n=="number"&&!Number.isNaN(n)?n+_v:-1/0,r=e.radius*.5;for(const l of x1(e,t,o,e.radius+.1,Gv)){const u=Vv(e,l);if(u==null||u>s||u<=i)continue;let c;l.type==="circle"?c=Math.hypot(t-l.cx,o-l.cz)<=l.r+r:c=t>=l.minX-r&&t<=l.maxX+r&&o>=l.minZ-r&&o<=l.maxZ+r,c&&(i=u)}return i}function Uv(e,t,o){const n=e==null?void 0:e.bounds;if(!n||!Ve(t)||!Ve(o))return{distance:1/0,nx:0,nz:0};if(n.type==="circle"){const f=t-n.cx,h=o-n.cz,m=Math.hypot(f,h);return m>1e-9?{distance:n.r-m,nx:f/m,nz:h/m}:{distance:n.r,nx:1,nz:0}}let a=1/0,i=0,s=0,r=null;for(const f of n.edges){const h=uu(f,t,o),m=Math.hypot(t-h[0],o-h[1]);m<a&&(a=m,i=h[0],s=h[1],r=f)}if(!r)return{distance:1/0,nx:0,nz:0};const l=kr(e,t,o);let u,c;return a>1e-6?(u=(l?i-t:t-i)/a,c=(l?s-o:o-s)/a):(u=-r.nx,c=-r.nz),{distance:l?a:-a,nx:u,nz:c}}function T6(e,t=cu,o=Nv){if(!Ve(e))return 0;const n=Math.max(.05,Ve(t)?t:cu),a=Kt(1-(e-o)/n,0,1);return a*a*(3-2*a)}function C6(e,t,o){let n=1/0;for(let a=0,i=e.length-1;a<e.length;i=a++){const s=e[i][0],r=e[i][1],l=e[a][0]-s,u=e[a][1]-r,c=l*l+u*u,f=c>1e-18?Kt(((t-s)*l+(o-r)*u)/c,0,1):0;n=Math.min(n,Math.hypot(t-(s+l*f),o-(r+u*f)))}return n}function pu(e,t,o,n=0){if(!e||!e.length||!Ve(t)||!Ve(o))return null;const a=Math.max(0,Ve(n)?n:0);for(const i of e)if(!(t<i.minX-a||t>i.maxX+a||o<i.minZ-a||o>i.maxZ+a)){if(i.type==="circle"){if(Math.hypot(t-i.cx,o-i.cz)<=i.r+a)return i;continue}if(i.type==="box"||b1(i.points,t,o)||a>0&&C6(i.points,t,o)<=a)return i}return null}function I6({max:e=60,spacing:t=1.2,minAway:o=1.2}={}){const n=[];return{points:n,record(a,i){if(!Ve(a)||!Ve(i))return!1;const s=n[n.length-1];return s&&Math.hypot(a-s[0],i-s[1])<t?!1:(n.push([a,i]),n.length>e&&n.shift(),!0)},nearest(a,i,s=()=>!0){let r=null,l=1/0;for(let u=n.length-1;u>=0;u--){const c=n[u],f=Math.hypot(c[0]-a,c[1]-i);if(f<o||f>=l)continue;let h=!1;try{h=s(c)}catch{h=!1}h&&(r=c,l=f)}return r?[r[0],r[1]]:null},clear(){n.length=0}}}function F6(e){try{return cl(e==null?void 0:e.position)}catch{return null}}function E6(e,t,o){if(!e||!e.length||!t)return null;const[n,a,i]=t;if(!Ve(n)||!Ve(i))return null;const s=-Math.sin(Ve(o)?o:0),r=-Math.cos(Ve(o)?o:0);let l=null,u=1/0;return e.forEach((c,f)=>{const h=F6(c);if(!h)return;const m=Ot(c.radius),d=Ve(m)&&m>0?Kt(m,.3,12):m6,p=h[0]-n,v=h[2]-i,g=Math.hypot(p,v);if(g>d||Ve(a)&&Math.abs(h[1]-a)>Math.max(3.2,d+1.5))return;const x=g>1e-6?(p*s+v*r)/g:1;if(g>.9&&x<.25)return;const b=g/d+(1-x)*.6;b<u&&(u=b,l={item:c,distance:g,index:f})}),l}function N6(e){if(!e||typeof e!="object")return null;const t=cl(e.eye);if(!t)return null;const o=Ot(e.yaw),n=Ot(e.pitch);return{eye:t,yaw:Ve(o)?o:null,pitch:Ve(n)?Kt(n,-Jn,Jn):null}}function $6(e){return!e||typeof e!="object"?null:Xa(e.feet)}function w1(e,t){const o=Math.cos(t);return[-Math.sin(e)*o,Math.sin(t),-Math.cos(e)*o]}function Rl(e,t,o){const n=Math.hypot(e,t,o);return n>1e-9?{yaw:Math.atan2(-e,-o),pitch:Math.asin(Kt(t/n,-1,1))}:{yaw:0,pitch:0}}function Sl(e,t){let o=(t-e)%Ki;return o>Math.PI&&(o-=Ki),o<-Math.PI&&(o+=Ki),o}function Vu(e){const t=Ve(e)&&e>0?e:1.7777777777777777,o=2*Math.atan(Math.tan(48*Math.PI/180)/t)*180/Math.PI;return Kt(o,58,80)}function Bv(e,t){const o=P6(t,e.spawn[0],e.spawn[2]),[n,a]=o||[e.spawn[0],e.spawn[2]],i=e.heightAt(n,a),s=i+e.eyeHeight,r=e.spawnTarget,{yaw:l,pitch:u}=Rl(r[0]-n,r[1]-s,r[2]-a),c=Kt(u,-Jn,Jn);return{x:n,z:a,y:s,ground:i,vx:0,vz:0,yaw:l,pitch:c,yawTarget:l,pitchTarget:c,bobPhase:0,bobAmp:0,stuck:!o,feet:i,vy:0,grounded:!0,airTime:0,peak:i,landed:null,jumps:0,edge:0}}function M1(e,t,o,n,a,i=1.6){const s=fu(n,t,o,1/0,a);return e.x=t,e.z=o,e.vx=0,e.vz=0,e.vy=0,e.feet=s,e.ground=s,e.peak=s,e.grounded=!0,e.airTime=0,e.landed=null,e.y=s+i,e.stuck=!1,e}function R6(e,t,o){Ve(t)&&(e.yawTarget+=t),Ve(o)&&(e.pitchTarget=Kt(e.pitchTarget+o,-Jn,Jn))}function _6(e,t,o,n,a){let i=Ve(o)?Kt(o,0,2):0;const s=a.speed??$v,r=a.eyeHeight??1.6,l=Ve(a.gravity)?a.gravity:d6,u=Ve(a.jumpSpeed)?a.jumpSpeed:h6,c=a.edge?Ve(a.edge.width)?a.edge.width:cu:null;Ve(e.feet)||(e.feet=Ve(e.ground)?e.ground:e.y-r),Ve(e.vy)||(e.vy=0),e.grounded===void 0&&(e.grounded=!0);let f=!!(t!=null&&t.jump);for(e.landed=null;i>1e-6;){const h=Math.min(i,.03333333333333333);i-=h;const m=1-Math.exp(-h*24);e.yaw+=Sl(e.yaw,e.yawTarget)*m,e.pitch+=(e.pitchTarget-e.pitch)*m,Math.abs(e.yaw)>1e4&&(e.yaw%=Ki,e.yawTarget=e.yaw);let d=Kt(Ot(t==null?void 0:t.forward)||0,-1,1),p=Kt(Ot(t==null?void 0:t.strafe)||0,-1,1);const v=Math.hypot(d,p);v>1&&(d/=v,p/=v);const g=!!e.flying,x=g?s*y6*(t!=null&&t.run?x6:1):s*(t!=null&&t.run?p6:1),b=Math.sin(e.yaw),A=Math.cos(e.yaw);let y=(-b*d+A*p)*x,w=(-A*d-b*p)*x,M=0,L=0;if(c!==null&&n.bounds){const I=Uv(n,e.x,e.z),ae=T6(I.distance,c,n.radius);if(e.edge=ae,ae>0){const oe=y*I.nx+w*I.nz;if(oe>0){const fe=.88*ae;y-=I.nx*oe*fe,w-=I.nz*oe*fe}const H=Kt(1-(I.distance-n.radius)/Math.min(.9,c*.5),0,1);H>0&&(M=-I.nx*H*1.1,L=-I.nz*H*1.1)}}else e.edge=0;if(g){D6(e,t,h,n,a,y,w,M,L,v,r);continue}n.flying=!1;const k=e.grounded?1:.35,z=1-Math.exp(-h*(v>.01?7.5:6.5)*k);e.vx+=(y-e.vx)*z,e.vz+=(w-e.vz)*z,Math.hypot(e.vx,e.vz)<1e-4&&v<=.01&&!M&&!L&&(e.vx=0,e.vz=0),n.footY=e.feet;const G=(e.vx+M)*h,N=(e.vz+L)*h;if(!e.stuck&&(G||N)){const I=qv(n,e.x,e.z,G,N);e.vx=(I.x-e.x)/h-M,e.vz=(I.z-e.z)/h-L,e.x=I.x,e.z=I.z}const Z=Math.hypot(G,N);let Y=fu(n,e.x,e.z,e.feet,a.heightAt);if(Ve(Y)||(Y=e.feet),e.grounded?f?(e.vy=u,e.grounded=!1,e.airTime=0,e.peak=e.feet,e.jumps++,f=!1):Y>=e.feet-Math.max(.35,Z*1.6)?(e.feet=Y,e.vy=0,e.airTime=0):(e.grounded=!1,e.vy=0,e.airTime=0,e.peak=e.feet):f&&e.airTime<em&&e.vy<=0&&(e.vy=u,e.airTime=em,e.jumps++,f=!1),!e.grounded){if(!e.stuck&&!ci(n,e.x,e.z)){const I=kl(n,e.x,e.z);I.ok&&(e.x=I.x,e.z=I.z)}e.airTime+=h,e.vy=Math.max(-45,e.vy-l*h),e.feet+=e.vy*h,e.peak=Math.max(e.peak,e.feet),Y=fu(n,e.x,e.z,Math.max(e.feet,e.feet-e.vy*h),a.heightAt),Ve(Y)&&e.feet<=Y&&(e.vy<=0?(e.landed={drop:e.peak-Y,speed:-e.vy},e.feet=Y,e.vy=0,e.grounded=!0,e.airTime=0,e.fromFlight=!1):e.feet=Y)}Ve(e.feet)||(e.feet=Ve(Y)?Y:0,e.vy=0,e.grounded=!0),e.ground=Ve(Y)?Y:e.ground;const se=e.feet+r,C=e.grounded?se>e.y?14:9:60;e.y+=(se-e.y)*(1-Math.exp(-h*C)),e.y=Kt(e.y,e.feet+r*.6,e.feet+r+2.5);const R=e.grounded?Math.hypot(e.vx,e.vz):0;if(a.bob){const I=1.1+.25*Math.max(0,R-3);e.bobPhase=(e.bobPhase+R*h/I*Ki)%(Ki*2);const ae=Math.min(1,R/Math.max(.5,s))*(R>s*1.3?.034:.022);e.bobAmp+=(ae-e.bobAmp)*(1-Math.exp(-h*5))}else e.bobAmp=0}return e}function D6(e,t,o,n,a,i,s,r,l,u,c){const f=a.heightAt;let h=Ve(a.flyCeiling)&&a.flyCeiling>0?a.flyCeiling:Dv;if(typeof a.flyCeilingAt=="function"){let M=NaN;try{M=Ot(a.flyCeilingAt(e.x,e.z))}catch{M=NaN}Ve(M)&&M>0&&(h=M)}const m=1-Math.exp(-o*(u>.01?3.4:2.6));e.vx+=(i-e.vx)*m,e.vz+=(s-e.vz)*m;const d=(t!=null&&t.up?1:0)-(t!=null&&t.down?1:0),p=b6*(t!=null&&t.run?2.2:1);e.vy+=(d*p-e.vy)*(1-Math.exp(-o*(d?5:3.5))),Ve(e.vy)||(e.vy=0),n.flying=!0,n.heightAt=f,n.footY=e.feet;const v=(e.vx+r)*o,g=(e.vz+l)*o;if(!e.stuck&&(v||g)){const M=qv(n,e.x,e.z,v,g);e.vx=(M.x-e.x)/o-r,e.vz=(M.z-e.z)/o-l,e.x=M.x,e.z=M.z}const x=e.feet;e.feet+=e.vy*o;let b=f?Ot(f(e.x,e.z)):NaN,A=fu(n,e.x,e.z,Math.max(x,e.feet),f);Ve(A)||(A=Ve(b)?b:x),Ve(b)||(b=A),e.feet<A&&(e.feet=A,e.vy<0&&(e.vy=0));const y=b+h;e.feet>y&&(e.feet=y+(e.feet-y)*Math.exp(-o*8),e.vy>0&&(e.vy*=Math.exp(-o*12))),Ve(e.feet)||(e.feet=A,e.vy=0),n.flying=!1,e.ground=A,e.grounded=!1,e.airTime=0,e.peak=e.feet,e.landed=null;const w=e.feet+c;e.y+=(w-e.y)*(1-Math.exp(-o*30)),e.y=Kt(e.y,e.feet+c*.6,e.feet+c+2.5),e.bobAmp*=Math.exp(-o*6)}function W6(e,t){return t=!!t,!!e.flying===t||(e.flying=t,t?(e.grounded=!1,e.airTime=0,e.vy=Math.max(0,Number.isFinite(e.vy)?e.vy:0)*.5,e.flights=(e.flights||0)+1,e.fromFlight=!1):(e.grounded=!1,e.airTime=0,e.vy=Math.min(0,Number.isFinite(e.vy)?e.vy:0),e.peak=e.feet,e.fromFlight=!0)),e}function G6(){return{last:-1/0}}function V6(e,t,{flying:o=!1,canFly:n=!0}={}){return Ve(t)?t>=e.last&&t-e.last<=g6?(e.last=-1/0,o?"land":n?"fly":"jump"):(e.last=t,o?"up":"jump"):o?"up":"jump"}function L1(e){const t=Math.sin(e.bobPhase)*e.bobAmp,o=Math.sin(e.bobPhase*.5)*e.bobAmp*.55,n=Math.cos(e.yaw),a=-Math.sin(e.yaw);return{position:[e.x+n*o,e.y+t,e.z+a*o],direction:w1(e.yaw,e.pitch),yaw:e.yaw,pitch:e.pitch}}function A1(e){const t=Kt(e,0,1);return t*t*t*(t*(t*6-15)+10)}function Hv(e,t=!1){return t?.45:Kt(1.9+(Ve(e)?e:0)*.018,2,3.6)}function jv(e,t,o={}){return{from:{position:[...e.position],yaw:e.yaw,pitch:e.pitch,fov:e.fov},to:{position:[...t.position],yaw:t.yaw,pitch:t.pitch,fov:t.fov},yawDelta:Sl(e.yaw,t.yaw),duration:Math.max(.05,o.duration??2.4),lift:o.lift??0,fovBreath:o.fovBreath??0}}function O6(e,t){const o=Kt(t/e.duration,0,1),n=A1(o),a=Math.sin(Math.PI*n),i=e.from,s=e.to,r=[0,1,2].map(l=>i.position[l]+(s.position[l]-i.position[l])*n);return r[1]+=e.lift*a,{position:r,yaw:i.yaw+e.yawDelta*n,pitch:i.pitch+(s.pitch-i.pitch)*n,fov:i.fov+(s.fov-i.fov)*n+e.fovBreath*a,progress:o,done:o>=1}}const nm={ArrowUp:"forward",ArrowDown:"back",ArrowLeft:"left",ArrowRight:"right"},q6={KeyW:"forward",KeyS:"back",KeyA:"left",KeyD:"right",ShiftLeft:"run",ShiftRight:"run",Space:"jump"},am=.0021,im=.0036,sm=.0058,Kf=54;function U6({canvas:e,stick:t=null,keymap:o=null,isBlocked:n=()=>!1,onLockChange:a=()=>{},onClick:i=null,downCodes:s=()=>["KeyC"],ctrlUsable:r=()=>!1,onCtrlBlocked:l=null}){var je;const u=new Set,c=new Map;let f=!1,h=[],m=!1;const d={up:!1,down:!1},p=U=>{try{return(s()||[]).includes(U)}catch{return!1}},v=U=>{if(nm[U])return nm[U];if(p(U))return"descend";if(o){const Re=o.actionFor(U);return["forward","back","left","right","run","jump"].includes(Re)?Re:null}return q6[U]||null},g=()=>{for(const U of u)if(v(U)==="run")return!0;return!1};let x=0,b=0,A=null,y={x:0,y:0,run:!1},w=!1;const M=e.ownerDocument||document,L=M.defaultView||window,k=()=>M.pointerLockElement===e,z=((je=t==null?void 0:t.querySelector)==null?void 0:je.call(t,"i"))||null,G=(U,Re)=>{t&&(t.style.left=`${U}px`,t.style.top=`${Re}px`,t.classList.add("active"),z&&(z.style.transform="translate(-50%, -50%)"))},N=()=>{t&&(t.classList.remove("active","running"),t.style.left="",t.style.top="",z&&(z.style.transform=""))},Z=()=>L.performance&&typeof L.performance.now=="function"?L.performance.now():Date.now(),Y=()=>{u.clear(),c.clear(),f=!1,A=null,x=0,b=0,h=[],m=!1,d.up=!1,d.down=!1,y={x:0,y:0,run:!1},N()},se=()=>!o||o.get("run")==="ShiftLeft",C=U=>{var te;if(U.metaKey||U.altKey||/INPUT|TEXTAREA|SELECT/.test(((te=U.target)==null?void 0:te.tagName)||""))return;let Re=!1;try{Re=!!r()}catch{Re=!1}if(U.ctrlKey&&!Re){(U.code==="ControlLeft"||U.code==="ControlRight")&&!U.repeat&&!n()&&(l==null||l());return}f=se()&&(U.shiftKey||U.code==="ShiftLeft"||U.code==="ShiftRight");const ge=v(U.code);if(!(!ge||n())){if(U.ctrlKey&&U.preventDefault(),ge==="jump"){U.preventDefault(),U.repeat||h.push(Z()),u.add(U.code);return}u.add(U.code),(U.code.startsWith("Arrow")||U.code==="Space")&&U.preventDefault()}},R=U=>{f=se()&&U.shiftKey&&U.code!=="ShiftLeft"&&U.code!=="ShiftRight",u.delete(U.code),(U.code==="ControlLeft"||U.code==="ControlRight")&&(u.delete("ControlLeft"),u.delete("ControlRight"))},I=U=>{const Re=U.x-U.ox,ge=U.y-U.oy,te=Math.hypot(Re,ge),ht=Math.min(1,te/Kf),_t=ht<.14?0:(ht-.14)/.86;if(y=te>1e-6?{x:Re/te*_t,y:-ge/te*_t,run:te>Kf*1.3}:{x:0,y:0,run:!1},z){const it=Math.min(te,Kf)/Math.max(te,1e-6);z.style.transform=`translate(calc(-50% + ${Re*it}px), calc(-50% + ${ge*it}px))`}t==null||t.classList.toggle("running",y.run)},ae=U=>{if(n())return;if(U.pointerType==="mouse"){if(U.button!==0)return;if(k()){i&&i(U);return}A={id:U.pointerId,x:U.clientX,y:U.clientY,travel:0};try{e.setPointerCapture(U.pointerId)}catch{}return}const ge=![...c.values()].some(te=>te.role==="move")&&U.clientX<L.innerWidth*.5?"move":"look";c.set(U.pointerId,{role:ge,ox:U.clientX,oy:U.clientY,x:U.clientX,y:U.clientY});try{e.setPointerCapture(U.pointerId)}catch{}ge==="move"&&G(U.clientX,U.clientY),U.preventDefault()},oe=U=>{if(A&&U.pointerId===A.id){if(k())return;const ge=U.clientX-A.x,te=U.clientY-A.y;A.x=U.clientX,A.y=U.clientY,A.travel+=Math.abs(ge)+Math.abs(te),x+=ge*im,b+=te*im;return}const Re=c.get(U.pointerId);Re&&(Re.role==="look"?(x+=(U.clientX-Re.x)*sm,b+=(U.clientY-Re.y)*sm,Re.x=U.clientX,Re.y=U.clientY):(Re.x=U.clientX,Re.y=U.clientY,I(Re)))},H=U=>{if(A&&U.pointerId===A.id){const ge=U.type==="pointerup"&&A.travel<6;A=null,ge&&!(i&&i(U))&&Ge();return}const Re=c.get(U.pointerId);Re&&(c.delete(U.pointerId),Re.role==="move"&&(y={x:0,y:0,run:!1},N()))},fe=U=>{if(!k())return;const Re=U.movementX||0,ge=U.movementY||0,te=Math.max(Math.abs(Re),Math.abs(ge));if(te>400)return;const ht=U.timeStamp||0;if(!(ht>0&&ht>=O&&ht-O<120)){if(te>Math.max(90,X*7)){X=Math.min(400,X*1.6+6);return}X=X*.82+te*.18,x+=Re*am,b+=ge*am}};let X=12,O=-1e9;const $e=()=>{O=performance.now(),X=12,w||a(k())},qe=()=>Y(),ve=U=>U.preventDefault();function Ge(U=!1){if(w||k()||!U&&n()||typeof e.requestPointerLock!="function")return!1;try{const Re=e.requestPointerLock();return Re&&typeof Re.catch=="function"&&Re.catch(()=>{}),!0}catch{return!1}}function Pe(){var U;if(k())try{(U=M.exitPointerLock)==null||U.call(M)}catch{}}return L.addEventListener("keydown",C),L.addEventListener("keyup",R),L.addEventListener("blur",qe),e.addEventListener("pointerdown",ae),e.addEventListener("pointermove",oe),e.addEventListener("pointerup",H),e.addEventListener("pointercancel",H),e.addEventListener("contextmenu",ve),M.addEventListener("mousemove",fe),M.addEventListener("pointerlockchange",$e),{read(){const U=h,Re=m;if(h=[],m=!1,n())return{forward:0,strafe:0,run:!1,jump:!1,presses:[],up:!1,down:!1,fly:!1};let ge=0,te=0,ht=d.up,_t=d.down;const it=new Set;for(const Wt of u){const bt=v(Wt);!bt||it.has(Wt)||(it.add(Wt),bt==="forward"?ge+=1:bt==="back"?ge-=1:bt==="left"?te-=1:bt==="right"?te+=1:bt==="jump"?ht=!0:bt==="descend"&&(_t=!0))}return ge=Kt(Kt(ge,-1,1)+y.y,-1,1),te=Kt(Kt(te,-1,1)+y.x,-1,1),{forward:ge,strafe:te,run:f||g()||y.run,jump:U.length>0,presses:U,up:ht,down:_t,fly:Re}},pressJump(){!w&&!n()&&h.push(Z())},pressFly(){!w&&!n()&&(m=!0)},hold(U,Re){U in d&&(d[U]=!!Re&&!w)},takeLook(){const U=[-x,-b];return x=0,b=0,U},get locked(){return k()},get touching(){return c.size>0},requestLock:Ge,releaseLock:Pe,clear:Y,dispose(){w||(Pe(),w=!0,Y(),L.removeEventListener("keydown",C),L.removeEventListener("keyup",R),L.removeEventListener("blur",qe),e.removeEventListener("pointerdown",ae),e.removeEventListener("pointermove",oe),e.removeEventListener("pointerup",H),e.removeEventListener("pointercancel",H),e.removeEventListener("contextmenu",ve),M.removeEventListener("mousemove",fe),M.removeEventListener("pointerlockchange",$e))}}}const rm="vincent-keymap-v1",k1=[{id:"forward",label:"前进",group:"移动",code:"KeyW"},{id:"back",label:"后退",group:"移动",code:"KeyS"},{id:"left",label:"向左",group:"移动",code:"KeyA"},{id:"right",label:"向右",group:"移动",code:"KeyD"},{id:"run",label:"奔跑（按住）",group:"移动",code:"ShiftLeft"},{id:"jump",label:"跳跃 / 双击飞行 / 飞行上升",group:"移动",code:"Space"},{id:"descend",label:"飞行下降（按住）",group:"移动",code:"ControlLeft"},{id:"explore",label:"进入 / 退出漫游",group:"画中",code:"KeyN"},{id:"interact",label:"交互 / 离开",group:"画中",code:"KeyF"},{id:"photo",label:"拿出 / 收起照相机",group:"画中",code:"KeyT"},{id:"zen",label:"隐藏全部界面",group:"界面",code:"KeyV"},{id:"keymap",label:"按键映射面板",group:"界面",code:"KeyU"}],B6=new Set(["descend"]),Yf="KeyC",H6=new Set(["Escape","KeyP","KeyM","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab","Enter","NumpadEnter","Backspace","CapsLock","ContextMenu","MetaLeft","MetaRight","OSLeft","OSRight","AltLeft","AltRight","F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","PrintScreen"]),Vi=Object.fromEntries(k1.map(e=>[e.id,e.code])),ul=k1.map(e=>e.id);function kc(e){return typeof e!="string"?"":e==="ShiftRight"?"ShiftLeft":e==="ControlRight"?"ControlLeft":e}const lm={Space:"Space",ShiftLeft:"Shift",ShiftRight:"Shift",ControlLeft:"Ctrl",ControlRight:"Ctrl",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",Escape:"Esc",Enter:"Enter",Tab:"Tab",Insert:"Ins",Delete:"Del",Home:"Home",End:"End",PageUp:"PgUp",PageDown:"PgDn",IntlBackslash:"\\"};function du(e){if(typeof e!="string"||!e)return"?";if(lm[e])return lm[e];let t=/^Key([A-Z])$/.exec(e);return t||(t=/^Digit(\d)$/.exec(e),t)?t[1]:(t=/^Numpad(.+)$/.exec(e),t?`小键盘 ${t[1].replace("Add","+").replace("Subtract","-").replace("Multiply","*").replace("Divide","/").replace("Decimal",".")}`:e)}const S1=e=>e==="ControlLeft"||e==="ControlRight";function hu(e,t=null){return typeof e!="string"||!e.length||e==="Unidentified"||H6.has(e)?!1:S1(e)?!!t&&B6.has(t):!0}function j6(e){const t={},o=new Set;if(e&&typeof e=="object")for(const n of ul){const a=kc(e[n]);!hu(a,n)||o.has(a)||(t[n]=a,o.add(a))}for(const n of ul){if(t[n])continue;const a=o.has(Vi[n])?Object.values(Vi).find(i=>!o.has(i)&&hu(i,n))||"":Vi[n];t[n]=a,a&&o.add(a)}return t}function cm({storage:e=null}={}){let t={...Vi};const o=new Set;if(e)try{const s=e.getItem(rm);s&&(t=j6(JSON.parse(s)))}catch{t={...Vi}}const n=()=>{if(e)try{e.setItem(rm,JSON.stringify(t))}catch{}},a=()=>{for(const s of o)try{s(i)}catch(r){console.error(r)}},i={actions:k1,get(s){return t[s]||""},label(s){return du(t[s])},matches(s,r){const l=kc(typeof r=="string"?r:r==null?void 0:r.code);return!!l&&t[s]===l},actionFor(s){const r=kc(typeof s=="string"?s:s==null?void 0:s.code);if(!r)return null;for(const l of ul)if(t[l]===r)return l;return null},set(s,r){if(!ul.includes(s))return{ok:!1,reason:"unknown-action"};const l=kc(r);if(!hu(l,s))return{ok:!1,reason:S1(l)?"control":"reserved"};if(t[s]===l)return{ok:!0};const u=i.actionFor(l),c=t[s];return u&&!hu(c,u)?{ok:!1,reason:"taken",owner:u}:(t[s]=l,u&&(t[u]=c),n(),a(),u?{ok:!0,swapped:u}:{ok:!0})},reset(){t={...Vi},n(),a()},isDefault(){return ul.every(s=>t[s]===Vi[s])},toJSON(){return{...t}},onChange(s){return o.add(s),()=>o.delete(s)}};return i}function _l(e,t=!1){const o=e?e.get("descend"):"ControlLeft";if(!S1(o))return o?[o]:[Yf];const n=t?["ControlLeft","ControlRight"]:[];return(!e||!e.actionFor(Yf))&&n.push(Yf),n}function Kv(e,t=!1){const o=[...new Set(_l(e,t).map(du))];return o.length?o.join(" / "):du(e?e.get("descend"):"ControlLeft")}const Yv=/(^|[\s·])(W\/S|A\/D|空格|Space|Shift|[FWSAD])(?=\s)/g;function K6(e,t){if(typeof e!="string"||!t)return typeof e=="string"?e:"";const o=a=>t.label(a),n={F:o("interact"),空格:o("jump"),Space:o("jump"),Shift:o("run"),"W/S":`${o("forward")}/${o("back")}`,"A/D":`${o("left")}/${o("right")}`,W:o("forward"),S:o("back"),A:o("left"),D:o("right")};return e.replace(Yv,(a,i,s)=>i+n[s])}const Y6={F:"点「离开」",空格:"点跳跃键",Space:"点跳跃键",Shift:"摇杆推到底","W/S":"摇杆前后","A/D":"摇杆左右",W:"摇杆向前",S:"摇杆向后",A:"摇杆向左",D:"摇杆向右"};function X6(e){return typeof e!="string"?"":e.replace(/(^|[\s·])F 离开(?=\s|$)/g,"$1点「离开」").replace(Yv,(t,o,n)=>o+Y6[n]).replace(/(拖动|移动)?鼠标/g,"右侧拖动")}const Z6=12,Hr=e=>String(e).padStart(2,"0");function Q6(e,t=new Date){const o=String(e||"Musee-Sans-Murs").replace(/[\\/:*?"<>|\u0000-\u001f]+/g," ").replace(/\s+/g," ").trim().slice(0,60)||"Musee-Sans-Murs",n=t instanceof Date&&!Number.isNaN(t.getTime())?t:new Date,a=`${n.getFullYear()}${Hr(n.getMonth()+1)}${Hr(n.getDate())}-${Hr(n.getHours())}${Hr(n.getMinutes())}${Hr(n.getSeconds())}`;return`${o}-${a}.png`}function r0(e,t,o){const n=document.createElement(e);return t&&(n.className=t),o!==void 0&&(n.innerHTML=o),n}function J6({canvas:e,root:t=document.body,getTitle:o=()=>"",notify:n=()=>{},keyLabel:a=l=>l==="photo"?"T":l,onChange:i=()=>{},getAudio:s=()=>null,onShot:r=()=>{}}){let l=!1,u=!1,c=!1,f=1,h=0,m=!1;const d=[],p=r0("div","photo-viewfinder");p.hidden=!0,p.setAttribute("aria-hidden","true"),p.innerHTML='<i class="pv-corner pv-tl"></i><i class="pv-corner pv-tr"></i><i class="pv-corner pv-bl"></i><i class="pv-corner pv-br"></i><i class="pv-grid"></i><i class="pv-focus"></i><span class="pv-zoom"></span>';const v=r0("div","photo-bar");v.hidden=!0;const g=r0("span","photo-hint"),x=r0("button","photo-shutter","<i></i>");x.type="button",x.id="photo-shutter",x.setAttribute("aria-label","按下快门，拍下这一幕"),x.title="拍照",v.append(g,x);const b=r0("div","photo-flash");b.setAttribute("aria-hidden","true");const A=r0("div","photo-strip");A.setAttribute("aria-label","刚拍的照片"),A.hidden=!0;const y=r0("dialog","photo-lightbox");y.id="photo-lightbox",y.setAttribute("aria-label","照片"),y.innerHTML='<figure><img alt="拍下的画中风景"/><figcaption><span class="pl-name"></span><span class="pl-actions"><button type="button" class="small-button pl-download">再下载一次</button><button type="button" class="small-button pl-close">关闭</button></span></figcaption></figure>',t.append(p,v,b,A,y);const w=p.querySelector(".pv-zoom"),M=()=>{const C=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;g.innerHTML=C?"轻点快门拍照 <i>/</i> 再点相机收起":`点击画面、快门或 <kbd>Enter</kbd> 拍照 <i>/</i> 滚轮变焦 <i>/</i> <kbd data-key="photo">${a("photo")}</kbd> 收起`},L=()=>{w.textContent=`${f.toFixed(1)}×`,w.classList.toggle("shown",f>1.01)},k=C=>{C=!!C&&!m,C!==l&&(l=C,p.hidden=!l,v.hidden=!l,l?(M(),f=1,L()):u=!1,document.body.classList.toggle("photo-mode",l),i(l))},z=C=>{if(!l)return;C.preventDefault();const R=Math.sign(C.deltaY||0)*-.15;f=Math.min(3,Math.max(1,f+R)),L()};e.addEventListener("wheel",z,{passive:!1}),x.addEventListener("click",C=>{C.stopPropagation(),se.request()}),y.querySelector(".pl-close").addEventListener("click",()=>y.close()),y.querySelector(".pl-download").addEventListener("click",()=>{const C=d.find(R=>R.url===y.dataset.url);C&&G(C.url,C.name)}),y.addEventListener("click",C=>{C.target===y&&y.close()});function G(C,R){try{const I=document.createElement("a");return I.href=C,I.download=R,I.rel="noopener",I.style.display="none",document.body.append(I),I.click(),I.remove(),!0}catch(I){return console.error(I),!1}}function N(){try{const C=s(),R=C==null?void 0:C.context,I=C==null?void 0:C.destination;if(!R||!I||R.state!=="running")return;const ae=Math.floor(R.sampleRate*.09),oe=R.createBuffer(1,ae,R.sampleRate),H=oe.getChannelData(0);for(let $e=0;$e<ae;$e++){const qe=$e/ae;H[$e]=(Math.random()*2-1)*Math.exp(-qe*9)*(qe<.45?1:.55)}const fe=R.createBufferSource();fe.buffer=oe;const X=R.createBiquadFilter();X.type="bandpass",X.frequency.value=3200,X.Q.value=.9;const O=R.createGain();O.gain.value=.12,fe.connect(X).connect(O).connect(I),fe.start(),fe.onended=()=>{fe.disconnect(),X.disconnect(),O.disconnect()}}catch{}}function Z(C){const R=r0("button","photo-thumb");R.type="button",R.title=C.name,R.setAttribute("aria-label",`查看照片 ${C.name}`);const I=r0("img");for(I.src=C.url,I.alt="",R.append(I),R.addEventListener("click",()=>{if(y.dataset.url=C.url,y.querySelector("img").src=C.url,y.querySelector(".pl-name").textContent=C.name,!y.open)try{y.showModal()}catch{y.setAttribute("open","")}}),A.prepend(R),A.hidden=!1;A.children.length>4;)A.lastElementChild.remove()}function Y(C,R,I,ae){const oe={url:C,name:R,width:I,height:ae,at:Date.now()};for(d.push(oe);d.length>Z6;){const fe=d.shift();if(fe.url.startsWith("blob:"))try{URL.revokeObjectURL(fe.url)}catch{}}Z(oe);const H=G(C,R);n(H?`已拍下，照片已保存为 ${R}`:`照片已拍下，点${typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches?"左上角":"右下角"}缩略图可以再下载。`);try{r({...oe,count:d.length})}catch(fe){console.error(fe)}}const se={get active(){return l},get pending(){return u},get zoom(){return l?f:1},get count(){return d.length},get photos(){return d.map(C=>({name:C.name,width:C.width,height:C.height,at:C.at}))},get lightboxOpen(){return!!y.open},open(){k(!0)},close(){k(!1)},toggle(){return k(!l),l},request(){return!l||c||m?!1:(u=!0,!0)},capture(){if(!u||m)return!1;u=!1;const C=e.width,R=e.height;if(!(C>0&&R>0))return!1;let I;try{I=document.createElement("canvas"),I.width=C,I.height=R;const H=I.getContext("2d");if(!H)throw new Error("no 2d context");H.drawImage(e,0,0)}catch(H){return console.error(H),n("这一张没有拍成，请再试一次。"),!1}N(),b.classList.remove("flashing"),b.offsetWidth,b.classList.add("flashing"),clearTimeout(h),h=setTimeout(()=>b.classList.remove("flashing"),420),p.classList.add("shot"),setTimeout(()=>p.classList.remove("shot"),260);const ae=Q6(o());c=!0;const oe=H=>{c=!1,H&&!m&&Y(H,ae,C,R)};try{typeof I.toBlob=="function"?I.toBlob(H=>{if(!H){oe(null),n("这一张没有拍成，请再试一次。");return}oe(URL.createObjectURL(H))},"image/png"):oe(I.toDataURL("image/png"))}catch(H){console.error(H),c=!1,n("这一张没有拍成，请再试一次。")}return!0},refreshLabels(){l&&M()},setStripVisible(C){A.hidden=!C||!A.children.length},dispose(){if(!m){k(!1),m=!0,e.removeEventListener("wheel",z),clearTimeout(h),y.open&&y.close();for(const C of d)if(C.url.startsWith("blob:"))try{URL.revokeObjectURL(C.url)}catch{}d.length=0,p.remove(),v.remove(),b.remove(),A.remove(),y.remove()}}};return se}const Rp=e=>e<0?0:e>1?1:Number.isFinite(e)?e:0;function eM(e,t,o,n){const a=Rp(e);if(!(a>0)||!Number.isFinite(t)||!Number.isFinite(o)||!Number.isFinite(n))return{left:0,right:0,front:0,back:0,all:0};const i=-Math.sin(n),s=-Math.cos(n),r=Math.cos(n),l=-Math.sin(n),u=t*i+o*s,c=t*r+o*l;return{left:a*Math.max(0,-c),right:a*Math.max(0,c),front:a*Math.max(0,u),back:a*Math.max(0,-u),all:a}}function tM({root:e=document.body,getAudio:t=()=>null}={}){const o=document.createElement("div");o.className="explore-edge",o.setAttribute("aria-hidden","true"),o.innerHTML='<i class="edge-l"></i><i class="edge-r"></i><i class="edge-f"></i><i class="edge-b"></i><i class="edge-all"></i>',o.hidden=!0,e.append(o);const n={left:o.children[0],right:o.children[1],front:o.children[2],back:o.children[3],all:o.children[4]},a={left:0,right:0,front:0,back:0,all:0},i={left:"",right:"",front:"",back:"",all:"",edge:""};let s="",r=null,l=!1;function u(){if(!r)return;const f=r;r=null;try{const h=f.ctx.currentTime;f.gain.gain.cancelScheduledValues(h),f.gain.gain.setTargetAtTime(0,h,.25),f.source.stop(h+1.2),f.source.onended=()=>{try{f.source.disconnect(),f.filter.disconnect(),f.gain.disconnect(),f.lfo.disconnect(),f.lfoGain.disconnect(),f.lfo.stop()}catch{}}}catch{}}function c(f){const h=t(),m=h==null?void 0:h.context,d=h==null?void 0:h.destination;if(!m||!d||m.state!=="running"){f<=0&&u();return}if(!r&&f>.02)try{const p=m.sampleRate*3,v=m.createBuffer(1,p,m.sampleRate),g=v.getChannelData(0);let x=0;for(let k=0;k<p;k++)x=x*.985+(Math.random()*2-1)*.12,g[k]=x;const b=Math.floor(m.sampleRate*.2);for(let k=0;k<b;k++){const z=k/b;g[k]=g[k]*z+g[p-b+k]*(1-z)}const A=m.createBufferSource();A.buffer=v,A.loop=!0,A.loopStart=0,A.loopEnd=(p-b)/m.sampleRate;const y=m.createBiquadFilter();y.type="lowpass",y.frequency.value=900,y.Q.value=.4;const w=m.createGain();w.gain.value=0;const M=m.createOscillator();M.frequency.value=.21;const L=m.createGain();L.gain.value=260,M.connect(L).connect(y.frequency),A.connect(y).connect(w).connect(d),A.start(),M.start(),r={ctx:m,source:A,filter:y,gain:w,lfo:M,lfoGain:L}}catch{r=null}if(r){try{r.gain.gain.setTargetAtTime(.055*Rp(f),m.currentTime,.35)}catch{}f<=.001&&u()}}return{update(f,h,m){if(l)return;h&&h!==s&&(s=h,o.dataset.style=s);const d=1-Math.exp(-(Number.isFinite(f)?Math.max(0,f):0)*3.2);let p=0;for(const g of Object.keys(a)){const x=Rp((m==null?void 0:m[g])??0);a[g]+=(x-a[g])*d,a[g]<.002&&x===0&&(a[g]=0),p=Math.max(p,a[g]);const b=a[g].toFixed(3);i[g]!==b&&(i[g]=b,n[g].style.opacity=b)}o.hidden!==p<=0&&(o.hidden=p<=0);const v=a.all.toFixed(3);i.edge!==v&&(i.edge=v,o.style.setProperty("--edge",v)),c(s==="water"?a.all:0)},get level(){return a.all},get style(){return s},hide(){for(const f of Object.keys(a))a[f]=0,i[f]="0",n[f].style.opacity="0";o.hidden=!0,u()},dispose(){l||(l=!0,u(),o.remove())}}}const xt=Object.freeze({total:19.5,veil:[.1,2.2],tunnel:[.15,5.25],tunnelLen:52,wipe:[4,5.1],l0:[3.9,11.3],turn:[7.6,10.6],comp:[8.4,10.2],pull:[6.2,19.5],dissolve:[16.4,17.9],title:[15.3,19.1]}),oM=[[6.2,0],[6.9,.12],[7.8,.27],[8.8,.36],[9.6,.47],[10.4,.7],[11.3,.95],[12.3,1.12],[13.3,1.15],[14.3,1],[15.3,.74],[16.3,.48],[17.3,.26],[18.2,.09],[18.85,0],[19.15,-.035],[19.5,0]],nM=[[.15,0],[.8,.22],[1.6,.66],[2.5,1],[3.4,1.08],[4.3,.9],[5.25,.62]],dn=e=>e<0?0:e>1?1:e,Cn=(e,t,o)=>{const n=dn((o-e)/(t-e||1e-6));return n*n*(3-2*n)},Vs=e=>{const t=dn(e);return t*t*t*(t*(t*6-15)+10)},um=(e,t,o)=>{const n=(e-t)/o;return n<=-1||n>=1?0:(1-n*n)**3};function Xv(e,t,o=0,n=null){const a=e.length,i=[],s=new Array(a).fill(0);for(let r=0;r<a-1;r++)i.push((t[r+1]-t[r])/(e[r+1]-e[r]||1e-6));s[0]=n===null?i[0]:n;for(let r=1;r<a-1;r++)s[r]=i[r-1]*i[r]<=0?0:(i[r-1]+i[r])/2;s[a-1]=o;for(let r=0;r<a-1;r++){if(Math.abs(i[r])<1e-12){s[r]=s[r+1]=0;continue}const l=s[r]/i[r],u=s[r+1]/i[r],c=l*l+u*u;if(c>9){const f=3/Math.sqrt(c);s[r]=f*l*i[r],s[r+1]=f*u*i[r]}}return r=>{if(r<=e[0])return t[0];if(r>=e[a-1])return t[a-1];let l=0;for(;l<a-2&&r>e[l+1];)l++;const u=e[l+1]-e[l],c=(r-e[l])/u,f=c*c,h=f*c;return(2*h-3*f+1)*t[l]+(h-2*f+c)*u*s[l]+(-2*h+3*f)*t[l+1]+(h-f)*u*s[l+1]}}function fm(e,t,o=240){const n=e.map(p=>p[0]),a=e.map(p=>p[1]),i=Xv(n,a,0,0),s=n[0],r=n[n.length-1],l=Math.max(8,Math.ceil((r-s)*o)),u=(r-s)/l,c=new Float64Array(l+1),f=new Float64Array(l+1);for(let p=0;p<=l;p++)c[p]=i(s+p*u);for(let p=1;p<=l;p++)f[p]=f[p-1]+(c[p-1]+c[p])*.5*u;const h=f[l]!==0?t/f[l]:0;let m=0;for(let p=0;p<=l;p++)c[p]*=h,f[p]*=h,c[p]>m&&(m=c[p]);const d=p=>{const v=(p-s)/u,g=Math.min(l-1,Math.max(0,Math.floor(v)));return[g,(v-g)*u]};return{t0:s,t1:r,total:t,vmax:m,pos(p){if(!(p>s))return 0;if(p>=r)return f[l];const[v,g]=d(p);return f[v]+c[v]*g+(c[v+1]-c[v])*g*g/(2*u)},vel(p){if(!(p>s)||p>=r)return 0;const[v,g]=d(p);return c[v]+(c[v+1]-c[v])*g/u},timeAt(p){if(p<=0)return s;for(let v=1;v<=l;v++)if(f[v]>=p)return s+(v-1+(p-f[v-1])/(f[v]-f[v-1]||1e-9))*u;return r}}}function _p(e){const t=dn(e);return Vs(t)-.06*um(t,.14,.14)+.045*um(t,.84,.16)}function aM(e){return(_p(e+.001)-_p(e-.001))/(2*.001)}const pm=[[-640,175,120,3.9],[-520,150,330,5.8],[-340,118,445,7.7],[-170,88,425,9.6],[-112,75,392,11.3]];function iM(e){const t=[0];for(const o of e)t.push(t[t.length-1]+o);return t}function dm(e,t,o){if(e<xt.wipe[1])return-1;if(e<xt.pull[0]||t<=0)return 0;for(let n=1;n<o.length-1;n++)if(t<o[n])return n;return 4}function sM({getAudio:e=null,gain:t=.16}={}){let o=null,n=null,a=null,i=!1;const s=new Set;function r(){if(i||typeof e!="function")return!1;let d=null;try{d=e()}catch{d=null}if(!d||!d.context||!d.destination||d.muted||d.context.state!=="running")return!1;try{if(o!==d.context){try{n==null||n.disconnect()}catch{}o=d.context,n=o.createGain(),n.gain.value=t,n.connect(d.destination),a=null}if(!a){const p=Math.floor(o.sampleRate*2);a=o.createBuffer(1,p,o.sampleRate);const v=a.getChannelData(0);let g=0,x=0,b=0;for(let A=0;A<p;A++){const y=Math.random()*2-1;g=.99765*g+y*.099046,x=.963*x+y*.2965164,b=.57*b+y*1.0526913,v[A]=(g+x+b+y*.1848)*.16}}return!0}catch{return!1}}function l(d,p,v){const g={nodes:d,src:p,env:d[d.length-1]};s.add(g);try{p.onended=()=>{s.delete(g);for(const x of d)try{x.disconnect()}catch{}}}catch{}try{p.stop(v+.05)}catch{}}function u(d,p,v,g,x){const b=d.gain;b.setValueAtTime(1e-4,p),b.linearRampToValueAtTime(g,p+Math.max(.01,x)),b.setTargetAtTime(1e-4,p+Math.max(.02,x),Math.max(.05,(v-x)/3.2))}function c({dur:d=2,f0:p=300,f1:v=2400,peak:g=.6,q:x=1.2,attack:b=.6,pan0:A=-.3,pan1:y=.3}={}){if(r())try{const w=o.currentTime+.01,M=o.createBufferSource();M.buffer=a,M.loop=!0,M.loopStart=Math.random()*.8;const L=o.createBiquadFilter();L.type="bandpass",L.Q.value=x,L.frequency.setValueAtTime(p,w),L.frequency.exponentialRampToValueAtTime(Math.max(20,v),w+d);const k=[M,L];let z=L;if(o.createStereoPanner){const N=o.createStereoPanner();N.pan.setValueAtTime(A,w),N.pan.linearRampToValueAtTime(y,w+d),z.connect(N),z=N,k.push(N)}const G=o.createGain();u(G,w,d,g,b),z.connect(G),G.connect(n),k.push(G),M.start(w,M.loopStart),l(k,M,w+d+.6)}catch{}}function f({f:d=52,dur:p=4,peak:v=.55,attack:g=.12}={}){if(r())try{const x=o.currentTime+.01,b=o.createBiquadFilter();b.type="lowpass",b.frequency.value=420;const A=o.createGain();u(A,x,p,v,g),b.connect(A),A.connect(n);const y=[[d,1],[d*1.5,.35],[d*2,.18]];let w=null;const M=[b];for(const[L,k]of y){const z=o.createOscillator();z.type="sine",z.frequency.setValueAtTime(L,x),z.frequency.exponentialRampToValueAtTime(L*.72,x+p);const G=o.createGain();if(G.gain.value=k,z.connect(G),G.connect(b),z.start(x),!w)w=z;else try{z.stop(x+p+.65)}catch{}M.unshift(z,G)}M.push(A),l(M,w,x+p+.6)}catch{}}function h({dur:d=3,peak:p=.12}={}){if(r())try{const v=o.currentTime+.01,g=o.createGain();u(g,v,d,p,d*.4),g.connect(n);const x=[];let b=null;for(const[A,y]of[[1318.5,.5],[1975.5,.35],[2637,.22],[987.8,.4]]){const w=o.createOscillator();w.type="sine",w.frequency.value=A,w.detune.setValueAtTime(-6,v),w.detune.linearRampToValueAtTime(6,v+d);const M=o.createGain();if(M.gain.value=y*.25,w.connect(M),M.connect(g),w.start(v),!b)b=w;else try{w.stop(v+d+.65)}catch{}x.push(w,M)}x.push(g),l(x,b,v+d+.6)}catch{}}function m(d=.15){const p=o?o.currentTime:0;for(const v of s)try{const g=v.env.gain;g.cancelScheduledValues(p),g.setValueAtTime(Math.max(1e-4,g.value),p),g.linearRampToValueAtTime(1e-4,p+d);for(const x of v.nodes)if(x.stop)try{x.stop(p+d+.03)}catch{}}catch{}}return{whoosh:c,boom:f,shimmer:h,stop:m,dispose(){if(i)return;m(),i=!0;const d=n;setTimeout(()=>{try{d==null||d.disconnect()}catch{}},400),n=null,o=null,a=null}}}const rM={total:1.4},It={rtScale:.75,rtMaxPixels:13e5,rtMaxPixelsSmall:55e4,rtSamples:2,zoomBlur:.085,pullBlur:.028,vignette:.2,grain:.01,paintGain:.92,tunnelGain:.74,tunnelFrameGain:.8,goldMax:1.5,layerPull:[1.28,1.335,1.22],dollyZoom:1,turnRoll:.075,hallCanvasH:3.4,hallCanvasMaxW:6.6,hallGap:.65,moteCount:1400,moteCountSmall:520,ringFrames:12,dtSmooth:.18,dtMax:.05,slowFrameMs:24,degradeAfter:.7,prepareTimeout:4,title:"无墙美术馆",sound:!0,soundGain:.16},dc=31,lM=[0,16,-8],ua=(e,t=0)=>Number.isFinite(e)?e:t,Ps=()=>typeof performance<"u"&&performance.now?performance.now():Date.now();function cM(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let o=t;return o=Math.imul(o^o>>>15,o|1),o^=o+Math.imul(o^o>>>7,o|61),((o^o>>>14)>>>0)/4294967296}}function uM(){try{const e=typeof innerWidth=="number"?innerWidth:1600,t=typeof matchMedia=="function"&&matchMedia("(pointer:coarse)").matches;return e<760||t}catch{return!1}}const el=[["starry-night",1506/1200,"#3d5f8f"],["impression-sunrise",1280/1019,"#c8805a"],["wheatfield-with-crows",2400/1150,"#c9a443"],["ice-floes-morning-mist",1781/1111,"#b9c1cc"],["sunflowers",1920/2434,"#d9a83c"],["poppy-field-argenteuil",2400/1800,"#9aa866"],["cafe-terrace-at-night",2400/2993,"#d9a64e"],["garden-vetheuil",1280/965,"#86a564"],["starry-night-over-the-rhone",1548/1200,"#2c477c"],["cliff-walk-pourville",1599/1280,"#93b4c9"],["almond-blossom",2400/1893,"#78b0bf"],["low-tide-pourville",2400/1770,"#aca98f"],["tulip-fields-windmill",1280/1016,"#b86464"]],Ja=`
float liHash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float liNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * (3.0 - 2.0 * f);
  float a = liHash(i);
  float b = liHash(i + vec2(1.0, 0.0));
  float c = liHash(i + vec2(0.0, 1.0));
  float d = liHash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}
float liFbm(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * liNoise(p);
    p = p * 2.07 + vec2(3.1, 1.7);
    a *= 0.5;
  }
  return s / 0.9375;
}
vec3 liNorm(vec3 v) { return v * inversesqrt(max(dot(v, v), 1e-10)); }
`,rs=`
uniform vec3 uLiKeyDir;
uniform vec3 uLiKeyCol;
uniform vec3 uLiAmb;
uniform vec3 uLiSpotPos;
uniform vec3 uLiSpotCol;
uniform vec3 uLiEnvTop;
uniform vec3 uLiEnvBot;
vec3 liLightDiffuse(vec3 N, vec3 W) {
  vec3 L = liNorm(uLiKeyDir);
  vec3 toS = uLiSpotPos - W;
  float d2 = max(dot(toS, toS), 1e-4);
  vec3 S = toS * inversesqrt(d2);
  vec3 hemi = mix(uLiEnvBot, uLiEnvTop, N.y * 0.5 + 0.5);
  return uLiAmb * hemi + uLiKeyCol * max(dot(N, L), 0.0) + uLiSpotCol * max(dot(N, S), 0.0) / (1.0 + d2 * 1.6);
}
vec3 liLightSpec(vec3 N, vec3 W, vec3 V, float pw) {
  vec3 L = liNorm(uLiKeyDir);
  vec3 toS = uLiSpotPos - W;
  float d2 = max(dot(toS, toS), 1e-4);
  vec3 S = toS * inversesqrt(d2);
  float hk = pow(max(dot(N, liNorm(L + V)), 0.0), pw);
  float hs = pow(max(dot(N, liNorm(S + V)), 0.0), pw);
  return uLiKeyCol * hk + uLiSpotCol * hs / (1.0 + d2 * 1.6);
}
`,ii=`
varying vec2 vLiUv;
varying vec3 vLiN;
varying vec3 vLiW;
void main() {
  vLiUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vLiW = wp.xyz;
  vLiN = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,z1=`
attribute vec2 aLiAux;
varying vec2 vLiUv;
varying vec3 vLiN;
varying vec3 vLiW;
varying vec2 vLiAux;
void main() {
  vLiUv = uv;
  vLiAux = aLiAux;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vLiW = wp.xyz;
  vLiN = mat3(modelMatrix) * normal;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Zv=`
uniform float uLiDissolve;
uniform vec2 uLiDisY;
float liDisKey(vec3 W) {
  float n = liFbm(W.xy * 2.4 + vec2(W.z * 0.7, 3.7));
  float top = clamp((uLiDisY.x - W.y) / max(uLiDisY.y, 1e-3), 0.0, 1.0);
  return n * 0.55 + top * 0.45;
}
`,P1=Ja+rs+Zv+`
uniform vec3 uLiGold;
uniform float uLiGainF;
uniform float uLiOrn;
uniform float uLiMax;
uniform vec3 uLiFarF;
uniform vec3 uLiFarCol;
varying vec2 vLiUv;
varying vec3 vLiN;
varying vec3 vLiW;
varying vec2 vLiAux;
void main() {
  vec3 V = liNorm(cameraPosition - vLiW);
  vec3 N = liNorm(vLiN);
  if (dot(N, V) < 0.0) N = -N;
  float u = vLiUv.x;
  float s = vLiUv.y;
  float orn = max(uLiOrn, 1e-3);
  float band = smoothstep(0.30, 0.40, u) * (1.0 - smoothstep(0.68, 0.78, u));
  float bead = smoothstep(0.78, 0.81, u) * (1.0 - smoothstep(0.88, 0.91, u));
  float ph = s / orn;
  float leaf = band * pow(abs(sin(ph * 3.14159)), 0.6) * (0.6 + 0.4 * sin((u - 0.3) * 14.0));
  float egg = bead * (0.5 + 0.5 * cos(ph * 12.566));
  float h = leaf * 0.9 + egg * 0.6 + liNoise(vec2(ph * 6.0, u * 30.0)) * 0.08;
  float fw = fwidth(ph);
  h *= 1.0 - smoothstep(0.12, 0.6, fw);
  float hb = h * orn * 0.12;
  vec3 dpx = dFdx(vLiW);
  vec3 dpy = dFdy(vLiW);
  float dhx = dFdx(hb);
  float dhy = dFdy(hb);
  vec3 r1 = cross(dpy, N);
  vec3 r2 = cross(N, dpx);
  float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
  vec3 Nb = abs(det) > 1e-14 ? liNorm(abs(det) * N - grad) : N;
  float ao = clamp(vLiAux.x, 0.3, 1.0) * (0.82 + 0.18 * h);
  float wear = smoothstep(0.66, 0.86, liNoise(vec2(ph * 2.0, u * 6.0))) * (0.4 + h);
  vec3 alb = mix(uLiGold, vec3(0.30, 0.08, 0.035), clamp(wear * 0.35, 0.0, 0.45));
  vec3 R = reflect(-V, Nb);
  vec3 env = mix(uLiEnvBot, uLiEnvTop, smoothstep(-0.4, 0.7, R.y));
  float fres = 0.55 + 0.45 * pow(1.0 - max(dot(Nb, V), 0.0), 3.0);
  vec3 col = alb * liLightDiffuse(Nb, vLiW) * 0.5 * ao;
  col += alb * env * fres * 0.6 * ao;
  col += alb * liLightSpec(Nb, vLiW, V, 48.0) * 0.85 * ao;
  col *= uLiGainF;
  if (uLiDissolve > 0.0) {
    float key = liDisKey(vLiW);
    if (key < uLiDissolve) discard;
    float rim = 1.0 - smoothstep(0.0, 0.05, key - uLiDissolve);
    col = mix(col, vec3(0.85, 0.58, 0.26), rim * 0.75);
  }
  if (uLiFarF.y > 0.0) col = mix(col, uLiFarCol, smoothstep(uLiFarF.x, uLiFarF.y, length(cameraPosition - vLiW)));
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(uLiMax)), 1.0);
}
`,fM=Ja+rs+Zv+`
uniform sampler2D uLiTex;
uniform float uLiLit;
uniform float uLiGainC;
uniform float uLiAsp;
uniform float uLiMax;
uniform vec2 uLiUvS;
varying vec2 vLiUv;
varying vec3 vLiN;
varying vec3 vLiW;
void main() {
  vec2 uv = vLiUv;
  vec3 base = texture2D(uLiTex, clamp(uv, vec2(0.0), vec2(1.0)) * (uLiUvS - vec2(0.0015) * step(uLiUvS, vec2(0.999)))).rgb;
  base = clamp(base, vec3(0.0), vec3(64.0));
  vec3 col = base;
  if (uLiLit > 0.001) {
    vec3 V = liNorm(cameraPosition - vLiW);
    vec3 N = liNorm(vLiN);
    if (dot(N, V) < 0.0) N = -N;
    float ex = min(uv.x, 1.0 - uv.x) * uLiAsp;
    float ey = min(uv.y, 1.0 - uv.y);
    float rebate = smoothstep(0.0, 0.05, min(ex, ey));
    float pool = 1.0 - 0.24 * smoothstep(0.15, 1.0, 1.0 - uv.y);
    float wy = uv.y * 700.0;
    float wx = uv.x * 700.0 * uLiAsp;
    float aa = 1.0 - smoothstep(0.2, 0.7, max(fwidth(wy), fwidth(wx)));
    float weave = sin(wx) * sin(wy) * aa;
    vec3 shaped = base * pool * mix(0.6, 1.0, rebate) * (1.0 + weave * 0.03);
    vec3 sheen = liLightSpec(N, vLiW, V, 24.0) * 0.03;
    col = mix(base, shaped + sheen, uLiLit);
  }
  col *= uLiGainC;
  if (uLiDissolve > 0.0) {
    float key = liDisKey(vLiW);
    if (key < uLiDissolve) discard;
    float rim = 1.0 - smoothstep(0.0, 0.07, key - uLiDissolve);
    vec3 paint = mix(col * 1.25, vec3(0.8, 0.55, 0.25), 0.35);
    col = mix(col, paint, rim);
  }
  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(uLiMax)), 1.0);
}
`,Qv=Ja+rs+`
uniform sampler2D uLiMap;
uniform float uLiHasMap;
uniform vec3 uLiTint;
uniform float uLiBias;
uniform float uLiGainP;
uniform vec2 uLiRep;
uniform float uLiFlip;
uniform float uLiSwirl;
uniform float uLiTime;
uniform float uLiLitMix;
uniform vec3 uLiFogCol;
uniform float uLiFogK;
uniform vec2 uLiFadeY;
varying vec2 vLiUv;
varying vec3 vLiN;
varying vec3 vLiW;
void main() {
  vec2 uv0 = vec2(mix(vLiUv.x, 1.0 - vLiUv.x, uLiFlip), vLiUv.y);
  vec2 ux = uv0 * uLiRep;
  if (uLiSwirl > 0.0) {
    ux += uLiSwirl * vec2(sin(ux.y * 9.0 + uLiTime * 0.7) + 0.5 * sin(ux.x * 13.0 - uLiTime * 0.4), cos(ux.x * 7.0 - uLiTime * 0.6));
  }
  vec2 m = 1.0 - abs(fract(ux * 0.5) * 2.0 - 1.0);
  float g = exp2(uLiBias);
  vec3 tx = uLiTint * (0.55 + 0.45 * liFbm(m * 6.0));
  if (uLiHasMap > 0.5) tx = textureGrad(uLiMap, m, dFdx(ux) * g, dFdy(ux) * g).rgb;
  vec3 N = liNorm(vLiN);
  vec3 V = liNorm(cameraPosition - vLiW);
  if (dot(N, V) < 0.0) N = -N;
  vec3 lit = mix(vec3(1.0), liLightDiffuse(N, vLiW), uLiLitMix);
  vec3 col = tx * lit * uLiGainP;
  col += liLightSpec(N, vLiW, V, 30.0) * 0.025 * uLiLitMix;
  float dist = length(cameraPosition - vLiW);
  col = mix(col, uLiFogCol, clamp(1.0 - exp(-uLiFogK * dist), 0.0, 0.8));
  if (uLiFadeY.y > 0.0) col = mix(col, uLiFogCol, (1.0 - smoothstep(uLiFadeY.x, uLiFadeY.x + uLiFadeY.y, vLiW.y)) * 0.85);
  gl_FragColor = vec4(max(col, vec3(0.0)), 1.0);
}
`,hm=Ja+rs+`
uniform vec3 uLiWallA;
uniform vec3 uLiWallB;
uniform vec3 uLiWood;
uniform float uLiPanelY;
uniform float uLiTopY;
uniform float uLiFloor;
uniform float uLiGainW;
uniform vec4 uLiShadowBox[3];
varying vec2 vLiUv;
varying vec3 vLiN;
varying vec3 vLiW;
void main() {
  vec3 N = liNorm(vLiN);
  vec3 V = liNorm(cameraPosition - vLiW);
  vec3 col;
  float pat = 0.0;
  if (uLiFloor < 0.5) {
    vec2 p = vLiW.xy;
    vec2 g = p * vec2(3.2, 2.4);
    vec2 cell = fract(g + vec2(0.5 * mod(floor(g.y), 2.0), 0.0)) - 0.5;
    float lat = abs(abs(cell.x) + abs(cell.y) * 0.8 - 0.36);
    float m1 = 1.0 - smoothstep(0.015, 0.045, lat);
    float ang = atan(cell.y, cell.x + 1e-5);
    float rr = length(cell * vec2(1.0, 0.8));
    float lob = 0.05 * cos(ang * 5.0);
    float m2 = 1.0 - smoothstep(0.12 + lob, 0.16 + lob, rr);
    float aa = 1.0 - smoothstep(0.08, 0.35, fwidth(g.x));
    pat = mix(0.25, max(m1 * 0.7, m2), aa);
    col = mix(uLiWallA, uLiWallB, pat) * (0.9 + 0.2 * liFbm(p * 3.0));
    if (p.y < uLiPanelY) {
      vec3 wood = uLiWood * (0.75 + 0.25 * liNoise(vec2(p.x * 1.5, p.y * 40.0)));
      float px = abs(fract(p.x / 1.2) - 0.5);
      float py = abs(fract((p.y - uLiPanelY) / 1.0) - 0.5);
      float edge = max(smoothstep(0.40, 0.44, px), smoothstep(0.38, 0.42, py));
      col = wood * (1.0 - 0.35 * edge);
      pat = 0.0;
    }
    float rail = 1.0 - smoothstep(0.0, 0.025, abs(p.y - uLiPanelY));
    col = mix(col, vec3(0.42, 0.29, 0.12), rail);
    col *= 1.0 - 0.55 * smoothstep(uLiTopY - 0.7, uLiTopY, p.y);
    float sh = 1.0;
    for (int i = 0; i < 3; i++) {
      vec4 b = uLiShadowBox[i];
      vec2 q = abs(p - b.xy + vec2(0.0, 0.05)) - b.zw;
      float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
      sh *= 1.0 - 0.5 * (1.0 - smoothstep(-0.02, 0.18, sd)) * step(0.001, b.z);
    }
    col *= sh;
  } else {
    vec2 f = vLiW.xz * 2.0;
    float row = floor(f.y);
    float dir = mod(row, 2.0) < 1.0 ? 1.0 : -1.0;
    float qx = f.x + dir * fract(f.y);
    float plank = floor(qx * 2.0);
    vec3 wood = uLiWood * (0.7 + 0.5 * liHash(vec2(plank, row)));
    float grain = liNoise(vec2(qx * 30.0, f.y * 3.0));
    float seam = smoothstep(0.0, 0.05, fract(qx * 2.0)) * smoothstep(0.0, 0.05, fract(f.y));
    col = wood * (0.85 + 0.15 * grain) * mix(0.55, 1.0, seam);
    float fres = pow(1.0 - max(dot(N, V), 0.0), 4.0);
    col += uLiEnvTop * fres * 0.18;
  }
  col = col * liLightDiffuse(N, vLiW) + liLightSpec(N, vLiW, V, 14.0) * 0.035 * (pat + uLiFloor);
  gl_FragColor = vec4(max(col * uLiGainW, vec3(0.0)), 1.0);
}
`,pM=Ja+rs+`
uniform vec3 uLiFieldA;
uniform vec3 uLiFieldB;
uniform vec3 uLiPoppy;
uniform vec3 uLiHorizon;
uniform vec3 uLiBlob;
uniform float uLiGainG;
varying vec2 vLiUv;
varying vec3 vLiN;
varying vec3 vLiW;
void main() {
  vec2 p = vLiW.xz;
  vec3 N = vec3(0.0, 1.0, 0.0);
  vec2 g = p * 3.5;
  vec2 cid = floor(g);
  vec2 cf = fract(g) - 0.5;
  float h1 = liHash(cid);
  float ang = h1 * 6.2831853;
  vec2 r = vec2(cos(ang) * cf.x - sin(ang) * cf.y, sin(ang) * cf.x + cos(ang) * cf.y);
  float dab = 1.0 - smoothstep(0.25, 0.48, length(r * vec2(1.0, 2.6)));
  float aa = 1.0 - smoothstep(0.15, 0.6, fwidth(g.x));
  vec3 base = mix(uLiFieldA, uLiFieldB, liFbm(p * 0.6));
  float region = smoothstep(0.45, 0.6, liFbm(p * 0.35 + 2.0));
  float poppy = step(0.8, liHash(cid + 7.3)) * region;
  vec3 dabC = mix(base * (0.7 + 0.6 * h1), uLiPoppy, poppy);
  vec3 col = mix(base, dabC, dab * aa);
  col = mix(col, mix(base, uLiPoppy, 0.22 * region), 1.0 - aa);
  vec2 bq = (p - uLiBlob.xy) / max(uLiBlob.z, 1e-3);
  col *= 1.0 - 0.4 * exp(-dot(bq, bq) * 2.0);
  col *= liLightDiffuse(N, vLiW);
  float dist = length(p - cameraPosition.xz);
  col = mix(col, uLiHorizon, smoothstep(3.5, 9.0, dist));
  gl_FragColor = vec4(max(col * uLiGainG, vec3(0.0)), 1.0);
}
`,dM=Ja+rs+`
uniform sampler2D uLiMap;
uniform float uLiHasMap;
uniform vec3 uLiTint;
uniform vec3 uLiDeep;
uniform vec2 uLiRep;
uniform vec3 uLiCyl;
uniform float uLiTime;
uniform float uLiGainWa;
uniform vec3 uLiLantern;
varying vec2 vLiUv;
varying vec3 vLiN;
varying vec3 vLiW;
void main() {
  vec2 p = vLiW.xz;
  vec2 rel = vec2(p.x, p.y - uLiCyl.x) + vec2(1e-4, 1e-4);
  float phi = atan(-rel.x, -rel.y);
  float ucyl = 0.5 + phi / max(uLiCyl.z, 1e-3);
  float dist = length(rel);
  float v = clamp(0.03 + 0.5 * (1.0 - dist / max(uLiCyl.y, 1e-3)), 0.0, 0.6);
  vec2 ux = vec2(1.0 - ucyl, v) * uLiRep;
  ux.x += 0.006 * sin(p.y * 13.0 + uLiTime * 1.4) + 0.004 * sin(p.x * 21.0 - uLiTime * 1.1);
  vec2 m = 1.0 - abs(fract(ux * 0.5) * 2.0 - 1.0);
  vec3 refl = uLiTint * 0.5;
  if (uLiHasMap > 0.5) refl = textureGrad(uLiMap, m, dFdx(ux) * 4.0, dFdy(ux) * 12.0).rgb;
  vec3 V = liNorm(cameraPosition - vLiW);
  float fres = 0.3 + 0.7 * pow(1.0 - max(V.y, 0.0), 3.0);
  vec3 col = mix(uLiDeep, refl * 0.72, fres);
  vec2 lq = p - uLiLantern.xy;
  float streak = exp(-lq.x * lq.x * 18.0) * exp(-abs(lq.y) * 0.6) * (0.75 + 0.25 * sin(p.y * 30.0 + uLiTime * 3.0));
  col += vec3(0.5, 0.32, 0.12) * streak * uLiLantern.z;
  col += liLightSpec(vec3(0.0, 1.0, 0.0), vLiW, V, 80.0) * 0.2;
  gl_FragColor = vec4(max(col * uLiGainWa, vec3(0.0)), 1.0);
}
`,hM=Ja+rs+`
uniform vec3 uLiAlb;
uniform float uLiGainS;
varying vec2 vLiUv;
varying vec3 vLiN;
varying vec3 vLiW;
void main() {
  vec3 N = liNorm(vLiN);
  vec3 V = liNorm(cameraPosition - vLiW);
  if (dot(N, V) < 0.0) N = -N;
  float grain = 0.85 + 0.15 * liNoise(vec2(vLiW.y * 40.0, (vLiW.x + vLiW.z) * 3.0));
  vec3 col = uLiAlb * grain * liLightDiffuse(N, vLiW) + liLightSpec(N, vLiW, V, 20.0) * 0.04;
  gl_FragColor = vec4(max(col * uLiGainS, vec3(0.0)), 1.0);
}
`,Jv=`
varying vec2 vLiUv;
void main() {
  vLiUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,mM=Ja+`
uniform sampler2D uLiA;
uniform sampler2D uLiB;
uniform vec4 uLiS;
uniform float uLiMix;
uniform float uLiVeil;
uniform vec3 uLiVeilCol;
uniform vec2 uLiOrigin;
uniform float uLiZoom;
uniform float uLiGain;
uniform float uLiTime;
uniform float uLiAspect;
uniform float uLiVig;
uniform float uLiGrain;
uniform float uLiSolid;
uniform float uLiTaps;
varying vec2 vLiUv;
vec3 liTap(sampler2D tx, vec2 uv, vec2 s) {
  return texture2D(tx, clamp(uv, vec2(0.0), vec2(1.0)) * (s - vec2(0.0015) * step(s, vec2(0.999)))).rgb;
}
vec3 liZoomTap(sampler2D tx, vec2 uv, vec2 s, float k) {
  if (k < 0.002) return liTap(tx, uv, s);
  vec2 d = uv - 0.5;
  vec3 acc = vec3(0.0);
  float ws = 0.0;
  for (int i = 0; i < 9; i++) {
    float fi = float(i);
    if (fi >= uLiTaps) break;
    float f = fi / max(uLiTaps - 1.0, 1.0);
    float w = 1.0 - f * 0.6;
    acc += liTap(tx, 0.5 + d * (1.0 - k * f), s) * w;
    ws += w;
  }
  return acc / max(ws, 1e-4);
}
// one giant oil brush stroke along dir; head = brush tip (coordinate along dir); x = coverage, y = wet paint behind the tip
vec2 liStroke(vec2 q, vec2 dir, float c0, float wid, float head, float seed) {
  vec2 nrm = vec2(-dir.y, dir.x);
  float s = dot(q, dir);
  float c = dot(q, nrm) - c0 - 0.05 * sin(s * 2.2 + seed);
  float br = liNoise(vec2(c * 36.0 + seed * 7.0, s * 1.3));
  float br2 = liNoise(vec2(c * 120.0 + seed, s * 3.0));
  float edge = head - 0.2 * br;
  float along = 1.0 - smoothstep(edge - 0.04, edge, s);
  float side = wid * (0.93 + 0.1 * liNoise(vec2(s * 2.6, seed * 3.0)));
  float ac = abs(c) / side;
  float across = 1.0 - smoothstep(0.9, 1.0, ac);
  float dry = smoothstep(0.62, 1.0, ac) * step(br2, 0.5);
  float m = along * across * (1.0 - dry);
  return vec2(m, m * smoothstep(edge - 0.34, edge - 0.02, s) * (0.75 + 0.25 * br));
}
void main() {
  vec2 uv = vLiUv;
  vec2 asp = vec2(uLiAspect, 1.0);
  vec3 col = vec3(0.0);
  float alpha = uLiSolid;
  if (uLiSolid > 0.5) {
    col = clamp(liZoomTap(uLiA, uv, uLiS.xy, uLiZoom), vec3(0.0), vec3(64.0));
    if (uLiMix > 0.0) {
      vec2 q = (uv - 0.5) * asp;
      vec2 d1 = vec2(0.94, 0.34);
      float h1 = mix(-1.4, 1.5, smoothstep(0.0, 1.0, uLiMix / 0.62));
      float h2 = mix(-1.4, 1.5, smoothstep(0.0, 1.0, (uLiMix - 0.26) / 0.64));
      vec2 s1 = liStroke(q, d1, 0.27, 0.45, h1, 1.7);
      vec2 s2 = liStroke(q, -d1, 0.29, 0.47, h2, 4.3);
      float n = liFbm(q * 3.0 + vec2(uLiTime * 0.1, 0.0));
      float fill = smoothstep(0.0, 0.12, uLiMix * 1.3 - 1.12 + n * 0.25);
      float m = max(max(s1.x, s2.x), fill);
      float rim = max(s1.y, s2.y) * (1.0 - fill);
      vec2 drag = (d1 / asp) * 0.035 * (s1.y - s2.y);
      vec3 cb = clamp(liZoomTap(uLiB, uv - drag, uLiS.zw, uLiZoom * 0.6), vec3(0.0), vec3(64.0));
      float bri = liNoise(vec2(dot(q, vec2(-d1.y, d1.x)) * 90.0, dot(q, d1) * 6.0));
      vec3 ultr = vec3(0.05, 0.08, 0.24);
      vec3 gold = vec3(0.36, 0.25, 0.09);
      vec3 pig = mix(ultr, gold, smoothstep(0.35, 0.75, n)) * (0.8 + 0.35 * bri);
      vec3 wet = mix(cb, pig, 0.55 * smoothstep(0.0, 0.9, rim));
      col = mix(col, wet, m);
    }
  }
  if (uLiVeil >= 0.0) {
    vec2 q = (uv - uLiOrigin) * asp;
    float r = length(q);
    vec2 dq = q / max(r, 1e-4);
    vec2 fp = q * 2.6 - dq * uLiTime * 0.9;
    float n1 = liFbm(fp + vec2(0.0, uLiTime * 0.2));
    float n2 = liFbm(fp * 2.3 + vec2(5.2, 1.3));
    float front = uLiVeil * 2.1 - r * 1.15 - (n1 - 0.5) * 0.9;
    float clearV = smoothstep(0.0, 0.1, front);
    float band = smoothstep(-0.22, 0.0, front) * (1.0 - clearV);
    vec3 ultr = vec3(0.03, 0.06, 0.24);
    vec3 verm = vec3(0.32, 0.07, 0.03);
    vec3 gold = vec3(0.40, 0.27, 0.08);
    vec3 pig = mix(mix(ultr, verm, smoothstep(0.35, 0.65, n2)), gold, smoothstep(0.62, 0.8, n1));
    float fiber = 0.85 + 0.3 * liNoise(fp * 18.0);
    vec3 veil = mix(uLiVeilCol * fiber, pig * fiber, band * 0.85);
    float va = 1.0 - clearV;
    col = uLiSolid > 0.5 ? mix(col, veil, va) : veil;
    alpha = max(alpha, va);
  }
  vec2 vq = (uv - 0.5) * asp;
  col *= 1.0 - uLiVig * smoothstep(0.25, 1.1, dot(vq, vq) * 1.6);
  col += (liHash(uv * 917.0 + fract(uLiTime * 7.31) * 113.0) - 0.5) * uLiGrain * (0.02 + col);
  col = max(col * uLiGain, vec3(0.0));
  gl_FragColor = vec4(min(col, vec3(64.0)), clamp(alpha, 0.0, 1.0));
}
`,vM=Ja+`
uniform float uLiTravel;
uniform float uLiAspect;
uniform float uLiGainB;
varying vec2 vLiUv;
void main() {
  vec2 p = (vLiUv - 0.5) * vec2(uLiAspect, 1.0);
  float r = length(p) + 1e-4;
  float a8 = (atan(p.y, p.x) + 3.14159265) / 6.2831853 * 8.0;
  float depth = min(0.32 / r, 40.0) + uLiTravel * 0.12;
  float n1 = mix(liFbm(vec2(a8, depth)), liFbm(vec2(a8 - 8.0, depth)), a8 / 8.0);
  float n2 = mix(liFbm(vec2(a8 * 1.7, depth * 1.6) + 4.0), liFbm(vec2(a8 * 1.7 - 13.6, depth * 1.6) + 4.0), a8 / 8.0);
  vec3 col = vec3(0.02, 0.034, 0.06);
  col += vec3(0.16, 0.10, 0.035) * smoothstep(0.5, 0.85, n1);
  col += vec3(0.03, 0.06, 0.17) * smoothstep(0.42, 0.9, n2);
  col += vec3(0.17, 0.045, 0.03) * smoothstep(0.7, 0.95, n1 * n2 * 1.6);
  col *= 0.35 + 0.65 * smoothstep(0.02, 0.5, r);
  col += vec3(0.26, 0.19, 0.11) * exp(-r * 6.0) * 0.35;
  gl_FragColor = vec4(col * uLiGainB, 1.0);
}
`,gM=`
varying vec2 vLiUv;
varying float vLiDepth;
void main() {
  vLiUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vLiDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,yM=Ja+`
uniform sampler2D uLiMap;
uniform float uLiHasMap;
uniform vec3 uLiTint;
uniform float uLiFocus;
uniform float uLiGainT;
uniform float uLiSeed;
uniform float uLiTime;
uniform float uLiHard;
varying vec2 vLiUv;
varying float vLiDepth;
void main() {
  float dz = vLiDepth;
  float bias = clamp(abs(dz - uLiFocus) * 0.5, 0.0, 5.5) + 1.0;
  vec2 uv = vLiUv;
  float n = liFbm(uv * 4.0 + uLiSeed * 7.0 + uLiTime * 0.06);
  vec2 wuv = uv + (vec2(n, liFbm(uv * 4.0 + 9.0 + uLiSeed)) - 0.5) * 0.03;
  vec3 c = uLiTint * (0.6 + 0.4 * n);
  if (uLiHasMap > 0.5) c = texture2D(uLiMap, clamp(wuv, 0.0, 1.0), bias).rgb;
  vec2 q = abs(uv - 0.5) * 2.0;
  float e = max(q.x, q.y);
  float edge = 1.0 - smoothstep(0.5 + n * 0.25, 1.0, e + (n - 0.5) * 0.12);
  float nearF = mix(smoothstep(0.3, 2.0, dz), smoothstep(-0.2, 0.4, dz), uLiHard);
  float farF = 1.0 - smoothstep(16.0, 28.0, dz);
  float a = mix(edge, 1.0, uLiHard) * nearF * farF;
  if (a < 0.002) discard;
  gl_FragColor = vec4(c * uLiGainT, a);
}
`,xM=`
attribute vec3 aLiP;
attribute vec2 aLiS;
uniform float uLiTravel;
uniform float uLiSpeed;
uniform float uLiFade;
varying float vLiA;
varying vec2 vLiQ;
void main() {
  float rel = mod(aLiP.z + uLiTravel, 32.0) - 30.0;
  vec3 wp = vec3(aLiP.x, aLiP.y, -uLiTravel + rel);
  float len = 0.08 + uLiSpeed * 0.055 * aLiS.y;
  vec4 p0 = viewMatrix * vec4(wp, 1.0);
  vec4 p1 = viewMatrix * vec4(wp + vec3(0.0, 0.0, len), 1.0);
  p0.z = min(p0.z, -0.12);
  p1.z = min(p1.z, -0.12);
  vec2 rad = p0.xy;
  vec2 side = vec2(-rad.y, rad.x) * inversesqrt(max(dot(rad, rad), 1e-6));
  float w = 0.012 * aLiS.y;
  vec3 v = mix(p0.xyz, p1.xyz, position.y) + vec3(side * position.x * w, 0.0);
  gl_Position = projectionMatrix * vec4(v, 1.0);
  vLiQ = position.xy;
  vLiA = smoothstep(-30.0, -20.0, rel) * (1.0 - smoothstep(-0.6, 1.4, rel)) * uLiFade;
}
`,bM=`
uniform vec3 uLiCol;
varying float vLiA;
varying vec2 vLiQ;
void main() {
  float a = (1.0 - abs(vLiQ.x)) * pow(clamp(vLiQ.y, 0.0, 1.0), 1.5) * vLiA;
  if (a < 0.003) discard;
  gl_FragColor = vec4(uLiCol, clamp(a, 0.0, 1.0));
}
`,eg=`
attribute vec4 aLiSeed;
uniform float uLiTime;
uniform float uLiScale;
uniform float uLiSize;
uniform vec3 uLiBoxMin;
uniform vec3 uLiBoxSize;
uniform vec3 uLiDrift;
uniform float uLiBurst;
uniform float uLiFadeOut;
varying float vLiA;
varying float vLiHue;
void main() {
  vec3 p = position;
  float ph = aLiSeed.x * 6.2831853;
  float a = 1.0;
  if (uLiBurst < 0.0) {
    p += uLiDrift * uLiTime * (0.5 + aLiSeed.y) + vec3(sin(uLiTime * 0.7 + ph), cos(uLiTime * 0.53 + ph * 1.3), sin(uLiTime * 0.41 + ph * 0.7)) * 0.12;
    p = uLiBoxMin + mod(p - uLiBoxMin, max(uLiBoxSize, vec3(0.01)));
    a = 0.55 + 0.45 * sin(uLiTime * (1.5 + aLiSeed.y * 2.0) + ph);
  } else {
    float k = clamp((uLiBurst - aLiSeed.w) / 0.35, 0.0, 1.0);
    float e = k * k;
    p += vec3(sin(ph) * 0.6, 0.9 + aLiSeed.y * 1.2, 0.5 + aLiSeed.y) * e * 1.6 + vec3(sin(ph + k * 5.0), 0.0, cos(ph + k * 4.0)) * 0.25 * k;
    a = smoothstep(0.0, 0.08, k) * (1.0 - smoothstep(0.45, 1.0, k));
  }
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float depth = max(-mv.z, 0.05);
  vLiA = a * uLiFadeOut;
  vLiHue = aLiSeed.z;
  gl_PointSize = clamp(uLiSize * (0.5 + aLiSeed.y) * uLiScale / depth, 1.0, 24.0);
  if (vLiA <= 0.002 || mv.z > -0.05) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}
`,tg=`
uniform vec3 uLiColA;
uniform vec3 uLiColB;
uniform float uLiGainM;
varying float vLiA;
varying float vLiHue;
void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  float a = (1.0 - smoothstep(0.1, 0.5, d)) * vLiA;
  if (a < 0.003) discard;
  gl_FragColor = vec4(mix(uLiColA, uLiColB, vLiHue) * uLiGainM, clamp(a, 0.0, 1.0));
}
`;function wM(e){const t=(o,n)=>Math.exp(-(((e-o)/n)**2));return .32*Cn(0,.1,e)-.12*t(.2,.07)+.5*t(.53,.19)+.2*t(.845,.045)+.15*Cn(.1,.4,e)-.25*Cn(.9,1,e)}function T1(e,t,o,n,a,i=26){const s=[];for(let d=0;d<=i;d++)s.push([d/i,wM(d/i)]);s.push([1,-.25]);const r=d=>{if(d===0||d>=s.length-2)return .7;const p=s[d][1]-.5*(s[d-1][1]+s[d+1][1]);return Math.min(1,Math.max(.4,.78+p*9))},l=[],u=[],c=[],f=[],h=[[0,1,1,0,o,t],[0,-1,-1,0,o,t],[1,0,0,-1,t,o],[-1,0,0,1,t,o]];for(const[d,p,v,g,x,b]of h){const A=l.length/3;for(let y=0;y<s.length;y++){const w=s[y][0],M=w*n;for(const L of[-1,1]){const k=L*(b+M);l.push(d*(x+M)+v*k,p*(x+M)+g*k,s[y][1]*a),u.push(w,k),c.push(r(y),0)}}for(let y=0;y<s.length-1;y++){const w=A+y*2;f.push(w,w+2,w+1,w+1,w+2,w+3)}}const m=new e.BufferGeometry;return m.setAttribute("position",new e.Float32BufferAttribute(l,3)),m.setAttribute("uv",new e.Float32BufferAttribute(u,2)),m.setAttribute("aLiAux",new e.Float32BufferAttribute(c,2)),m.setIndex(f),m.computeVertexNormals(),m}function Dl(e,t){const o=n=>new e.Vector3(n[0],n[1],n[2]);return{uLiKeyDir:{value:o(t.keyDir).normalize()},uLiKeyCol:{value:o(t.keyCol)},uLiAmb:{value:o(t.amb)},uLiSpotPos:{value:o(t.spotPos||[0,100,0])},uLiSpotCol:{value:o(t.spotCol||[0,0,0])},uLiEnvTop:{value:o(t.envTop)},uLiEnvBot:{value:o(t.envBot)}}}function gn(e,t,o,n,a={}){return e.mat(new e.THREE.ShaderMaterial({vertexShader:t,fragmentShader:o,uniforms:n,toneMapped:!1,...a}))}function Ou(e,{hw:t,hh:o,F:n,depth:a,tex:i,light:s,gain:r,disY:l,gold:u=[.8,.55,.22]}){const{THREE:c}=e,f=new c.Group,h={uLiDissolve:{value:0},uLiDisY:{value:l||new c.Vector2(10,1)}},m=gn(e,ii,fM,{...s,...h,uLiTex:{value:i},uLiLit:{value:0},uLiGainC:r,uLiAsp:{value:t/o},uLiMax:{value:64},uLiUvS:{value:new c.Vector2(1,1)}}),d=gn(e,z1,P1,{...s,...h,uLiGold:{value:new c.Vector3(u[0],u[1],u[2])},uLiGainF:r,uLiOrn:{value:n*.42},uLiMax:{value:It.goldMax},uLiFarF:{value:new c.Vector3(0,0,0)},uLiFarCol:{value:new c.Vector3}},{side:c.DoubleSide}),p=new c.Mesh(e.geo(new c.PlaneGeometry(t*2,o*2)),m),v=new c.Mesh(e.geo(T1(c,t,o,n,a)),d);return f.add(p,v),{group:f,canvas:p,frame:v,canvasMat:m,frameMat:d,dis:h}}function mm(e,t,o,n,a){const{THREE:i}=e,s=e.paint(t),r=o*s.ratio,l=o*.1,u=new i.Group,c={...n,uLiMap:{value:null},uLiHasMap:{value:0},uLiTint:{value:s.color},uLiBias:{value:0},uLiGainP:a,uLiRep:{value:new i.Vector2(1,1)},uLiFlip:{value:0},uLiSwirl:{value:0},uLiTime:{value:0},uLiLitMix:{value:1},uLiFogCol:{value:new i.Vector3},uLiFogK:{value:0},uLiFadeY:{value:new i.Vector2(0,0)}};e.bindMap(s,c);const f=new i.Mesh(e.geo(new i.PlaneGeometry(r,o)),gn(e,ii,Qv,c)),h=gn(e,z1,P1,{...n,uLiDissolve:{value:0},uLiDisY:{value:new i.Vector2(10,1)},uLiGold:{value:new i.Vector3(.74,.52,.22)},uLiGainF:{value:1},uLiOrn:{value:l*.42},uLiMax:{value:It.goldMax},uLiFarF:{value:new i.Vector3(0,0,0)},uLiFarCol:{value:new i.Vector3}},{side:i.DoubleSide}),m=new i.Mesh(e.geo(T1(i,r/2,o/2,l,l*.5)),h);return u.add(f,m),{group:u,w:r,h:o,F:l}}function og(e,t,{R:o,arc:n,height:a,y0:i,bias:s,swirl:r=0,litMix:l=0,light:u,gainU:c,fadeCol:f,fadeLen:h=0}){const{THREE:m}=e,d=e.paint(t),p=new m.Vector2(o*n/(a*d.ratio),1),v={...u,uLiMap:{value:null},uLiHasMap:{value:0},uLiTint:{value:d.color},uLiBias:{value:s},uLiGainP:c,uLiRep:{value:p},uLiFlip:{value:1},uLiSwirl:{value:r},uLiTime:{value:0},uLiLitMix:{value:l},uLiFogCol:{value:f||new m.Vector3},uLiFogK:{value:0},uLiFadeY:{value:new m.Vector2(i,h)}};e.bindMap(d,v);const g=e.geo(new m.CylinderGeometry(o,o,a,64,1,!0,Math.PI-n/2,n)),x=new m.Mesh(g,gn(e,ii,Qv,v,{side:m.BackSide}));return x.position.y=i+a/2,{mesh:x,U:v,rep:p,entry:d}}function O0(e,t,o,n,a){const{THREE:i}=e;return new i.Mesh(e.geo(new i.BoxGeometry(t[0],t[1],t[2])),gn(e,ii,hM,{...n,uLiAlb:{value:new i.Vector3(o[0],o[1],o[2])},uLiGainS:a}))}function ng(e,{count:t,boxMin:o,boxSize:n,drift:a,colA:i,colB:s,size:r,gain:l,rand:u}){const{THREE:c}=e,f=new Float32Array(t*3),h=new Float32Array(t*4);for(let v=0;v<t;v++)f[v*3]=o[0]+u()*n[0],f[v*3+1]=o[1]+u()*n[1],f[v*3+2]=o[2]+u()*n[2],h[v*4]=u(),h[v*4+1]=u(),h[v*4+2]=u(),h[v*4+3]=u();const m=e.geo(new c.BufferGeometry);m.setAttribute("position",new c.BufferAttribute(f,3)),m.setAttribute("aLiSeed",new c.BufferAttribute(h,4));const d={uLiTime:{value:0},uLiScale:{value:600},uLiSize:{value:r},uLiBoxMin:{value:new c.Vector3(...o)},uLiBoxSize:{value:new c.Vector3(...n)},uLiDrift:{value:new c.Vector3(...a)},uLiBurst:{value:-1},uLiFadeOut:{value:1},uLiColA:{value:new c.Vector3(...i)},uLiColB:{value:new c.Vector3(...s)},uLiGainM:{value:l}},p=new c.Points(m,gn(e,eg,tg,d,{transparent:!0,depthWrite:!1,blending:c.AdditiveBlending}));return p.frustumCulled=!1,{pts:p,U:d}}const va=(e,t)=>new e.Vector3(t[0],t[1],t[2]);function MM(e,{A:t}){const{THREE:o}=e,n=new o.Scene;n.background=new o.Color(.02,.025,.02);const a=t/2,i=.5,s=.12,r=Dl(o,{keyDir:[-.3,.6,.75],keyCol:[.24,.2,.15],amb:[1.1,1.1,1.1],spotPos:[0,i+s+.32,.38],spotCol:[1.5,1.18,.8],envTop:[.34,.29,.22],envBot:[.1,.08,.06]}),l={value:1},u={value:It.paintGain},c=Ou(e,{hw:a,hh:i,F:s,depth:.06,tex:null,light:r,gain:l}),f=mm(e,"cafe-terrace-at-night",.95,r,u);f.group.position.set(-(a+s+.5+f.w/2+f.F),.04,0);const h=mm(e,"almond-blossom",.8,r,u);h.group.position.set(a+s+.5+h.w/2+h.F,.1,0);const m=-2.1,d=2.6,p=[new o.Vector4(0,0,a+s,i+s),new o.Vector4(f.group.position.x,f.group.position.y,f.w/2+f.F,f.h/2+f.F),new o.Vector4(h.group.position.x,h.group.position.y,h.w/2+h.F,h.h/2+h.F)],v=w=>({...r,uLiWallA:{value:va(o,[.06,.12,.085])},uLiWallB:{value:va(o,[.11,.2,.13])},uLiWood:{value:va(o,[.13,.07,.035])},uLiPanelY:{value:-.95},uLiTopY:{value:d},uLiFloor:{value:w?1:0},uLiGainW:l,uLiShadowBox:{value:p}}),g=new o.Mesh(e.geo(new o.PlaneGeometry(18,d-m)),gn(e,ii,hm,v(!1)));g.position.set(0,(d+m)/2,-.012);const x=new o.Mesh(e.geo(new o.PlaneGeometry(18,9)),gn(e,ii,hm,v(!0)));x.rotation.x=-Math.PI/2,x.position.set(0,m,4.5);const b=[.55,.38,.16],A=O0(e,[Math.min(.9,t*.42),.035,.05],b,r,l);A.position.set(0,i+s+.3,.3);const y=O0(e,[.018,.018,.3],b,r,l);return y.position.set(0,i+s+.3,.15),n.add(c.group,f.group,h.group,g,x,A,y),{scene:n,fc:c,motes:null,update(){}}}function LM(e,{A:t,rand:o,small:n}){const{THREE:a}=e,i=new a.Scene;i.background=new a.Color(.55,.65,.78);const s=t/2,r=.5,l=.11,u=-1.55,c=Dl(a,{keyDir:[-.55,.62,.55],keyCol:[.95,.85,.68],amb:[.55,.55,.55],envTop:[.62,.72,.85],envBot:[.42,.45,.25]}),f={value:1},h=Ou(e,{hw:s,hh:r,F:l,depth:.05,tex:null,light:c,gain:f,gold:[.86,.62,.28]}),d=e.paint("poppy-field-argenteuil").color.clone().multiplyScalar(.9),p=og(e,"poppy-field-argenteuil",{R:9,arc:2.6,height:10,y0:u,bias:1.6,litMix:.25,light:c,gainU:{value:.95},fadeCol:d,fadeLen:1.3}),v=new a.Mesh(e.geo(new a.PlaneGeometry(30,20)),gn(e,ii,pM,{...c,uLiFieldA:{value:va(a,[.1,.16,.05])},uLiFieldB:{value:va(a,[.25,.26,.08])},uLiPoppy:{value:va(a,[.5,.06,.03])},uLiHorizon:{value:d},uLiBlob:{value:va(a,[0,.05,.75])},uLiGainG:f}));v.rotation.x=-Math.PI/2,v.position.set(0,u,1);const g=[.2,.12,.065],x=O0(e,[.035,2.45,.035],g,c,f);x.position.set(-s*.62,u+1.2,.12),x.rotation.set(-.1,0,.07);const b=O0(e,[.035,2.45,.035],g,c,f);b.position.set(s*.62,u+1.2,.12),b.rotation.set(-.1,0,-.07);const A=O0(e,[.035,2.5,.035],g,c,f);A.position.set(0,u+1.15,-.45),A.rotation.x=.38;const y=O0(e,[t*.8+.25,.045,.13],g,c,f);y.position.set(0,-r-l-.025,.06);const w=O0(e,[.045,.5,.04],g,c,f);w.position.set(0,r+l+.12,-.035);const M=O0(e,[.2,.045,.08],g,c,f);M.position.set(0,r+l+.02,0);const L=ng(e,{count:n?160:380,boxMin:[-4,-1.5,-3],boxSize:[8,4,7],drift:[.12,.03,.05],colA:[.9,.85,.6],colB:[1,.7,.4],size:.012,gain:.35,rand:o});return i.add(h.group,p.mesh,v,x,b,A,y,w,M,L.pts),{scene:i,fc:h,motes:L,update(k){p.U.uLiTime.value=k,L.U.uLiTime.value=k}}}function AM(e,{A:t,rand:o,small:n}){const{THREE:a}=e,i=new a.Scene;i.background=new a.Color(.01,.015,.04);const s=t/2,r=.5,l=.12,u=-1.55,c=Dl(a,{keyDir:[.4,.75,.5],keyCol:[.2,.26,.4],amb:[.6,.6,.6],spotPos:[-1.6,-1.2,1.3],spotCol:[1.3,.8,.38],envTop:[.22,.3,.5],envBot:[.05,.06,.1]}),f={value:1},h=Ou(e,{hw:s,hh:r,F:l,depth:.06,tex:null,light:c,gain:f,gold:[.78,.54,.22]}),m=og(e,"starry-night",{R:10,arc:2.7,height:14,y0:u,bias:.8,swirl:.006,litMix:0,light:c,gainU:{value:.85},fadeCol:va(a,[.02,.04,.09]),fadeLen:.8}),d={...c,uLiMap:{value:null},uLiHasMap:{value:0},uLiTint:{value:m.entry.color},uLiDeep:{value:va(a,[.006,.012,.03])},uLiRep:{value:m.rep},uLiCyl:{value:va(a,[0,10,2.7])},uLiTime:{value:0},uLiGainWa:f,uLiLantern:{value:va(a,[-1.6,1.3,.7])}};e.bindMap(m.entry,d);const p=new a.Mesh(e.geo(new a.PlaneGeometry(34,24)),gn(e,ii,dM,d));p.rotation.x=-Math.PI/2,p.position.set(0,u,2);const v=ng(e,{count:n?140:320,boxMin:[-5,-1.4,-6],boxSize:[10,4.5,10],drift:[.03,.05,.02],colA:[.75,.8,.35],colB:[1,.75,.35],size:.016,gain:.55,rand:o});return i.add(h.group,m.mesh,p,v.pts),{scene:i,fc:h,motes:v,update(g){m.U.uLiTime.value=g,d.uLiTime.value=g,v.U.uLiTime.value=g}}}function kM(e,{rand:t,small:o,aspect:n,prof:a}){const{THREE:i}=e,s=new i.Scene;s.background=new i.Color(.02,.034,.06);const r=new i.PerspectiveCamera(60,n,.05,80),l={value:0},u={value:0},c={value:0},f={value:0},h={value:n},m=new i.Mesh(e.geo(new i.PlaneGeometry(2,2)),gn(e,Jv,vM,{uLiTravel:u,uLiAspect:h,uLiGainB:{value:1}},{depthTest:!1,depthWrite:!1}));m.frustumCulled=!1,m.renderOrder=-100,s.add(m);const d=new i.Vector3(.02,.034,.06),p=Dl(i,{keyDir:[.2,.5,1],keyCol:[.16,.13,.1],amb:[.55,.55,.55],spotPos:[0,.5,0],spotCol:[1.1,.85,.55],envTop:[.3,.24,.16],envBot:[.05,.06,.1]}),v={value:It.tunnelGain},g={value:It.tunnelFrameGain},x=(z,G,N,Z)=>{const Y={uLiMap:{value:null},uLiHasMap:{value:0},uLiTint:{value:z.color},uLiFocus:{value:6},uLiGainT:v,uLiSeed:{value:t()*10},uLiTime:l,uLiHard:{value:Z?1:0}};return e.bindMap(z,Y),new i.Mesh(e.geo(new i.PlaneGeometry(G,N)),gn(e,gM,yM,Y,{transparent:!0,depthWrite:!1,side:i.DoubleSide}))};for(let z=0;z<5;z++){const G=e.paint(el[(z*3+1)%el.length][0]),N=2.5,Z=x(G,N*G.ratio,N,!1),Y=.1+t()*.15,se=t()*Math.PI*2;Z.position.set(Math.cos(se)*Y,Math.sin(se)*Y*.7,-(8+z*9.5)),Z.rotation.z=(t()-.5)*.2,s.add(Z)}const b=new i.Group;s.add(b);const A=It.ringFrames;for(let z=0;z<A;z++){const G=e.paint(el[(z*5+2)%el.length][0]),N=1.2+t()*.5,Z=N*G.ratio,Y=N*.1,se=new i.Group,C=gn(e,z1,P1,{...p,uLiDissolve:{value:0},uLiDisY:{value:new i.Vector2(10,1)},uLiGold:{value:new i.Vector3(.8,.56,.24)},uLiGainF:g,uLiOrn:{value:Y*.42},uLiMax:{value:It.goldMax},uLiFarF:{value:new i.Vector3(15,27,0)},uLiFarCol:{value:d}},{side:i.DoubleSide});se.add(x(G,Z,N,!0),new i.Mesh(e.geo(T1(i,Z/2,N/2,Y,Y*.5)),C));const R=z*2.39996+t()*.3,I=2.15+t()*.55;se.position.set(Math.cos(R)*I*1.2,Math.sin(R)*I*.85,-(4+z*(44/A))),se.lookAt(0,0,se.position.z+3.2),b.add(se)}const y=o?260:560,w=e.geo(new i.InstancedBufferGeometry);w.setAttribute("position",new i.Float32BufferAttribute([-1,0,0,1,0,0,-1,1,0,1,1,0],3)),w.setIndex([0,1,2,2,1,3]);const M=new Float32Array(y*3),L=new Float32Array(y*2);for(let z=0;z<y;z++){const G=.7+Math.pow(t(),.7)*4,N=t()*Math.PI*2;M[z*3]=Math.cos(N)*G*1.3,M[z*3+1]=Math.sin(N)*G*.85,M[z*3+2]=t()*32,L[z*2]=t(),L[z*2+1]=.6+t()*.9}w.setAttribute("aLiP",new i.InstancedBufferAttribute(M,3)),w.setAttribute("aLiS",new i.InstancedBufferAttribute(L,2)),w.instanceCount=y;const k=new i.Mesh(w,gn(e,xM,bM,{uLiTravel:u,uLiSpeed:c,uLiFade:f,uLiCol:{value:va(i,[.55,.42,.22])}},{transparent:!0,depthWrite:!1,depthTest:!1,blending:i.AdditiveBlending}));return k.frustumCulled=!1,k.renderOrder=10,s.add(k),{scene:s,cam:r,setLevel(z){w.instanceCount=z>=1?Math.round(y*.6):y},update(z,G){const N=a.vel(z);u.value=a.pos(z),c.value=N,l.value=z,f.value=Cn(.2,.9,z)*(1-Cn(4.6,5.1,z)),h.value=G,r.aspect=G,r.fov=60+14*dn(N/Math.max(a.vmax,1e-6)),r.position.set(Math.sin(z*.9)*.22,Math.cos(z*.7)*.14,-u.value),r.rotation.set(0,0,Math.sin(z*.6)*.05),r.updateProjectionMatrix(),b.rotation.z=u.value*.016+z*.05,p.uLiSpotPos.value.set(r.position.x,r.position.y+.5,r.position.z+.3)}}}function ag({THREE:e,renderer:t,scene:o,camera:n,gallery:a,artworks:i=[],homePosition:s,homeTarget:r,fov:l=Pa.home.fov,reducedMotion:u=!1,welcomeScreen:c=null,getAudio:f=null}={}){const h=s?s.clone():new e.Vector3(...Pa.home.position),m=r?r.clone():new e.Vector3(...Pa.home.target),d=ua(l,Pa.home.fov),p=Math.tan(e.MathUtils.degToRad(d)/2),v=!!u,g=uM(),x=v?rM.total:xt.total;let b=!1,A=!1,y=!1,w=!1,M=0,L=0,k=0,z;const G=new Promise(T=>{z=T}),N=new e.Group;N.name="lobby-intro";const Z={geometries:new Set,materials:new Set,textures:new Set,targets:new Set},Y=T=>(Z.geometries.add(T),T),se=T=>(Z.materials.add(T),T);let C=n.layers.mask,R=!1;const I={value:1},ae=cM(12705);let oe=null,H=null,fe=null,X=null,O=null,$e=null,qe=null,ve=null,Ge=[],Pe=1.6,je=0,U=!1,Re=!1,ge=!1,te=[0,1,2,3,4],ht=null,_t=xt.total,it=[xt.total,xt.total,xt.total];const Wt=fm(nM,xt.tunnelLen),bt=new e.Vector3,Ut=new e.Vector3,co=new e.Vector3,mo=new e.Vector3;let Tt=null,on=[],Jt=0,vo=0,eo=!1,Bt=0,yo=!1,Te=!1,Se=900;const Ce=new e.Vector2,Ae={frames:0,sumMs:0,maxMs:0,maxAt:0,maxPhase:"",over33:0,over50:0,slowAt:[],level:0,levelAt:[],prepared:!1,prepareMs:null,waitedMs:0,skippedAt:null};let we=0,_e=16.7,_=0,J=1/60;const xe={"-1":"穿梭",0:"画内世界",1:"沙龙",2:"罂粟花田",3:"星夜河",4:"大展厅"},he=T=>xe[dm(T,ht?ht.pos(T):0,te)]||"",We=new Map,ft=[];function Qe(T){try{for(const D of(a==null?void 0:a.paintingMeshes)||[]){const le=Array.isArray(D==null?void 0:D.material)?D.material[0]:D==null?void 0:D.material,de=le==null?void 0:le.map,be=de==null?void 0:de.image,Ue=be&&(be.currentSrc||be.src);if(typeof Ue=="string"&&Ue.indexOf(`paintings/${T}.`)>=0&&be.width>0)return de}}catch{}return null}function Ct(T){if(We.has(T))return We.get(T);const D=el.find(Yt=>Yt[0]===T)||[T,1.25,"#888888"],le=(Array.isArray(i)?i:[]).find(Yt=>Yt&&Yt.id===T),de=new e.Color;try{de.set(D[2])}catch{de.setRGB(.5,.5,.5)}const be={id:T,ratio:D[1],color:new e.Vector3(de.r,de.g,de.b),tex:null,ready:!1,failed:!1,users:[]};We.set(T,be);const Ue=Qe(T);if(Ue)return be.tex=Ue,be.ready=!0,be;try{const Yt=le&&typeof le.image=="string"&&le.image||`./paintings/${T}.jpg`,Dt=new e.TextureLoader().load(Yt,fo=>{const yt=()=>{!w&&!y&&ft.push(be)},ut=fo&&fo.image;ut&&typeof ut.decode=="function"?ut.decode().then(yt,yt):yt()},void 0,()=>{be.failed=!0});Dt.colorSpace=e.SRGBColorSpace,Dt.anisotropy=4,Z.textures.add(Dt),be.tex=Dt}catch{be.failed=!0}return be}function Nt(T,D){D.uLiMap.value=T.tex,D.uLiHasMap.value=T.ready?1:0,T.users.push(D)}function st(){var D;const T=ft.shift();if(!T)return!1;try{(D=t==null?void 0:t.initTexture)==null||D.call(t,T.tex)}catch{}T.ready=!0;for(const le of T.users)le.uLiHasMap.value=1;return!0}const wt={THREE:e,mat:se,geo:Y,paint:Ct,bindMap:Nt,small:g};function St(){var le;let T=0,D=0;try{t.getDrawingBufferSize(Ce),T=Ce.x,D=Ce.y}catch{}if(!(T>0&&D>0)){const de=ua((le=t==null?void 0:t.getPixelRatio)==null?void 0:le.call(t),1)||1;T=(typeof innerWidth=="number"?innerWidth:1600)*de,D=(typeof innerHeight=="number"?innerHeight:900)*de}return[T,D]}function q(T){const[D,le]=St(),de=g?It.rtMaxPixelsSmall:It.rtMaxPixels,be=Math.min(It.rtScale,Math.sqrt(de/Math.max(1,D*le))),Ue=new e.WebGLRenderTarget(Math.max(64,Math.round(D*be)),Math.max(64,Math.round(le*be)),{type:e.HalfFloatType,depthBuffer:!0,samples:T&&!g?It.rtSamples:0});return Ue.texture.generateMipmaps=!1,Ue.texture.minFilter=e.LinearFilter,Ue.texture.magFilter=e.LinearFilter,Ue.liS=new e.Vector2(1,1),Ue.liNext=null,Z.targets.add(Ue),Ue}function Ie(T){const D=T.liNext;T.liNext=null;const le=Math.max(16,Math.round(T.width*D)),de=Math.max(16,Math.round(T.height*D));T.viewport.set(0,0,le,de),T.scissor.set(0,0,le,de),T.scissorTest=D<.999,T.liS.set(le/T.width,de/T.height)}function rt(T,D,le){le.liNext!==null&&le.liNext!==void 0&&Ie(le);const de=t.getRenderTarget(),be=t.autoClear;try{t.autoClear=!0,t.setRenderTarget(le),t.render(T,D)}finally{t.setRenderTarget(de),t.autoClear=be}}function mt(){const T=n.layers.mask;n.layers.mask=C;try{rt(o,n,qe)}finally{n.layers.mask=T}}function to(T,D){return ua(T/(2*Math.tan(e.MathUtils.degToRad(D)/2)),600)}const ko=pm.map(T=>new e.Vector3(T[0],T[1],T[2])),uo=new e.CatmullRomCurve3(ko,!1,"centripetal"),E=pm.map(T=>T[3]),V=100*(ko.length-1);uo.arcLengthDivisions=V;const ee=uo.getLengths(V),ie=Math.max(1e-6,ee[V]),ue=Xv(E,ko.map((T,D)=>ee[D*100]/ie),0),ne=new e.Vector3(...lM);let pe=1;{const T=dn(ue(xt.turn[0]));uo.getPointAt(T,bt),uo.getTangentAt(T,Ut),co.subVectors(ne,bt),pe=Ut.x*co.z-Ut.z*co.x>0?-1:1}function De(T,D){const le=Math.min(Math.max(T,E[0]),E[E.length-1]),de=dn(ue(le));uo.getPointAt(de,bt),uo.getTangentAt(de,Ut),Ut.lengthSq()>1e-8||Ut.set(.6,-.2,-.8),Ut.normalize(),co.subVectors(ne,bt).normalize();const be=(T-xt.turn[0])/(xt.turn[1]-xt.turn[0]),Ue=be<=0?0:be>=1?1:_p(be);mo.copy(Ut).multiplyScalar(1-Ue).addScaledVector(co,Ue),mo.lengthSq()>1e-8||mo.copy(co),mo.normalize().multiplyScalar(100).add(bt),n.position.copy(bt),n.up.set(0,1,0),n.lookAt(mo);const Yt=be>0&&be<1?aM(be)/1.875:0,Dt=1-Cn(xt.l0[1]-1,xt.l0[1],T);n.rotateZ(pe*Yt*It.turnRoll+Math.sin(T*.8)*.012*Dt);const fo=1+.14*(1-Vs((T-xt.l0[0])/3.4)),yt=1-Vs((T-xt.comp[0])/(xt.comp[1]-xt.comp[0])),ut=p*fo*Math.exp(-1*Math.max(0,D)*yt),bn=e.MathUtils.clamp(e.MathUtils.radToDeg(2*Math.atan(ut)),18,100);Math.abs(n.fov-bn)>1e-6&&(n.fov=bn,n.updateProjectionMatrix())}const Je=[{build:MM,yaw:-.32,pitch:.06,look:[-.22,-.04]},{build:LM,yaw:.42,pitch:.16,look:[.1,-.16]},{build:AM,yaw:-.26,pitch:-.07,look:[0,.12]}],nt=.5/p;function vt(T,D){const le=Vs(D),de=nt*Math.exp(T.pull*D),be=T.yaw*le,Ue=T.pitch*le,Yt=16*D*D*(1-D)*(1-D)*.012;bt.set(Math.sin(be)*Math.cos(Ue),Math.sin(Ue),Math.cos(be)*Math.cos(Ue)),Ut.set(T.look[0]*le,T.look[1]*le,0),T.cam.position.copy(Ut).addScaledVector(bt,de),T.cam.position.x+=Math.sin(T.ph)*Yt*de,T.cam.position.y+=Math.cos(T.ph)*Yt*de*.6,T.cam.lookAt(Ut)}function Uo(){const T=Pe;let D=It.hallCanvasH,le=D*T;le>It.hallCanvasMaxW&&(le=It.hallCanvasMaxW,D=le/T);const de=bt.subVectors(m,h);de.lengthSq()>1e-6||de.set(0,0,-1),de.normalize();const be=m.clone().addScaledVector(de,-.65),Ue=de.clone().negate(),Yt=Math.max(.5,be.distanceTo(h)),Dt=D/2/p,fo=.42,yt=new e.Vector3(0,1,0),ut=be.clone().addScaledVector(Ue,1.3).addScaledVector(yt,D/2+fo+.9),bn=Dl(e,{keyDir:[.15,.85,.5],keyCol:[.5,.44,.36],amb:[.9,.9,.9],spotPos:[ut.x,ut.y,ut.z],spotCol:[2.6,2.1,1.5],envTop:[.5,.46,.4],envBot:[.2,.18,.15]}),pi=new e.Vector2(be.y+D/2+fo,D+2*fo),I0=Ou(wt,{hw:le/2,hh:D/2,F:fo,depth:.2,tex:null,light:bn,gain:I,disY:pi}),Dn=new e.Group;Dn.name="lobby-intro-hall-painting",Dn.position.copy(be),Dn.add(I0.group);const fs=g?It.moteCountSmall:It.moteCount,Ul=new Float32Array(fs*3),Tr=new Float32Array(fs*4),i5=le/2+fo,Ju=D/2+fo;for(let a0=0;a0<fs;a0++){const s5=(ae()*2-1)*i5,X1=(ae()*2-1)*Ju;Ul[a0*3]=s5,Ul[a0*3+1]=X1,Ul[a0*3+2]=.06+ae()*.1;const r5=dn((Ju-X1)/(2*Ju));Tr[a0*4]=ae(),Tr[a0*4+1]=ae(),Tr[a0*4+2]=ae(),Tr[a0*4+3]=Math.max(0,.55*(.3+ae()*.4)+.45*r5+(ae()-.5)*.12)}const ef=Y(new e.BufferGeometry);ef.setAttribute("position",new e.BufferAttribute(Ul,3)),ef.setAttribute("aLiSeed",new e.BufferAttribute(Tr,4));const Y1={uLiTime:{value:0},uLiScale:{value:600},uLiSize:{value:.035},uLiBoxMin:{value:new e.Vector3},uLiBoxSize:{value:new e.Vector3(1,1,1)},uLiDrift:{value:new e.Vector3},uLiBurst:{value:0},uLiFadeOut:{value:1},uLiColA:{value:new e.Vector3(.9,.62,.3)},uLiColB:{value:new e.Vector3(.95,.85,.7)},uLiGainM:{value:.5}},Bl=new e.Points(ef,gn(wt,eg,tg,Y1,{transparent:!0,depthWrite:!1,blending:e.AdditiveBlending}));return Bl.frustumCulled=!1,Bl.visible=!1,Dn.add(Bl),Dn.visible=!1,N.add(Dn),N.updateMatrixWorld(!0),Dn.lookAt(h),{group:Dn,fc:I0,c:be,n:Ue,dF:Dt,Lhome:Yt,MU:Y1,motes:Bl}}function t0(T){const D=ve.dF*Math.exp(T);n.position.copy(ve.c).addScaledVector(ve.n,D),n.up.set(0,1,0),n.lookAt(m),n.fov!==d&&(n.fov=d,n.updateProjectionMatrix())}function ya(){const T=Math.max(.2,Math.log(ve.Lhome/ve.dF));te=iM([...It.layerPull,T]),ht=fm(oM,te[4]),it=[1,2,3].map(D=>ht.timeAt(te[D])),_t=it[2]}function Ra(){X={uLiA:{value:null},uLiB:{value:null},uLiS:{value:new e.Vector4(1,1,1,1)},uLiMix:{value:0},uLiVeil:{value:0},uLiVeilCol:{value:new e.Vector3(.017,.047,.087)},uLiOrigin:{value:new e.Vector2(.5,.38)},uLiZoom:{value:0},uLiGain:I,uLiTime:{value:0},uLiAspect:{value:1},uLiVig:{value:v?0:It.vignette},uLiGrain:{value:v?0:It.grain},uLiSolid:{value:v?0:1},uLiTaps:{value:9}},fe=new e.Mesh(Y(new e.PlaneGeometry(2,2)),gn(wt,Jv,mM,X,{transparent:!0,depthTest:!1,depthWrite:!1})),fe.frustumCulled=!1,fe.renderOrder=1e5,fe.layers.set(dc),N.add(fe)}function P0(){var le,de,be;let T=.5,D=.38;try{const Ue=Math.max(1,ua(innerWidth,1600)),Yt=Math.max(1,ua(innerHeight,900)),Dt=c==null?void 0:c.dataset;let fo=Number(Dt==null?void 0:Dt.inkX),yt=Number(Dt==null?void 0:Dt.inkY);if(!(fo>0&&yt>0)){const ut=(be=(de=(le=c==null?void 0:c.querySelector)==null?void 0:le.call(c,"#welcome-enter"))==null?void 0:de.getBoundingClientRect)==null?void 0:be.call(de);ut&&ut.width>0&&(fo=ut.left+ut.width/2,yt=ut.top+ut.height/2)}fo>0&&yt>0&&(T=dn(fo/Ue),D=dn(1-yt/Yt))}catch{}X==null||X.uLiOrigin.value.set(T,D)}function la(T,D=!0){var le;try{(le=c==null?void 0:c.classList)==null||le[D?"add":"remove"](T)}catch{}}function T0(){var T;if(typeof document>"u"||!document.createElement)return null;try{const D=document.createElement("div");return D.className="lobby-skip-hint",(T=D.setAttribute)==null||T.call(D,"aria-hidden","true"),D.textContent="点击或按任意键跳过",document.body.appendChild(D),D}catch{return null}}function o0(T){var D;try{T!=null&&T.remove?T.remove():(D=T==null?void 0:T.parentNode)==null||D.removeChild(T)}catch{}}function C0(){var T;if(typeof document>"u"||!document.createElement)return null;try{const D=document.createElement("div");D.className="lobby-title",(T=D.setAttribute)==null||T.call(D,"aria-hidden","true"),D.innerHTML='<svg viewBox="0 0 1000 260" preserveAspectRatio="xMidYMid meet" focusable="false"><defs><linearGradient id="li31-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9d199"/><stop offset="0.55" stop-color="#c09347"/><stop offset="1" stop-color="#85602b"/></linearGradient><linearGradient id="li31-pen" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0"><stop offset="0" stop-color="#fff"/><stop class="li31-pa" offset="0" stop-color="#fff"/><stop class="li31-pb" offset="0" stop-color="#000"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="li31-mask" maskUnits="userSpaceOnUse" x="-60" y="-60" width="1120" height="380"><rect x="-60" y="-60" width="1120" height="380" fill="url(#li31-pen)"/></mask></defs><g mask="url(#li31-mask)"><text class="lobby-title-ink" x="500" y="160" text-anchor="middle"></text><path class="lobby-title-rule" pathLength="1" d="M318 206 C 420 192, 560 224, 682 200"/></g></svg>';const le=D.querySelector("text");return le.textContent=It.title,document.body.appendChild(D),{el:D,text:le,rule:D.querySelector("path"),pa:D.querySelector(".li31-pa"),pb:D.querySelector(".li31-pb"),last:""}}catch{return null}}function ui(T){if(!H)return;const[D,le]=xt.title,de=(T-D)/(le-D);let be=0,Ue=0,Yt=0,Dt=0,fo=0;de>0&&de<1&&(Ue=Vs(de/.5),Yt=Cn(.22,.62,de),fo=Cn(.3,.62,de),Dt=Vs((de-.7)/.3),be=Cn(0,.04,de)*(1-Dt));const yt=`${be.toFixed(3)}|${Ue.toFixed(3)}|${Yt.toFixed(3)}|${Dt.toFixed(3)}`;if(yt!==H.last){H.last=yt;try{const ut=-60+Ue*1130;H.pa.setAttribute("offset",dn((ut-80)/1e3).toFixed(4)),H.pb.setAttribute("offset",dn(ut/1e3).toFixed(4)),H.text.style.strokeDashoffset=((1-Ue)*3200).toFixed(1),H.text.style.fillOpacity=(Yt*.9).toFixed(3),H.text.style.letterSpacing=`${(.06+Dt*.32).toFixed(3)}em`,H.rule.style.strokeDashoffset=(1-fo).toFixed(4);const bn=H.el.style;bn.opacity=be.toFixed(3),bn.filter=Dt>.002?`blur(${(Dt*7).toFixed(2)}px)`:"",bn.transform=`translate(-50%, calc(-50% - ${(Dt*16).toFixed(1)}px)) scale(${(1+Dt*.05).toFixed(4)})`}catch{}}}function fi(){Pe=ua(n.aspect,1.6)||1.6,je=Pe,C=n.layers.mask,Ra(),v||(O=kM(wt,{rand:ae,small:g,aspect:Pe,prof:Wt}))}function n0(T){const D=Je[T],le=D.build(wt,{A:Pe,rand:ae,small:g}),de=new e.PerspectiveCamera(d,Pe,.02,200),be={...le,cam:de,pull:It.layerPull[T],yaw:D.yaw,pitch:D.pitch,look:D.look,ph:ae()*6.28,rt:null,lastE:-1,animated:!!le.motes};vt(be,0),Ge[T]=be}function Zu(){ve=Uo(),ya()}function Gl(){$e=q(!1),qe=q(!0);for(const D of Ge)D.rt=q(!1);const T=[qe,...Ge.map(D=>D.rt)];Ge.forEach((D,le)=>{D.fc.canvasMat.uniforms.uLiTex.value=T[le].texture,D.fc.canvasMat.uniforms.uLiUvS.value=T[le].liS}),ve.fc.canvasMat.uniforms.uLiTex.value=T[3].texture,ve.fc.canvasMat.uniforms.uLiUvS.value=T[3].liS}function Vl(){if(!t||typeof t.compileAsync!="function")return null;const T=t.getRenderTarget(),D=new e.WebGLRenderTarget(4,4,{type:e.HalfFloatType}),le=[];try{t.setRenderTarget(D);for(const[fo,yt]of[[O.scene,O.cam],...Ge.map(ut=>[ut.scene,ut.cam])])le.push(t.compileAsync(fo,yt));const be=new e.PerspectiveCamera(d,Pe,.05,200);be.layers.enableAll();const Ue=N.parent;Ue&&Ue.remove(N);const Yt=ve.group.visible,Dt=ve.motes.visible;ve.group.visible=!0,ve.motes.visible=!0;try{le.push(t.compileAsync(N,be,o))}finally{ve.group.visible=Yt,ve.motes.visible=Dt,Ue&&Ue.add(N)}}catch(be){console.warn("[intro] 预编译跳过",be)}finally{try{t.setRenderTarget(T)}catch{}}const de=Promise.all(le.map(be=>Promise.resolve(be).catch(()=>{})));return Promise.race([de,new Promise(be=>setTimeout(be,6e3))]).then(()=>{try{D.dispose()}catch{}})}function S(){const T=Ps();return new Promise(D=>{const le=()=>{if(w||y){D();return}st();let de=ft.length>0;for(const be of We.values())!be.ready&&!be.failed&&(de=!0);if(!de||Ps()-T>8e3){D();return}ce(le)};le()})}function W(){O.update(2,Pe),rt(O.scene,O.cam,$e);for(const Ue of Ge)vt(Ue,.5),Ue.update(1),rt(Ue.scene,Ue.cam,Ue.rt),vt(Ue,0),Ue.lastE=-1;const T=new e.PerspectiveCamera(d,Pe,.05,400);T.layers.mask=C,T.layers.enable(dc),T.position.copy(ve.c).addScaledVector(ve.n,ve.dF*1.6),T.lookAt(ve.c),T.updateMatrixWorld();const D=!!N.parent,le=ve.group.visible,de=ve.motes.visible,be=fe.visible;try{D||o.add(N),ve.group.visible=!0,ve.motes.visible=!0,fe.visible=!1,ve.MU.uLiBurst.value=.3,rt(o,T,$e)}finally{ve.group.visible=le,ve.motes.visible=de,fe.visible=be,ve.MU.uLiBurst.value=0,D||o.remove(N)}}const Q=[4.4,7.7,10.9];function K(T){if(!qe)return;const D=a==null?void 0:a.museum,le=D==null?void 0:D.zone,de=D&&typeof D.setZone=="function",be={p:n.position.clone(),q:n.quaternion.clone(),up:n.up.clone(),fov:n.fov,mask:n.layers.mask};try{de&&le!=="outside"&&D.setZone("outside"),De(Q[T],0),n.updateMatrixWorld(),mt()}catch(Ue){console.warn("[intro] 画内预渲染跳过",Ue)}finally{if(n.position.copy(be.p),n.quaternion.copy(be.q),n.up.copy(be.up),n.fov=be.fov,n.layers.mask=be.mask,n.updateProjectionMatrix(),n.updateMatrixWorld(),de&&le!=="outside")try{D.setZone(le||"inside")}catch{}}}const ce=T=>typeof requestAnimationFrame=="function"?requestAnimationFrame(()=>T()):setTimeout(T,16),lt=T=>new Promise(D=>{const le=()=>{try{T()}finally{D()}};b||typeof requestIdleCallback!="function"?ce(le):requestIdleCallback(le,{timeout:500})}),ze={started:!1,done:!1,running:!1,idx:0,steps:[],t0:0,waitFor:null,resolve:null},pt=new Promise(T=>{ze.resolve=T});function go(){ze.done||(ze.done=!0,Ae.prepared=!(b&&!eo),Ae.prepareMs=Math.round(Ps()-ze.t0),console.info(`[intro] 开场预热完成 ${Ae.prepareMs} ms`),ze.resolve())}function So(){if(ze.running||ze.done||w||y)return;const T=be=>be.ran||b&&!eo&&be.kind!=="build";for(;ze.idx<ze.steps.length&&T(ze.steps[ze.idx]);)ze.idx++;if(ze.idx>=ze.steps.length){go();return}const D=ze.steps[ze.idx++];D.ran=!0,ze.running=!0;let le=null;try{le=D.fn()}catch(be){console.warn("[intro] 预热步骤失败",D.name,be),D.kind==="build"&&(ze.failed=be)}const de=()=>{ze.running=!1,!(w||y)&&(ze.idx>=ze.steps.length?go():b&&eo||ce(So))};le&&typeof le.then=="function"?le.then(de,de):de()}function xo({waitFor:T=null}={}){if(ze.started||w)return pt;ze.started=!0,ze.t0=Ps(),ze.waitFor=T;const D=(le,de,be="build")=>ze.steps.push({name:le,fn:de,kind:be});if(D("core",fi),!v){D("salon",()=>n0(0)),D("field",()=>n0(1)),D("night",()=>n0(2)),D("hall",Zu),D("targets",Gl),D("compile",Vl,"async"),D("textures",S,"async"),D("warm-layers",W,"warm"),D("wait-museum",()=>ze.waitFor?Promise.race([Promise.resolve(ze.waitFor).catch(()=>{}),new Promise(le=>setTimeout(le,5e3))]):null,"async");for(let le=0;le<Q.length;le++)D("warm-world-"+le,()=>lt(()=>K(le)),"warm")}return ce(So),pt}function xn(){for(const T of ze.steps)if(!(T.kind!=="build"||T.ran)){T.ran=!0;try{T.fn()}catch(D){ze.failed=D}}if(ze.failed)throw ze.failed}function xa(T){var le;vo=T,Ae.level=T,Ae.levelAt.push(+M.toFixed(2)),console.info(`[intro] 掉帧，降到第 ${T} 档（第 ${M.toFixed(1)} s）`),(le=O==null?void 0:O.setLevel)==null||le.call(O,T);const D=de=>{var Ue,Yt,Dt,fo;const be=((Dt=(Yt=(Ue=de==null?void 0:de.geometry)==null?void 0:Ue.attributes)==null?void 0:Yt.position)==null?void 0:Dt.count)||0;(fo=de==null?void 0:de.geometry)==null||fo.setDrawRange(0,T>=1?Math.round(be*.55):1/0)};for(const de of Ge)de.motes&&D(de.motes.pts);if(ve&&D(ve.motes),T>=2)for(const de of[$e,qe,...Ge.map(be=>be.rt)])de&&(de.liNext=.72)}function _a(T){!(T>0)||T>1e3||(Ae.frames++,Ae.sumMs+=T,T>Ae.maxMs&&(Ae.maxMs=T,Ae.maxAt=M,Ae.maxPhase=he(M)),T>33.4&&(Ae.over33++,Ae.slowAt.length<16&&Ae.slowAt.push(+M.toFixed(2))),T>50&&Ae.over50++,!(T>80)&&(_e+=(T-_e)*.1,_e>It.slowFrameMs?_+=T/1e3:_=Math.max(0,_-T/2e3),_>It.degradeAfter&&vo<2&&!v&&(xa(vo+1),_=0,_e=16.7)))}function Da(){const T=Ae.frames?Ae.sumMs/Ae.frames:0;return{fps:T?+(1e3/T).toFixed(1):0,avgMs:+T.toFixed(2),maxMs:+Ae.maxMs.toFixed(1),maxAt:+Ae.maxAt.toFixed(2),maxPhase:Ae.maxPhase,over33:Ae.over33,over50:Ae.over50,slowAt:Ae.slowAt.slice(),frames:Ae.frames,level:Ae.level,levelAt:Ae.levelAt.slice(),prepared:Ae.prepared,prepareMs:Ae.prepareMs,waitedMs:Ae.waitedMs,skippedAt:Ae.skippedAt,duration:x,reduced:v,handoffs:it.map(D=>+D.toFixed(2))}}function Qg(){Tt&&(on=[[.02,()=>Tt.whoosh({dur:3,f0:180,f1:2600,peak:.75,q:.9,attack:2,pan0:0,pan1:0})],[2.3,()=>Tt.whoosh({dur:1.6,f0:900,f1:3400,peak:.3,q:2.2,attack:.5,pan0:-.6,pan1:.6})],[3.95,()=>Tt.whoosh({dur:1.3,f0:1600,f1:420,peak:.55,q:.8,attack:.25,pan0:-.5,pan1:.5})],[xt.pull[0],()=>Tt.whoosh({dur:4.2,f0:2400,f1:260,peak:.42,q:.7,attack:2.2,pan0:0,pan1:0})],[it[0]-.3,()=>Tt.whoosh({dur:1.8,f0:500,f1:1900,peak:.28,q:1.4,attack:.7,pan0:.4,pan1:-.4})],[it[1]-.3,()=>Tt.whoosh({dur:1.8,f0:420,f1:1700,peak:.28,q:1.4,attack:.7,pan0:-.4,pan1:.4})],[_t-.15,()=>Tt.boom({f:49,dur:5,peak:.6,attack:.5})],[xt.title[0]+.1,()=>Tt.shimmer({dur:3.6,peak:.1})]].sort((T,D)=>T[0]-D[0]),Jt=0)}function Jg(T){for(;Jt<on.length&&T>=on[Jt][0];){try{on[Jt][1]()}catch{}Jt++}}function e5(){U=!0,fe&&(fe.visible=!1),n.layers.mask=C,ve&&(ve.group.visible=!0)}function t5(T){if(Math.abs(T-je)<1e-4)return;je=T;const D=T/Pe;for(const le of Ge)le.cam.aspect=T,le.cam.updateProjectionMatrix(),le.fc.group.scale.x=D,le.lastE=-1;ve&&(ve.fc.group.scale.x=D)}function j1(T){var fo;k++;const D=Math.max(.3,ua(t==null?void 0:t.toneMappingExposure,1));I.value=Bi.outside/D;const le=ua(n.aspect,Pe)||Pe;if(X&&(X.uLiTime.value=L,X.uLiAspect.value=le),v){n.position.copy(h),n.up.set(0,1,0),n.fov!==d&&(n.fov=d,n.updateProjectionMatrix()),n.lookAt(m),X&&(X.uLiVeil.value=dn(T/Math.max(.1,x-.1)));return}st();const de=ht?ht.pos(T):0,be=ht?ht.vel(T):0,Ue=dm(T,de,te);Jg(T),t5(le),Ue===4?(U||e5(),t0(de-te[3])):Re?ge||(t0(0),ge=!0):De(Math.min(T,xt.l0[1]),de);let Yt=!1;if(!Re&&T>=xt.l0[0]-.15){const yt=T>=xt.l0[1];(yt||Ue<=1||Ue===2&&(vo<1||(k&1)===0))&&(mt(),Yt=!0),yt&&(Re=!0)}for(let yt=0;yt<Ge.length;yt++){const ut=Ge[yt];if(Ue<yt+1){Yt=!1;continue}const bn=dn((de-te[yt])/ut.pull),pi=Ue-(yt+1),I0=bn!==ut.lastE;let Dn=I0||Yt&&pi<=2||ut.animated&&pi<=1;if(Dn&&!I0&&pi===2&&vo>=1&&k&1&&(Dn=!1),!Dn){Yt=!1;continue}I0&&(vt(ut,bn),ut.lastE=bn),ut.fc.canvasMat.uniforms.uLiLit.value=Cn(0,.4,bn),ut.update(T),ut.motes&&(ut.motes.U.uLiScale.value=to(ut.rt.height*ut.rt.liS.y,d)),rt(ut.scene,ut.cam,ut.rt),Yt=!0}if(O&&$e&&T<xt.wipe[1]+.02&&(O.update(T,le),rt(O.scene,O.cam,$e)),Ue<4&&X){let yt=null,ut=null,bn=0;Ue===-1?(yt=$e,T>=xt.wipe[0]&&qe&&(ut=qe,bn=dn((T-xt.wipe[0])/(xt.wipe[1]-xt.wipe[0])))):Ue===0?yt=qe:yt=((fo=Ge[Ue-1])==null?void 0:fo.rt)||qe,X.uLiA.value=yt?yt.texture:null,X.uLiB.value=ut?ut.texture:null,X.uLiS.value.set(yt?yt.liS.x:1,yt?yt.liS.y:1,ut?ut.liS.x:1,ut?ut.liS.y:1),X.uLiMix.value=bn,X.uLiVeil.value=T<xt.veil[1]?dn((T-xt.veil[0])/(xt.veil[1]-xt.veil[0])):-1;const pi=It.zoomBlur*(Wt.vel(T)/Math.max(Wt.vmax,1e-6))*(1-Cn(xt.wipe[0],xt.wipe[1]+.9,T)),I0=dn((de-te[2])/It.layerPull[2]),Dn=It.pullBlur*Math.max(0,be)*(Ue===3?1-Cn(.55,.97,I0):1);X.uLiZoom.value=pi+Dn;const fs=1-Cn(_t-1.4,_t-.1,T);X.uLiVig.value=It.vignette*fs,X.uLiGrain.value=It.grain*fs,X.uLiTaps.value=vo>=1?5:9}if(Ue===4&&ve){ve.fc.canvasMat.uniforms.uLiLit.value=.65*Cn(_t+.15,_t+1.6,T);const yt=T<xt.dissolve[0]?0:(T-xt.dissolve[0])/(xt.dissolve[1]-xt.dissolve[0])*1.05;ve.fc.dis.uLiDissolve.value=Math.min(yt,1.06),yt>=1.06&&(ve.fc.group.visible=!1),ve.motes.visible=T>=xt.dissolve[0]-.05,ve.MU.uLiBurst.value=Math.max(0,yt),ve.MU.uLiFadeOut.value=1-Cn(x-.8,x-.05,T),ve.MU.uLiGainM.value=.5*I.value,ve.MU.uLiScale.value=to(Se,n.fov)}ui(T),!yo&&T>=.7&&(yo=!0,la("lobby-inked"));const Dt=T>1.3&&T<x-1.4;oe!=null&&oe.classList&&Dt!==Te&&(Te=Dt,oe.classList.toggle("shown",Dt))}function o5(){R&&(n.layers.mask=C,R=!1)}let Ol=null;function K1(){Ol=null;for(const T of Z.geometries)try{T.dispose()}catch{}for(const T of Z.materials)try{T.dispose()}catch{}for(const T of Z.textures)try{T.dispose()}catch{}for(const T of Z.targets)try{T.dispose()}catch{}Z.geometries.clear(),Z.materials.clear(),Z.textures.clear(),Z.targets.clear()}function n5(){Ol===null&&(typeof requestIdleCallback=="function"?Ol=requestIdleCallback(K1,{timeout:800}):Ol=setTimeout(K1,300))}function Qu(){o0(oe),oe=null,o0(H==null?void 0:H.el),H=null;try{Tt==null||Tt.dispose()}catch{}Tt=null,on=[],o5(),N.parent&&N.parent.remove(N),N.clear(),n5(),ft.length=0,We.clear(),Ge=[],O=null,ve=null,fe=null,X=null,qe=null,$e=null}function ql(){if(!y){y=!0,A=!1,eo=!1,la("lobby-inked");try{const T=Da();console.info(`[intro] 开场统计：平均 ${T.fps} fps，最长帧 ${T.maxMs} ms（第 ${T.maxAt} s · ${T.maxPhase}），>33 ms 共 ${T.over33} 帧${T.slowAt.length?"（"+T.slowAt.join(" / ")+" s）":""}，降档 ${T.level}，预热 ${T.prepareMs??"未完成"} ms，等待 ${T.waitedMs} ms${T.skippedAt!==null?"，第 "+T.skippedAt+" s 跳过":""}`,T)}catch{}Qu(),n.position.copy(h),n.up.set(0,1,0),n.fov=d,n.updateProjectionMatrix(),n.lookAt(m),n.updateMatrixWorld(),M=x,z()}}function a5(){if(!(b||w)){b=!0,A=!0,M=0;try{ze.started||xo(),xn(),R||(C=n.layers.mask),P0(),v?n.layers.enable(dc):(la("lobby-inking"),n.layers.set(dc),oe=T0(),H=C0(),It.sound&&typeof f=="function"&&(Tt=sM({getAudio:f,gain:It.soundGain})),Qg(),eo=!ze.done,Bt=Ps()),R=!0,o.add(N),eo?X&&(I.value=Bi.outside/Math.max(.3,ua(t==null?void 0:t.toneMappingExposure,1)),X.uLiVeil.value=0,X.uLiA.value=null,X.uLiB.value=null,X.uLiMix.value=0,X.uLiZoom.value=0):j1(0)}catch(T){b=!1,A=!1,eo=!1;try{Qu()}catch{}throw la("lobby-inking",!1),T}}}return{prepare:xo,start:a5,update(T){if(!A)return;const D=Ps(),le=Math.max(0,ua(T,0));L+=Math.min(le,It.dtMax);try{t.getDrawingBufferSize(Ce),Ce.y>0&&(Se=Ce.y)}catch{}if(eo){So(),I.value=Bi.outside/Math.max(.3,ua(t==null?void 0:t.toneMappingExposure,1)),X&&(X.uLiTime.value=L,X.uLiAspect.value=ua(n.aspect,Pe)||Pe);const de=(D-Bt)/1e3;(ze.done||de>It.prepareTimeout)&&(eo=!1,Ae.waitedMs=Math.round(D-Bt),ze.done||console.warn(`[intro] 预热未完成就开始（等了 ${Ae.waitedMs} ms）`),we=0,J=1/60);return}if(we&&_a(D-we),we=D,J+=(Math.min(le,It.dtMax)-J)*It.dtSmooth,M+=J,M>=x){ql();return}try{j1(M)}catch(de){console.error("lobby intro",de),ql()}},skip(){if(!(y||w)){b||(b=!0),Ae.skippedAt=+M.toFixed(2);try{Tt==null||Tt.stop(.12)}catch{}ql()}},get active(){return A},get progress(){return b?dn(M/x):0},get duration(){return x},get prepared(){return ze.done},get stats(){return Da()},done:G,dispose(){w||(b&&!y&&ql(),Qu(),w=!0,A=!1,z())}}}function ig(e=typeof location<"u"?location.search:"",t=typeof navigator<"u"&&!!navigator.webdriver){let o;try{o=new URLSearchParams(e||"")}catch{o=new URLSearchParams("")}const n=o.get("perf")!=="0",a=s=>o.get(s)==="0",i=o.get("tier");return{adaptivePixelRatio:n&&o.get("dpr")!=="fixed"&&!t,idlePreload:n&&o.get("preload")!=="eager",chunkedBuild:n&&!a("chunk"),prewarmExplore:n&&!a("prewarm"),deviceTier:n&&!t&&i!=="0"?i==="1"?"weak":"auto":"off",audioCache:n&&!a("audiocache"),bedPrefetch:n&&!a("bedprefetch"),suspendHiddenAudio:n&&o.get("bgaudio")!=="1",lite:n&&!a("lite")}}const SM=e=>Math.round(e*100)/100;function sg(e,t=.75){const o=Number.isFinite(e)&&e>0?e:1,n=Math.min(o,Math.max(.5,t)),a=[];for(const i of[1,.85,.72,.6]){const s=SM(Math.max(n,o*i));(!a.length||s<a[a.length-1]-.04)&&a.push(s)}return a}function rg({base:e,apply:t,enabled:o=!0,floor:n=.75,window:a=1,slow:i=1/46,fast:s=1/56,downAfter:r=2,upAfter:l=10,maxFrame:u=.2,startLevel:c=0}={}){const f=sg(e,n);let h=0,m=0,d=0,p=0,v=0,g=0,x=l,b=0,A=0,y=-1/0,w=null,M=0;const L=G=>{if(G===h||G<0||G>=f.length)return!1;h=G,M++,v=g=0;try{t(f[h],h)}catch(N){console.error(N)}return!0},k=o?Math.min(f.length-1,Math.max(0,Math.floor(Number(c)||0))):0;k>0&&(L(k),M=0);const z=G=>{if(w){if(--w.wait>0)return;const{from:N,before:Z}=w;if(w=null,!(G<Z*.92)){L(N),A=b+60;return}}if(G>i){if(g=0,++v>=r&&b>=A&&h<f.length-1){b-y<20&&(x=Math.min(x*2,120));const N=h;L(h+1)&&(w={from:N,before:G,wait:2})}}else G<s?(v=0,++g>=x&&h>0&&(y=b,L(h-1))):(v=0,g=0)};return{sample(G,N=!0){if(o){if(!N||!(G>0)||G>u){m=d=p=0;return}if(b+=G,m+=G,d++,p+=G,p>=a){const Z=m/d;m=d=p=0,z(Z)}}},reset(){w=null,A=0,x=l,m=d=p=0,L(0)},get ratio(){return f[h]},get level(){return h},get info(){return{enabled:o,ratio:f[h],base:f[0],level:h,levels:f.slice(),changes:M,locked:b<A,startLevel:k}}}}function lg(e,{poll:t=250,idleTimeout:o=800}={}){return new Promise(n=>{const a=()=>{typeof requestIdleCallback=="function"?requestIdleCallback(()=>n(),{timeout:o}):setTimeout(n,0)},i=()=>{let s=!0;try{s=!!e()}catch{s=!0}s?a():setTimeout(i,t)};i()})}let Ts=null;const vm=[];function zM(){return new Promise(e=>{var t,o,n,a;try{if(typeof MessageChannel=="function"){Ts||(Ts=new MessageChannel,Ts.port1.onmessage=()=>{const i=vm.shift();i&&i()},(o=(t=Ts.port1).unref)==null||o.call(t),(a=(n=Ts.port2).unref)==null||a.call(n)),vm.push(e),Ts.port2.postMessage(0);return}}catch{}setTimeout(e,0)})}function PM(e=100){return new Promise(t=>{let o=!1;const n=()=>{o||(o=!0,t())};if(typeof document<"u"&&document.hidden||typeof requestAnimationFrame!="function"){setTimeout(n,0);return}requestAnimationFrame(n),setTimeout(n,e)})}function TM({now:e=()=>typeof performance<"u"?performance.now():Date.now(),budget:t=8,urgentBudget:o=14,busyBudget:n=3,hiddenBudget:a=40,isHidden:i=()=>typeof document<"u"&&!!document.hidden,isUrgent:s=()=>!1,isBusy:r=()=>!1,isShow:l=()=>!1,frame:u=PM,turn:c=zM,sleep:f=p=>new Promise(v=>setTimeout(v,p)),maxHold:h=2e4,holdPoll:m=120,urgentFrameEvery:d=34}={}){let p=e(),v=e();const g={calls:0,yields:0,holds:0,longest:0,mode:"start",modes:{idle:0,busy:0,show:0,urgent:0,hidden:0}},x=A=>{try{return!!A()}catch{return!1}};async function b(){g.calls++;const A=e()-p;A>g.longest&&(g.longest=A);const y=x(i),w=!y&&x(s),M=!y&&!w&&x(l),L=M||!y&&!w&&x(r);if(!(A<(y?a:w?o:L?n:t))){if(g.yields++,g.mode=y?"hidden":w?"urgent":M?"show":L?"busy":"idle",g.modes[g.mode]++,!y&&(!w||e()-v>=d)&&(await u(),v=e()),await c(),M){const z=e();for(;x(l)&&!x(i)&&!x(s)&&e()-z<h;)g.holds++,await f(m)}p=e()}}return{yieldFrame:b,begin(){p=e()},get info(){return{...g,modes:{...g.modes},longest:Math.round(g.longest)}}}}function CM({deviceMemory:e,cores:t,dpr:o=1,force:n="auto"}={}){if(n==="off")return 0;if(n==="weak")return 1;const a=Number(e),i=Number(t),s=r=>Number.isFinite(r)&&r>0;return s(a)&&a<=2||s(i)&&i<=2||s(a)&&a<=4&&s(i)&&i<=4&&o>=2?1:0}function IM({size:e=600,longFrame:t=50,keep:o=24,ignoreOver:n=1e3}={}){const a=new Float32Array(e);let i=0,s=0,r=0,l=0;const u=[];return{sample(c,f="",h=0){!(c>0)||c>n||(a[s]=c,s=(s+1)%e,i<e&&i++,r++,c>=t&&(l++,u.push({ms:Math.round(c),tag:f,at:Math.round(h*10)/10}),u.length>o&&u.shift()))},reset(){i=s=r=l=0,u.length=0},get info(){if(!i)return{frames:0,total:r,long:l,longFrames:u.slice()};const c=Array.from(a.subarray(0,i)).sort((b,A)=>b-A),f=b=>c[Math.min(i-1,Math.floor(b*(i-1)+.5))];let h=0,m=0;for(const b of c)h+=b,m+=b*b;const d=h/i,p=f(.5),v=Math.sqrt(Math.max(0,m/i-d*d));let g=0;for(const b of c)b<=p*1.5+2&&g++;const x=b=>Math.round(b*10)/10;return{frames:i,total:r,mean:x(d),fps:x(1e3/d),stdev:x(v),median:x(p),p95:x(f(.95)),p99:x(f(.99)),max:x(c[i-1]),smooth:Math.round(g/i*1e3)/1e3,long:l,longFrames:u.slice()}}}}function FM({keep:e=20}={}){var t;try{if(typeof PerformanceObserver!="function"||!((t=PerformanceObserver.supportedEntryTypes)!=null&&t.includes("longtask")))return null;const o={count:0,total:0,longest:0,last:[]},n=new PerformanceObserver(a=>{for(const i of a.getEntries())o.count++,o.total+=i.duration,o.longest=Math.max(o.longest,i.duration),o.last.push({ms:Math.round(i.duration),at:Math.round(i.startTime)}),o.last.length>e&&o.last.shift()});return n.observe({type:"longtask",buffered:!0}),{get info(){return{count:o.count,total:Math.round(o.total),longest:Math.round(o.longest),last:o.last.slice()}},disconnect:()=>n.disconnect()}}catch{return null}}const EM={arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',back:'<path d="M19 12H5m6-6-6 6 6 6"/>',diagonal:'<path d="M6 18 18 6M6 6h12v12"/>',sound:'<path d="m11 5-6 4H2v6h3l6 4zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',mute:'<path d="m11 5-6 4H2v6h3l6 4zM16 9l5 6m0-6-5 6"/>',full:'<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',piano:'<rect x="3" y="5" width="18" height="14" rx="1"/><path d="M7.5 5v8h3V5m3 0v8h3V5M9 13v6m6-6v6"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',star:'<path d="m12 2 2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v1"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',play:'<path d="m8 5 11 7-11 7z"/>',pause:'<path d="M8 5v14m8-14v14"/>',chevron:'<path d="m9 5 7 7-7 7"/>',moon:'<path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z"/>',brush:'<path d="m14 4 6 6M12.5 5.5 18.5 11.5 9 21H3v-6l9.5-9.5Z"/><path d="M6 18h3"/>',walk:'<circle cx="13.5" cy="4.2" r="1.7"/><path d="m9.6 21 2.1-6.1L9.3 12l1.1-4.3 3.7 1.3 2.4 3.1M11.7 14.9l3.1 2.1 1 4M10.4 7.7 7.2 10.1V13"/>',camera:'<path d="M4 8h3.2L9 5.5h6L16.8 8H20a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.2" r="3.6"/>',hand:'<path d="M8 12.5V6.8a1.4 1.4 0 0 1 2.8 0V11m0-5.6V4.6a1.4 1.4 0 0 1 2.8 0V11m0-4.8a1.4 1.4 0 0 1 2.8 0V12m0-3.2a1.4 1.4 0 0 1 2.8 0V15a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.8-2.4L5 15.4a1.5 1.5 0 0 1 2.3-1.9L8 14.3"/>',jump:'<path d="M12 4v11m-5-6 5-5 5 5M5 20h14"/>',keys:'<rect x="2.5" y="6" width="19" height="12" rx="1.5"/><path d="M6 10h1m3 0h1m3 0h1m3 0h1M6 14h12"/>',phonograph:'<rect x="3" y="15" width="11" height="4.5" rx=".6"/><path d="M5 15c1.2-.8 5.8-.8 7 0M11.5 13.6l1.6-3.2"/><path d="M12.4 11.6C14.6 10 16 7 16.3 3.5c1.9 1.3 3.6 3.6 4.2 6.2-2.7-.8-5.4-.2-7.6 1.7z"/><path d="M6.5 19.5v1.5m5-1.5v1.5"/>'};let Do;try{Do=cm({storage:window.localStorage})}catch{Do=cm()}const Et=e=>Do.label(e),cg=()=>["forward","left","back","right"].map(Et).join(" "),Be=(e,t="")=>`<svg class="icon ${t}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${EM[e]}</svg>`,Dp=document.querySelector("#app");Dp.innerHTML=`
  <div id="stage" role="region" aria-label="无墙美术馆三维展馆，拖动视角，点击画作欣赏"></div>
  <div class="atmosphere" aria-hidden="true"></div>
  <div id="loader" class="loader"><div class="loader-star">${Be("star")}</div><span class="eyebrow">SANS MURS · SALLE PRINCIPALE</span><h2>展厅天光渐明。</h2><div class="loading-track"><i id="loading-bar"></i></div><span id="loading-text">正在布置展厅光影</span></div>
  <header class="header">
    <button class="brand" id="brand" aria-label="返回无墙美术馆首页"><span class="brand-mark">${Be("star")}</span><span><strong>无墙美术馆</strong><small>SANS MURS · 梵高 · 莫奈</small></span></button>
    <nav class="main-nav" aria-label="主导航"><button class="nav-item active" data-nav="gallery">大展厅<span class="nav-dot"></span></button><button class="nav-item" data-nav="collection">典藏目录 <sup>13</sup></button><button class="nav-item" data-nav="world">步入画境 ${Be("diagonal")}</button></nav>
    <div class="header-tools"><span class="edition">常设展 · 1872—1894</span><button class="icon-button" id="sound-button" aria-label="静音" title="静音 / M">${Be("sound")}</button><button class="icon-button desktop-only" id="fullscreen-button" aria-label="切换全屏" title="全屏">${Be("full")}</button><button class="icon-button" id="about-button" aria-label="关于无墙美术馆">${Be("info")}</button></div>
  </header>
  <main>
    <section class="hero" id="hero">
      <div class="eyebrow hero-eyebrow"><span class="short-line"></span> SANS MURS · SALLE CENTRALE</div>
      <h1>推开画框，<br>步入<span class="gold">无墙之境。</span></h1>
      <p class="hero-english">A museum without walls, open to everyone.</p>
      <p class="hero-description">西翼悬着普罗旺斯的星夜与麦田，<br>东翼铺开诺曼底的晨雾、悬崖与潮汐。</p>
      <button class="primary-button" id="begin-button"><span>开始导览</span>${Be("arrow")}</button>
      <div class="hero-footnote"><span class="live-dot"></span> 十三件传世原作 · 十三重三维画境</div>
    </section>
    <div class="room-label" id="room-label"><span class="label-line"></span><div><small>SALLE PERMANENTE</small><span>无墙 · 常设主厅</span></div></div>
    <aside class="preview-panel" id="preview-panel" hidden></aside>
    <section class="world-title" id="world-title" hidden><span class="eyebrow">SAINT-RÉMY, FRANCE · JUNE 1889</span><h1>星月夜</h1><p>The night is alive.</p><span class="world-caption">柏树如墨焰直上，群星在旋涡里燃烧。</span></section>
    <div class="world-poem" id="world-poem" hidden><span>夜空并非黑幕，<br>而是比白昼更汹涌的深蓝。</span><small>— VINCENT VAN GOGH · 致提奥书简意译</small></div>
    <div class="world-controls" id="world-controls" hidden><button class="glass-button explore-button" id="explore-button" hidden aria-label="走进画中游玩：第一人称走进这幅画" title="走进画中游玩 / ${Et("explore")}" data-key-title="explore" data-title-prefix="走进画中游玩"><span class="explore-cta-eyebrow" aria-hidden="true">WALK INTO THE PAINTING</span>${Be("walk")}<span class="explore-cta-label"><span class="cta-desktop">按 <kbd data-key="explore">${Et("explore")}</kbd> 走进画中游玩</span><span class="cta-touch">点这里走进画中</span><span class="cta-short">走进画中</span></span></button><button class="glass-button" id="wish-button">${Be("star")}向星空许愿</button><button class="icon-button glass-icon" id="motion-button" aria-label="暂停星夜流动" title="暂停星夜流动">${Be("pause")}</button><button class="icon-button glass-icon" id="world-original" aria-label="欣赏当前原作大图" title="欣赏原作">${Be("info")}</button><button class="icon-button glass-icon" id="zen-button" aria-label="隐藏界面，纯净赏景" title="隐藏界面 / ${Et("zen")}" data-key-title="zen" data-title-prefix="隐藏界面">${Be("eye")}</button></div>
    <nav class="world-navigation" id="world-navigation" hidden aria-label="六个三维画境">${en.map(e=>`<button data-world-jump="${e.index}" title="进入${e.title}" aria-label="进入${e.title}"><span>${String(e.index+1).padStart(2,"0")}</span><i></i></button>`).join("")}</nav>
    <div class="world-details" id="world-details" hidden></div>
    <button class="back-button" id="back-button" hidden>${Be("back")}<span>返回展厅</span><kbd>ESC</kbd></button>
    <button class="zen-exit" id="zen-exit" hidden aria-label="退出沉浸模式，显示界面">按 <kbd data-key="zen">${Et("zen")}</kbd> 退出沉浸</button>
  </main>
  <footer class="gallery-footer" id="gallery-footer">
    <div class="explore-hint"><span class="mouse-outline"><i></i></span><div><span class="hint-desktop">移动鼠标，感受空间<small>按住拖动环顾 · 点击画作探索</small></span><span class="hint-touch">拖动环顾，感受空间<small>轻点画作，靠近欣赏</small></span></div></div>
    <div class="artwork-dock" aria-label="六幅作品快速导览">${en.map(e=>`<button class="artwork-thumb" data-artwork="${e.index}" aria-label="欣赏${e.title}" title="${e.title}"><img src="${e.image}" alt="${e.title}"/><span>${String(e.index+1).padStart(2,"0")}</span><i></i></button>`).join("")}<button class="artwork-thumb fantasy-thumb" data-fantasy-dock aria-label="素幅 · 观者自绘之境" title="素幅 · 观者自绘之境"><i></i><span>07</span></button><span class="dock-divider"></span><span class="dock-count">01 <i>/</i> 06</span></div>
    <div class="artwork-dock monet-dock" aria-label="莫奈厅七幅作品快速导览" style="display:none">${_n.map(e=>`<button class="artwork-thumb" data-artwork="${e.index}" aria-label="欣赏${e.title}" title="${e.title}"><img src="${e.image}" alt="${e.title}"/><span>${String(e.no).padStart(2,"0")}</span><i></i></button>`).join("")}<span class="dock-divider"></span><span class="dock-count">01 <i>/</i> 07</span></div>
    <div class="footer-invites"><button class="piano-invite phonograph-invite" id="phonograph-button" aria-label="走到钢琴旁的古典留声机，挑一张唱片"><span class="piano-icon">${Be("phonograph")}</span><span>聆听古典留声机<small>GRAMOPHONE · 唱片架</small></span>${Be("diagonal")}</button>
    <button class="piano-invite" id="piano-button" aria-label="坐下弹奏88键三角钢琴"><span class="piano-icon">${Be("piano")}</span><span>独奏三角钢琴<small>88-KEY GRAND PIANO</small></span>${Be("diagonal")}</button></div>
  </footer>
  <section class="piano-panel" id="piano-panel" hidden aria-label="88键三角钢琴演奏台">
    <div class="piano-toolbar"><div class="piano-heading"><span class="eyebrow">SALLE DE MUSIQUE · 馆内演奏台</span><h2>大厅中央，八十八键静候。</h2></div><div class="piano-actions"><span class="current-note" id="current-note">A0 — C8</span><button class="small-button" id="music-button" aria-label="离开钢琴，去旁边的留声机挑一张唱片">${Be("phonograph")}去留声机</button><button class="small-button" id="demo-button">${Be("play")}夜曲即兴</button><button class="small-button" id="sustain-button" aria-pressed="false">延音 <kbd>SPACE</kbd></button><button class="icon-button" id="close-piano" aria-label="退出钢琴演奏">${Be("close")}</button></div></div>
    <div class="keyboard-scroll" id="keyboard-scroll"><div class="keyboard" id="keyboard" role="group" tabindex="0" aria-label="88键钢琴：A到K演奏，Z和X切换八度，空格延音">${NM()}</div></div>
    <div class="piano-help"><span>完整 88 键 <i>·</i> A0 — C8 <i>·</i> 点击或触碰琴键演奏</span><span><kbd>A</kbd> — <kbd>K</kbd> 白键 <i>·</i> <kbd>W E T Y U</kbd> 黑键 <i>·</i> <kbd>Z / X</kbd> 切换八度 <b id="octave-label">C4</b></span></div>
  </section>
  <div class="transition-caption" id="transition-caption" aria-hidden="true"><span class="eyebrow">SANS MURS · ENTRÉE</span><h2>步入圣雷米的星夜。</h2><span>SAINT-RÉMY · 1889</span></div>
  <div class="arrival-hud" id="arrival-hud" hidden><span class="eyebrow">THE WORLD AWAKENS</span><h2 id="arrival-name"></h2><div class="arrival-track"><i id="arrival-progress"></i></div><button id="skip-arrival">跳过入场 ${Be("arrow")}</button></div>
  <div class="cinema-bars" aria-hidden="true"></div>
  <div class="scene-preparing" id="scene-preparing" hidden><div class="preparing-image" id="preparing-image"></div><div class="preparing-veil"></div><div class="preparing-copy"><span class="eyebrow">PRÉPARATION DE LA SCÈNE</span><h2 id="preparing-title"></h2><p>正在构筑画境的笔触、水波与天光。</p><i></i></div></div>
  <div class="director-control" id="director-control" hidden><button id="director-toggle" aria-pressed="true">${Be("eye")}电影跟拍 · 开</button><button id="director-return" hidden>回到全景 ${Be("back")}</button></div>
  <div class="explore-ui" id="explore-ui" hidden><div class="explore-hint" id="explore-hint" role="status"><span class="eyebrow">WALKING INTO THE PAINTING</span><h3 id="explore-title"></h3><p class="explore-keys-desktop"><kbd data-key-group="move">${cg()}</kbd> 行走 <i>/</i> <kbd data-key="run">${Et("run")}</kbd> 奔跑 <i>/</i> <kbd data-key="jump">${Et("jump")}</kbd> 跳 <i>/</i> <kbd data-key="interact">${Et("interact")}</kbd> 交互 <i>/</i> <kbd data-key="photo">${Et("photo")}</kbd> 相机 <i>/</i> 双击 <kbd data-key="jump">${Et("jump")}</kbd> 飞行<br>锁定鼠标后移动即可环顾（未锁定时点击画面，或按住拖动） <i>/</i> <kbd data-key="explore">${Et("explore")}</kbd> 或 <kbd>Esc</kbd> 回到画框 <i>/</i> <kbd data-key="keymap">${Et("keymap")}</kbd> 改键</p><p class="explore-keys-touch">左侧拖动行走 <i>/</i> 右侧拖动环顾 <i>/</i> 推到底奔跑<br>右下角：跳、飞、交互、相机</p></div><span class="explore-reticle" aria-hidden="true"></span><div class="explore-prompt" id="explore-prompt" hidden aria-live="polite"><kbd data-key="interact">${Et("interact")}</kbd><i>·</i><span id="explore-prompt-label"></span></div><div class="explore-ride-hint" id="explore-ride-hint" hidden role="status"></div><div class="explore-fly-hint" id="explore-fly-hint" hidden role="status"></div><div class="explore-fade" id="explore-fade" aria-hidden="true"></div><div class="explore-stick" id="explore-stick" aria-hidden="true"><i></i></div><div class="explore-pad" id="explore-pad"><button class="explore-pad-button" id="explore-photo" aria-label="拿出或收起照相机">${Be("camera")}</button><button class="explore-pad-button explore-act" id="explore-act" aria-label="交互" disabled>${Be("hand")}<span id="explore-act-label"></span></button><button class="explore-pad-button explore-fly" id="explore-fly" aria-label="起飞 / 落地">飞</button><button class="explore-pad-button explore-down" id="explore-down" aria-label="下降">${Be("jump","icon-down")}</button><button class="explore-pad-button explore-jump" id="explore-jump" aria-label="跳跃；飞行时按住上升">${Be("jump")}</button></div><button class="explore-exit" id="explore-exit" aria-label="结束漫步，回到画框视角">${Be("back")}<span>回到画框</span><kbd data-key="explore">${Et("explore")}</kbd></button></div>
  <div id="world-hotspots" hidden></div>
  <aside class="discovery-panel" id="discovery-panel" hidden><div class="discovery-heading"><span>画中细景</span><small id="discovery-count">00 / 03</small></div><div id="world-actions"></div><p>轻触光点，或择一景细观。</p></aside>
  <aside class="global-player" id="global-player" hidden aria-label="留声机正在播放"><button id="global-music-open" aria-label="打开留声机唱片架"><span class="music-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span><small id="global-music-status">正在演奏</small><strong id="global-music-title"></strong></span></button><button id="global-music-pause" aria-label="暂停当前曲目">${Be("pause")}</button><button id="global-music-stop" aria-label="取消当前演奏">${Be("close")}</button><div class="global-music-track"><i id="global-music-progress"></i></div><span class="global-music-note" aria-hidden="true">♪</span></aside>
  <div id="hover-label" class="hover-label" hidden></div>
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <dialog id="collection-dialog" class="collection-dialog"><div class="dialog-header"><div><span class="eyebrow">CATALOGUE PERMANENT</span><h2>馆藏目录<span>1872 — 1894</span></h2></div><button class="icon-button" data-close-dialog aria-label="关闭作品典藏">${Be("close")}</button></div><div class="collection-grid">${[["VINCENT VAN GOGH · 梵高","1888 — 1890",en],["CLAUDE MONET · 莫奈","1872 — 1894",_n]].map(([e,t,o])=>`<h3 class="collection-group"><span>${e}</span><small>${o.length} 幅 · ${t}</small></h3>${o.map((n,a)=>`<button class="collection-card" data-collection="${n.index}"><div class="collection-image"><img src="${n.image}" alt="${n.title}" loading="lazy"/>${n.immersive?'<span class="immersive-badge">三维画境</span>':""}</div><div class="collection-meta"><span>${String(a+1).padStart(2,"0")}</span><div><h3>${n.title}</h3><p>${n.english}</p></div><span>${n.year}</span></div></button>`).join("")}`).join("")}</div><p class="dialog-note">西翼收录梵高自阿尔至欧韦的六幅夜色与原野；东翼收录莫奈自勒阿弗尔至吉维尼的七幅晨岚与水光。点击任意画作，即刻前往展墙前细览。</p></dialog>
  <dialog id="music-dialog" class="music-dialog"><button class="icon-button music-dialog-close" data-close-dialog aria-label="关闭留声机唱片架">${Be("close")}</button><div id="music-library-host"></div></dialog>
  <dialog id="piano-suggest-dialog" class="piano-suggest-dialog" aria-labelledby="piano-suggest-title"><span class="piano-suggest-icon">${Be("phonograph")}</span><span class="eyebrow">SALLE DE MUSIQUE</span><h2 id="piano-suggest-title">配一曲钢琴，再入画境。</h2><p>大厅留声机备有十首古典与原创钢琴乐谱，已为你随机拣出一首：</p><div class="music-lottery" id="music-lottery"><div class="music-lottery-reel"><span class="music-lottery-title" id="music-lottery-title" aria-live="polite">vangogh · 星月夜</span></div><div class="music-lottery-meta"><span id="music-lottery-count">DRAWING</span><button class="music-lottery-again" id="music-lottery-again" type="button">再抽一次</button></div></div><div class="piano-suggest-actions"><button class="primary-button" id="piano-suggest-yes" autofocus><span>播放此曲</span>${Be("play")}</button><button class="small-button" id="piano-suggest-no">暂不播放</button></div></dialog>
  <dialog id="piano-confirm-dialog" class="piano-suggest-dialog piano-confirm-dialog" aria-labelledby="piano-confirm-title"><span class="piano-suggest-icon">${Be("play")}</span><span class="eyebrow">TONIGHT'S PIECE</span><h2 id="piano-confirm-title">就从这一首开始？</h2><p>留声机准备为您播放 <span id="piano-confirm-track">圣雷米星夜曲 · Nocturne de Saint-Rémy</span>，可以吗？<br>或者您也可以在唱片架上挑自己喜欢的。</p><div class="piano-suggest-actions"><button class="primary-button" id="piano-confirm-yes"><span>好的，就它了</span>${Be("play")}</button><button class="small-button" id="piano-confirm-no">我自己挑</button></div></dialog>
  <dialog id="zen-tip-dialog" class="piano-suggest-dialog zen-tip-dialog" aria-labelledby="zen-tip-title"><span class="zen-tip-key" aria-hidden="true" data-key="zen">${Et("zen")}</span><span class="eyebrow">MODE CONTEMPLATIF</span><h2 id="zen-tip-title">敛去界面，唯余画幅。</h2><p id="zen-tip-text">按下 <kbd data-key="zen">${Et("zen")}</kbd> 键，即可隐藏所有界面，进入沉浸模式。<br>再按一次 <kbd data-key="zen">${Et("zen")}</kbd>，或按 <kbd>Esc</kbd>，界面便会回来。</p><div class="piano-suggest-actions"><button class="primary-button" id="zen-tip-try"><span>现在试试</span>${Be("eye")}</button><button class="small-button" id="zen-tip-ok">知道了</button></div></dialog>
  <dialog id="detail-dialog" class="detail-dialog"><button class="icon-button detail-close" data-close-dialog aria-label="关闭原作大图">${Be("close")}</button><div id="detail-content"></div></dialog>
  <dialog id="about-dialog" class="about-dialog"><button class="icon-button detail-close" data-close-dialog aria-label="关闭关于">${Be("close")}</button><span class="about-star">${Be("star")}</span><span class="eyebrow">MUSÉE SANS MURS</span><h2>没有高墙，<br>画境向所有人敞开。</h2><p>无墙美术馆（Musée Sans Murs）得名于“消去物理展墙”的理念——不必远赴巴黎、伦敦或阿姆斯特丹，任何人推门而入，便能站在十九世纪末的光影现场。西翼陈列文森特·梵高在普罗旺斯与欧韦的六件厚涂夜曲与原野；东翼陈列克劳德·莫奈自勒阿弗尔港至吉维尼冰河的七件外光写生。</p><p>十三件公有领域原作皆延伸为可身临其境的实时三维画境，建筑、笔触、大气与八十八键三角钢琴音色皆由程序即时演算生成。主厅西翼另设留白展墙《素幅》：每一位观者皆可亲手落笔，将二维色彩与笔势化作一座只属于自己的三维风景。</p><div class="about-controls"><span>拖动视角 · 点击画作靠近 · 再次点击进入</span><span><kbd>P</kbd> 钢琴 <kbd>M</kbd> 静音 <kbd data-key="zen">${Et("zen")}</kbd> 隐藏界面 <kbd data-key="explore">${Et("explore")}</kbd> 漫步画中 <kbd data-key="keymap">${Et("keymap")}</kbd> 按键 <kbd>ESC</kbd> 返回</span><button class="small-button about-keymap" id="about-keymap">${Be("keys")}按键映射</button></div><small>公有领域原作 · 原创声景与古典 MIDI 实时合成演奏 · 纯前端零后端依赖<br>建议佩戴耳机，以桌面横屏体验这场夜间漫游。</small><details class="about-credits"><summary>声音与版权</summary><div>馆内十三幅西方绘画原作均属于公有领域（Public Domain）。<br>留声机唱片架内置曲目为公有领域古典钢琴名作（巴赫、贝多芬、肖邦、萨蒂）与无墙美术馆原创印象派乐谱，以标准 MIDI 驱动馆内 88 键三维三角钢琴实时合成演奏；观众自行导入的本地 MIDI/音频仅在浏览器端私享播放，不上传服务器。<br>全部十四重画境环境音由程序化声学合成（DSP）原创生成，无任何第三方受版权保护的录音素材，完整清单见 ambience/CREDITS.md。</div></details></dialog>
  <dialog id="keymap-dialog" class="keymap-dialog" aria-labelledby="keymap-title"><button class="icon-button detail-close" data-close-dialog aria-label="关闭按键映射">${Be("close")}</button><span class="eyebrow">YOUR HANDS, YOUR KEYS</span><h2 id="keymap-title">按键映射</h2><p class="keymap-note">点一下右边的按键，再按下新的键。新键已被别的操作占用时，两者互换。<br><kbd>Esc</kbd> <kbd>P</kbd> <kbd>M</kbd> 与方向键固定不变；钢琴演奏时字母键都是琴键。</p><div class="keymap-list" id="keymap-list"></div><div class="keymap-footer"><span class="keymap-status" id="keymap-status" role="status"></span><button class="small-button" id="keymap-reset">恢复默认</button></div></dialog>
  <div id="error-panel" class="error-panel" hidden><h2>画境载入受阻。</h2><p id="error-message"></p><button class="primary-button" id="reload-button">重新载入 ${Be("arrow")}</button><button class="small-button" id="fallback-collection">浏览原作典藏</button></div>
  <div id="frame-error" class="frame-error" hidden role="alert"><p>画面遇到了一点问题，已暂停播放。</p><div><button class="small-button" id="frame-error-home">回到大厅</button><button class="primary-button" id="frame-error-reload">重新载入</button></div></div>
`;function NM(){let e=0;return c2.map(t=>{const o=l2(t),n=o?(e-.32)/52*100:e/52*100;return o||e++,`<button class="piano-key ${o?"black-key":"white-key"}" data-midi="${t}" style="left:${n}%;width:${(o?.64:1)/52*100}%" aria-label="琴键 ${Oc(t)}" tabindex="-1">${t%12===0||t===21?`<span>${Oc(t)}</span>`:""}</button>`}).join("")}const P=e=>document.querySelector(e),$n=e=>[...document.querySelectorAll(e)],He=new yb({ambienceCacheBytes:ig().audioCache?64*1024*1024:96*1024*1024});let B="welcome",fl,Vo,Yn=null,Ma=1,Ua={state:"idle"};const Wp=new Set,Xf=new Map;let Gp=[],Ne=0,ke,no,re,Ro,x0,Qo,Fo,ye,Ee,gr,yr=null,mu=-1,Rn=!1;const qo=new Map,ma=new Map,ug=new Map;let si,_o=null,zl=null,Si=!0,vu=0;const Sc=[],yn=ig();let aa=null,qu=0;const Zf=new F,Qf=new F,nr=()=>new Promise(e=>{let t=!1;const o=()=>{t||(t=!0,e())};if(document.hidden){setTimeout(o,0);return}requestAnimationFrame(()=>requestAnimationFrame(o)),setTimeout(o,400)}),gu=new Set;let gm=Promise.resolve(),ts=null;const yu=new Map,ar=new WeakMap,xr=new Map,Vp=IM();let hc=null,fg=0,ym=0,ir=null,pl=!1,Uu=0,Co=null,Xn=null,pg=1.12;const dl=new Ln,ta=new Ln;let fn=0,ea=!matchMedia("(prefers-reduced-motion: reduce)").matches,Ba=!1,Mo={yaw:0,pitch:0},Xo=null,mc=!1,l0=null,xm,Cs=4;const tl=new Map,Ka=new Map,ei=new Map;let hl=[],Op=!1,Lt=null,Jf=!1;const k0=Pa.home.fov,jo=new F(...Pa.home.target),ga=new F(...Pa.home.position),Qa=new F(...Pa.home.target),dg=new Yi().setRGB(m0.color[0],m0.color[1],m0.color[2]),ep=[.22,.7,1.05],bm=new R5,wm=new Ln,gt=matchMedia("(prefers-reduced-motion: reduce)").matches,Sr=()=>{try{return matchMedia("(pointer: coarse)").matches}catch{return!1}},Zt=e=>e===Jo,Fa=e=>!!oi[e],Qt=e=>Zt(e)?tn:en[e]||oi[e],br=e=>Zt(e)?m3:o3[Qt(e).id]||i3[Qt(e).id],C1=e=>Zt(e)?v2:f2(e)||u2[0],$M=e=>Zt(e)?m2.duration:(U4(e)||Ev[0]).duration,RM=e=>Fa(e)?_n:en,Os=e=>String(e).padStart(2,"0"),_M=e=>new F(0,0,1).applyAxisAngle(new F(0,1,0),e.rotation);function DM(e){const t=_M(e),o=new F(1,0,0).applyAxisAngle(new F(0,1,0),e.rotation),n=new F(...e.position),a=innerWidth<760,i=a?0:Math.min(e.width*.39,1.8),s=n.clone().addScaledVector(o,-i);a&&(s.y-=.6);const r=a?e.width/(re.aspect*.85)+1.8:e.width*1.25+2.1;return{position:s.clone().addScaledVector(t,r),target:s}}function Bu(e,t,o=1.6){return Vc([e,o,t])==="outside"?"outside":e>=No.x0&&e<=No.x1&&t>=No.z0&&t<=No.z1?e<-1.5?"vangogh":e>1.5?"monet":"center":"entrance"}const zr=()=>re?Bu(re.position.x,re.position.z,re.position.y):"center",hg=e=>Qt(e).title;function xu(e,t,o,n,a,i){Zt(n)?m2.camera(e,t,o,a,i):j4(e,t,o,n,a,i)}function WM(){var t;const e=qo.get(tn.id);if(e){no==null||no.remove(e.group),Ee===e&&(Ee=null);try{(t=e.dispose)==null||t.call(e)}catch(o){console.error(o)}qo.delete(tn.id)}ma.delete(tn.id),mu=-1}function Ht(e){P("#toast").textContent=e,P("#toast").classList.add("visible"),clearTimeout(xm),xm=setTimeout(()=>P("#toast").classList.remove("visible"),Math.min(7e3,Math.max(3200,2200+String(e).length*70)))}function GM(e){Wp.clear(),e.forEach(t=>Wp.add(t))}const tp=new Map;function mg(e){let t=tp.get(e);return(!t||!t.isConnected)&&(t=document.querySelector(`[data-midi="${e}"]`),t?tp.set(e,t):tp.delete(e)),t||null}const Sn={};function Mm(e,t){const o=t==null?"":String(t);e&&e.textContent!==o&&(e.textContent=o)}const vg=3e3;let gg=-1e9,Lm;function yg(e=Ua){return e.state==="ended"&&performance.now()-gg<vg}function xg(e){var l;const t=Ua.state!==e.state,o=Ua.title!==e.title;e.state==="ended"&&Ua.state!=="ended"&&(gg=performance.now(),clearTimeout(Lm),Lm=setTimeout(()=>{Ua.state==="ended"&&xg({...Ua})},vg+50)),Ua=e,(l=ye==null?void 0:ye.phonograph)==null||l.setPlaying(e.state==="playing",e.duration>0?e.position/e.duration:null);const n=["playing","paused","starting"].includes(e.state)||yg(e),a=Sn.player||(Sn.player=P("#global-player")),i=a.hidden;i!==!n&&(a.hidden=!n),a.classList.contains("is-playing")!==(e.state==="playing")&&a.classList.toggle("is-playing",e.state==="playing"),Mm(Sn.title||(Sn.title=P("#global-music-title")),e.title),Mm(Sn.status||(Sn.status=P("#global-music-status")),e.state==="playing"?"留声机 · 正在播放":e.state==="starting"?"留声机 · 准备播放":"唱片已暂停");const s=Sn.pause||(Sn.pause=P("#global-music-pause")),r=e.state==="playing"?"pause":"play";s._icon!==r&&(s._icon=r,s.innerHTML=Be(r),s.setAttribute("aria-label",e.state==="playing"?"暂停当前曲目":"继续当前曲目")),Zg(Sn.progress||(Sn.progress=P("#global-music-progress")),e.duration?e.position/e.duration:0),n&&i?Ha(4e3):n&&o&&e.title?Ha(2500):n&&t&&Ha(4e3),(t||e.state==="ended"&&!n)&&wr(),t&&document.hidden&&bg()}let sr="",zc=null;function bg(){if(!(!yn.suspendHiddenAudio||!He.context||typeof He.setBackground!="function"))try{He.setBackground(document.hidden&&!wg())}catch(e){console.error(e)}}function VM(e){clearTimeout(ym),!(!yn.bedPrefetch||typeof He.preloadAmbience!="function")&&(ym=setTimeout(()=>{B==="preview"&&Qt(Ne).id===e&&He.preloadAmbience(e)},gt?300:1200))}function wg(){return["playing","starting"].includes(Ua.state)||yg()||!!(Lt!=null&&Lt.playing)}function wr(){if(!He.context){sr="",zc=null;return}const e=typeof He.setAmbienceDuck=="function",t=["world","arriving"].includes(B)||B==="entering"&&pl,o=Array.isArray(He.ambienceIds)?He.ambienceIds:null,n=e&&(o==null?void 0:o.includes("gallery"))&&["gallery","preview","piano"].includes(B)&&!(Le!=null&&Le.active),a=wg();let i="off";if(t?i=e?`w:${Qt(Ne).id}`:`w:${Qt(Ne).id}:${a?"quiet":"on"}`:n&&(i="w:gallery"),i!==sr){sr=i;try{e?i==="off"?He.setAmbience(!1):i==="w:gallery"?He.setAmbience(!0,null,"gallery"):He.setAmbience(!0,br(Ne).chord,Qt(Ne).id):(He.setAmbience(!1),t&&!a&&He.setAmbience(!0,br(Ne).chord))}catch(s){console.error(s)}}if(e&&zc!==a){zc=a;try{He.setAmbienceDuck(a)}catch(s){console.error(s)}}}let Am,qp=!1;function Ha(e=4e3){const t=P("#global-player");t.classList.remove("collapsed"),clearTimeout(Am),Am=setTimeout(()=>{if(qp||t.contains(document.activeElement)){Ha(e);return}t.classList.add("collapsed")},e)}function OM(){const e=P("#global-player");e.addEventListener("pointerenter",()=>{qp=!0,Ha(4e3)}),e.addEventListener("pointerleave",()=>{qp=!1,Ha(4e3)}),e.addEventListener("focusin",()=>Ha(4e3)),e.addEventListener("focusout",()=>Ha(4e3)),e.addEventListener("click",t=>{if(!e.classList.contains("collapsed")){Ha(4e3);return}t.preventDefault(),t.stopPropagation(),Ha(4e3)},!0)}let Zn=null;async function bu(){for(;Jf;)await new Promise(e=>setTimeout(e,50));if(!Lt){Jf=!0;try{Zn=await hn(()=>import("./music-library-Ob8ayhqR.js"),__vite__mapDeps([14,15])),Lt=Zn.mountMusicLibrary(P("#music-library-host"),{noteOn:(e,t)=>Cl(e,"library",t),noteOff:e=>as(e,"library"),onMessage:Ht,ensureAudio:async()=>(Pu(),He.init()),getAudioContext:()=>He.context,onAudioKeys:GM,onPlaybackChange:xg}),Lt.setMuted(He.muted)}catch(e){console.error(e),Ht("曲库未能载入，请检查本地服务后重试。")}finally{Jf=!1}}return Lt&&!P("#music-dialog").open&&P("#music-dialog").showModal(),Lt}let Up=null;function qM(){const e=ye==null?void 0:ye.phonographView;return e?{id:"phonograph",position:new F(...e.position),target:new F(...e.target),fov:e.fov}:null}async function Pl({library:e=!0}={}){if(!ye||["entering","welcome"].includes(B)||Le!=null&&Le.active)return null;const t=qM();if(!t)return e?bu():null;(B==="world"||B==="arriving")&&Wl(),j&&Pr(),clearTimeout(si),is(),oa(!1),Up=ri,ri=null,Mo={yaw:0,pitch:0},B!=="gallery"&&(Ne=0,P(".dock-count").innerHTML="01 <i>/</i> 06",e0("gallery"),$n(".artwork-thumb").forEach(a=>a.classList.remove("selected")));const n=zr()==="outside";At=t,n?Ku(t.position,t.target,t.fov,()=>(At==null?void 0:At.id)==="phonograph"):z0(t.position,t.target,1.9,t.fov);try{await He.init()||Ht("此浏览器不支持 Web Audio，建议使用最新版 Chrome 或 Edge。")}catch{}return e?bu():null}function UM(){if(B!=="gallery"||(At==null?void 0:At.id)!=="phonograph"||j||document.querySelector("dialog[open]"))return;At=null;const e=Up;Up=null,!(e&&lr(e))&&z0(ga,Qa,1.8,k0)}let km=!1;const op=e=>new Promise(t=>setTimeout(t,e));function BM(e){const t=(Zn==null?void 0:Zn.DEFAULT_TRACK_ID)??"nocturne-saint-remy";if(typeof(e==null?void 0:e.indexOfTrack)=="function"){const o=e.indexOfTrack(t);return{index:Number.isInteger(o)&&o>=0?o:0,seconds:0}}return{index:0,seconds:90}}function HM(e,t){if(t&&typeof(e==null?void 0:e.indexOfTrack)=="function"){const o=e.indexOfTrack(t.id);if(Number.isInteger(o)&&o>=0)return{index:o,seconds:0}}return BM(e)}const jM=600,Bp=new WeakMap;function KM(e){let t=Bp.get(e);if(t)return t;t={until:0,armed:!1,onEscape:null,timer:0},Bp.set(e,t),e.dataset.protected="1";const o=()=>performance.now()<t.until;return e.addEventListener("pointerdown",n=>{t.armed=!o(),t.armed||n.preventDefault()},!0),e.addEventListener("keydown",n=>{if(!(n.code==="Escape"||n.code==="Tab")){if(o()||n.repeat){n.preventDefault(),n.stopPropagation(),t.armed=!1;return}["Enter","NumpadEnter","Space"].includes(n.code)&&(t.armed=!0)}},!0),e.addEventListener("click",n=>{var s,r;const a=t.armed&&!o();t.armed=!1;const i=(r=(s=n.target)==null?void 0:s.closest)==null?void 0:r.call(s,"button");!i||!e.contains(i)||a||(n.preventDefault(),n.stopImmediatePropagation())},!0),e.addEventListener("cancel",n=>{var a;n.preventDefault(),o()||(a=t.onEscape)==null||a.call(t)}),t}function I1(e,{onEscape:t=null,guard:o=jM}={}){const n=KM(e);return n.onEscape=t,n.armed=!1,n.until=performance.now()+o,Xo=null,e.classList.add("dialog-guarding"),clearTimeout(n.timer),n.timer=setTimeout(()=>e.classList.remove("dialog-guarding"),o),e.showModal(),n}let zi=null,wu=0,Mg=0;async function YM(){try{Zn||(Zn=await hn(()=>import("./music-library-Ob8ayhqR.js"),__vite__mapDeps([14,15])))}catch(t){console.error(t)}return(Array.isArray(Zn==null?void 0:Zn.MUSIC_TRACKS)?Zn.MUSIC_TRACKS:[]).filter(t=>t&&t.id&&t.title).map(t=>({id:t.id,title:String(t.title)}))}function XM(e,t=null){return new Promise(o=>{const n=P("#music-lottery"),a=P("#music-lottery-title"),i=P("#music-lottery-count");clearTimeout(wu);const s=e.length>1&&t?e.filter(d=>d.id!==t):e,r=s[Math.floor(Math.random()*s.length)],l=e.indexOf(r);Mg++;const u=()=>{a.textContent=r.title,a.classList.remove("tick","tock"),n.classList.remove("rolling"),n.classList.add("landed"),i.textContent=`No. ${String(l+1).padStart(2,"0")} / ${String(e.length).padStart(2,"0")}`,o(r)};if(n.classList.remove("landed"),gt||e.length<2){u();return}n.classList.add("rolling"),i.textContent="DRAWING";const c=1100+Math.random()*600,f=performance.now();let h=Math.floor(Math.random()*e.length);const m=()=>{const d=(performance.now()-f)/c;if(d>=1){u();return}h=(h+1)%e.length;const p=45+250*d*d*d;a.textContent=e[h].title,a.style.setProperty("--tick",`${Math.round(Math.min(p,240))}ms`);const v=a.classList.contains("tick")?"tock":"tick";a.classList.remove("tick","tock"),a.classList.add(v),wu=setTimeout(m,p)};m()})}async function ZM(){if(km)return;km=!0;const e=P("#piano-suggest-dialog");if(!e){vc(600);return}const t=await YM(),o=P("#piano-suggest-yes"),n=P("#piano-suggest-no"),a=P("#music-lottery-again");P("#music-lottery").hidden=t.length===0;let i=!1,s=null;const r=()=>{i||(i=!0,clearTimeout(wu),e.open&&e.close(),vc(700))};e.addEventListener("close",()=>{i||r()},{once:!0});const l=async()=>{!t.length||i||(o.disabled=!0,a.disabled=!0,s=await XM(t,s==null?void 0:s.id),zi=s,!i&&(o.disabled=!1,a.disabled=t.length<2,(document.activeElement===a||document.activeElement===document.body)&&o.focus({preventScroll:!0})))};a.onclick=()=>{o.disabled||l()},n.onclick=r,o.onclick=async()=>{var f,h,m;if(i||o.disabled)return;i=!0,clearTimeout(wu),e.close();let u=!1;const c=P("#music-dialog");c.dataset.lockBackdrop="1";try{await Pl({library:!1}),await op(2100);const d=await bu();if(!d)return;const{index:p,seconds:v}=HM(d,s);if((f=d.selectTrack)==null||f.call(d,p),await op(900),!await QM((s==null?void 0:s.title)||((h=d.titleAt)==null?void 0:h.call(d,p))||"")){u=!0;return}await d.playAt(p,v),(m=d.fadeIn)==null||m.call(d,3),await op(1800),c.open&&c.close()}catch(d){console.error(d)}finally{delete c.dataset.lockBackdrop,u?vc(900,{patient:!0}):vc(2300)}},I1(e,{onEscape:r}),l()}function QM(e=""){const t=P("#piano-confirm-dialog");if(!t)return Promise.resolve(!0);const o=P("#piano-confirm-track");return o&&e&&(o.textContent=e),new Promise(n=>{let a=!1;const i=s=>{a||(a=!0,t.open&&t.close(),n(s))};t.addEventListener("close",()=>i(!1),{once:!0}),P("#piano-confirm-yes").onclick=()=>i(!0),P("#piano-confirm-no").onclick=()=>i(!1);try{I1(t,{onEscape:()=>i(!1)})}catch{a=!0,n(!0)}})}let Mu=!1,np;function vc(e=0,{patient:t=!1}={}){if(Mu)return;clearTimeout(np);let o=0;const n=()=>{if(Mu)return;if(!(B==="gallery"&&!Ba&&!Rn&&!Co&&!(Le!=null&&Le.active)&&!document.querySelector("dialog[open]"))){(t||++o<600)&&(np=setTimeout(n,500));return}JM()};np=setTimeout(n,e)}function JM(){const e=P("#zen-tip-dialog");if(Mu||!e||e.open)return;Mu=!0;const t=()=>{e.open&&e.close()};P("#zen-tip-ok").onclick=t,P("#zen-tip-try").onclick=()=>{t(),oa(!0)},Sr()&&(P("#zen-tip-text").textContent="轻点眼睛按钮，即可隐藏所有界面；双击画面，或轻点底部淡淡的提示，界面便会回来。"),I1(e,{onEscape:t})}function e8(){const e=Qt(Ne).id;Xf.has(e)||Xf.set(e,new Set);const t=Xf.get(e);P("#world-actions").replaceChildren(),P("#world-hotspots").replaceChildren(),Gp=(Ee.actions||[]).map((o,n)=>{const a=document.createElement("button");a.dataset.action=o.id;const i=document.createElement("span");i.textContent=String(n+1).padStart(2,"0");const s=document.createElement("span");s.textContent=o.label,a.append(i,s);const r=document.createElement("button");r.className="world-hotspot",r.dataset.hotspot=o.id,r.setAttribute("aria-label",o.label),r.title=o.label,r.textContent=String(n+1).padStart(2,"0");const l=()=>{if(B!=="world")return;if(!ea){Ht("画境已暂停，继续流动后即可触发奇遇。");return}clearTimeout(zl);const u=o.run();N1(o),Uu++,t.add(o.id),a.classList.add("discovered"),r.classList.add("discovered"),P("#discovery-count").textContent=`${String(t.size).padStart(2,"0")} / ${String(Ee.actions.length).padStart(2,"0")}`,Ht(u||o.label)};return a.onclick=r.onclick=l,a.classList.toggle("discovered",t.has(o.id)),r.classList.toggle("discovered",t.has(o.id)),P("#world-actions").append(a),P("#world-hotspots").append(r),{element:r,point:new F(...o.position)}}),P("#discovery-count").textContent=`${String(t.size).padStart(2,"0")} / ${String(Gp.length).padStart(2,"0")}`}const jr=new F;function t8(){if(!(B!=="world"||Ba))for(const{element:e,point:t}of Gp){jr.copy(t).project(re);const o=(jr.x+1)*innerWidth/2,n=(1-jr.y)*innerHeight/2,a=jr.z>1||jr.z<-1||o<25||o>innerWidth-25||n<160||n>innerHeight-135;e.hidden!==a&&(e.hidden=a),a||(e.style.transform=`translate3d(${o}px,${n}px,0)`)}}function F1(e=!0){var t;Yn=null,Ma=1,Vo&&(Vo.uniforms.amount.value=1),(t=Ee==null?void 0:Ee.setEntrance)==null||t.call(Ee,1),re==null||re.up.set(0,1,0),e&&Ee&&(xu(re,jo,Ee.view,Ne,1,gt),e0("world"),fg=performance.now(),U8(Ee,Qt(Ne).id).catch(o=>console.error(o)),clearTimeout(zl),Ne===0&&ea&&!gt&&(zl=setTimeout(()=>{var o;B==="world"&&Ne===0&&!_o&&!j&&ea&&((o=Ee==null?void 0:Ee.actions)!=null&&o[0])&&(Ee.actions[0].run(),N1(Ee.actions[0]))},500)))}function e0(e){B=e,j&&e!==(j.lobby?"gallery":"world")&&Pr(),document.body.dataset.mode=B,P("#stage").setAttribute("aria-busy",String(B==="entering")),P("#hero").hidden=B!=="gallery",P("#room-label").hidden=B!=="gallery",P("#preview-panel").hidden=B!=="preview",P("#gallery-footer").hidden=!["gallery","preview"].includes(B),P("#piano-panel").hidden=B!=="piano",P("#world-title").hidden=B!=="world",P("#world-poem").hidden=B!=="world",P("#world-controls").hidden=B!=="world",P("#back-button").hidden=B==="gallery"||B==="entering",P("#hover-label").hidden=!0,$n(".nav-item").forEach(t=>t.classList.toggle("active",t.dataset.nav===(B==="world"?"world":"gallery"))),ke==null||ke.domElement.setAttribute("aria-label",B==="world"?`${Qt(Ne).title}三维梦境，可拖动环顾并与场景互动`:"三维展馆，点击画作近看，点击钢琴弹奏，点击钢琴旁的留声机放唱片"),P("#world-navigation").hidden=B!=="world",P("#world-details").hidden=B!=="world",P("#world-hotspots").hidden=B!=="world",P("#discovery-panel").hidden=B!=="world",P("#arrival-hud").hidden=B!=="arriving",P("#director-control").hidden=B!=="world",P("#back-button").hidden=["gallery","entering","welcome","arriving"].includes(B)}function z0(e,t,o=1.7,n=52){Co={start:fn,duration:gt?.3:o,from:re.position.clone(),to:e.clone(),fromTarget:jo.clone(),toTarget:t.clone(),fromFov:re.fov,toFov:n}}function o8(){const e=!!Qn();return`<div class="eyebrow"><span class="short-line"></span> THE SEVENTH ROOM · 第七展厅</div><h1>幻想</h1><p class="preview-english">A World of Your Own</p><div class="work-meta"><span>此刻</span><i></i><span>${e?"画布已被点亮":"一块空白画布"}</span></div><p class="work-description">${tn.description}</p><div class="work-location">${tn.place}<br><span>${tn.collection}</span></div><div class="preview-actions fantasy-preview-actions">${e?`<button class="primary-button" id="enter-artwork">进入幻想${Be("diagonal")}</button>`:`<button class="primary-button" id="fantasy-paint">拿起画笔${Be("brush")}</button>`}${e?`<button class="original-button" id="fantasy-paint">${Be("brush")}继续作画</button><button class="original-button" id="fantasy-view">${Be("eye")}我的画</button>`:'<button class="original-button" id="enter-artwork" disabled>进入幻想</button>'}</div><span class="preview-tip">${e?"YOUR WORLD IS WAITING · 画作已为你保存":"AN EMPTY CANVAS · 每一笔都会长成世界"}</span>`}function n8(){var e,t,o;(e=P("#fantasy-paint"))==null||e.addEventListener("click",Hu),(t=P("#fantasy-view"))==null||t.addEventListener("click",()=>Lu(Jo)),(o=P("#enter-artwork"))==null||o.addEventListener("click",()=>ju(Jo)),clearTimeout(si),Qn()&&!qo.has(tn.id)&&(si=setTimeout(()=>{B==="preview"&&Ne===Jo&&Qn()&&us(Jo).catch(()=>{})},gt?320:900))}async function Hu(){var t;if(Rn)return;Rn=!0;const e=B==="world"||B==="arriving";try{(await hn(()=>import("./fantasy-studio-BwNFxvs-.js"),__vite__mapDeps([16,1,17]))).openFantasyStudio({initialDataURL:((t=Qn())==null?void 0:t.dataURL)||"",onComplete:async n=>{Rn=!1;try{const a=typeof n=="string"?n:n==null?void 0:n.dataURL;if(!a)throw new Error("fantasy studio returned no drawing");await b3(a),ye.fantasy.refresh(),WM(),e&&ti(),(B==="preview"&&Ne===Jo||B==="gallery")&&b0(Jo),Ht("画已经回到墙上，正在让它活过来。"),us(Jo).catch(i=>console.error(i)),e&&setTimeout(()=>{B==="preview"&&Ne===Jo&&Lr(Jo)},700)}catch(a){console.error(a),Ht("这幅画没能保存，请再试一次。")}},onCancel:()=>{Rn=!1}})}catch(o){Rn=!1,console.error(o),Ht("画室暂时没有打开，请稍后再试。")}}function b0(e){if(!ye||B==="entering")return;const t=Qt(e);Lg();const o=B==="world"||B==="arriving";o&&Wl(),is(),Su(e),Ne=e,e0("preview");const n=DM(t);At=null,(o?Fa(e):zr()==="outside")?Ku(n.position,n.target,49,()=>B==="preview"&&Ne===e):z0(n.position,n.target,1.8,49),VM(t.id),P("#preview-panel").innerHTML=Zt(e)?o8():`<div class="eyebrow"><span class="short-line"></span> ${Fa(e)?`CLAUDE MONET ${Os(t.no)} / ${Os(_n.length)}`:`MASTERPIECE ${String(e+1).padStart(2,"0")} / 06`}</div><h1>${t.title}</h1><p class="preview-english">${t.english}</p><div class="work-meta"><span>${t.year}</span><i></i><span>布面油画</span></div><p class="work-description">${t.description}</p><div class="work-location">${t.place}<br><span>${t.collection}</span></div><div class="preview-actions"><button class="primary-button" id="enter-artwork">走进画中世界${Be("diagonal")}</button><button class="original-button" id="view-original" aria-label="欣赏${t.title}原作大图">${Be("eye")}原作</button></div><span class="preview-tip">IMMERSIVE WORLD ${Fa(e)?`M${Os(t.no)}`:String(e+1).padStart(2,"0")} · 极繁画境已开放</span>`,clearTimeout(si),Zt(e)?n8():(qo.has(t.id)||(P("#enter-artwork").disabled=!0,P("#enter-artwork").textContent="正在唤醒画中世界",si=setTimeout(()=>V1(t.id,us(e),!0).then(()=>{B==="preview"&&Ne===e&&(P("#enter-artwork").disabled=!1,P("#enter-artwork").innerHTML=`走进画中世界${Be("diagonal")}`)}).catch(()=>{B==="preview"&&Ne===e&&(P("#enter-artwork").disabled=!1,P("#enter-artwork").textContent="重新唤醒画境")}),gt?320:1850)),P("#enter-artwork").onclick=()=>ju(e),P("#view-original").onclick=()=>Lu(e)),$n(".artwork-thumb").forEach(i=>{const s=i.dataset.artwork!==void 0?Number(i.dataset.artwork):i.hasAttribute("data-fantasy-dock")?Jo:-1;i.classList.toggle("selected",s===e)}),$n(".dock-count").forEach(i=>{i.innerHTML=Zt(e)?"07 <i>·</i> 07":Fa(e)?`${Os(t.no)} <i>/</i> ${Os(_n.length)}`:`${String(e+1).padStart(2,"0")} <i>/</i> 06`})}function ju(e){if(B!=="entering"){if(Zt(e)){if(B==="preview"&&Ne===e){Qn()?Lr(e):Hu();return}b0(e);return}if(B!=="preview"||Ne!==e)return b0(e);Lr(e)}}function Lu(e){var o;if(Zt(e)){const n=Qn(),a=B==="world"&&Ne===Jo,i=(n==null?void 0:n.dataURL)||ye.fantasy.canvas.toDataURL("image/jpeg",.82);P("#detail-content").innerHTML=`<div class="detail-art"><img src="${i}" alt="你为幻想画下的画"/></div><div class="detail-info"><span class="eyebrow">YOUR OWN WORLD · 第七展厅</span><h2>幻想</h2><em>A World of Your Own</em><p>${tn.description}</p><dl><div><dt>画布</dt><dd>${n?`${n.width} × ${n.height}`:"空白，等你落笔"}</dd></div><div><dt>作者</dt><dd>你</dd></div><div><dt>馆藏</dt><dd>无墙美术馆</dd></div></dl><div class="detail-notice">你画下的每一笔，都将在这个世界里继续生长。</div>${n&&!a?`<button class="small-button" id="detail-to-world">进入幻想 ${Be("arrow")}</button>`:""}<button class="small-button" id="detail-to-studio">${n?"继续作画":"拿起画笔"} ${Be("brush")}</button></div>`,(o=P("#detail-to-world"))==null||o.addEventListener("click",()=>{P("#detail-dialog").close(),Lr(Jo)}),P("#detail-to-studio").addEventListener("click",()=>{P("#detail-dialog").close(),Hu()}),P("#detail-dialog").showModal();return}const t=Qt(e);P("#detail-content").innerHTML=`<div class="detail-art"><img src="${t.image}" alt="${t.title}原作高清大图"/></div><div class="detail-info"><span class="eyebrow">ORIGINAL MASTERPIECE · ${t.year}</span><h2>${t.title}</h2><em>${t.english}</em><p>${t.description}</p><dl><div><dt>创作地</dt><dd>${t.place}</dd></div><div><dt>尺寸</dt><dd>${t.size}</dd></div><div><dt>收藏</dt><dd>${t.collection}</dd></div></dl><div class="detail-notice">原作之外，还有一整个世界。<br>步入这幅画的独立三维梦境。</div><button class="small-button" id="detail-to-world">进入画中世界 ${Be("arrow")}</button></div>`,P("#detail-to-world").hidden=!Ro,P("#detail-to-world").onclick=()=>{P("#detail-dialog").close(),Lr(e)},P("#detail-dialog").showModal()}function Wl(){Pr(),Ya(!1),F1(!1),yr=null,Qo.uniforms.transitionActive.value=0,Qo.enabled=!0,Fo&&(Fo.enabled=!1,Fo.uniforms.transitionActive.value=0),Vo&&(Vo.enabled=!0),ye.group.visible=!0,Ee&&(Ee.group.visible=!1),Ag(!0),wr(),oa(!1)}function ti(){if(!ye||B==="entering")return;clearTimeout(si);const e=B==="world"||B==="arriving";e&&Wl(),is(),Mo={yaw:0,pitch:0},Ne=0,P(".dock-count").innerHTML="01 <i>/</i> 06";const t=["preview","piano"].includes(B)?ri:null,o=!t&&!e&&zr()==="outside";if(At=null,ri=null,e0("gallery"),$n(".artwork-thumb").forEach(n=>n.classList.remove("selected")),!(t&&lr(t))){if(o){Ku(ga,Qa,k0);return}z0(ga,Qa,1.8,k0)}}let E1="home";function Lg(){["preview","world","arriving","entering"].includes(B)||(E1=B==="gallery"&&(At==null?void 0:At.id)==="vangogh"?"vangogh":"home")}function Sm(){if(!ye||B==="entering")return;if(!["world","arriving","preview"].includes(B)||B==="preview"&&ri){ti();return}if(Fa(Ne)){zm("monet");return}if(E1==="vangogh"){zm("vangogh");return}ti()}function zm(e){const t=$1(e);if(!t){ti();return}clearTimeout(si);const o=B==="world"||B==="arriving";o&&Wl(),is(),Mo={yaw:0,pitch:0},Ne=0,ri=null,E1="home",At=t,e0("gallery"),$n(".artwork-thumb").forEach(n=>n.classList.remove("selected")),o?Ku(t.position,t.target,t.fov,()=>B==="gallery"&&(At==null?void 0:At.id)===e):z0(t.position,t.target,1.6,t.fov)}let Is=0;function Ag(e=!1,t=0){var a;if(!ke||!re||!no)return;const o=((a=ye==null?void 0:ye.museum)==null?void 0:a.zone)==="outside"?1:0;Is=e?o:Is+(o-Is)*(1-Math.exp(-(t||0)*2.2)),Math.abs(Is-o)<.001&&(Is=o);const n=Is;e&&(no.background=dg.clone(),no.fog=null,no.environmentIntensity=.32,re.far!==Wc&&(re.far=Wc,re.updateProjectionMatrix())),ke.toneMappingExposure=Ye.lerp(Bi.inside,Bi.outside,n),x0&&(x0.strength=Ye.lerp(ep[0],bc[0],n),x0.radius=Ye.lerp(ep[1],bc[1],n),x0.threshold=Ye.lerp(ep[2],bc[2],n))}let ap=!1;function a8(){const e=ye==null?void 0:ye.museum;if(!e||typeof e.setWalker!="function")return;const t=j!=null&&j.lobby&&j.phase==="walking"?j.walker:null;try{if(!t){ap&&(ap=!1,e.setWalker(null));return}e.setWalker({x:t.x,y:Number.isFinite(t.feet)?t.feet:0,z:t.z,yaw:t.yaw,speed:Math.hypot(t.vx||0,t.vz||0),grounded:!!t.grounded,flying:!!t.flying}),ap=!0}catch(o){console.error(o)}}async function Pm(){if(!ye||!ye.group||!ke||typeof ke.compileAsync!="function"||!Ro||!no)return;const e=performance.now();let t=null;const o=ye.group,n=o.parent,a=ke.getRenderTarget();try{n&&n.remove(o),ke.setRenderTarget(Ro.readBuffer),t=ke.compileAsync(o,re,no)}catch(i){console.warn("[museum] 着色器预编译跳过",i)}finally{ke.setRenderTarget(a),n&&o.parent!==n&&n.add(o)}if(t)try{await t,console.info("[museum] 馆的着色器预编译完成 "+Math.round(performance.now()-e)+" ms")}catch(i){console.warn("[museum] 着色器预编译失败",i)}}const Tm=[[-41,"盛开的杏花"],[-68,"向日葵"],[-100,"麦田群鸦"],[-134,"星月夜"],[-180,"罗纳河上的星夜"]],Cm=[[46.5,"郁金香花田与风车"],[75.5,"阿让特伊的罂粟花田"],[99.5,"韦特伊的花园"],[118,"普尔维尔悬崖漫步"],[133.5,"普尔维尔的退潮"],[148.5,"日出·印象"],[180,"晨雾中的浮冰"]];function Im(e){if(e<=-15&&e>=-165){for(const[t,o]of Tm)if(e>=t)return o;return Tm[4][1]}if(e>=15&&e<=165){for(const[t,o]of Cm)if(e<=t)return o;return Cm[6][1]}return null}const Kr=new F;function i8(e){const t=Bu(e.x,e.z,(Number.isFinite(e.feet)?e.feet:0)+1.6);if(t==="vangogh")return"梵高厅";if(t==="monet")return"莫奈厅";if(t==="center")return"大展厅 · 穹顶下";if(t==="entrance")return"中央大厅";const o=Math.hypot(e.x,e.z),n=Math.atan2(e.x,e.z)*180/Math.PI;if(o>=Sa.rIn){const m=Im(n);if(m)return"画境 · "+m}if(Math.abs(e.x)<=118&&e.z>=-88&&e.z<=74)return e.z>49?"大会堂 · 正面台阶":"大会堂 · 台基";re.getWorldDirection(Kr);const a=Math.hypot(Kr.x,Kr.z)||1,i=Kr.x/a,s=Kr.z/a,r=e.x*i+e.z*s,l=o*o-Sa.rIn*Sa.rIn,u=-r+Math.sqrt(Math.max(0,r*r-l)),c=Im(Math.atan2(e.x+i*u,e.z+s*u)*180/Math.PI),f=Math.round(Math.max(0,o-60)/10)*10;return(Math.abs(n)<15?"纯白之地 · 正前走廊":Math.abs(n)>165?"纯白之地 · 馆后走廊":"纯白之地")+(c?" · 前方「"+c+"」":"")+(f>=30?" · 距大会堂 "+f+" m":"")}let ip="",Fm=-1,fa=null;function s8(e){const t=j&&j.lobby&&j.phase==="walking"?j.walker:null;if(!fa){const n=document.getElementById("explore-ui");if(!n)return;fa=document.createElement("div"),fa.id="explore-place",fa.className="explore-place",fa.setAttribute("role","status"),fa.hidden=!0,n.appendChild(fa)}if(!t){fa.hidden||(fa.hidden=!0,ip="");return}if(Math.abs(e-Fm)<.3&&!fa.hidden)return;Fm=e;let o="";try{o=i8(t)}catch{o=""}o!==ip&&(ip=o,fa.textContent=o),fa.hidden=!o}function Ku(e,t,o,n=()=>!0){Co=null,ku(!0),setTimeout(()=>{try{n()&&(Co=null,re.position.copy(e),jo.copy(t),re.fov=o,re.updateProjectionMatrix(),re.lookAt(jo))}catch(a){console.error(a)}finally{setTimeout(()=>ku(!1),gt?60:180)}},gt?120:520)}function N1(e){!Si||gt||j||(Co=null,Mo={yaw:0,pitch:0},_o=Z4(re,jo,Ee.view,e),vu=0,document.body.classList.toggle("directing",!!_o),P("#director-return").hidden=!_o)}function Ya(e=!0){const t=!!_o;_o=null,document.body.classList.remove("directing"),P("#director-return").hidden=!0,re==null||re.up.set(0,1,0),t&&e&&B==="world"&&z0(new F(...Ee.view.position),new F(...Ee.view.target),1.5,Math.min(85,Ee.view.fov+Math.max(0,1/re.aspect-1)*14))}const Pc=new WeakMap;let j=null,Au,Em=!1,sp=0,kg=-1e9,rr=!1,Nm=null;const r8=.1,l8=.38,c8=.55,$m=.55,Rm={water:"水太深了。一阵恍惚，你已经回到了岸上。",cliff:"再往前就是悬崖。你退回了安全的地方。",void:"前面没有路了。你回到了来时的地方。"};let Oe=null,ia=null,Tc=!1,_m=!1;const Mr=()=>Tc&&!!document.fullscreenElement,u8=["ControlLeft","ControlRight","KeyW","KeyA","KeyS","KeyD","KeyC","KeyQ","KeyE","KeyR","KeyF","KeyT","KeyN","KeyV","KeyU","KeyP","KeyM","Space","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"];async function Sg(){const e=navigator.keyboard;if(Tc=!1,document.fullscreenElement&&typeof(e==null?void 0:e.lock)=="function"){const t=[...new Set([...u8,...Object.values(Do.toJSON())])].filter(o=>o&&o!=="Escape");try{await e.lock(t),Tc=!!document.fullscreenElement}catch{Tc=!1}}else if(typeof(e==null?void 0:e.unlock)=="function")try{e.unlock()}catch{}G1(!0)}function os(e){if(!e)return null;if(Pc.has(e))return Pc.get(e);let t=null;try{const o=k6(e.explore,e.view);o&&(t={explore:o,collider:S6(o)})}catch(o){console.error(o)}return Pc.set(e,t),t}let Q0=null,ri=null;function f8(){return Q0||!(ye!=null&&ye.explore)||(Q0={lobby:!0,group:ye.group,explore:{...ye.explore,interactables:[...ye.explore.interactables||[],...p8()]},view:{position:ga.toArray(),target:Qa.toArray(),fov:k0,orbitScale:12},setExploring(e){var t,o;try{(o=(t=ye==null?void 0:ye.museum)==null?void 0:t.setExploring)==null||o.call(t,e)}catch(n){console.error(n)}}}),Q0}function p8(){const e=n=>()=>(setTimeout(()=>{const a=j;if(a!=null&&a.lobby){const i=a.walker;ri={x:i.x,z:i.z,yaw:i.yaw,pitch:i.pitch}}Pr(),n()},0),""),t=[{id:"lobby-piano",label:"弹奏钢琴",position:[Dc.position[0],1,Dc.position[2]],radius:3.2,use:e(()=>zu())}],o=ye==null?void 0:ye.phonographSpot;return o&&t.push({id:"lobby-phonograph",label:"打开留声机",position:[o[0],1,o[1]],radius:2.6,use:e(()=>Pl())}),[...en,tn,..._n].forEach(n=>{const a=Number.isInteger(n.index)?n.index:Jo,i=new F(0,0,1).applyAxisAngle(new F(0,1,0),n.rotation),s=new F(...n.position).addScaledVector(i,2.4);t.push({id:`lobby-painting-${a}`,label:`近看《${n.title}》`,position:[s.x,1,s.z],radius:2.3,use:e(()=>b0(a))})}),t}const zg=[{id:"vangogh",title:"梵高"},{id:"monet",title:"莫奈"},{id:"outside",title:"馆外"}],Dm={vangogh:"西翼 · 梵高厅（1888—1890）",monet:"东翼 · 莫奈厅（1872—1894）",outside:"馆外 · 素白回廊与双翼画环",entrance:"序厅 · 铜钉大门",center:"主厅 · 无墙常设展"};let At=null;function $1(e){const t=Pa[e];return t?{id:e,position:new F(...t.position),target:new F(...t.target),fov:t.fov}:null}function d8(e){const t=e.id==="outside"?vp.position:e.position.toArray(),o=e.id==="outside"?vp.target:e.target.toArray(),{yaw:n,pitch:a}=Rl(o[0]-t[0],o[1]-t[1],o[2]-t[2]);return{x:t[0],z:t[2],yaw:n,pitch:Ye.clamp(a,-.25,.25)}}function h8(e){const t=e?Bu(e.x,e.z,(Number.isFinite(e.feet)?e.feet:0)+1.6):"center";return["outside","vangogh","monet"].includes(t)?$1(t):null}const Fs=new F,rp=new F,m8=new F(0,1,0),Es=new F;function ls(){const e=j!=null&&j.lobby?j.walker:null;return e?Bu(e.x,e.z,(Number.isFinite(e.feet)?e.feet:0)+1.6):At?At.id:"center"}let lp=!1,Wm="";function v8(){const e=ye&&ye.group&&ye.group.visible&&ye.museum&&ye.museum.zone||"";e!==Wm&&(Wm=e,e?document.body.dataset.zone=e:delete document.body.dataset.zone)}function ku(e,t=(o=>(o=ye==null?void 0:ye.museum)==null?void 0:o.zone)()==="outside"){let n=document.getElementById("hall-fade");n||(n=document.createElement("div"),n.id="hall-fade",n.className="hall-fade",n.setAttribute("aria-hidden","true"),document.body.appendChild(n),n.offsetWidth),e&&n.classList.toggle("mist",!!t),n.classList.toggle("visible",e)}function g8(e){var n;if(lp||B!=="gallery"||Le!=null&&Le.active||Rn||j&&j.phase!=="walking")return;const t=zg.find(a=>a.id===e);if(!t||t.id===ls()&&!j)return;lp=!0;const o=gt?120:520;ku(!0,t.id==="outside"||((n=ye==null?void 0:ye.museum)==null?void 0:n.zone)==="outside"),setTimeout(()=>{try{if(B!=="gallery")return;j&&Pr(),Co=null,Mo={yaw:0,pitch:0},At=$1(t.id);const a=At||{position:ga,target:Qa,fov:k0};re.position.copy(a.position),jo.copy(a.target),re.fov=a.fov,re.updateProjectionMatrix(),re.lookAt(jo)}catch(a){console.error(a)}finally{setTimeout(()=>{ku(!1),lp=!1},gt?60:180)}},o)}let Gm=null,Vm="",Om=!1;function y8(){const e=B==="preview"?Fa(Ne):B==="gallery"&&(ls()==="monet"||!j&&zr()==="monet");e!==Om&&(Om=e,document.querySelectorAll(".artwork-dock").forEach(t=>{t.style.display=t.classList.contains("monet-dock")===e?"":"none"}))}function Pg(){const e=ls();return Dm[e]||Dm.center}const x8={both:{eyebrow:"SANS MURS · SALLE CENTRALE",title:'推开画框，<br>步入<span class="gold">无墙之境。</span>',english:"A museum without walls, open to everyone.",description:"西翼悬着普罗旺斯的星夜与麦田，<br>东翼铺开诺曼底的晨雾、悬崖与潮汐。",footnote:"十三件传世原作 · 十三重三维画境"},vangogh:{eyebrow:"AILE OUEST · VINCENT VAN GOGH",title:'晦夜炽光，<br>阿尔至<span class="gold">欧韦。</span>',english:"Cobalt nights and ochre fields of Provence.",description:"从阿尔的煤气灯与向日葵，到圣雷米的旋云柏树，<br>每一道厚涂笔触，都是他与夜色交锋的刻度。",footnote:"西翼六作 · 1888 — 1890"},monet:{eyebrow:"AILE EST · CLAUDE MONET",title:'浮岚微明，<br>潮汐与<span class="gold">塞纳河。</span>',english:"Fleeting atmosphere from Le Havre to Giverny.",description:"从勒阿弗尔的港湾日出，到普尔维尔的白垩崖与退潮，<br>光在空气里每分钟都在改写世界的轮廓。",footnote:"东翼七作 · 1872 — 1894"}};let qm="";function Tg(){const e=ls();return e==="vangogh"||e==="monet"?e:"both"}function b8(){if(B!=="gallery")return;const e=Tg();if(e===qm)return;qm=e;const t=x8[e],o=P("#hero");o&&(o.querySelector(".hero-eyebrow").innerHTML=`<span class="short-line"></span> ${t.eyebrow}`,o.querySelector("h1").innerHTML=t.title,o.querySelector(".hero-english").innerHTML=t.english,o.querySelector(".hero-description").innerHTML=t.description,o.querySelector(".hero-footnote").innerHTML=`<span class="live-dot"></span> ${t.footnote}`,o.dataset.hall=e,o.dataset.copyShown&&(o.classList.remove("hero-swap"),o.offsetWidth,o.classList.add("hero-swap")),o.dataset.copyShown="1")}function w8(){y8(),b8();const e=B==="gallery"&&!(Le!=null&&Le.active);let t=document.getElementById("hall-switch");if(t||(t=document.createElement("nav"),t.id="hall-switch",t.className="hall-switch",t.setAttribute("aria-label","切换展厅"),t.innerHTML=`<span class="hall-switch-eyebrow">HALLS</span>${zg.map(n=>`<button type="button" data-hall="${n.id}">${n.title}</button>`).join("")}`,t.addEventListener("click",n=>{const a=n.target.closest("button[data-hall]");a&&(n.stopPropagation(),g8(a.dataset.hall))}),document.body.appendChild(t)),e!==Gm&&(Gm=e,t.hidden=!e),!e)return;const o=ls();o!==Vm&&(Vm=o,j!=null&&j.lobby&&(P("#explore-title").textContent=Pg()),t.querySelectorAll("button[data-hall]").forEach(n=>n.classList.toggle("active",n.dataset.hall===o)))}let Um=null;function M8(){w8();const e=B==="gallery"&&!j&&!(Le!=null&&Le.active)&&!!(ye!=null&&ye.explore);if(e===Um)return;Um=e;let t=document.getElementById("lobby-walk");t||(t=document.createElement("button"),t.id="lobby-walk",t.type="button",t.className="glass-button lobby-walk",t.setAttribute("aria-label","在大厅里自由漫步"),t.innerHTML=`<span class="lobby-walk-label">按 <kbd data-key="explore">${Et("explore")}</kbd> 在大厅自由漫步</span><span class="lobby-walk-touch">在大厅漫步</span>`,t.addEventListener("click",()=>lr()),document.body.appendChild(t)),t.hidden=!e}function R1(){return B==="gallery"?!j&&!(Le!=null&&Le.active)&&!Rn&&!!f8()&&!!os(Q0):B==="world"&&!j&&!_o&&Yn===null&&Xn===null&&!Rn&&!!Ee&&!!os(Ee)}const L8=e=>Math.min(85,e.fov+Math.max(0,1/re.aspect-1)*14),Cg=(e,t)=>t>1.001?Ye.radToDeg(2*Math.atan(Math.tan(Ye.degToRad(e)/2)/t)):e;function Ig(){const e=jo.clone().sub(re.position),{yaw:t,pitch:o}=Rl(e.x,e.y,e.z);return{position:re.position.toArray(),yaw:t,pitch:o,fov:re.fov}}function _1(e,t,o,n){if(!e.every(Number.isFinite)||!Number.isFinite(t)||!Number.isFinite(o))return;const a=w1(t,o);re.position.set(e[0],e[1],e[2]),jo.set(e[0]+a[0]*10,e[1]+a[1]*10,e[2]+a[2]*10),re.up.set(0,1,0),Number.isFinite(n)&&Math.abs(re.fov-n)>1e-4&&(re.fov=n,re.updateProjectionMatrix())}function D1(e,t){var o;try{(o=e==null?void 0:e.setExploring)==null||o.call(e,t)}catch(n){console.error(n)}}function Fg(e){re&&re.near!==e&&(re.near=e,re.updateProjectionMatrix())}function W1(e=!1){const t=B==="world"&&R1();if(!e&&t===Nm)return;Nm=t;const o=P("#explore-button");o.hidden=!t,t&&!Em?(Em=!0,o.classList.add("cta-intro"),clearTimeout(sp),sp=setTimeout(()=>o.classList.remove("cta-intro"),7600)):!t&&o.classList.contains("cta-intro")&&(clearTimeout(sp),o.classList.remove("cta-intro"))}function A8(){var e;(e=j==null?void 0:j.input)!=null&&e.locked&&(rr=!0,j.input.releaseLock())}function lr(e=null){var u,c;if(!R1())return!1;!e&&B==="gallery"&&At&&(e=d8(At)),B==="gallery"&&(At=null);const t=B==="gallery"?Q0:Ee,o=os(t);clearTimeout(zl),Ya(!1),Co=null,Xo=null,Mo={yaw:0,pitch:0},D1(t,!0),Pc.delete(t);const n=os(t)||o,a=Bv(n.explore,n.collider);e&&[e.x,e.z,e.yaw,e.pitch].every(Number.isFinite)&&kr(n.collider,e.x,e.z)&&ci(n.collider,e.x,e.z)&&(M1(a,e.x,e.z,n.collider,n.explore.heightAt,n.explore.eyeHeight),a.yaw=a.yawTarget=e.yaw,a.pitch=a.pitchTarget=Ye.clamp(e.pitch,-Jn,Jn),a.stuck=!1);const i=Ig(),r={position:L1(a).position,yaw:a.yaw,pitch:a.pitch,fov:Vu(re.aspect)},l=Math.hypot(r.position[0]-i.position[0],r.position[1]-i.position[1],r.position[2]-i.position[2]);return j={world:t,lobby:t===Q0,data:n,walker:a,phase:"entering",elapsed:0,home:[a.x,a.z],trail:I6({max:80,spacing:1.2,minAway:1.2}),trailClock:0,ride:null,fade:null,prompt:null,blend:null,lastHazard:null,respawns:0,flight:jv(i,r,{duration:Hv(l,gt),fovBreath:gt?0:4}),input:U6({canvas:ke.domElement,stick:P("#explore-stick"),keymap:Do,isBlocked:()=>!j||j.phase!=="walking"||!!j.fade||Rn||!!document.querySelector("dialog[open]"),downCodes:()=>_l(Do,Mr()),ctrlUsable:Mr,onCtrlBlocked:()=>{var f;(f=j==null?void 0:j.walker)!=null&&f.flying&&E8()},onClick:()=>Oe!=null&&Oe.active?(Oe.request(),!0):!1,onLockChange:f=>{var m;if(document.body.classList.toggle("explore-locked",f),f){rr=!1;return}kg=performance.now();const h=!rr&&((m=document.hasFocus)==null?void 0:m.call(document))!==!1;rr=!1,h&&(j==null?void 0:j.phase)==="walking"&&(Oe!=null&&Oe.active?Oe.close():j.ride&&cs(j))}})},j.data.collider.footY=-1/0,j.taps=G6(),j.flights=0,Sr()||j.input.requestLock(!0),Fg(Rv),document.activeElement&&document.activeElement!==document.body&&((c=(u=document.activeElement).blur)==null||c.call(u)),P("#explore-title").textContent=t===Q0?Pg():Qt(Ne).title,P("#explore-ui").hidden=!1,P("#explore-prompt").hidden=!0,P("#explore-ride-hint").hidden=!0,P("#explore-fade").classList.remove("visible"),document.body.classList.add("exploring","explore-flight"),document.body.dataset.explore="entering",P("#hover-label").hidden=!0,Oe==null||Oe.setStripVisible(!0),W1(!0),a.stuck&&Ht("这里一时找不到落脚处，可以先环顾四周。"),!0}function cp(){if(!j||j.phase==="leaving")return;const e=j;e.ride&&cs(e,{quiet:!0}),Oe==null||Oe.close(),e.exitView=e.world.lobby?h8(e.walker):null;const t=e.exitView?{position:e.exitView.position.toArray(),target:e.exitView.target.toArray(),fov:e.exitView.fov}:e.world.view;rr=!0,e.input.dispose(),document.body.classList.remove("explore-locked","explore-riding","explore-flying"),P("#explore-fly-hint").hidden=!0;const o=Ig(),n=[...t.position],{yaw:a,pitch:i}=Rl(t.target[0]-n[0],t.target[1]-n[1],t.target[2]-n[2]),s=Math.hypot(n[0]-o.position[0],n[1]-o.position[1],n[2]-o.position[2]);e.flight=jv(o,{position:n,yaw:a,pitch:i,fov:L8(t)},{duration:Hv(s,gt),lift:gt?0:Math.min(2.5,s*.035),fovBreath:gt?0:3}),e.phase="leaving",e.elapsed=0,e.fade=null,clearTimeout(Au),P("#explore-hint").classList.remove("visible"),P("#explore-prompt").hidden=!0,P("#explore-ride-hint").hidden=!0,P("#explore-fade").classList.remove("visible"),ia==null||ia.hide(),document.body.classList.add("explore-flight"),document.body.dataset.explore="leaving"}function Pr(){if(!j)return;const e=j;e.ride&&cs(e,{quiet:!0}),Oe==null||Oe.close(),j=null,rr=!0,e.input.dispose(),D1(e.world,!1),Eg()}function Eg(){clearTimeout(Au),Fg(r8),document.body.classList.remove("exploring","explore-flight","explore-locked","explore-riding","explore-flying"),P("#explore-fly-hint").hidden=!0,delete document.body.dataset.explore,P("#explore-hint").classList.remove("visible"),P("#explore-prompt").hidden=!0,P("#explore-ride-hint").hidden=!0,P("#explore-fade").classList.remove("visible"),P("#explore-ui").hidden=!0,ia==null||ia.hide(),Oe==null||Oe.setStripVisible(!1),W1(!0)}function k8(){const e=P("#explore-hint");e.classList.add("visible"),clearTimeout(Au),Au=setTimeout(()=>e.classList.remove("visible"),6400)}function S8(e){const t=e.walker;return{position:re.position.toArray(),feet:[t.x,t.feet,t.z],yaw:t.yaw,pitch:t.pitch}}function Bm(){const e=j;if(!e||e.phase!=="walking"||e.fade)return!1;if(e.ride)return cs(e),!0;const t=e.prompt;if(!t)return!1;const o={THREE:Jp,camera:re,player:S8(e),toast:a=>{typeof a=="string"&&a&&Ht(a)}};let n;try{n=t.item.use(o)}catch(a){return console.error(a),Ht("这里暂时没有回应。"),!0}return typeof n=="string"?(n&&Ht(n),!0):(n&&typeof n.update=="function"&&z8(e,t.item,n),!0)}function z8(e,t,o){const n=e.walker;n.flying&&Cc(e,!1),n.vx=0,n.vz=0,n.vy=0,e.ride={ride:o,item:t,t:0,origin:{x:n.x,z:n.z,yaw:n.yaw,pitch:n.pitch},from:{position:re.position.toArray(),yaw:n.yaw,pitch:n.pitch},baseYaw:n.yaw,basePitch:n.pitch,offsetYaw:0,offsetPitch:0,yaw:n.yaw,pitch:n.pitch,eye:re.position.toArray()},e.prompt=null,P("#explore-prompt").hidden=!0,$g(null),e.ride.hintRaw=typeof o.hint=="string"&&o.hint?o.hint:`${t.label||"交互"}中 · F 离开`,P("#explore-ride-hint").textContent=Ng(e.ride.hintRaw),P("#explore-ride-hint").hidden=!1,document.body.classList.add("explore-riding")}function Ng(e){return Sr()?X6(e):K6(e,Do)}function cs(e,{quiet:t=!1}={}){var l,u;const o=e==null?void 0:e.ride;if(!o)return;e.ride=null;const{explore:n,collider:a}=e.data;let i=null;try{i=$6((u=(l=o.ride).exit)==null?void 0:u.call(l))}catch(c){console.error(c)}a.footY=-1/0,(c=>c&&kr(a,c[0],c[1])&&ci(a,c[0],c[1])&&!pu(n.hazards,c[0],c[1],.3))(i)||(i=[o.origin.x,o.origin.z]);const r=e.walker;M1(r,i[0],i[1],a,n.heightAt,n.eyeHeight),r.yaw=r.yawTarget=o.yaw,r.pitch=r.pitchTarget=Ye.clamp(o.pitch,-Jn,Jn),e.blend={from:re.position.toArray(),yaw:o.yaw,pitch:o.pitch,t:0,duration:gt?.12:.45},P("#explore-ride-hint").hidden=!0,document.body.classList.remove("explore-riding"),t||e.trail.record(r.x,r.z)}function P8(e,t,o){const n=e.ride,a=e.input.read();n.t+=t;let i=null;try{i=N6(n.ride.update(t,a))}catch(h){console.error(h),cs(e);return}n.offsetYaw+=o[0],n.offsetPitch=Ye.clamp(n.offsetPitch+o[1],-Jn*2,Jn*2),i&&(n.eye=i.eye,i.yaw!==null&&(n.baseYaw=i.yaw),i.pitch!==null&&(n.basePitch=i.pitch));const s=n.baseYaw+n.offsetYaw,r=Ye.clamp(n.basePitch+n.offsetPitch,-Jn,Jn),l=1-Math.exp(-t*14);n.yaw+=Sl(n.yaw,s)*l,n.pitch+=(r-n.pitch)*l;let u=n.eye,c=n.yaw,f=n.pitch;if(n.t<$m&&!gt){const h=A1(n.t/$m),m=n.from;u=m.position.map((d,p)=>d+(n.eye[p]-d)*h),c=m.yaw+Sl(m.yaw,n.yaw)*h,f=m.pitch+(n.pitch-m.pitch)*h}_1(u,c,f,Ye.lerp(re.fov,Cg(Vu(re.aspect),(Oe==null?void 0:Oe.zoom)||1),1-Math.exp(-t*6))),e.walker.yaw=n.yaw}function $g(e){const t=P("#explore-act");t.disabled=!e&&!(j!=null&&j.ride),P("#explore-act-label").textContent=j!=null&&j.ride?"离开":e?e.item.label||"交互":""}function Hm(e){const t=e.walker,o=e.ride||e.fade||Oe!=null&&Oe.active||t.flying?null:E6(e.data.explore.interactables,[t.x,t.feet,t.z],t.yaw);e.prompt=o;const n=`${o?`${o.index}|${o.item.label}`:"-"}|${e.ride?1:0}`;n!==e.promptKey&&(e.promptKey=n,o?(P("#explore-prompt-label").textContent=String(o.item.label||"交互"),P("#explore-prompt").hidden=!1):P("#explore-prompt").hidden=!0,$g(o))}function T8(e,t){e.fade={t:0,phase:"out",hazard:t,from:[e.walker.x,e.walker.z]},e.lastHazard=t.kind,P("#explore-fade").classList.add("visible"),P("#explore-prompt").hidden=!0}function C8(e,t){const o=e.fade;if(o.t+=t,o.phase==="out"){if(o.t<(gt?.12:l8))return;const{explore:n,collider:a}=e.data;a.footY=-1/0;const i=u=>kr(a,u[0],u[1])&&ci(a,u[0],u[1])&&!pu(n.hazards,u[0],u[1],.8),s=e.trail.nearest(o.from[0],o.from[1],i)||(i(e.home)?e.home:null)||e.home,r=e.walker;if(M1(r,s[0],s[1],a,n.heightAt,n.eyeHeight),Math.hypot(s[0]-o.from[0],s[1]-o.from[1])>.3){const{yaw:u}=Rl(s[0]-o.from[0],0,s[1]-o.from[1]);r.yaw=r.yawTarget=u}r.pitch=r.pitchTarget=Ye.clamp(r.pitch,-.35,.35),e.input.clear(),e.respawns++,o.phase="in",o.t=0,P("#explore-fade").classList.remove("visible"),Ht(o.hazard.message||Rm[o.hazard.kind]||Rm.void);return}o.t>=(gt?.12:c8)&&(e.fade=null)}function I8(e,t){const o=e.walker,{explore:n,collider:a}=e.data,i=e.input.takeLook();if(e.fade&&C8(e,t),e.ride){P8(e,t,i),ia==null||ia.update(t,n.edge.style,null),Hm(e);return}(!e.fade||e.fade.phase==="in")&&R6(o,i[0],i[1]);const s=e.fade?{forward:0,strafe:0,run:!1,jump:!1}:e.input.read();if(e.fade||F8(e,s),_6(o,s,t,a,{speed:n.speed,eyeHeight:n.eyeHeight,heightAt:n.heightAt,bob:!gt,edge:n.bounds?n.edge:null,flyCeiling:n.flyCeiling,flyCeilingAt:n.flyCeilingAt}),a.footY=-1/0,!e.fade&&!o.flying&&n.hazards.length&&(o.grounded||o.airTime>(o.fromFlight?4:1.6))){const f=pu(n.hazards,o.x,o.z);f&&T8(e,f)}if(e.trailClock+=t,!e.fade&&o.grounded&&e.trailClock>.2&&(e.trailClock=0,!pu(n.hazards,o.x,o.z,1)&&ci(a,o.x,o.z)&&e.trail.record(o.x,o.z)),ia)if(n.bounds&&o.edge>0){const f=Uv(a,o.x,o.z);ia.update(t,n.edge.style,eM(o.edge,f.nx,f.nz,o.yaw))}else ia.update(t,n.edge.style,null);Hm(e);const r=L1(o);let l=r.position,u=r.yaw,c=r.pitch;if(e.blend){const f=e.blend;f.t+=t;const h=A1(f.t/f.duration);l=f.from.map((m,d)=>m+(r.position[d]-m)*h),u=f.yaw+Sl(f.yaw,r.yaw)*h,c=f.pitch+(r.pitch-f.pitch)*h,f.t>=f.duration&&(e.blend=null)}_1(l,u,c,Ye.lerp(re.fov,Cg(Vu(re.aspect),(Oe==null?void 0:Oe.zoom)||1),1-Math.exp(-t*(Oe!=null&&Oe.active?6:3))))}function F8(e,t){const o=e.walker;let n=!1;for(const a of t.presses||[]){const i=V6(e.taps,a,{flying:!!o.flying,canFly:!e.ride});i==="jump"?n=!0:i==="fly"?Cc(e,!0):i==="land"&&Cc(e,!1)}t.fly&&Cc(e,!o.flying),t.jump=n&&!o.flying}function Cc(e,t){const o=e.walker;!!t==!!o.flying||t&&(e.ride||e.phase!=="walking")||(W6(o,t),t&&e.flights++,document.body.classList.toggle("explore-flying",!!t),G1(!0))}function E8(){if(_m)return;_m=!0;const e=_l(Do,!1);Ht(e.length?`未全屏时 Ctrl 组合键会触发浏览器快捷键（Ctrl+W 会关闭标签页），飞行下降请用 ${Kv(Do,!1)}；全屏后也可用 Ctrl。`:`未全屏时 Ctrl 组合键会触发浏览器快捷键（Ctrl+W 会关闭标签页）。请全屏，或按 ${Et("keymap")} 给「飞行下降」换一个键。`)}function N8(){if(matchMedia("(pointer: coarse)").matches)return"<b>飞行中</b>按住 ↑ 上升<i>·</i>按住 ↓ 下降<i>·</i>点「飞」落地";const e=Et("jump"),t=Et("run"),o=Mr(),n=_l(Do,o),a=n.length?Kv(Do,o):"—";let i="";return Do.get("descend")==="ControlLeft"&&!o&&(i=n.length?`<small>未全屏时 Ctrl+W 会关闭标签页，所以用 ${a} 下降；全屏后 Ctrl 也可下降</small>`:`<small>C 已被占用：全屏后用 Ctrl 下降，或按 ${Et("keymap")} 换一个下降键</small>`),`<b>飞行中</b><kbd>${e}</kbd> 上升<i>·</i><kbd>${a}</kbd> 下降<i>·</i><kbd>${t}</kbd> 加速<i>·</i>双击 <kbd>${e}</kbd> 落地${i}`}let jm="";function G1(e=!1){var a;const t=P("#explore-fly-hint");if(!t)return;const o=!!((a=j==null?void 0:j.walker)!=null&&a.flying)&&j.phase==="walking";if(t.hidden=!o,!o)return;const n=N8();(e||n!==jm)&&(t.innerHTML=n,jm=n)}function $8(e){const t=j;if(t.phase==="walking"){I8(t,e);return}t.elapsed+=e;const o=O6(t.flight,t.elapsed);if(_1(o.position,o.yaw,o.pitch,o.fov),!!o.done){if(document.body.classList.remove("explore-flight"),t.phase==="entering"){t.input.takeLook(),t.phase="walking",document.body.dataset.explore="walking",k8();return}j=null,D1(t.world,!1),t.exitView?(At=t.exitView,re.position.copy(At.position),jo.copy(At.target)):(re.position.fromArray(t.world.view.position),jo.fromArray(t.world.view.target)),Mo={yaw:0,pitch:0},Eg()}}function up(){return!Oe||!j||j.phase!=="walking"?(B==="world"&&os(Ee)&&Ht(`先按 ${Et("explore")} 走进画里，再拿出相机。`),!1):(Oe.toggle(),!0)}function R8(){if(!j)return{active:!1,phase:"idle",available:R1()};const{walker:e,data:t,phase:o}=j;return t.collider.footY=-1/0,{active:!0,phase:o,available:!1,position:[e.x,e.y,e.z],ground:e.ground,feet:e.feet,grounded:e.grounded,vy:e.vy,jumps:e.jumps,velocity:[e.vx,e.vz],yaw:e.yaw,pitch:e.pitch,inside:kr(t.collider,e.x,e.z),free:ci(t.collider,e.x,e.z)||e.feet>e.ground-1e-6&&e.feet>t.explore.heightAt(e.x,e.z)+.05,speed:t.explore.speed,eyeHeight:t.explore.eyeHeight,locked:j.input.locked,fov:re.fov,near:re.near,edge:e.edge,edgeStyle:t.explore.edge.style,hazards:t.explore.hazards.length,fading:!!j.fade,respawns:j.respawns,lastHazard:j.lastHazard,interactables:t.explore.interactables.map(n=>n.id),prompt:j.prompt?{id:j.prompt.item.id,label:j.prompt.item.label,distance:j.prompt.distance}:null,ride:j.ride?{id:j.ride.item.id,eye:j.ride.eye.slice()}:null,photo:Oe?{active:Oe.active,count:Oe.count}:null,trail:j.trail.points.length,flying:!!e.flying,flights:j.flights||0,flyCeiling:t.explore.flyCeiling,keyboardLocked:Mr(),downKeys:_l(Do,Mr())}}async function _8(e){const t=await hn(()=>import("./fantasy-Ciex_Jmj.js"),__vite__mapDeps([18,1])),o=await Promise.resolve(e?t.createScene(gr,e):t.createScene(gr));return o.group.name=`${tn.id}-world`,o}const Rg=()=>{var e,t;return!!((e=P("#piano-suggest-dialog"))!=null&&e.open&&((t=P("#music-lottery"))!=null&&t.classList.contains("rolling")))};function D8(){return!!(Le!=null&&Le.active||Xn!==null||Yn!==null||_o||Co||j&&j.phase!=="walking"||Rg())}function W8(){for(const e of gu)if(!e.preview||B==="preview"&&Qt(Ne).id===e.id)return!0;return!1}function G8(){return performance.now()-qu<1200||!!j||B==="piano"||Rn||!!document.querySelector("dialog[open]")}function V8(e){if(!yn.chunkedBuild)return;const t=TM({isUrgent:W8,isBusy:G8,isShow:D8});return yu.set(e,{yielder:t,ms:null}),t.begin(),{yieldFrame:t.yieldFrame}}async function V1(e,t,o=!1){const n={id:e,preview:o};gu.add(n);try{return await t}finally{gu.delete(n)}}async function us(e){var a;const t=Qt(e),o=yp();if(Zt(e)){if(!Qn())throw new Error("fantasy drawing missing");const i=qo.get(t.id);if(i&&mu===o)return i;if(i){no.remove(i.group);try{(a=i.dispose)==null||a.call(i)}catch(s){console.error(s)}qo.delete(t.id)}}else if(qo.has(t.id))return qo.get(t.id);if(ma.has(t.id))return ma.get(t.id);const n=(async()=>{var m;await nr();const i=performance.now(),s=gm.then(async()=>{ts=t.id;const d=performance.now();try{const p=V8(t.id);return Zt(e)?await _8(p):await ib(t.id,gr,p)}finally{ts=null;const p=yu.get(t.id)||{yielder:null};p.ms=Math.round(performance.now()-d),yu.set(t.id,p)}});gm=s.then(()=>{},()=>{});const r=await s;for(;Le!=null&&Le.active;)await nr();const l=new Zp;l.environment=no.environment,l.environmentIntensity=r.view.environment,l.background=new Yi(r.view.background),l.fog=Zt(e)&&r.fog||null,l.add(r.group);const u=re.clone();u.far=1800;const c=new F,f=[];r.group.traverse(d=>{d.visible||(f.push(d),d.visible=!0)});const h=new qi(128,128,{type:Ui});try{xu(u,c,r.view,e,1,!1),u.lookAt(c),await O1(h,()=>ke.compileAsync(l,u));try{await O8(e,h)}catch(d){console.warn("[arrival] 入场着色器预编译失败",d)}for(const d of[1,0,.5]){do await nr();while(Le!=null&&Le.active);xu(u,c,r.view,e,d,!1),u.lookAt(c);const p=ke.getRenderTarget(),v=ke.toneMappingExposure;try{ke.toneMappingExposure=r.view.exposure,ke.setRenderTarget(h),ke.render(l,u)}finally{ke.setRenderTarget(p),ke.toneMappingExposure=v}}}finally{f.forEach(d=>{d.visible=!1}),h.dispose(),r.group.visible=!1,no.add(r.group)}if(Zt(e)&&o!==yp()){no.remove(r.group);try{(m=r.dispose)==null||m.call(r)}catch(d){console.error(d)}throw new Error("fantasy drawing changed during preparation")}return qo.set(t.id,r),Zt(e)&&(mu=o),ug.set(t.id,Math.round(performance.now()-i)),r})();ma.set(t.id,n);try{return await n}finally{ma.get(t.id)===n&&ma.delete(t.id)}}let gc=null,Km=null;async function O8(e,t){if(!(Vo!=null&&Vo.materialFor)||typeof(ke==null?void 0:ke.compileAsync)!="function")return;const o=Vo.materialFor(e);gc||(gc=new lo(new Ks(2,2),o),Km=new Jm(-1,1,1,-1,0,1)),gc.material=o,await O1(t,()=>ke.compileAsync(gc,Km))}async function O1(e,t){const o=ke.getRenderTarget();let n;try{ke.setRenderTarget(e),n=t()}finally{ke.setRenderTarget(o)}await n}function Ym(){if(!yn.prewarmExplore||document.hidden||B!=="world"||Le!=null&&Le.active||Co||Xn!==null||Yn!==null||_o||j||Rn||document.querySelector("dialog[open]"))return!1;const e=performance.now();return e-qu>q8&&e-fg>800}const q8=1500;async function U8(e,t){if(!yn.prewarmExplore||!e||typeof e.prepareExplore!="function"||ar.has(e))return;const o={state:"waiting"};for(ar.set(e,o),xr.set(t,o);;){if(await lg(()=>Ee!==e||Ym()),Ee!==e){ar.delete(e),xr.delete(t);return}if(await nr(),Ee===e&&Ym())break}await B8(e,t)}async function B8(e,t){const o=performance.now(),n=new Set,a=new Set,i=new Set;e.group.traverse(f=>{n.add(f),f.material&&[].concat(f.material).forEach(h=>a.add(h)),f.geometry&&i.add(f.geometry)});try{e.prepareExplore()}catch(f){console.error(f);const h={state:"failed"};ar.set(e,h),xr.set(t,h);return}const s=[];e.group.traverse(f=>{const h=!n.has(f);if(h&&n.has(f.parent)){s.push(f);return}!h&&!f.visible&&(f.material&&[].concat(f.material).some(m=>!a.has(m))||f.geometry&&!i.has(f.geometry))&&s.push(f)});const r={state:"built",roots:s.length,ms:0};if(ar.set(e,r),xr.set(t,r),!s.length||Ee!==e){r.state="done",r.ms=Math.round(performance.now()-o);return}const l=os(e),u=re.clone();if(l){const f=Bv(l.explore,l.collider),h=L1(f),m=w1(f.yaw,f.pitch);u.position.fromArray(h.position),u.lookAt(h.position[0]+m[0],h.position[1]+m[1],h.position[2]+m[2]),u.fov=Vu(re.aspect),u.near=Rv,u.updateProjectionMatrix()}u.updateMatrixWorld();const c=new qi(64,64,{type:Ui});try{for(const f of s){if(Ee!==e)break;await O1(c,()=>ke.compileAsync(f,u,no))}if(Ee===e&&B==="world"){const f=[],h=[];for(const d of s)d.traverse(p=>{p.frustumCulled&&(h.push(p),p.frustumCulled=!1)}),d.visible||(f.push(d),d.visible=!0);const m=ke.getRenderTarget();try{ke.setRenderTarget(c),ke.render(no,u)}finally{ke.setRenderTarget(m),f.forEach(d=>{d.visible=!1}),h.forEach(d=>{d.frustumCulled=!0})}}r.state="done"}catch(f){console.error(f),r.state="failed"}finally{c.dispose(),r.ms=Math.round(performance.now()-o)}}async function Lr(e=Ne){var s;if(ri=null,!Ro||["entering","welcome","arriving"].includes(B))return;if(Zt(e)&&!Qn()){oa(!1),Hu();return}Lg();const t=Qt(e),o=br(e),n=C1(e);is(),Pr(),clearTimeout(si),Ya(!1);const a=He.init().catch(()=>!1);try{if(!qo.has(t.id)){const r=Zt(e)?((s=Qn())==null?void 0:s.dataURL)||ye.fantasy.canvas.toDataURL("image/jpeg",.82):t.image;P("#preparing-image").style.backgroundImage=`url("${r}")`,P("#preparing-title").textContent=t.title,P("#scene-preparing").hidden=!1}ir=await V1(t.id,us(e))}catch(r){console.error(r),P("#scene-preparing").hidden=!0,ir=null,Ht("画境载入失败，请检查本地服务后重试。");return}P("#scene-preparing").hidden=!0,Ne=e,e0("entering"),document.body.dataset.transition=t.id,P("#transition-caption .eyebrow").textContent=`BEYOND THE FRAME · ${t.title}`,P("#transition-caption h2").textContent=o.transition,P("#transition-caption > span:last-child").textContent=o.location,P("#transition-caption").classList.add("visible"),Yn=null,Vo.uniforms.amount.value=1,ir.setMotion(ea),pl=!1;const i=Zt(e);if(Fo&&(Fo.enabled=!1,Fo.uniforms.transitionActive.value=0),Qo.enabled=!i,Vo.enabled=!i,i?(yr=Fo,Fo.enabled=!0,Fo.uniforms.painting.value=ye.fantasy.texture,Fo.uniforms.paintingAspect.value=t.ratio,Fo.uniforms.aspect.value=re.aspect,Fo.uniforms.progress.value=0,Fo.uniforms.transitionActive.value=1,Qo.uniforms.transitionActive.value=0):(yr=Qo,Qo.uniforms.painting.value=ye.paintingMeshes[e].material.map,Qo.uniforms.paintingAspect.value=t.ratio,Qo.uniforms.transitionStyle.value=e,Qo.uniforms.progress.value=0,Qo.uniforms.transitionActive.value=1),pg=ke.toneMappingExposure,Xn=fn,ye.group.visible){const r=new F(0,0,1).applyAxisAngle(new F(0,1,0),t.rotation),l=new F(...t.position);z0(l.clone().addScaledVector(r,Math.max(1.8,t.width*n.push)),l,n.duration*.48,48)}await a||Ht("声音暂未启用，仍可继续欣赏画境。")}function fp(e){if(!yn.idlePreload)return!0;if(document.hidden||Le!=null&&Le.active||Co||Xn!==null||Yn!==null||_o||j||Rn||document.querySelector("dialog[open]")||Rg())return!1;const t=performance.now(),o=t-qu;return["welcome","gallery","preview"].includes(B)?o>4500:B==="world"?o>6500:!1}const Tl=new Set;let ns=null;const Za={built:0,evicted:[],order:[]};function Yu(){const e=Number(new URLSearchParams(location.search).get("worlds"));if(Number.isFinite(e)&&e>=1)return Math.round(e);const t=en.length+_n.length+1,o=Number(navigator.deviceMemory),n=Number(navigator.hardwareConcurrency);let a;if(Number.isFinite(o)&&o>0?a=o>=8?n>=8?t:10:o>=6?10:o>=4?7:4:a=Number.isFinite(n)&&n>=8?t:7,Sr()&&innerWidth<900&&(a=Math.min(a,4)),Xu()>0&&(a=Math.min(a,5)),!navigator.webdriver){const i=_g();/swiftshader|llvmpipe|softpipe|basic render/i.test(i)?a=Math.min(a,3):/intel|uhd|iris|mali|adreno|powervr|radeon\(tm\) graphics|radeon graphics|vega \d+ graphics/i.test(i)&&(a=Math.min(a,8))}return Math.max(3,a)}let Ns=null;function _g(){if(Ns!==null)return Ns;Ns="";try{const e=ke==null?void 0:ke.getContext(),t=e==null?void 0:e.getExtension("WEBGL_debug_renderer_info");Ns=String(t&&e.getParameter(t.UNMASKED_RENDERER_WEBGL)||(e==null?void 0:e.getParameter(e.RENDERER))||"")}catch{Ns=""}return Ns}function Su(e){if(!Number.isInteger(e)||Zt(e)||!Qt(e))return;const t=Qt(e).id;qo.has(t)||ma.has(t)||(ns=e,!(!yn.idlePreload||ts||ma.size||Le!=null&&Le.active||Xn!==null||Yn!==null||Tl.has(t))&&Gg(t,q1())&&(ns=null,us(e).then(()=>{Za.built++,Za.order.push(t)},o=>{Tl.add(t),console.error(`[preload] 画境「${Qt(e).title}」预加载失败`,o)})))}function H8(){return["preview","world","arriving","entering"].includes(B)&&!Zt(Ne)?Fa(Ne)?"monet":"vangogh":B!=="gallery"||(At==null?void 0:At.id)==="phonograph"?"vangogh":ls()==="monet"||!j&&zr()==="monet"?"monet":"vangogh"}function j8(e,t){const o=e.indexOf(t);if(o<0)return e.slice();const n=[e[o]];for(let a=1;n.length<e.length;a++)o+a<e.length&&n.push(e[o+a]),o-a>=0&&n.push(e[o-a]);return n}function q1(){const e=en.map(r=>r.index),t=_n.map(r=>r.index),o=["preview","world","arriving","entering"].includes(B)&&!Zt(Ne)?Ne:null,n=H8()==="monet";let a=n?t:e,i=n?e:t;o!==null&&(a=j8(a,o));const s=[...a,...i];return ns!==null&&s.unshift(ns),o!==null&&s.unshift(o),[...new Set(s)].filter(r=>Qt(r))}function Dg(e){return e&&e!==Ee&&e!==ir&&typeof e.dispose=="function"}function K8(e){var o;const t=qo.get(e);if(!Dg(t))return!1;qo.delete(e),no.remove(t.group),ar.delete(t),xr.delete(e),e===tn.id&&(mu=-1);try{t.dispose()}catch(n){console.error(n)}try{t.group.traverse(n=>{var a,i,s;(i=(a=n.geometry)==null?void 0:a.dispose)==null||i.call(a);for(const r of[].concat(n.material||[])){for(const l of Object.values(r))l!=null&&l.isTexture&&l!==gr&&l!==no.environment&&l.dispose();(s=r.dispose)==null||s.call(r)}})}catch(n){console.error(n)}return Za.evicted.push(e),Za.evicted.length>20&&Za.evicted.shift(),console.info(`[preload] 显存预算 ${Yu()} 个画境，已释放「${((o=Qt(Wg(e)))==null?void 0:o.title)||e}」`),!0}const Wg=e=>{var t;return e===tn.id?Jo:(t=[...en,..._n].find(o=>o.id===e))==null?void 0:t.index};function Gg(e,t){const o=Yu(),n=a=>{const i=t.indexOf(Wg(a));return i<0?1/0:i};for(;qo.size+ma.size>=o;){const a=[...qo.keys()].filter(i=>Dg(qo.get(i))&&n(i)>n(e));if(!a.length||(a.sort((i,s)=>n(s)-n(i)),!K8(a[0])))return!1}return!0}function Ic(){const e=q1(),o=e.slice(0,Yu()).find(n=>{const a=Qt(n).id;return!qo.has(a)&&!ma.has(a)&&!Tl.has(a)});return o===void 0?null:{index:o,priority:e}}async function Y8(){for(;;){const e=performance.now();if(await lg(()=>fp(e)&&Ic()!==null,{poll:400}),await nr(),!fp(e))continue;let t=Ic();if(!t)continue;const o=Qt(t.index).id;try{await T2(o)}catch{}if(await nr(),t=Ic(),!t||!fp(e))continue;const n=Qt(t.index).id;if(!Gg(n,t.priority)){await new Promise(a=>setTimeout(a,1500));continue}ns===t.index&&(ns=null);try{await us(t.index),Za.built++,Za.order.push(n)}catch(a){Tl.add(n),console.error(`[preload] 画境「${Qt(t.index).title}」预加载失败`,a)}await new Promise(a=>setTimeout(a,250))}}function Vg(e,t=0){!ke||!Ro||(ke.setPixelRatio(e),Ro.setPixelRatio(e),Vo.uniforms.resolution.value.set(innerWidth*e,innerHeight*e),Ug(t),qg(t))}const U1=.6;function Og(){return yn.deviceTier!=="off"&&(Xu()>0||innerWidth<900)?0:2}function qg(e){if(!Ro||!yn.lite)return;const o=e>=1?0:Og();for(const n of[Ro.renderTarget1,Ro.renderTarget2])!n||n.samples===o||(n.samples=o,n.dispose())}const X8=2;function Ug(e){const t=yn.lite&&e>=X8;document.documentElement.classList.contains("perf-lite")!==t&&document.documentElement.classList.toggle("perf-lite",t)}function Xu(){return yn.deviceTier==="off"?0:CM({deviceMemory:navigator.deviceMemory,cores:navigator.hardwareConcurrency,dpr:devicePixelRatio||1,force:yn.deviceTier})}function Z8(){const e=Qt(Ne),t=br(Ne);document.body.dataset.world=e.id,document.body.style.setProperty("--world-accent",Zt(Ne)&&Ee.accent||e.color),P("#world-title .eyebrow").textContent=t.location,P("#world-title h1").textContent=e.title,P("#world-title p").textContent=t.subtitle,P("#world-title .world-caption").textContent=t.caption,P("#world-poem > span").textContent=t.poem,P("#world-poem small").textContent=Zt(Ne)?"PAINTED BY YOU · 此刻":`INSPIRED BY ${Fa(Ne)?"CLAUDE MONET":"VINCENT"} · ${e.year}`,P("#world-details").textContent=t.features.join("  ·  "),P("#world-details").title=Ee.details.join(" · "),P("#wish-button").innerHTML=`${Be("star")}${t.action}`,P("#world-original").title=Zt(Ne)?"欣赏你的画":"欣赏原作",P("#world-original").setAttribute("aria-label",Zt(Ne)?"欣赏你的画":"欣赏当前原作大图"),Q8(Ne),$n("[data-world-jump]").forEach(o=>{const n=Number(o.dataset.worldJump)===Ne;o.classList.toggle("selected",n),o.setAttribute("aria-current",n?"true":"false")}),e8(),Hp()}function Q8(e){const t=P("#world-navigation");if(!t||Zt(e))return;const o=Fa(e)?"monet":"vangogh";if((t.dataset.hall||"vangogh")===o&&t.childElementCount)return;const n=RM(e);t.dataset.hall=o,t.setAttribute("aria-label",o==="monet"?"莫奈厅的七个三维画境":"六个三维画境"),t.innerHTML=n.map((a,i)=>`<button data-world-jump="${a.index}" title="进入${a.title}" aria-label="进入${a.title}"><span>${Os(i+1)}</span><i></i></button>`).join("")}function Hp(){P("#motion-button").innerHTML=Be(ea?"pause":"play");const e=ea?"暂停画境流动":"继续画境流动";P("#motion-button").setAttribute("aria-label",e),P("#motion-button").title=e}let Xm;const c0={down:null,last:0,exitedAt:-1e9};function J8(){return["gallery","preview","world","entering","arriving"].includes(B)}function oa(e){var o,n;e=!!e,Ba=e,document.body.classList.toggle("zen",e);const t=P("#zen-exit");clearTimeout(Xm),t.hidden=!0,t.classList.remove("faded","zen-exit-touch"),e&&Sr()&&(t.textContent="双击画面，或轻点这里，让界面回来",t.classList.add("zen-exit-touch"),t.hidden=!1,Xm=setTimeout(()=>t.classList.add("faded"),2600)),e&&(P("#hover-label").hidden=!0,document.activeElement&&document.activeElement!==document.body&&!document.activeElement.closest("dialog")&&((n=(o=document.activeElement).blur)==null||n.call(o)))}async function zu(){if(!ye||B==="entering")return;(B==="world"||B==="arriving")&&Wl(),oa(!1),e0("piano");const e=new F(.4,5.5,6.7),t=new F(0,1.35,.2);ye.piano.group.localToWorld(e),ye.piano.group.localToWorld(t),z0(e,t,1.9,46);try{await He.init()||Ht("此浏览器不支持 Web Audio，建议使用最新版 Chrome 或 Edge。")}catch{Ht("未能启用音频，请检查浏览器声音权限后重试。")}requestAnimationFrame(()=>{const o=P("#keyboard-scroll");o.scrollLeft=(o.scrollWidth-o.clientWidth)/2})}function Cl(e,t,o=.72){var a;if(!He.context)return;let n=ei.get(e);n||(n=new Set,ei.set(e,n)),!n.has(t)&&(n.add(t),He.noteOn(e,o),ye.piano.setKey(e,!0),(a=mg(e))==null||a.classList.add("pressed"),P("#current-note").textContent=Oc(e))}function as(e,t){var n;const o=ei.get(e);o&&(o.delete(t),!o.size&&(ei.delete(e),He.noteOff(e),ye.piano.setKey(e,!1),(n=mg(e))==null||n.classList.remove("pressed"),ei.size||(P("#current-note").textContent="A0 — C8")))}function Fc(e){He.setSustain(e),P("#sustain-button").setAttribute("aria-pressed",String(e))}function Pu(){hl.forEach(clearTimeout),hl=[],ei.forEach((e,t)=>[...e].filter(o=>String(o).startsWith("demo")).forEach(o=>as(t,o))),Op=!1,P("#demo-button").innerHTML=`${Be("play")}星夜即兴`}function is(){Pu(),ei.forEach((e,t)=>[...e].filter(o=>o!=="library").forEach(o=>as(t,o))),tl.clear(),Ka.clear(),Fc(!1)}function eL(){if(Op)return Pu();Op=!0,P("#demo-button").innerHTML=`${Be("pause")}停止演奏`;const t=[[48,55,60,64,67,72,76,72],[45,52,57,60,64,69,72,69],[41,48,53,57,60,65,69,65],[43,50,55,59,62,67,71,74]].flat();t.forEach((o,n)=>{const a=`demo-${n}`;hl.push(setTimeout(()=>Cl(o,a,n%8===0?.58:.48),n*310)),hl.push(setTimeout(()=>as(o,a),n*310+1100))}),hl.push(setTimeout(Pu,t.length*310+1200))}let Ec=null,Zm=-1;function pp(e){var o;(!Ec||Zm!==Yp)&&(Ec=ke.domElement.getBoundingClientRect(),Zm=Yp);const t=Ec;return wm.set((e.clientX-t.left)/t.width*2-1,-(e.clientY-t.top)/t.height*2+1),bm.setFromCamera(wm,re),((o=bm.intersectObjects(ye.hitTargets,!1)[0])==null?void 0:o.object)||null}function tL(){const e=ke.domElement;e.addEventListener("pointerdown",o=>{if(!(j||Le!=null&&Le.active)&&!(o.button!==0||["entering","arriving","welcome"].includes(B))&&(Xo={x:o.clientX,y:o.clientY,yaw:Mo.yaw,pitch:Mo.pitch,id:o.pointerId},mc=!1,e.setPointerCapture(o.pointerId),B==="piano")){const n=pp(o);(n==null?void 0:n.userData.type)==="key"&&(Cl(n.userData.midi,`canvas-${o.pointerId}`),Ka.set(o.pointerId,n.userData.midi))}}),e.addEventListener("pointermove",o=>{if(j)return;if(document.querySelector("dialog[open]")){Xo&&!Ka.has(Xo.id)&&(Xo=null);return}if((Xo==null?void 0:Xo.id)===o.pointerId){const a=o.clientX-Xo.x,i=o.clientY-Xo.y;Math.hypot(a,i)>5&&(mc=!0),mc&&["gallery","world"].includes(B)&&(Ya(!1),Co=null,Mo.yaw=Ye.clamp(Xo.yaw-a*.002,-.63,.63),Mo.pitch=Ye.clamp(Xo.pitch+i*.002,-.38,.4),e.style.cursor="grabbing",e.dataset.cursor="grabbing");return}if(!["gallery","preview","piano"].includes(B)||Co)return;l0=pp(o),(l0==null?void 0:l0.userData.type)==="painting"&&Su(l0.userData.index),e.style.cursor=e.dataset.cursor=l0?"pointer":"grab";const n=P("#hover-label");if(n.hidden=!l0,l0){const a=l0.userData;n.textContent=a.type==="painting"?`${Qt(a.index).title} · ${B==="preview"&&Ne===a.index?a.index===Jo?"开始作画或进入幻想":"走入画中":"点击欣赏"}`:a.type==="key"&&B==="piano"?Oc(a.midi):a.type==="phonograph"?"古典留声机 · 放一张唱片":"三角钢琴 · 坐下弹一曲",n.style.left=`${Math.min(o.clientX+18,innerWidth-230)}px`,n.style.top=`${Math.min(o.clientY+18,innerHeight-55)}px`}});const t=o=>{if(Ka.has(o.pointerId)){as(Ka.get(o.pointerId),`canvas-${o.pointerId}`),Ka.delete(o.pointerId),Xo=null;return}if((Xo==null?void 0:Xo.id)!==o.pointerId)return;const n=!mc&&o.type==="pointerup"&&!document.querySelector("dialog[open]")&&performance.now()-c0.exitedAt>80;if(Xo=null,e.style.cursor=e.dataset.cursor="grab",n&&["gallery","preview","piano"].includes(B)){const a=pp(o);(a==null?void 0:a.userData.type)==="painting"?ju(a.userData.index):(a==null?void 0:a.userData.type)==="phonograph"?Pl():a&&B!=="piano"&&zu()}};e.addEventListener("pointerup",t),e.addEventListener("pointercancel",t),e.addEventListener("pointerleave",()=>{P("#hover-label").hidden=!0}),e.addEventListener("webglcontextlost",o=>{o.preventDefault(),jp("三维图形连接已暂停。请重新载入，或先浏览原作典藏。")})}function oL(){window.addEventListener("pointermove",o=>{o.pointerType!=="mouse"||gt||o.buttons||dl.set(o.clientX/innerWidth*2-1,o.clientY/innerHeight*2-1)},{passive:!0}),document.addEventListener("pointerleave",()=>dl.set(0,0)),window.addEventListener("blur",()=>dl.set(0,0)),P("#brand").onclick=ti,P("#begin-button").onclick=()=>b0(Tg()==="monet"?_n[0].index:0),P("#back-button").onclick=Sm,P("#piano-button").onclick=zu,P("#close-piano").onclick=ti,P("#demo-button").onclick=()=>{Lt==null||Lt.stop(),eL()},P("#music-button").onclick=()=>Pl(),P("#phonograph-button").onclick=()=>Pl(),P("#music-dialog").addEventListener("close",()=>setTimeout(UM,0)),P("#global-music-open").onclick=bu,P("#global-music-pause").onclick=()=>Lt==null?void 0:Lt.play(),P("#global-music-stop").onclick=()=>{Lt==null||Lt.stop(),Ht("已取消演奏。")},P("#skip-arrival").onclick=()=>F1(),gt&&(Si=!1,P("#director-toggle").setAttribute("aria-pressed","false"),P("#director-toggle").textContent="低动态模式 · 固定镜头",P("#director-toggle").disabled=!0),P("#director-toggle").onclick=()=>{Si=!Si,P("#director-toggle").setAttribute("aria-pressed",String(Si)),P("#director-toggle").innerHTML=`${Be("eye")}电影跟拍 · ${Si?"开":"关"}`,Si||Ya()},P("#director-return").onclick=()=>Ya(),P("#sustain-button").onclick=()=>Fc(!He.sustain),P("#about-button").onclick=()=>P("#about-dialog").showModal(),P("#sound-button").onclick=async()=>{if(He.setMuted(!He.muted),Lt==null||Lt.setMuted(He.muted),P("#sound-button").innerHTML=Be(He.muted?"mute":"sound"),P("#sound-button").setAttribute("aria-label",He.muted?"开启声音":"静音"),!He.muted)try{await He.init(),sr="",wr()}catch{Ht("浏览器未能启用声音。")}Ht(He.muted?"声音已关闭":"声音已开启")},document.addEventListener("fullscreenchange",()=>{Sg()}),P("#fullscreen-button").onclick=async()=>{const o=document.documentElement;try{document.fullscreenElement||document.webkitFullscreenElement?await(document.exitFullscreen||document.webkitExitFullscreen).call(document):await(o.requestFullscreen||o.webkitRequestFullscreen).call(o)}catch{Ht("当前窗口不支持全屏，可以在独立浏览器中打开。")}},$n("[data-nav]").forEach(o=>o.onclick=()=>{B!=="entering"&&(o.dataset.nav==="collection"||o.dataset.nav==="world"?P("#collection-dialog").showModal():ti())}),$n("[data-artwork]").forEach(o=>{o.onclick=()=>ju(Number(o.dataset.artwork)),o.addEventListener("pointerenter",()=>Su(Number(o.dataset.artwork)))}),P("[data-fantasy-dock]").onclick=()=>b0(Jo),$n("[data-collection]").forEach(o=>o.onclick=()=>{P("#collection-dialog").close(),Ro?b0(Number(o.dataset.collection)):Lu(Number(o.dataset.collection))}),$n("[data-close-dialog]").forEach(o=>o.onclick=()=>o.closest("dialog").close()),$n("dialog").forEach(o=>o.addEventListener("click",n=>{if(!(o.dataset.protected||o.dataset.lockBackdrop)&&n.target===o){const a=o.getBoundingClientRect();(n.clientX<a.left||n.clientX>a.right||n.clientY<a.top||n.clientY>a.bottom)&&o.close()}})),P("#wish-button").onclick=()=>{if(!ea){Ht("先继续画境流动，再唤起这场奇遇。");return}clearTimeout(zl);const o=Ee.actions[0];if(Zt(Ne)){const n=P(`#world-actions [data-action="${o.id}"]`);if(n){n.click(),Ht(br(Ne).response);return}}o.run(),N1(o),Uu++,Ht(br(Ne).response)},Hp(),P("#motion-button").onclick=()=>{ea=!ea,Ee.setMotion(ea),Hp()},P("#world-original").onclick=()=>Lu(Ne),P("#world-navigation").addEventListener("pointerover",o=>{var a,i;const n=(i=(a=o.target).closest)==null?void 0:i.call(a,"[data-world-jump]");n&&Su(Number(n.dataset.worldJump))}),P("#world-navigation").onclick=o=>{const n=o.target.closest("[data-world-jump]");if(!n)return;const a=Number(n.dataset.worldJump);a!==Ne&&Lr(a)},P("#zen-button").onclick=()=>oa(!0),P("#explore-button").onclick=()=>{_o&&Ya(!1),lr()},P("#explore-exit").onclick=()=>cp(),P("#explore-jump").addEventListener("pointerdown",o=>{var n,a;o.preventDefault(),(n=j==null?void 0:j.input)==null||n.pressJump(),(a=j==null?void 0:j.input)==null||a.hold("up",!0)}),P("#explore-fly").addEventListener("pointerdown",o=>{var n;o.preventDefault(),(n=j==null?void 0:j.input)==null||n.pressFly()}),P("#explore-down").addEventListener("pointerdown",o=>{var n;o.preventDefault(),(n=j==null?void 0:j.input)==null||n.hold("down",!0)});for(const o of["pointerup","pointercancel","pointerleave"])P("#explore-jump").addEventListener(o,()=>{var n;return(n=j==null?void 0:j.input)==null?void 0:n.hold("up",!1)}),P("#explore-down").addEventListener(o,()=>{var n;return(n=j==null?void 0:j.input)==null?void 0:n.hold("down",!1)});P("#explore-act").onclick=()=>Bm(),P("#explore-photo").onclick=()=>up(),P("#about-keymap").onclick=()=>{P("#about-dialog").close(),Qm()},P("#keymap-reset").onclick=()=>{Do.reset(),j0("已恢复默认按键。")},aL(),OM(),P("#zen-exit").onclick=()=>oa(!1),window.addEventListener("pointerdown",o=>{Ba&&o.pointerType!=="mouse"&&(c0.down={x:o.clientX,y:o.clientY,at:performance.now()})},!0),window.addEventListener("pointerup",o=>{var i,s;const n=c0.down;if(c0.down=null,!Ba||o.pointerType==="mouse"||!n||!((s=(i=o.target)==null?void 0:i.closest)!=null&&s.call(i,"#stage")))return;const a=performance.now();if(a-n.at>350||Math.hypot(o.clientX-n.x,o.clientY-n.y)>14){c0.last=0;return}a-c0.last<360?(c0.last=0,c0.exitedAt=a,oa(!1)):c0.last=a},!0),P("#reload-button").onclick=()=>location.reload(),P("#frame-error-reload").onclick=()=>location.reload(),P("#frame-error-home").onclick=()=>pL(),P("#fallback-collection").onclick=()=>P("#collection-dialog").showModal(),P("#keyboard").addEventListener("pointerdown",async o=>{const n=o.target.closest("[data-midi]");if(!n||o.button!==0)return;o.preventDefault();const a=Number(n.dataset.midi);Ka.set(o.pointerId,a),n.setPointerCapture(o.pointerId);try{if(!await He.init()||!Ka.has(o.pointerId))return;Cl(a,`pointer-${o.pointerId}`)}catch{Ht("未能启用音频，请检查浏览器声音权限。")}});const e=o=>{const n=Ka.get(o.pointerId);n!==void 0&&(as(n,`pointer-${o.pointerId}`),Ka.delete(o.pointerId))};P("#keyboard").addEventListener("pointerup",e),P("#keyboard").addEventListener("pointercancel",e);const t={KeyA:0,KeyW:1,KeyS:2,KeyE:3,KeyD:4,KeyF:5,KeyT:6,KeyG:7,KeyY:8,KeyH:9,KeyU:10,KeyJ:11,KeyK:12};window.addEventListener("keydown",o=>{if(Rn)return;if(Le!=null&&Le.active){if(o.ctrlKey||o.metaKey||o.altKey||/^(Shift|Control|Alt|Meta|OS)/.test(o.code))return;if(Do.matches("zen",o)){o.preventDefault(),oa(!Ba);return}if(o.code==="KeyM"){P("#sound-button").click();return}o.preventDefault(),B1();return}if(o.repeat||o.ctrlKey||o.metaKey||o.altKey||/INPUT|TEXTAREA|SELECT/.test(o.target.tagName)||P("dialog[open]")||B==="welcome")return;const n=B==="piano"?null:Do.actionFor(o);if(n==="zen"&&J8()){o.preventDefault(),oa(!Ba);return}if(n==="keymap"){o.preventDefault(),Qm();return}if(!(B==="arriving"&&o.code!=="Escape")){if(j){if(o.code==="Escape"||n==="explore"){if(o.preventDefault(),o.code==="Escape"&&j.input.locked||performance.now()-kg<250)return;o.code==="Escape"?Oe!=null&&Oe.active?Oe.close():j.ride?cs(j):Ba?oa(!1):cp():cp();return}if(n==="interact"){o.preventDefault(),Bm();return}if(n==="photo"){o.preventDefault(),up();return}if(o.code==="Enter"&&(Oe!=null&&Oe.active)){o.preventDefault(),Oe.request();return}if(["forward","back","left","right","run","jump","descend"].includes(n))return}if(n==="explore"&&B==="gallery"){o.preventDefault(),lr()||Ht("大厅暂时还不能漫步。");return}if(n==="explore"&&B==="world"){if(o.preventDefault(),!os(Ee)){Ht("这个画境暂时还不能漫步。");return}_o&&Ya(!1),lr();return}if(n==="photo"&&B==="world"){o.preventDefault(),up();return}if(o.code==="Escape"){Ba?oa(!1):_o?Ya():Sm();return}if(B==="piano"){if(o.code==="Space"){o.preventDefault(),Fc(!0);return}if(o.code==="KeyZ"||o.code==="KeyX"){Cs=Ye.clamp(Cs+(o.code==="KeyZ"?-1:1),1,7),P("#octave-label").textContent=`C${Cs}`,Ht(`键盘音区：C${Cs} — C${Cs+1}`);return}if(t[o.code]!==void 0){o.preventDefault();const a=(Cs+1)*12+t[o.code];tl.set(o.code,a),Cl(a,o.code);return}}if(o.code==="KeyP"&&zu(),o.code==="KeyM"&&P("#sound-button").click(),B==="preview"&&["ArrowLeft","ArrowRight"].includes(o.code)){o.preventDefault();const a=Fa(Ne)?_n.map(s=>s.index):[...en.map(s=>s.index),Jo],i=Math.max(0,a.indexOf(Ne));b0(a[(i+(o.code==="ArrowRight"?1:a.length-1))%a.length])}}}),window.addEventListener("keyup",o=>{tl.has(o.code)&&(as(tl.get(o.code),o.code),tl.delete(o.code)),o.code==="Space"&&B==="piano"&&Fc(!1)}),window.addEventListener("blur",()=>{B==="piano"&&is(),Xo=null}),document.addEventListener("visibilitychange",()=>{document.hidden&&B==="piano"&&is(),Xp=!1,bg()})}let Hn=null;function nL(){var e;$n("[data-key]").forEach(t=>{t.textContent=Et(t.dataset.key)}),$n('[data-key-group="move"]').forEach(t=>{t.textContent=cg()}),$n("[data-key-title]").forEach(t=>{t.title=`${t.dataset.titlePrefix||""} / ${Et(t.dataset.keyTitle)}`}),Oe==null||Oe.refreshLabels(),G1(!0),document.fullscreenElement&&Sg(),(e=j==null?void 0:j.ride)!=null&&e.hintRaw&&(P("#explore-ride-hint").textContent=Ng(j.ride.hintRaw)),Oi()}function j0(e){P("#keymap-status").textContent=e||""}function Oi(){const e=P("#keymap-list");if(!e)return;let t="";const o=[];for(const n of Do.actions){n.group!==t&&(t=n.group,o.push(`<h3>${t}</h3>`));const a=Hn===n.id;o.push(`<div class="keymap-row${a?" waiting":""}"><span>${n.label}</span><button class="keymap-key" data-bind="${n.id}" aria-label="${n.label}：当前按键 ${Et(n.id)}，点击后按下新的键">${a?"请按键…":Et(n.id)}</button></div>`)}o.push('<h3>固定</h3><div class="keymap-row fixed"><span>退一步 / 返回</span><kbd>Esc</kbd></div><div class="keymap-row fixed"><span>钢琴 · 静音</span><kbd>P</kbd><kbd>M</kbd></div><div class="keymap-row fixed"><span>移动（始终可用）</span><kbd>↑ ↓ ← →</kbd></div>'),e.innerHTML=o.join(""),e.querySelectorAll("[data-bind]").forEach(n=>n.onclick=()=>{var a;Hn=Hn===n.dataset.bind?null:n.dataset.bind,j0(Hn?"按下新的键；Esc 取消。":""),Oi(),Hn&&((a=e.querySelector(`[data-bind="${Hn}"]`))==null||a.focus())})}function aL(){const e=P("#keymap-dialog");e.addEventListener("keydown",t=>{var s,r,l,u;if(!Hn)return;if(t.preventDefault(),t.stopPropagation(),t.code==="Escape"){Hn=null,j0("已取消。"),Oi();return}const o=Hn;if(/^(Alt|Meta|OS)/.test(t.code)||/^Control/.test(t.code)&&o!=="descend")return;const n=Do.set(o,t.code);if(!n.ok){const c=n.owner?(s=Do.actions.find(f=>f.id===n.owner))==null?void 0:s.label:"";j0(n.reason==="reserved"?`${du(t.code)} 是固定键，换一个吧。`:n.reason==="taken"?`${Et(n.owner)} 正被「${c}」使用，先给「${c}」换个键。`:"这个键不能用。");return}Hn=null;const a=((r=Do.actions.find(c=>c.id===o))==null?void 0:r.label)||o,i=n.swapped?(l=Do.actions.find(c=>c.id===n.swapped))==null?void 0:l.label:"";j0(i?`「${a}」改为 ${Et(o)}，与「${i}」互换（现为 ${Et(n.swapped)}）。`:`「${a}」改为 ${Et(o)}。`),Oi(),(u=e.querySelector(`[data-bind="${o}"]`))==null||u.focus()},!0),e.addEventListener("cancel",t=>{Hn&&(t.preventDefault(),Hn=null,j0("已取消。"),Oi())}),e.addEventListener("close",()=>{Hn=null,j0("")}),Do.onChange(()=>nL()),Oi()}function Qm(){if(B==="piano"||B==="welcome")return;const e=P("#keymap-dialog");e.open||(A8(),Hn=null,j0(""),Oi(),e.showModal())}let Le=null,Bg=0,Il=!1;function Hg(){var e;try{if(new URLSearchParams(location.search).get("intro")==="0"||((e=window.localStorage)==null?void 0:e.getItem("vincent-skip-intro"))==="1")return!0}catch{}return!1}let d0=null,jg=null;function Kg(){return{THREE:Jp,renderer:ke,scene:no,camera:re,gallery:ye,artworks:en,homePosition:ga,homeTarget:Qa,fov:k0,reducedMotion:gt,welcomeScreen:document.querySelector("#welcome-screen"),getAudio:()=>He.context&&He.master?{context:He.context,destination:He.master,muted:He.muted}:null}}function iL(e){var t;if(!(d0||Le||Il||Hg()))try{d0=ag(Kg()),(t=d0.prepare)==null||t.call(d0,{waitFor:e})}catch(o){console.error(o),d0=null}}function sL(){e0("gallery"),document.body.classList.add("intro-playing"),Bg=performance.now();try{Le=d0||ag(Kg()),d0=null,Le.start(),Le.done.then(Nc,Nc),Hg()&&Le.skip()}catch(e){console.error(e),Le=null,re.position.set(...Pa.entrance.position),z0(ga,Qa,3.2,k0),Nc()}}function B1(){if(Le!=null&&Le.active)try{Le.skip()}catch(e){console.error(e),Nc()}}function Nc(){if(Il)return;Il=!0;const e=Le;Le=null;try{e!=null&&e.stats&&(jg=e.stats)}catch{}e&&(re.position.copy(ga),jo.copy(Qa),re.fov=k0,re.updateProjectionMatrix(),setTimeout(()=>{var t;try{(t=e.dispose)==null||t.call(e)}catch(o){console.error(o)}},0)),Mo={yaw:0,pitch:0},document.body.classList.remove("intro-playing"),document.body.classList.add("intro-done"),setTimeout(()=>document.body.classList.remove("intro-done"),1600),B==="gallery"&&P("#begin-button").focus({preventScroll:!0}),sr="",setTimeout(ZM,1400)}function jp(e){fl==null||fl.remove(),document.body.dataset.mode="error",P("#loader").classList.add("loaded"),P("#error-message").textContent=e,P("#error-panel").hidden=!1}function rL(){var e,t,o;try{const n=document.createElement("canvas").getContext("webgl2");return n?((o=(t=(e=n.getExtension)==null?void 0:e.call(n,"WEBGL_lose_context"))==null?void 0:t.loseContext)==null||o.call(t),!0):!1}catch{return!1}}function H1(){return Math.min(devicePixelRatio||1,innerWidth<760?1.15:1.35)}const Yr={};async function lL(){var e,t;if(oL(),f6(),!rL()){jp("当前浏览器不支持 WebGL2，无法打开三维展厅。请使用新版 Chrome、Edge 或 Safari 并开启硬件加速；也可以先浏览原作典藏。");return}document.body.dataset.mode="welcome",yn.idlePreload&&((t=(e=T2(en[0].id))==null?void 0:e.catch)==null||t.call(e,()=>{})),hc=FM(),fl=a6(Dp,[...en,..._n],()=>{sL(),He.init().catch(()=>!1)}),window.addEventListener("pointerdown",()=>{Le!=null&&Le.active&&performance.now()-Bg>350&&B1()},!0);for(const o of["pointermove","pointerdown","keydown","wheel","touchstart"])window.addEventListener(o,()=>{qu=performance.now()},{capture:!0,passive:!0});try{ke=new _5({antialias:!0,alpha:!1,powerPreference:"high-performance"}),ke.setPixelRatio(H1()),ke.setSize(innerWidth,innerHeight),ke.toneMapping=e2,ke.toneMappingExposure=Bi.inside,ke.shadowMap.enabled=!0,ke.shadowMap.type=D5,ke.info.autoReset=!1,ke.domElement.setAttribute("aria-label","交互式三维艺术展厅"),P("#stage").appendChild(ke.domElement),no=new Zp;const o=new p2,n=new W5(ke);no.environment=n.fromScene(o,.04).texture,no.environmentIntensity=.32,o.dispose(),n.dispose(),no.background=dg.clone(),no.fog=null,re=new G5(k0,innerWidth/innerHeight,.1,Wc),re.position.copy(ga),re.lookAt(jo),gr=L3();const a=new V5,i=new Promise((c,f)=>{a.onProgress=(h,m,d)=>{P("#loading-bar").style.width=`${m/d*100}%`,P("#loading-text").textContent=`正在迎接光与色彩 ${m} / ${d}`},a.onLoad=c,a.onError=h=>f(new Error(`原作素材加载失败：${h}`))});await x3();const s=({label:c,index:f,total:h})=>{P("#loading-text").textContent=`正在建造${c}（${f+1} / ${h}）`,P("#loading-bar").style.width=`${Math.round((f+.5)/h*100)}%`};ye=await ob(a,gr,{renderer:ke,quality:Sr()||innerWidth<760?"low":"high",onProgress:s}),no.add(ye.group),await i,Ro=new K5(ke,new qi(innerWidth,innerHeight,{type:Ui,samples:Og()})),Ro.addPass(new Y5(no,re)),x0=new fr(new Ln(innerWidth,innerHeight),.22,.7,1.05),Ro.addPass(x0),Qo=d3(ye.paintingMeshes[0].material.map,re.aspect,en[0].ratio),Fo=v2.createPass(ye.fantasy.texture,re.aspect,tn.ratio),Fo.enabled=!1,Vo=n6(),Ro.addPass(Vo),Ro.addPass(Qo),Ro.addPass(Fo),Ro.addPass(new h3),tL(),Oe=J6({canvas:ke.domElement,root:Dp,getTitle:()=>Qt(Ne).title,notify:Ht,keyLabel:Et,getAudio:()=>He.context&&He.master?{context:He.context,destination:He.master}:null,onChange:()=>{j&&(j.promptKey="")}}),aa=rg({base:ke.getPixelRatio(),enabled:yn.adaptivePixelRatio,apply:Vg,startLevel:Xu(),floor:U1}),ia=tM({root:P("#explore-ui"),getAudio:()=>He.context&&He.master?{context:He.context,destination:He.master}:null}),e0("welcome"),Kp(),window.addEventListener("resize",Kp),Yg(),P("#loading-text").textContent="正在调校画框与大理石反光";const r=performance.now();await Pm(),Yr.museumShaders=Math.round(performance.now()-r),ke.setAnimationLoop(Xg),P("#loading-text").textContent="正在唤醒首幅画境的笔触与天穹";try{Fo.enabled=!0,Ro.render()}catch(c){console.error(c)}finally{Fo.enabled=!1}const l=performance.now();await V1(en[0].id,us(0)),Yr.firstWorld=Math.round(performance.now()-l),Yr.ready=Math.round(performance.now()),console.info("[boot] 启动耗时",JSON.stringify(Yr)),P("#loader").classList.add("loaded"),fl.ready();const u=Pm();iL(u),Y8(),window.__museum={get state(){return B},get selected(){return Ne},get sceneInfo(){return{calls:ke.info.render.calls,triangles:ke.info.render.triangles,geometries:ke.info.memory.geometries,textures:ke.info.memory.textures}},get audioInfo(){var c;return{context:((c=He.context)==null?void 0:c.state)||"not-started",voices:He.voices.size,sustain:He.sustain,muted:He.muted,heldNotes:ei.size,outputLevel:He.outputLevel}},get audioContext(){return He.context},get bootTimings(){return{...Yr}},get debugRenderer(){return ke},get debugScene(){return no},get debugCamera(){return re},get musicFadeGain(){return(Lt==null?void 0:Lt.fadeGain)??1},get pianoTargets(){return ye.piano.keys.map(c=>{const f=c.getWorldPosition(new F).project(re);return{midi:c.userData.midi,x:(f.x+1)*innerWidth/2,y:(1-f.y)*innerHeight/2}})},get keyCount(){return ye.piano.keys.length},get phonographInfo(){const c=ye==null?void 0:ye.phonograph;if(!c)return null;const f=c.group.getWorldPosition(new F).add(new F(0,1.9,0)).project(re);return{playing:c.playing,view:(At==null?void 0:At.id)==="phonograph",spot:ye.phonographSpot,x:(f.x+1)*innerWidth/2,y:(1-f.y)*innerHeight/2}},get pressedKeys(){return ye.piano.keys.filter(c=>c.userData.pressed).map(c=>c.userData.midi)},get playbackInfo(){return{...Ua,detectedNotes:[...Wp]}},get arrivalInfo(){return Yn===null?null:{style:Ne,progress:Ma,name:hg(Ne)}},get actionInfo(){return((Ee==null?void 0:Ee.actions)||[]).map(c=>({id:c.id,label:c.label,position:c.position}))},get loadedWorlds(){return[...qo.keys()]},get preloadInfo(){var c;return{budget:Yu(),gpu:_g(),cached:qo.size,building:ts,hint:ns,next:((c=Ic())==null?void 0:c.index)??null,priority:q1().map(f=>Qt(f).id),failed:[...Tl],...Za,evicted:Za.evicted.slice(),order:Za.order.slice()}},get activeWorldId(){return B==="world"?Qt(Ne).id:null},get fantasyInfo(){var c;return{hasDrawing:!!Qn(),revision:yp(),studioOpen:Rn,cached:qo.has(tn.id),worldSignature:((c=qo.get(tn.id))==null?void 0:c.signature)||null}},get worldInteractionCount(){return Uu},get motionEnabled(){return ea},get cameraPosition(){return re.position.toArray()},get cameraTarget(){return jo.toArray()},get directorInfo(){return _o?{id:_o.id,progress:_o.elapsed/_o.duration,elapsed:_o.elapsed,duration:_o.duration}:null},get preparationInfo(){return Object.fromEntries(ug)},get perfInfo(){return{...(aa==null?void 0:aa.info)||{},pixelRatio:ke.getPixelRatio(),idlePreload:yn.idlePreload,flags:{...yn},lite:document.documentElement.classList.contains("perf-lite")}},get buildInfo(){return{building:ts,urgent:[...gu].map(c=>c.id),worlds:Object.fromEntries([...yu].map(([c,f])=>{var h;return[c,{ms:f.ms,...((h=f.yielder)==null?void 0:h.info)||{chunked:!1}}]}))}},get exploreWarmInfo(){return Object.fromEntries(xr)},get smoothInfo(){return Vp.info},resetSmooth(){Vp.reset()},get longTasks(){return(hc==null?void 0:hc.info)??null},get memoryInfo(){var c;return{geometries:ke.info.memory.geometries,textures:ke.info.memory.textures,programs:((c=ke.info.programs)==null?void 0:c.length)??null,worlds:qo.size,heapMB:performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null,audio:He.cacheInfo??null}},get frameInfo(){return Sc.slice(-240)},get localMotionTime(){return vu},get entranceValue(){var c;return((c=Ee==null?void 0:Ee.entranceValue)==null?void 0:c.call(Ee))??null},get parallaxOffset(){return ta.toArray()},get transitionInfo(){return Xn===null?null:{style:Ne,name:C1(Ne).name,progress:(yr||Qo).uniforms.progress.value}},get cameraReady(){return!["entering","arriving","welcome"].includes(B)&&!(Le!=null&&Le.active)&&!Co&&!_o&&Xn===null&&!(j&&j.phase!=="walking")},get exploreInfo(){return R8()},get museumInfo(){var c,f,h,m;return{zone:((c=ye==null?void 0:ye.museum)==null?void 0:c.zone)??null,hall:ls(),cameraHall:zr(),view:(At==null?void 0:At.id)??null,stats:((h=(f=ye==null?void 0:ye.museum)==null?void 0:f.stats)==null?void 0:h.call(f))??null,timings:((m=ye==null?void 0:ye.museum)==null?void 0:m.timings)??null}},get introInfo(){var c;return{active:!!(Le!=null&&Le.active),finished:Il,progress:(Le==null?void 0:Le.progress)??(Il?1:0),prepared:!!((c=Le||d0)!=null&&c.prepared),stats:(Le==null?void 0:Le.stats)??jg}},get keymap(){return Do.toJSON()},get photoInfo(){return Oe?{active:Oe.active,count:Oe.count,photos:Oe.photos,zoom:Oe.zoom}:null},get ambienceInfo(){return{key:sr,ducked:zc,modern:typeof He.setAmbienceDuck=="function",ids:Array.isArray(He.ambienceIds)?[...He.ambienceIds]:null,world:He.ambienceWorld??null}},get musicInfo(){var f;const c=(Zn==null?void 0:Zn.DEFAULT_TRACK_ID)??"nocturne-saint-remy";return{loaded:!!Lt,defaultId:c,defaultIndex:((f=Lt==null?void 0:Lt.indexOfTrack)==null?void 0:f.call(Lt,c))??null,trackCount:(Lt==null?void 0:Lt.trackCount)??null,currentIndex:(Lt==null?void 0:Lt.currentIndex)??null,currentTitle:(Lt==null?void 0:Lt.currentTitle)??null,state:Ua.state}},get zen(){return Ba},get frameErrorInfo(){return{consecutive:cr,total:ol,paused:Tu}},get dialogInfo(){const c=document.querySelector("dialog[open]"),f=c?Bp.get(c):null;return{id:(c==null?void 0:c.id)||null,guarded:!!(f&&performance.now()<f.until),protected:!!(c!=null&&c.dataset.protected),lottery:(zi==null?void 0:zi.id)??null,lotteryTitle:(zi==null?void 0:zi.title)??null,draws:Mg}},get fullscreenInfo(){return{fullscreen:!!document.fullscreenElement,keyboardLocked:Mr()}},get artworkTargets(){return ye.paintingMeshes.map(c=>{const f=c.getWorldPosition(new F).project(re);return{index:c.userData.index,x:(f.x+1)*innerWidth/2,y:(1-f.y)*innerHeight/2,depth:f.z}})},get fantasyTarget(){const f=ye.paintingMeshes[Jo].getWorldPosition(new F).project(re);return{index:Jo,x:(f.x+1)*innerWidth/2,y:(1-f.y)*innerHeight/2,depth:f.z}}}}catch(o){console.error(o),jp(o.message.includes("原作")?o.message:"当前设备未能启动 WebGL 三维画面。请开启浏览器硬件加速，或点击下方浏览原作典藏。")}}function Yg(){try{const e=matchMedia(`(resolution: ${devicePixelRatio||1}dppx)`);if(typeof e.addEventListener!="function")return;e.addEventListener("change",()=>{Kp(),Yg()},{once:!0})}catch{}}function cL(){const e=H1();aa&&Math.abs(aa.info.base-e)<.01||(ke.setPixelRatio(e),Ro==null||Ro.setPixelRatio(e),aa&&(aa=rg({base:e,enabled:yn.adaptivePixelRatio,apply:Vg,startLevel:Xu(),floor:U1}),Ug(aa.level),qg(aa.level)))}function Kp(){Ec=null,cL(),re.aspect=innerWidth/innerHeight,re.updateProjectionMatrix(),ke.setSize(innerWidth,innerHeight),Ro.setSize(innerWidth,innerHeight),Qo.uniforms.aspect.value=re.aspect,Fo&&(Fo.uniforms.aspect.value=re.aspect),Vo.uniforms.resolution.value.set(innerWidth*ke.getPixelRatio(),innerHeight*ke.getPixelRatio()),B==="preview"&&b0(Ne),B==="world"&&!j&&!_o&&(re.fov=Math.min(85,Ee.view.fov+Math.max(0,1/re.aspect-1)*14),re.updateProjectionMatrix())}let cr=0,ol=0,Tu=!1;const uL=45;function Xg(e){try{hL(e),cr=0}catch(t){fL(t)}}function fL(e){if(cr++,ol++,(ol<=3||ol%300===0)&&console.error(`[画面帧错误 ${ol}]`,e),cr===1&&(j!=null&&j.ride))try{cs(j,{quiet:!0})}catch{}if(cr>=uL&&!Tu){Tu=!0;try{ke.setAnimationLoop(null)}catch{}try{oa(!1)}catch{}P("#frame-error").hidden=!1}}function pL(e){P("#frame-error").hidden=!0,cr=0;try{if(B==="entering"){location.reload();return}B!=="welcome"&&ti()}catch(t){console.error(t)}Tu=!1,$c=0,ke.setAnimationLoop(Xg)}let dL=null;function Zg(e,t){if(!e)return;const o=Math.round(Math.min(1,Math.max(0,Number.isFinite(t)?t:0))*2e3)/2e3;e._bar!==o&&(e._bar=o,e.style.transform=`scaleX(${o})`)}let $c=0,Yp=0,Xp=!1;function hL(e){var s,r,l;if(Yp>4&&!document.hidden&&((B==="welcome"&&!document.querySelector(".welcome-screen.departing"))||document.querySelector("dialog[open]"))&&Yp%5!==0){$c=e;Yp++;return}const t=$c?(e-$c)/1e3:.016,o=document.hidden?0:Math.min(t,.06);if($c=e,fn+=o,ea&&["world","arriving"].includes(B)&&(vu+=o),Sc.push({dt:Math.round(t*1e3),state:B,at:fn}),Sc.length>240&&Sc.shift(),Yp++,!document.hidden&&Xp){const u=t*1e3;Vp.sample(u,u>=50?ts?`${B}+build:${ts}`:ma.size?`${B}+warm`:B:"",fn)}Xp=!document.hidden,aa==null||aa.sample(t,!document.hidden&&B!=="welcome"&&Xn===null&&!ma.size&&!(Oe!=null&&Oe.pending));const n=!gt&&!Xo&&!document.hidden&&!document.querySelector("dialog[open]")&&B!=="welcome",a=1-Math.exp(-o*4.5);ta.x=Ye.lerp(ta.x,n?dl.x:0,a),ta.y=Ye.lerp(ta.y,n?dl.y:0,a);const i=!!(Le!=null&&Le.active);if(i)try{Le.update(o,fn)}catch(u){console.error(u),B1()}else if(j)$8(o);else if(_o&&B==="world")ea&&J4(re,jo,_o,o)&&Ya(!1);else if(Co){const u=Math.min((fn-Co.start)/Co.duration,1),c=l3(u);re.position.lerpVectors(Co.from,Co.to,c),jo.lerpVectors(Co.fromTarget,Co.toTarget,c),re.fov=Ye.lerp(Co.fromFov,Co.toFov,c),re.updateProjectionMatrix(),u===1&&(Co=null)}else if(B==="gallery"&&At){const u=At,c=gt?0:ta.x,f=gt?0:ta.y;Fs.subVectors(u.target,u.position);const h=Math.max(1,Fs.length()/30);Es.set(-Fs.z,0,Fs.x),Es.lengthSq()<1e-8?Es.set(1,0,0):Es.normalize();const m=Zf.copy(u.position).addScaledVector(Es,c*.55);m.y=Ye.clamp(u.position.y+Mo.pitch*1.2-f*.18,u.position.y-2.6,u.position.y+2.6),re.position.lerp(m,1-Math.exp(-o*3)),Fs.applyAxisAngle(m8,Mo.yaw*1.2),rp.copy(Es).multiplyScalar(c*1.3*h),rp.y+=(-Mo.pitch*8-f*.6)*h,jo.lerp(Qf.copy(m).add(Fs).add(rp),1-Math.exp(-o*3))}else if(B==="gallery"){const u=Zf.set(Ye.clamp(Math.sin(Mo.yaw)*21+ga.x+ta.x*.65,No.x0+6,No.x1-6),ga.y+Mo.pitch*5-ta.y*.25,ga.z+(1-Math.cos(Mo.yaw))*4);re.position.lerp(u,1-Math.exp(-o*3)),jo.lerp(Qf.set(Mo.yaw*-6+ta.x*1.45,Qa.y-Mo.pitch*3-ta.y*.6,Qa.z),1-Math.exp(-o*3))}else if(B==="world"){const u=Ee.view,c=u.orbitScale,f=Math.min(c*.08,1.5),h=gt?0:ta.x,m=gt?0:ta.y;re.position.lerp(Zf.set(u.position[0]+Math.sin(Mo.yaw)*c*.3+h*f,u.position[1]+Mo.pitch*c*.12-m*f*.5+(ea?Math.sin(fn*.17)*.035:0),u.position[2]-Math.abs(h)*f*.12),1-Math.exp(-o*2.5)),jo.lerp(Qf.set(u.target[0]-Mo.yaw*c+h*f*2.4,u.target[1]+Mo.pitch*c*.65-m*f*1.2,u.target[2]),1-Math.exp(-o*2.5))}if(Xn!==null){const u=C1(Ne),c=yr||Qo,f=Math.min((fn-Xn)/(u.duration*(gt?.4:1)),1);if(c.uniforms.progress.value=f,f>=.5&&!pl){ye.group.visible=!1,Ee&&(Ee.group.visible=!1),Ee=ir,Ee.group.visible=!0;const h=Ee.view;no.fog=Zt(Ne)&&Ee.fog||null,no.environmentIntensity=h.environment,no.background=new Yi(h.background),Co=null,re.far=1800,[x0.strength,x0.radius,x0.threshold]=h.bloom,Mo={yaw:0,pitch:0},Uu=0,pl=!0,wr(),vu=0;const m=Zt(Ne);Vo.enabled=!m,m||(Vo.uniforms.style.value=Ne,Vo.uniforms.uEntrance.value=gt?1:0),(s=Ee.setEntrance)==null||s.call(Ee,gt?1:0),Ne!==0&&!gt&&(Yn=fn,Ma=0,Vo.uniforms.amount.value=0),P("#arrival-name").textContent=hg(Ne),Z8(),pl=!0}ke.toneMappingExposure=Ye.lerp(pg,ir.view.exposure,Ye.smoothstep(f,.4,.87)),f>.63&&P("#transition-caption").classList.remove("visible"),f===1&&(Xn=null,c.uniforms.transitionActive.value=0,Zt(Ne)&&(Fo.enabled=!1,Qo.enabled=!0,Qo.uniforms.transitionActive.value=0,yr=null),Yn===null&&(Yn=fn,Ma=0,Vo.uniforms.amount.value=gt?1:0,Vo.uniforms.uEntrance.value=gt?1:0,(r=Ee.setEntrance)==null||r.call(Ee,gt?1:0)),e0("arriving"))}Yn!==null&&(Ma=Math.min((fn-Yn)/(gt?.35:$M(Ne)),1),xu(re,jo,Ee.view,Ne,Ma,gt),Vo.uniforms.amount.value=gt?1:Ma,Vo.uniforms.uEntrance.value=gt?1:Ma,(l=Ee.setEntrance)==null||l.call(Ee,gt?1:Ma),Zg(dL||(dL=P("#arrival-progress")),Ma),Ma===1&&Xn===null&&F1()),i||re.lookAt(jo),re.updateMatrixWorld(),t8(),wr(),v8(),ye.group.visible&&(a8(),s8(fn),ye.update(fn,o,re),Xn===null&&Yn===null&&!["entering","world","arriving"].includes(B)&&Ag(!1,o)),M8(),Ee!=null&&Ee.group.visible&&Ee.update(fn,o,re),W1(),Qo.uniforms.time.value=fn,Qo.uniforms.paintingGain.value=.98/ke.toneMappingExposure,Fo&&(Fo.uniforms.time.value=fn,Fo.uniforms.paintingGain.value=Qo.uniforms.paintingGain.value),ke.info.reset(),Ro.render(),Oe!=null&&Oe.pending&&Oe.capture()}lL();export{Qn as a,tn as f,k3 as g,xp as s};
