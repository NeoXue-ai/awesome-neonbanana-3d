<div align="center">

<h1>🍌 Awesome NeonBanana 3D</h1>

<p><strong>多层图片拼接 3D 立体画 · 2.5D 电影运镜 · 交互式分层爆炸画廊 · 零后端拖拽 DIY 工坊</strong></p>
<p><strong><a href="https://neonbanana.xyz">NeonBanana.xyz</a></strong> 官方配套开源项目 — 围绕 <strong>NeonBanana / Nano Banana 3</strong>（<code>gemini-nano-banana-3</code>）原生<strong>图层分解（Layer Decomposition）</strong>新玩法打造的精选画廊、Prompt 配方、逐层剥离 CLI 与轻量 3D 引擎合集。</p>

<p>
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers"><strong>🚀 在线体验 3D 画廊 (neonbanana.xyz)</strong></a> ·
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?studio=1"><strong>🛠️ 打开 DIY 3D 工坊</strong></a> ·
  <a href="https://neonbanana.xyz/blog/how-to-make-3d-images-with-nano-banana-3"><strong>📖 3D 拆层完整教程</strong></a> ·
  <a href="https://neonbanana.xyz"><strong>⚡ NeonBanana 免费生图站</strong></a> ·
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md"><strong>简体中文</strong></a> ·
  <a href="CONTRIBUTING.md">提交你的 3D 作品 (PR)</a>
</p>

<p>
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers"><img src="https://img.shields.io/badge/在线体验-neonbanana.xyz-e5ff00?style=flat-square&labelColor=050608" alt="在线体验 neonbanana.xyz 3D 画廊" /></a>
  <img src="https://img.shields.io/badge/Model-gemini--nano--banana--3-38bdf8?style=flat-square&labelColor=050608" alt="Nano Banana 3" />
  <img src="https://img.shields.io/badge/精选%203D%20场景-20-22c55e?style=flat-square&labelColor=050608" alt="场景数量" />
  <img src="https://img.shields.io/badge/运行时-%3C25KB%20零WebGL依赖-a855f7?style=flat-square&labelColor=050608" alt="极简轻量" />
  <a href="https://github.com/NeoXue-ai/awesome-neonbanana-3d/blob/main/LICENSE"><img src="https://img.shields.io/badge/License-MIT-f4f4f5?style=flat-square&labelColor=050608" alt="MIT 协议" /></a>
</p>

</div>

<p align="center">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?explode=1">
    <img src="assets/hero-demo.gif" alt="Awesome NeonBanana 3D — 多层 3D 视差与分层爆炸视图演示" width="780" />
  </a>
</p>

---

## ✨ 为什么「多层拼出 3D」如此震撼？

2026 年 12 月发布的 **Nano Banana 3** 带来了原生 **Layer Decomposition（图层分解）** 能力：一键将一张 2D 平面图拆成 **3–6 张全画布对齐的透明 PNG（RGBA）**，不仅主体边缘干净透明，底层的背景（`Layer 0`）还会自动 Inpaint 补全被遮挡的区域。

当你把这些透明图层按 Z 轴景深在浏览器中重新叠合，一张静态 AI 图瞬间变成**可触摸的立体微缩世界**：
- **零 AI 变形的 2.5D 电影运镜（Cinema Reel）**：真实精绘笔触零闪烁，平滑推进与 8 字环绕运镜尽显电影纵深。
- **一键「分层爆炸视图（Exploded View）」**：将 2D 画面斜向拉开成悬浮在三维空间的透明切片，直观展示每层的 Z 轴深度与发丝级透空结构。
- **60fps 丝滑 3D 悬停与手机陀螺仪视差**：弹簧阻尼物理跟随 + 表面动态高光反射。
- **零后端拖拽 DIY 工坊 + 单文件导出**：直接把你的 Nano Banana 3 多层透明 PNG 拖进网页调景深，一键导出 **< 6KB 运行时的独立单文件 `.html` 3D 卡片**（可嵌入任意博客/作品集）或 PR 配置文件。

<p align="center">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=kyoto-lantern-bridge&explode=1">
    <img src="assets/breakdown-workflow.png" alt="NeonBanana / Nano Banana 3 1+4 透明分层拆解流程图" width="780" />
  </a>
</p>

---

## 🖼️ 精选多层 3D 交互画廊（20 组真机 `gemini-nano-banana-3` 电影级作品）

> **以下全部 20 组覆盖 9 大品类的电影级作品均由真机 `gemini-nano-banana-3` 生成并通过「逐层剥离补全 + 语义 Alpha 蒙版」拆解为 4 张全画布对齐透明 PNG**（连人物背后被遮挡的木桥、天台、星盘与拱门都完整无损补全！）。点击任意作品卡片直达 **[neonbanana.xyz/zh-TW/nano-banana-3d-layers](https://neonbanana.xyz/zh-TW/nano-banana-3d-layers)** 实时旋转体验！

<p align="center">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers">
    <img src="assets/gallery-20-mosaic.jpg" alt="20 组真机 Nano Banana 3 多层 3D 电影级作品全览" width="780" />
  </a>
</p>

<table>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=kyoto-lantern-bridge&explode=1"><img src="scenes/kyoto-lantern-bridge/preview.png" alt="千灯古桥夜行" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=kyoto-lantern-bridge&explode=1">千灯古桥夜行</a></b><br/><code>anime</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=dunhuang-flying-apsara&explode=1"><img src="scenes/dunhuang-flying-apsara/preview.png" alt="敦煌飞天金箔舞" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=dunhuang-flying-apsara&explode=1">敦煌飞天金箔舞</a></b><br/><code>fantasy</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=obsidian-chronograph-float&explode=1"><img src="scenes/obsidian-chronograph-float/preview.png" alt="黑曜悬浮陀飞轮" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=obsidian-chronograph-float&explode=1">黑曜悬浮陀飞轮</a></b><br/><code>product</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=abyssal-whale-cathedral&explode=1"><img src="scenes/abyssal-whale-cathedral/preview.png" alt="深海光鲸穹顶" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=abyssal-whale-cathedral&explode=1">深海光鲸穹顶</a></b><br/><code>scifi</code> · <sub>4 层透明 PNG</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=cyber-shibuya-samurai&explode=1"><img src="scenes/cyber-shibuya-samurai/preview.png" alt="赛博涩谷光刃浪人" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=cyber-shibuya-samurai&explode=1">赛博涩谷光刃浪人</a></b><br/><code>cyberpunk</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=neon-sneaker-portal&explode=1"><img src="scenes/neon-sneaker-portal/preview.png" alt="跃迁荧光概念鞋" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=neon-sneaker-portal&explode=1">跃迁荧光概念鞋</a></b><br/><code>product</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=nordic-papercut-aurora&explode=1"><img src="scenes/nordic-papercut-aurora/preview.png" alt="极光立体剪纸盒" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=nordic-papercut-aurora&explode=1">极光立体剪纸盒</a></b><br/><code>papercut</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=orbital-crystal-astronaut&explode=1"><img src="scenes/orbital-crystal-astronaut/preview.png" alt="晶碎星云宇航员" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=orbital-crystal-astronaut&explode=1">晶碎星云宇航员</a></b><br/><code>scifi</code> · <sub>4 层透明 PNG</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=ghibli-sea-train-station&explode=1"><img src="scenes/ghibli-sea-train-station/preview.png" alt="浅海云端列车站" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=ghibli-sea-train-station&explode=1">浅海云端列车站</a></b><br/><code>anime</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=swiss-vinyl-kinetic&explode=1"><img src="scenes/swiss-vinyl-kinetic/preview.png" alt="新瑞士黑胶视觉" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=swiss-vinyl-kinetic&explode=1">新瑞士黑胶视觉</a></b><br/><code>editorial</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=jade-dragon-sanctuary&explode=1"><img src="scenes/jade-dragon-sanctuary/preview.png" alt="云海玉龙仙阁" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=jade-dragon-sanctuary&explode=1">云海玉龙仙阁</a></b><br/><code>fantasy</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=tokyo-mecha-hangar&explode=1"><img src="scenes/tokyo-mecha-hangar/preview.png" alt="零九号机甲整备库" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=tokyo-mecha-hangar&explode=1">零九号机甲整备库</a></b><br/><code>cyberpunk</code> · <sub>4 层透明 PNG</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=baroque-perfume-garden&explode=1"><img src="scenes/baroque-perfume-garden/preview.png" alt="丝绒玫瑰高定香水" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=baroque-perfume-garden&explode=1">丝绒玫瑰高定香水</a></b><br/><code>product</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=origami-koi-waterfall&explode=1"><img src="scenes/origami-koi-waterfall/preview.png" alt="折纸锦鲤跃龙门" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=origami-koi-waterfall&explode=1">折纸锦鲤跃龙门</a></b><br/><code>papercut</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=venice-floating-library&explode=1"><img src="scenes/venice-floating-library/preview.png" alt="威尼斯空中书阁" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=venice-floating-library&explode=1">威尼斯空中书阁</a></b><br/><code>architecture</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=celestial-clockwork-owl&explode=1"><img src="scenes/celestial-clockwork-owl/preview.png" alt="星盘齿轮圣枭" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=celestial-clockwork-owl&explode=1">星盘齿轮圣枭</a></b><br/><code>fantasy</code> · <sub>4 层透明 PNG</sub></td>
  </tr>
  <tr>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=brutalist-desert-monolith&explode=1"><img src="scenes/brutalist-desert-monolith/preview.png" alt="荒漠光影巨构" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=brutalist-desert-monolith&explode=1">荒漠光影巨构</a></b><br/><code>architecture</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=mars-glass-greenhouse&explode=1"><img src="scenes/mars-glass-greenhouse/preview.png" alt="火星玻璃温室穹顶" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=mars-glass-greenhouse&explode=1">火星玻璃温室穹顶</a></b><br/><code>scifi</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=miniature-bonsai-terrarium&explode=1"><img src="scenes/miniature-bonsai-terrarium/preview.png" alt="玻璃瓶云巅盆景" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=miniature-bonsai-terrarium&explode=1">玻璃瓶云巅盆景</a></b><br/><code>diorama</code> · <sub>4 层透明 PNG</sub></td>
    <td align="center" width="25%"><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=midnight-sakura-ramen-cat&explode=1"><img src="scenes/midnight-sakura-ramen-cat/preview.png" alt="樱夜拉面花猫" width="190" /></a><br/><b><a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=midnight-sakura-ramen-cat&explode=1">樱夜拉面花猫</a></b><br/><code>diorama</code> · <sub>4 层透明 PNG</sub></td>
  </tr>
</table>

<details>
<summary><b>📐 查看全部 20 组作品分层景深解剖（80 张透明 PNG）</b></summary>

- **千灯古桥夜行 (Kyoto Lantern River)** — [`scenes/kyoto-lantern-bridge/scene.json`](scenes/kyoto-lantern-bridge/scene.json)
  - 景深分层: `L0: 星河天灯远山 (-115px)` → `L1: 灯火河岸汤屋 (-42px)` → `L2: 古木桥栏栈道 (+46px)` → `L3: 红衣和服少女 (+122px)`
- **敦煌飞天金箔舞 (Dunhuang Silk Apsara)** — [`scenes/dunhuang-flying-apsara/scene.json`](scenes/dunhuang-flying-apsara/scene.json)
  - 景深分层: `L0: 石青金箔新月苍穹 (-115px)` → `L1: 夕照莫高石窟云崖 (-42px)` → `L2: 唐风朱金飞檐莲瓣 (+46px)` → `L3: 飞天仙子与流光琵琶 (+122px)`
- **黑曜悬浮陀飞轮 (Obsidian Tourbillon)** — [`scenes/obsidian-chronograph-float/scene.json`](scenes/obsidian-chronograph-float/scene.json)
  - 景深分层: `L0: 香槟金暗调影棚 (-115px)` → `L1: 黑曜石台与水珠 (-42px)` → `L2: 黑钛镂空陀飞轮表 (+46px)` → `L3: 悬浮金质齿轮环 (+122px)`
- **深海光鲸穹顶 (Abyssal Whale Cathedral)** — [`scenes/abyssal-whale-cathedral/scene.json`](scenes/abyssal-whale-cathedral/scene.json)
  - 景深分层: `L0: 深海圣光海渊 (-115px)` → `L1: 发光蓝鲸与古柱 (-42px)` → `L2: 海底哥特石拱门 (+46px)` → `L3: 复古铜盔潜水员 (+122px)`
- **赛博涩谷光刃浪人 (Cyber Shibuya Ronin)** — [`scenes/cyber-shibuya-samurai/scene.json`](scenes/cyber-shibuya-samurai/scene.json)
  - 景深分层: `L0: 雷雨巨塔天际线 (-116px)` → `L1: 霓虹锦鲤飞行峡谷 (-44px)` → `L2: 雨夜天台警戒护栏 (+48px)` → `L3: 电光浪人与青色光刃 (+124px)`
- **跃迁荧光概念鞋 (Hyper-Volt Sneaker)** — [`scenes/neon-sneaker-portal/scene.json`](scenes/neon-sneaker-portal/scene.json)
  - 景深分层: `L0: 暗夜霓雾背景 (-115px)` → `L1: 荧光激光环与湿地 (-42px)` → `L2: 悬浮荧光未来球鞋 (+46px)` → `L3: 前景晶碎液态金属 (+122px)`
- **极光立体剪纸盒 (Aurora Shadowbox)** — [`scenes/nordic-papercut-aurora/scene.json`](scenes/nordic-papercut-aurora/scene.json)
  - 景深分层: `L0: 透光极光星夜纸层 (-115px)` → `L1: 叠层靛蓝剪纸雪峰 (-42px)` → `L2: 暖光北欧木屋雪坡 (+46px)` → `L3: 前景白鹿松枝剪影 (+122px)`
- **晶碎星云宇航员 (Orbital Crystal Drift)** — [`scenes/orbital-crystal-astronaut/scene.json`](scenes/orbital-crystal-astronaut/scene.json)
  - 景深分层: `L0: 翡翠金星云深空 (-120px)` → `L1: 青色巨型光环行星 (-48px)` → `L2: 晶碎陨石与悬浮水晶 (+48px)` → `L3: 失重金面罩宇航员 (+126px)`
- **浅海云端列车站 (Shallow Sea Express)** — [`scenes/ghibli-sea-train-station/scene.json`](scenes/ghibli-sea-train-station/scene.json)
  - 景深分层: `L0: 盛夏积雨云霞天 (-115px)` → `L1: 浅海木亭与远方灯塔 (-42px)` → `L2: 复古红白海上列车 (+46px)` → `L3: 草帽旅人与石阶月台 (+122px)`
- **新瑞士黑胶视觉 (Kinetic Vinyl 07)** — [`scenes/swiss-vinyl-kinetic/scene.json`](scenes/swiss-vinyl-kinetic/scene.json)
  - 景深分层: `L0: 斜阳美术馆纸墙 (-115px)` → `L1: 朱红几何雕塑折面 (-42px)` → `L2: 悬浮漆黑黑胶唱片 (+46px)` → `L3: 镀铬字体与光学棱镜 (+122px)`
- **云海玉龙仙阁 (Jade Dragon Sanctuary)** — [`scenes/jade-dragon-sanctuary/scene.json`](scenes/jade-dragon-sanctuary/scene.json)
  - 景深分层: `L0: 满月金色云海 (-118px)` → `L1: 悬崖瀑布仙宫 (-44px)` → `L2: 盘旋白玉金龙 (+46px)` → `L3: 红花古松与发光金符 (+124px)`
- **零九号机甲整备库 (Unit-09 Mecha Bay)** — [`scenes/tokyo-mecha-hangar/scene.json`](scenes/tokyo-mecha-hangar/scene.json)
  - 景深分层: `L0: 天光机库巨墙 (-115px)` → `L1: 巨型零九号机甲 (-42px)` → `L2: 工业黄黑栈桥线缆 (+46px)` → `L3: 橙衣机甲整备师 (+122px)`
- **丝绒玫瑰高定香水 (Velvet Rose Elixir)** — [`scenes/baroque-perfume-garden/scene.json`](scenes/baroque-perfume-garden/scene.json)
  - 景深分层: `L0: 暗夜酒红玫瑰温室 (-115px)` → `L1: 巴洛克大理石花拱 (-42px)` → `L2: 祖母绿金冠水晶瓶 (+46px)` → `L3: 悬浮丝绒花瓣露珠 (+122px)`
- **折纸锦鲤跃龙门 (Origami Koi Cascade)** — [`scenes/origami-koi-waterfall/scene.json`](scenes/origami-koi-waterfall/scene.json)
  - 景深分层: `L0: 透光和纸朱日金箔 (-115px)` → `L1: 剪纸枫枝与朱红拱桥 (-42px)` → `L2: 叠层宣纸飞瀑浪花 (+46px)` → `L3: 几何折纸金红双鲤 (+122px)`
- **威尼斯空中书阁 (Venice Sky Library)** — [`scenes/venice-floating-library/scene.json`](scenes/venice-floating-library/scene.json)
  - 景深分层: `L0: 暖金威尼斯云空 (-115px)` → `L1: 水城拱廊空中书宫 (-42px)` → `L2: 雕花大理石桥栏 (+46px)` → `L3: 红金贡多拉船头灯 (+122px)`
- **星盘齿轮圣枭 (Clockwork Astral Owl)** — [`scenes/celestial-clockwork-owl/scene.json`](scenes/celestial-clockwork-owl/scene.json)
  - 景深分层: `L0: 星图丝绒夜空 (-115px)` → `L1: 哥特星象穹顶 (-42px)` → `L2: 雕花黄铜星盘环 (+46px)` → `L3: 金丝蓝瞳机械猫头鹰 (+122px)`
- **荒漠光影巨构 (Solar Desert Monolith)** — [`scenes/brutalist-desert-monolith/scene.json`](scenes/brutalist-desert-monolith/scene.json)
  - 景深分层: `L0: 炽金大漠落日穹顶 (-115px)` → `L1: 沙海黑曜三角巨构 (-42px)` → `L2: 粗野主义混凝土巨拱 (+46px)` → `L3: 白袍旅人与沙丘脊线 (+122px)`
- **火星玻璃温室穹顶 (Olympus Glass Dome)** — [`scenes/mars-glass-greenhouse/scene.json`](scenes/mars-glass-greenhouse/scene.json)
  - 景深分层: `L0: 火星红峡谷与双月 (-115px)` → `L1: 生态绿植瀑布露台 (-42px)` → `L2: 六角穹顶钢骨玻璃 (+46px)` → `L3: 火星植物学家与荧光蕨 (+122px)`
- **玻璃瓶云巅盆景 (Cloud Bonsai Jar)** — [`scenes/miniature-bonsai-terrarium/scene.json`](scenes/miniature-bonsai-terrarium/scene.json)
  - 景深分层: `L0: 暖阳木作窗景虚化 (-115px)` → `L1: 手吹水晶玻璃瓶壁 (-42px)` → `L2: 微缩樱花盆景神社 (+46px)` → `L3: 苔藓木案与小灯灵 (+122px)`
- **樱夜拉面花猫 (Midnight Sakura Ramen)** — [`scenes/midnight-sakura-ramen-cat/scene.json`](scenes/midnight-sakura-ramen-cat/scene.json)
  - 景深分层: `L0: 星空石板古巷 (-114px)` → `L1: 暖光木质拉面屋 (-44px)` → `L2: 木吧台与热气拉面 (+46px)` → `L3: 三花猫与飘落樱枝 (+124px)`

</details>

---

## 🚀 本地运行画廊与 DIY 工坊

直接前往官网体验在线 3D 画廊与拖拽 DIY 工坊：**[neonbanana.xyz/zh-TW/nano-banana-3d-layers](https://neonbanana.xyz/zh-TW/nano-banana-3d-layers)**（由 [NeonBanana.xyz](https://neonbanana.xyz) 强力驱动），或在本地 10 秒跑起开发环境：

```bash
git clone https://github.com/NeoXue-ai/awesome-neonbanana-3d.git
cd awesome-neonbanana-3d
npm install
npm run dev
```

### 一键调用 Nano Banana 3 逐层剥离拆层并生成标准场景包

```bash
# 调用 gemini-nano-banana-3 逐层剥离补全并生成 4 层无绿边透明 PNG 场景包
GEMINI_API_KEY=你的密钥 npm run decompose -- \
  --slug cyber-lantern-street \
  --title "Cyber Lantern Street" \
  --title-zh "赛博灯笼街" \
  --category cyberpunk \
  --input ./my-artwork.png \
  --l3 "foreground cyberpunk samurai" \
  --l2 "wet bridge railing" \
  --l1 "neon canal storefronts"

# 校验素材并自动同步中英双语 README
npm run validate && npm run build-readme
```

*（同样兼容 `TUZI_BASE_URL` + `TUZI_API_KEY` 网关；加上 `--dry-run` 可在零调用消耗下预览完整的逐层剥离 + 语义 Alpha 蒙版流水线。）*

---

## 🎨 专为「清晰拆层」设计的 Prompt 配方

想让 Nano Banana 3 拆出最干净、最立体的多层 3D 效果，关键是在提示词中明确**前景 / 中景 / 背景的景深分层与清晰轮廓**：

<details>
<summary><b>5 层清晰景深立体场景模板</b> — <code>Best for Exploded View</code></summary>

```text
Create a dramatic 4:5 vertical scene designed explicitly for 5-layer depth separation: (Layer 0) expansive atmospheric sky & distant horizon mist with zero foreground clutter, (Layer 1) silhouetted far architecture or mountain ridge, (Layer 2) luminous midground focal landscape, (Layer 3) razor-sharp hero subject centered with clean outer silhouette and rim lighting, (Layer 4) floating foreground framing elements, bokeh particles, or drifting petals at the edges. Cinema lighting, cohesive color grade, crisp object boundaries.
```

</details>

<details>
<summary><b>实体光影剪纸立体灯箱</b> — <code>Zero Matting Halo</code></summary>

```text
Luxury museum backlit paper-cut shadowbox diorama in 5 distinct depth planes, fine matte cotton cardstock texture, each plane clearly separated in Z-depth from glowing aurora backplate through layered mountain silhouettes, pine canopy, warm backlit cabin centerpiece, to a dark silhouetted foreground frame. Crisp die-cut edges ideal for clean RGBA layer decomposition.
```

</details>

<details>
<summary><b>新瑞士立体悬浮海报</b> — <code>Editable Text + Layers</code></summary>

```text
High-fashion Swiss editorial exhibition poster structured in 5 independent visual planes: subtle archival paper backdrop with diagonal spotlight, bold geometric color arc, floating glossy hero object with soft cast separation, razor-sharp oversized grotesque headline typography, and foreground translucent optical glass prism flare. Clean spatial separation for interactive 3D card parallax.
```

</details>

---

## 📚 Awesome 精选生态资源

### 官方核心能力与示范

- **[google-gemini/demolab — nano-banana-parallax](https://github.com/google-gemini/demolab)** `Official Skill` — Google 官方示范仓库中的 `nano-banana-parallax` 技能，基于 Nano Banana 3 原生透明图层一键打造 4K 多平面 2.5D 滚动视差叙事网页。
- **[Google AI Studio & Gemini API (gemini-nano-banana-3)](https://ai.google.dev/)** `API & Docs` — Google AI Studio 与 Gemini API 入口，原生支持 3–6 层全画布 RGBA 图层分解（底层自动补全）、可编辑分层 SVG 与深度/法线感知图。
- **[Google DeepMind / Official Blog](https://blog.google/)** `Announcement` — Google 官方发布介绍，详解 Nano Banana 3 的空间理解、光影自适应图层隔离与多层编辑工作流。

### 开源 3D 渲染器与工作流工具

- **[xikhar/playbanana3](https://github.com/xikhar/playbanana3)** `WebGL / 3D` — 纯浏览器端 3D 场景重建工具：结合 Nano Banana 3 深度图、表面法线与语义分割层实现实时重打光、物理互动及 Blender GLB 导出。
- **[Programalyst/nano-banana-3d](https://github.com/Programalyst/nano-banana-3d)** `Image-to-3D` — 将 Nano Banana 多视角一致出图与混元 3D 串联的开源管线，从平面生成直通完整 3D 网格资产。
- **[ketthub/Nano-banana-lab](https://github.com/ketthub/Nano-banana-lab)** `Local Lab` — 本地优先的无服务器图像实验台，支持并行批量生成与本地文件系统实时同步。

### 社区 Prompt 精选库

- **[nexu-io/awesome-nano-banana-3-prompts](https://github.com/nexu-io/awesome-nano-banana-3-prompts)** `NB3 Prompts` — 精选 Nano Banana 3 提示词库，涵盖 Smart Layers、透明 PNG、可编辑 SVG、字体色值锁定与 8K 高清玩法。
- **[JimmyLv/awesome-nano-banana](https://github.com/JimmyLv/awesome-nano-banana)** `Community` — 社区早期标杆合集，系统整理了 Nano Banana 系列的创意编辑案例与工作流。
- **[ZeroLu/awesome-nanobanana-pro](https://github.com/ZeroLu/awesome-nanobanana-pro)** `Gallery` — 多语言高密度 Prompt 案例画廊，收录大量 3D 微缩场景、等距剖面与商业视觉模板。

---

## 🤝 社区共建：3 步提交你的多层 3D 作品

本仓库采用**单一数据源（Single-Source-of-Truth）**架构：
1. 将多层透明 PNG 与 `scene.json` 放入 `scenes/<你的作品英文名>/`（也可在网页 DIY 工坊调好景深后一键导出 `scene.json`）。
2. 运行 `npm run validate && npm run build-readme` 自动完成校验与 README 同步。
3. 提交 Pull Request — GitHub Actions 会自动体检，合并后立即上线交互画廊！

详细投稿指南见 [CONTRIBUTING.md](CONTRIBUTING.md)。

---

<p align="center">
  如果这个新玩法给了你灵感，欢迎点一个 ⭐ Star 收藏并分享给更多创作者！
</p>
