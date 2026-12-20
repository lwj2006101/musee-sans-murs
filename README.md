# 无墙美术馆 · Musée Sans Murs

> **没有高墙与围栏的三维艺术馆，向所有人敞开。**  
> 纯前端 WebGL2（Three.js）+ Web Audio 实时音频引擎 · 零后端依赖 · 支持根路径与任意子路径静态部署。

---

## 核心特色

1. **十三幅西方艺术大师公有领域原作 × 十三重实时 3D 沉浸画境**
   - **西翼 · 梵高展厅（6 件）**：《星月夜》《盛开的杏花》《罗纳河上的星夜》《麦田群鸦》《向日葵》《夜间露天咖啡座》
   - **东翼 · 莫奈展厅（7 件）**：《日出·印象》《阿让特伊的罂粟花田》《韦特伊花园》《普尔维尔悬崖散步》《退潮的普尔维尔》《荷兰的郁金香花田与风车》《晨雾中的浮冰》
   - 每重画境均支持**自由漫步**与**画境专属交互动作**（如「起旋星流」「摇落花雪」「点亮河岸星灯」「起风惊鸦」「拂动花原晨风」「燃亮长街夜灯」）。

2. **《素幅》观者自绘画室（第 14 重世界 · 以画起境）**
   - 在主厅西翼留白画布上用圆头画笔或宽锋刮刀自由落笔，支持自定义颜料、撤销/重做与本地存档；
   - 点击「**以画起境**」，程序将二维画布的色相、构图与笔势肌理实时转译为一座专属的 3D 山脊、水岸、天光与林影世界，直接步入自己的画中漫步。

3. **88 键实时合成三维三角钢琴 × 古典留声机唱片架（100% 版权合规）**
   - 内置 **10 首零版权风险 MIDI 曲库**（巴赫、贝多芬、肖邦、萨蒂公有领域名作 + 5 首原创印象派乐谱，总计仅 ~40 KB）；
   - 通过馆内 6 谐波非谐性物理弦音合成器 + 3.5 秒立体声大厅混响实时发声，**88 根 3D 琴键同步按压亮起**；
   - 支持观者随时拖拽导入本地 `.mid` / `.mp3` / `.wav` / `.m4a` 文件（仅浏览器本地私享，不上传服务器）。

4. **全 14 重画境原创环境声景（36 个 `.m4a` 声床与自然点缀，零 404）**
   - 涵盖夜风、蟋蟀、古钟、海浪、鸟鸣、云雀、蜜蜂、露天咖啡座、巴黎手风琴、远雷、群鸦与五声风铃，随画境切换自动平滑淡入淡出。

---

## 本地运行

需要 Python 3 或 Node.js（任选其一）：

```bash
# 方式一：Python（推荐，零依赖）
python serve.py 8188
# 浏览器打开 http://127.0.0.1:8188/

# 方式二：Node.js
npx serve . -l 8188
```

---

## 一键公网部署（已内置全平台配置，支持子路径与根路径）

本项目已全部改用**相对路径**（`./assets/`、`./paintings/`、`./ambience/`、`./music/`），无需构建步骤，直接部署当前目录即可：

### 1. TRAE 插件市场「一键部署」（参赛推荐）
1. 用 **TRAE IDE** 打开本目录 `musee-sans-murs-deploy`；
2. 在 TRAE 插件市场搜索并调用官方部署插件（如 EdgeOne Pages / Vercel / 静态托管一键部署）；
3. 发布目录填 `.`（当前根目录），部署后确认访问权限设为**公开可访问**，复制公网链接填入作品帖。

### 2. Cloudflare Pages（国内可直连、免费无限流量）
- 登录 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**；
- 直接拖入本文件夹（已包含 `_headers` 缓存与 MIME 配置），5 秒生成 `*.pages.dev` 公开链接。

### 3. Vercel（免费、自动 HTTPS）
- 命令行运行 `npx vercel --prod`（已包含 `vercel.json`），或在 Vercel 网页端导入仓库（Framework Preset 选 `Other`，Output Directory 留空）。

### 4. Netlify Drop / GitHub Pages
- **Netlify Drop**：访问 `app.netlify.com/drop`，直接拖入本文件夹（已包含 `netlify.toml`）；
- **GitHub Pages**：推送本目录至仓库后在 `Settings → Pages` 开启即可（支持 `https://<user>.github.io/<repo>/` 子路径）。

---

## 目录结构

```text
musee-sans-murs-deploy/
├── index.html          # 主入口（全相对路径 + Open Graph 元数据）
├── assets/             # 前端模块、Three.js、14 重三维画境引擎、Liquid Glass UI、曲库引擎
├── paintings/          # 13 幅公有领域名画高清原作
├── music/              # 10 首公有领域古典 + 原创印象派 MIDI 乐谱（~40 KB）
├── ambience/           # 36 个原创合成画境声床与点缀（.m4a）+ CREDITS.md
├── docs/               # 参赛作品帖完整文案 + 演示视频分镜脚本
├── serve.py            # 本地预览服务器（含完整 MIME 与缓存头）
├── package.json        # Node 脚本与托管平台元数据
├── vercel.json         # Vercel 部署与强缓存配置
├── netlify.toml        # Netlify 部署配置
└── _headers            # Cloudflare Pages 响应头配置
```

---

## 版权说明

详见 [`ambience/CREDITS.md`](./ambience/CREDITS.md)。所有画作均为公有领域原作，全部 MIDI 曲库与环境声景均为公有领域或本项目原创生成，无任何第三方受版权保护的商业音频。
