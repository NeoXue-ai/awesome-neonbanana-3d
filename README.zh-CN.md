<div align="center">

<a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers">
  <img src="assets/readme-banner.jpg" alt="Awesome NeonBanana 3D — 多层 3D 卡片与 2.5D 电影运镜" width="100%" />
</a>

<br/>

<p>
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers"><img src="https://img.shields.io/badge/🚀_在线_3D_画廊-neonbanana.xyz-e5ff00?style=for-the-badge&labelColor=090b10" alt="在线体验 3D 画廊" /></a>&nbsp;
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?studio=1"><img src="https://img.shields.io/badge/🛠️_DIY_3D_工坊-拖拽生成卡片-38bdf8?style=for-the-badge&labelColor=090b10" alt="打开 DIY 3D 工坊" /></a>&nbsp;
  <a href="https://neonbanana.xyz/blog/how-to-make-3d-images-with-nano-banana-3"><img src="https://img.shields.io/badge/📖_拆层教程-完整工程指南-fbbf24?style=for-the-badge&labelColor=090b10" alt="3D 拆层完整教程" /></a>
</p>

<p>
  <a href="https://github.com/NeoXue-ai/awesome-neonbanana-3d/stargazers"><img src="https://img.shields.io/github/stars/NeoXue-ai/awesome-neonbanana-3d?style=flat-square&logo=github&color=e5ff00&labelColor=090b10" alt="GitHub Stars" /></a>
  <img src="https://img.shields.io/badge/精选作品-20_组电影级_·_80_张透明_PNG-38bdf8?style=flat-square&labelColor=090b10" alt="20 组作品" />
  <img src="https://img.shields.io/badge/模型-gemini--nano--banana--3-a855f7?style=flat-square&labelColor=090b10" alt="Nano Banana 3" />
  <img src="https://img.shields.io/badge/运行时-%3C25KB_零WebGL依赖-34d399?style=flat-square&labelColor=090b10" alt="零 WebGL 依赖" />
  <a href="https://github.com/NeoXue-ai/awesome-neonbanana-3d/blob/main/LICENSE"><img src="https://img.shields.io/badge/协议-MIT-e4e4e7?style=flat-square&labelColor=090b10" alt="MIT 协议" /></a>
</p>

<p>
  <a href="README.md">English</a> &nbsp;·&nbsp;
  <strong>简体中文</strong> &nbsp;·&nbsp;
  <a href="https://neonbanana.xyz">NeonBanana.xyz 官网</a> &nbsp;·&nbsp;
  <a href="CONTRIBUTING.md">提交你的 3D 作品 (PR)</a>
</p>

</div>

---

<p align="center">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?explode=1">
    <img src="assets/hero-demo.gif" alt="4 大题材实录 3D 视差与分层爆炸视图演示" width="840" />
  </a>
  <br/>
  <sub><em>点击直达 <strong>neonbanana.xyz</strong> 60fps 实时交互舞台 — 一键切换 2.5D 电影运镜、分层爆炸视图与零后端 DIY 工坊。</em></sub>
</p>

<table>
  <tr>
    <td width="25%" valign="top">
      <strong>🎬 2.5D 电影运镜</strong><br/><br/>
      <sub>零 AI 变形闪烁，在 100% 原画精绘笔触上实现平滑推拉与 8 字环绕电影纵深。</sub>
    </td>
    <td width="25%" valign="top">
      <strong>🧊 一键分层爆炸</strong><br/><br/>
      <sub>将 2D 画面斜向拉开为 4 块悬浮玻璃切片，支持鼠标自由拖拽旋转观察景深。</sub>
    </td>
    <td width="25%" valign="top">
      <strong>⚡ 零 WebGL &lt;25KB</strong><br/><br/>
      <sub>纯硬件加速 CSS 3D + 弹簧阻尼跟随 + 手机陀螺仪视差，满帧 60fps 丝滑运行。</sub>
    </td>
    <td width="25%" valign="top">
      <strong>🛠️ DIY &amp; &lt;6KB 导出</strong><br/><br/>
      <sub>把你的透明 PNG 拖进网页调景深，一键导出独立单文件 <code>.html</code> 嵌入任意博客。</sub>
    </td>
  </tr>
</table>

<br/>

## 🔬 核心原理解密：逐层剥离补全 + 语义二值 Alpha 蒙版

普通绿幕抠图必然泛绿溢色，深度图网格一倾斜就边缘拉丝穿帮。本仓库全部 20 组作品均基于 `gemini-nano-banana-3` 实测验证的 **「逐层剥离补全 + 黑白语义蒙版」** 流水线：**前景保留 100% 未重绘原画像素，被遮挡的木桥、天台、星盘与拱门全部自动 Inpaint 无损补全**！

<p align="center">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=kyoto-lantern-bridge&explode=1">
    <img src="assets/breakdown-workflow.png" alt="逐层剥离补全 1+4 透明分层拆解流程图" width="840" />
  </a>
</p>

| 拆层方案 | 边缘溢色 / 锯齿 | 主角背后被遮挡区域 | 分层爆炸视图 | 实战结论 |
| :--- | :---: | :---: | :---: | :---: |
| 深度图 2.5D 网格扭曲 | 边缘拉丝拉伸 | ❌ 拉伸伪影严重 | ❌ 无法拆层 | 仅适合弱晃动 |
| 绿幕提示词直接抠图 | ❌ 绿边色溢明显 | ❌ 倾斜即露黑洞 | ⚠️ 边缘脏乱 | 达不到商业质感 |
| **逐层剥离补全 + 二值蒙版（本方案）** | **✅ 零溢色发丝级** | **✅ 100% 无损补全** | **✅ 4 张清晰 RGBA** | **🏆 电影展览级** |

<br/>

## 🖼️ 20 组真机电影级 3D 卡片画廊（覆盖 9 大品类）

> 以下全部 20 组作品均由真机 `gemini-nano-banana-3` 生成并拆解为 **4 张全画布对齐透明 PNG**（共 80 张透明图层）。点击任意卡片直达 **[neonbanana.xyz/zh-TW/nano-banana-3d-layers](https://neonbanana.xyz/zh-TW/nano-banana-3d-layers)** 实时旋转与分层爆炸体验！

<p align="center">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers">
    <img src="assets/gallery-20-mosaic.jpg" alt="20 组真机 Nano Banana 3 多层 3D 电影级作品全览" width="840" />
  </a>
</p>

### ✨ 旗舰展厅（点击任意卡片直接进入 3D 爆炸视图）

<table>
  <tr>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=kyoto-lantern-bridge&explode=1"><img src="scenes/kyoto-lantern-bridge/preview.png" alt="千灯古桥夜行" width="100%" /></a><br/>
  <strong>千灯古桥夜行</strong><br/>
  <code>anime</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=kyoto-lantern-bridge&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=dunhuang-flying-apsara&explode=1"><img src="scenes/dunhuang-flying-apsara/preview.png" alt="敦煌飞天金箔舞" width="100%" /></a><br/>
  <strong>敦煌飞天金箔舞</strong><br/>
  <code>fantasy</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=dunhuang-flying-apsara&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=obsidian-chronograph-float&explode=1"><img src="scenes/obsidian-chronograph-float/preview.png" alt="黑曜悬浮陀飞轮" width="100%" /></a><br/>
  <strong>黑曜悬浮陀飞轮</strong><br/>
  <code>product</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=obsidian-chronograph-float&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=abyssal-whale-cathedral&explode=1"><img src="scenes/abyssal-whale-cathedral/preview.png" alt="深海光鲸穹顶" width="100%" /></a><br/>
  <strong>深海光鲸穹顶</strong><br/>
  <code>scifi</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=abyssal-whale-cathedral&explode=1">3D 爆炸预览 ↗</a>
</td>
  </tr>
  <tr>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=cyber-shibuya-samurai&explode=1"><img src="scenes/cyber-shibuya-samurai/preview.png" alt="赛博涩谷光刃浪人" width="100%" /></a><br/>
  <strong>赛博涩谷光刃浪人</strong><br/>
  <code>cyberpunk</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=cyber-shibuya-samurai&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=neon-sneaker-portal&explode=1"><img src="scenes/neon-sneaker-portal/preview.png" alt="跃迁荧光概念鞋" width="100%" /></a><br/>
  <strong>跃迁荧光概念鞋</strong><br/>
  <code>product</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=neon-sneaker-portal&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=nordic-papercut-aurora&explode=1"><img src="scenes/nordic-papercut-aurora/preview.png" alt="极光立体剪纸盒" width="100%" /></a><br/>
  <strong>极光立体剪纸盒</strong><br/>
  <code>papercut</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=nordic-papercut-aurora&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=orbital-crystal-astronaut&explode=1"><img src="scenes/orbital-crystal-astronaut/preview.png" alt="晶碎星云宇航员" width="100%" /></a><br/>
  <strong>晶碎星云宇航员</strong><br/>
  <code>scifi</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=orbital-crystal-astronaut&explode=1">3D 爆炸预览 ↗</a>
</td>
  </tr>
</table>

<details>
<summary><strong>🎨 展开浏览其余 12 组交互式 3D 作品（科幻、建筑、高奢商业、剪纸、微缩景观）</strong></summary>

<br/>

<table>
  <tr>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=ghibli-sea-train-station&explode=1"><img src="scenes/ghibli-sea-train-station/preview.png" alt="浅海云端列车站" width="100%" /></a><br/>
  <strong>浅海云端列车站</strong><br/>
  <code>anime</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=ghibli-sea-train-station&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=swiss-vinyl-kinetic&explode=1"><img src="scenes/swiss-vinyl-kinetic/preview.png" alt="新瑞士黑胶视觉" width="100%" /></a><br/>
  <strong>新瑞士黑胶视觉</strong><br/>
  <code>editorial</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=swiss-vinyl-kinetic&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=jade-dragon-sanctuary&explode=1"><img src="scenes/jade-dragon-sanctuary/preview.png" alt="云海玉龙仙阁" width="100%" /></a><br/>
  <strong>云海玉龙仙阁</strong><br/>
  <code>fantasy</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=jade-dragon-sanctuary&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=tokyo-mecha-hangar&explode=1"><img src="scenes/tokyo-mecha-hangar/preview.png" alt="零九号机甲整备库" width="100%" /></a><br/>
  <strong>零九号机甲整备库</strong><br/>
  <code>cyberpunk</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=tokyo-mecha-hangar&explode=1">3D 爆炸预览 ↗</a>
</td>
  </tr>
  <tr>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=baroque-perfume-garden&explode=1"><img src="scenes/baroque-perfume-garden/preview.png" alt="丝绒玫瑰高定香水" width="100%" /></a><br/>
  <strong>丝绒玫瑰高定香水</strong><br/>
  <code>product</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=baroque-perfume-garden&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=origami-koi-waterfall&explode=1"><img src="scenes/origami-koi-waterfall/preview.png" alt="折纸锦鲤跃龙门" width="100%" /></a><br/>
  <strong>折纸锦鲤跃龙门</strong><br/>
  <code>papercut</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=origami-koi-waterfall&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=venice-floating-library&explode=1"><img src="scenes/venice-floating-library/preview.png" alt="威尼斯空中书阁" width="100%" /></a><br/>
  <strong>威尼斯空中书阁</strong><br/>
  <code>architecture</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=venice-floating-library&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=celestial-clockwork-owl&explode=1"><img src="scenes/celestial-clockwork-owl/preview.png" alt="星盘齿轮圣枭" width="100%" /></a><br/>
  <strong>星盘齿轮圣枭</strong><br/>
  <code>fantasy</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=celestial-clockwork-owl&explode=1">3D 爆炸预览 ↗</a>
</td>
  </tr>
  <tr>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=brutalist-desert-monolith&explode=1"><img src="scenes/brutalist-desert-monolith/preview.png" alt="荒漠光影巨构" width="100%" /></a><br/>
  <strong>荒漠光影巨构</strong><br/>
  <code>architecture</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=brutalist-desert-monolith&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=mars-glass-greenhouse&explode=1"><img src="scenes/mars-glass-greenhouse/preview.png" alt="火星玻璃温室穹顶" width="100%" /></a><br/>
  <strong>火星玻璃温室穹顶</strong><br/>
  <code>scifi</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=mars-glass-greenhouse&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=miniature-bonsai-terrarium&explode=1"><img src="scenes/miniature-bonsai-terrarium/preview.png" alt="玻璃瓶云巅盆景" width="100%" /></a><br/>
  <strong>玻璃瓶云巅盆景</strong><br/>
  <code>diorama</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=miniature-bonsai-terrarium&explode=1">3D 爆炸预览 ↗</a>
</td>
<td align="center" valign="top" width="25%">
  <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=midnight-sakura-ramen-cat&explode=1"><img src="scenes/midnight-sakura-ramen-cat/preview.png" alt="樱夜拉面花猫" width="100%" /></a><br/>
  <strong>樱夜拉面花猫</strong><br/>
  <code>diorama</code> · <a href="https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?scene=midnight-sakura-ramen-cat&explode=1">3D 爆炸预览 ↗</a>
</td>
  </tr>
</table>

</details>

<details>
<summary><strong>📐 查看全部 20 组分层景深解剖与配置文件（80 张 RGBA PNG）</strong></summary>

<br/>

- **千灯古桥夜行 (Kyoto Lantern River)** · [`scene.json`](scenes/kyoto-lantern-bridge/scene.json) — `L0 星河天灯远山 (-115px)` → `L1 灯火河岸汤屋 (-42px)` → `L2 古木桥栏栈道 (+46px)` → `L3 红衣和服少女 (+122px)`
- **敦煌飞天金箔舞 (Dunhuang Silk Apsara)** · [`scene.json`](scenes/dunhuang-flying-apsara/scene.json) — `L0 石青金箔新月苍穹 (-115px)` → `L1 夕照莫高石窟云崖 (-42px)` → `L2 唐风朱金飞檐莲瓣 (+46px)` → `L3 飞天仙子与流光琵琶 (+122px)`
- **黑曜悬浮陀飞轮 (Obsidian Tourbillon)** · [`scene.json`](scenes/obsidian-chronograph-float/scene.json) — `L0 香槟金暗调影棚 (-115px)` → `L1 黑曜石台与水珠 (-42px)` → `L2 黑钛镂空陀飞轮表 (+46px)` → `L3 悬浮金质齿轮环 (+122px)`
- **深海光鲸穹顶 (Abyssal Whale Cathedral)** · [`scene.json`](scenes/abyssal-whale-cathedral/scene.json) — `L0 深海圣光海渊 (-115px)` → `L1 发光蓝鲸与古柱 (-42px)` → `L2 海底哥特石拱门 (+46px)` → `L3 复古铜盔潜水员 (+122px)`
- **赛博涩谷光刃浪人 (Cyber Shibuya Ronin)** · [`scene.json`](scenes/cyber-shibuya-samurai/scene.json) — `L0 雷雨巨塔天际线 (-116px)` → `L1 霓虹锦鲤飞行峡谷 (-44px)` → `L2 雨夜天台警戒护栏 (+48px)` → `L3 电光浪人与青色光刃 (+124px)`
- **跃迁荧光概念鞋 (Hyper-Volt Sneaker)** · [`scene.json`](scenes/neon-sneaker-portal/scene.json) — `L0 暗夜霓雾背景 (-115px)` → `L1 荧光激光环与湿地 (-42px)` → `L2 悬浮荧光未来球鞋 (+46px)` → `L3 前景晶碎液态金属 (+122px)`
- **极光立体剪纸盒 (Aurora Shadowbox)** · [`scene.json`](scenes/nordic-papercut-aurora/scene.json) — `L0 透光极光星夜纸层 (-115px)` → `L1 叠层靛蓝剪纸雪峰 (-42px)` → `L2 暖光北欧木屋雪坡 (+46px)` → `L3 前景白鹿松枝剪影 (+122px)`
- **晶碎星云宇航员 (Orbital Crystal Drift)** · [`scene.json`](scenes/orbital-crystal-astronaut/scene.json) — `L0 翡翠金星云深空 (-120px)` → `L1 青色巨型光环行星 (-48px)` → `L2 晶碎陨石与悬浮水晶 (+48px)` → `L3 失重金面罩宇航员 (+126px)`
- **浅海云端列车站 (Shallow Sea Express)** · [`scene.json`](scenes/ghibli-sea-train-station/scene.json) — `L0 盛夏积雨云霞天 (-115px)` → `L1 浅海木亭与远方灯塔 (-42px)` → `L2 复古红白海上列车 (+46px)` → `L3 草帽旅人与石阶月台 (+122px)`
- **新瑞士黑胶视觉 (Kinetic Vinyl 07)** · [`scene.json`](scenes/swiss-vinyl-kinetic/scene.json) — `L0 斜阳美术馆纸墙 (-115px)` → `L1 朱红几何雕塑折面 (-42px)` → `L2 悬浮漆黑黑胶唱片 (+46px)` → `L3 镀铬字体与光学棱镜 (+122px)`
- **云海玉龙仙阁 (Jade Dragon Sanctuary)** · [`scene.json`](scenes/jade-dragon-sanctuary/scene.json) — `L0 满月金色云海 (-118px)` → `L1 悬崖瀑布仙宫 (-44px)` → `L2 盘旋白玉金龙 (+46px)` → `L3 红花古松与发光金符 (+124px)`
- **零九号机甲整备库 (Unit-09 Mecha Bay)** · [`scene.json`](scenes/tokyo-mecha-hangar/scene.json) — `L0 天光机库巨墙 (-115px)` → `L1 巨型零九号机甲 (-42px)` → `L2 工业黄黑栈桥线缆 (+46px)` → `L3 橙衣机甲整备师 (+122px)`
- **丝绒玫瑰高定香水 (Velvet Rose Elixir)** · [`scene.json`](scenes/baroque-perfume-garden/scene.json) — `L0 暗夜酒红玫瑰温室 (-115px)` → `L1 巴洛克大理石花拱 (-42px)` → `L2 祖母绿金冠水晶瓶 (+46px)` → `L3 悬浮丝绒花瓣露珠 (+122px)`
- **折纸锦鲤跃龙门 (Origami Koi Cascade)** · [`scene.json`](scenes/origami-koi-waterfall/scene.json) — `L0 透光和纸朱日金箔 (-115px)` → `L1 剪纸枫枝与朱红拱桥 (-42px)` → `L2 叠层宣纸飞瀑浪花 (+46px)` → `L3 几何折纸金红双鲤 (+122px)`
- **威尼斯空中书阁 (Venice Sky Library)** · [`scene.json`](scenes/venice-floating-library/scene.json) — `L0 暖金威尼斯云空 (-115px)` → `L1 水城拱廊空中书宫 (-42px)` → `L2 雕花大理石桥栏 (+46px)` → `L3 红金贡多拉船头灯 (+122px)`
- **星盘齿轮圣枭 (Clockwork Astral Owl)** · [`scene.json`](scenes/celestial-clockwork-owl/scene.json) — `L0 星图丝绒夜空 (-115px)` → `L1 哥特星象穹顶 (-42px)` → `L2 雕花黄铜星盘环 (+46px)` → `L3 金丝蓝瞳机械猫头鹰 (+122px)`
- **荒漠光影巨构 (Solar Desert Monolith)** · [`scene.json`](scenes/brutalist-desert-monolith/scene.json) — `L0 炽金大漠落日穹顶 (-115px)` → `L1 沙海黑曜三角巨构 (-42px)` → `L2 粗野主义混凝土巨拱 (+46px)` → `L3 白袍旅人与沙丘脊线 (+122px)`
- **火星玻璃温室穹顶 (Olympus Glass Dome)** · [`scene.json`](scenes/mars-glass-greenhouse/scene.json) — `L0 火星红峡谷与双月 (-115px)` → `L1 生态绿植瀑布露台 (-42px)` → `L2 六角穹顶钢骨玻璃 (+46px)` → `L3 火星植物学家与荧光蕨 (+122px)`
- **玻璃瓶云巅盆景 (Cloud Bonsai Jar)** · [`scene.json`](scenes/miniature-bonsai-terrarium/scene.json) — `L0 暖阳木作窗景虚化 (-115px)` → `L1 手吹水晶玻璃瓶壁 (-42px)` → `L2 微缩樱花盆景神社 (+46px)` → `L3 苔藓木案与小灯灵 (+122px)`
- **樱夜拉面花猫 (Midnight Sakura Ramen)** · [`scene.json`](scenes/midnight-sakura-ramen-cat/scene.json) — `L0 星空石板古巷 (-114px)` → `L1 暖光木质拉面屋 (-44px)` → `L2 木吧台与热气拉面 (+46px)` → `L3 三花猫与飘落樱枝 (+124px)`

</details>

<br/>

## ⚡ 10 秒本地运行 & 逐层剥离 CLI

直接在线体验完整 3D 画廊与 DIY 工坊：**[neonbanana.xyz/zh-TW/nano-banana-3d-layers](https://neonbanana.xyz/zh-TW/nano-banana-3d-layers)**，或克隆仓库本地运行：

```bash
git clone https://github.com/NeoXue-ai/awesome-neonbanana-3d.git
cd awesome-neonbanana-3d
npm install && npm run dev
```

### 一键把任意图片拆解成 4 层 3D 透明场景包

```bash
# 调用 gemini-nano-banana-3 逐层剥离补全，生成 4 张无绿边透明 PNG + scene.json
GEMINI_API_KEY=你的密钥 npm run decompose --   --slug cyber-lantern-street   --title "Cyber Lantern Street"   --title-zh "赛博灯笼街"   --category cyberpunk   --input ./my-artwork.png   --l3 "foreground cyberpunk samurai"   --l2 "wet bridge railing"   --l1 "neon canal storefronts"

# 自动校验资产并同步中英双语 README
npm run validate && npm run build-readme
```

> **提示**：同样兼容 `TUZI_BASE_URL` + `TUZI_API_KEY` 网关；加上 `--dry-run` 可在不消耗额度的情况下预览完整流水线。

<br/>

## 🎨 4 层景深专用 Prompt 配方（直接复制可用）

让 3D 纵深感暴涨的秘诀是在提示词中明确 **4 个清晰实体景深平面**（`L0 远景天际` → `L1 中景建筑群` → `L2 近景栏杆/框架` → `L3 轮廓光前景主角`）：

<details>
<summary><strong>4 层电影级日漫视差模板（京都 / 吉卜力风）</strong> &nbsp;<code>Best for 2.5D Reel</code></summary>

```text
Masterpiece Makoto Shinkai and Studio Ghibli anime film still, vertical 3:4 portrait composition with strong 4-plane depth separation: (L3 Foreground) young girl in a crimson kimono seen from three-quarter back with crisp outer silhouette; (L2 Near Frame) weathered wooden bridge railing spanning diagonally across the lower foreground; (L1 Midground) glowing riverside bathhouses and warm floating river lanterns; (L0 Backdrop) misty forested mountains under a starry Milky Way sky filled with golden sky lanterns.
```

</details>

<details>
<summary><strong>高奢商业悬浮产品 3D 模板（腕表 / 潮鞋 / 香水）</strong> &nbsp;<code>High-Conversion Commercial</code></summary>

```text
Ultra-luxury commercial photography, vertical 3:4 portrait engineered for 4-layer 3D depth separation: (L3 Foreground) floating exploded golden tourbillon gear ring and sapphire crystal bezel closest to the lens; (L2 Hero) matte-black titanium skeleton wristwatch suspended at a dramatic 3/4 angle with champagne rim lighting; (L1 Midground) chiseled black obsidian pedestal with levitating water droplets; (L0 Backdrop) moody charcoal studio gradient with warm champagne volumetric light beams.
```

</details>

<details>
<summary><strong>新中式敦煌飞天金箔 4 层立体模板</strong> &nbsp;<code>Viral Editorial</code></summary>

```text
Museum-grade Neo-Chinese Dunhuang mineral-pigment and antique gold-leaf painting, vertical 3:4 composition with transcendent 4-plane depth separation: (L3) ethereal flying apsara dancer playing a gilded pipa lute with sweeping turquoise-and-vermilion silk ribbons; (L2) carved crimson-and-gold Tang wooden pagoda eaves and drifting golden lotus petals framing the lower corners; (L1) sunlit Mogao sandstone cliff grottoes and swirling mineral clouds; (L0) opulent lapis-lazuli and gold-leaf crescent moon twilight sky.
```

</details>

<details>
<summary><strong>实体透光剪纸立体灯箱</strong> &nbsp;<code>Zero Matting Halo</code></summary>

```text
Museum-grade physical backlit paper-cut shadowbox diorama in 4 crisp tactile depth planes, fine matte cotton cardstock texture: (L3) dark navy pine-branch frame and leaping white die-cut stag; (L2) warm cream cardstock Nordic cabin with glowing amber windows on a snowy ridge; (L1) tiered frost-blue and indigo paper mountain peaks; (L0) luminous emerald-and-violet aurora borealis glowing across a starry midnight-blue paper sky.
```

</details>

<br/>

## 📚 Awesome 精选生态导航

| 项目 / 资源 | 定位 | 推荐理由 |
| :--- | :---: | :--- |
| **[google-gemini/demolab — nano-banana-parallax](https://github.com/google-gemini/demolab)** | `Official Skill` | Google 官方示范仓库中的 `nano-banana-parallax` 技能，基于 Nano Banana 3 原生透明图层一键打造 4K 多平面 2.5D 滚动视差叙事网页。 |
| **[Google AI Studio & Gemini API (gemini-nano-banana-3)](https://ai.google.dev/)** | `API & Docs` | Google AI Studio 与 Gemini API 入口，原生支持 3–6 层全画布 RGBA 图层分解（底层自动补全）、可编辑分层 SVG 与深度/法线感知图。 |
| **[Google DeepMind / Official Blog](https://blog.google/)** | `Announcement` | Google 官方发布介绍，详解 Nano Banana 3 的空间理解、光影自适应图层隔离与多层编辑工作流。 |
| **[xikhar/playbanana3](https://github.com/xikhar/playbanana3)** | `WebGL / 3D` | 纯浏览器端 3D 场景重建工具：结合 Nano Banana 3 深度图、表面法线与语义分割层实现实时重打光、物理互动及 Blender GLB 导出。 |
| **[Programalyst/nano-banana-3d](https://github.com/Programalyst/nano-banana-3d)** | `Image-to-3D` | 将 Nano Banana 多视角一致出图与混元 3D 串联的开源管线，从平面生成直通完整 3D 网格资产。 |
| **[ketthub/Nano-banana-lab](https://github.com/ketthub/Nano-banana-lab)** | `Local Lab` | 本地优先的无服务器图像实验台，支持并行批量生成与本地文件系统实时同步。 |
| **[nexu-io/awesome-nano-banana-3-prompts](https://github.com/nexu-io/awesome-nano-banana-3-prompts)** | `NB3 Prompts` | 精选 Nano Banana 3 提示词库，涵盖 Smart Layers、透明 PNG、可编辑 SVG、字体色值锁定与 8K 高清玩法。 |
| **[JimmyLv/awesome-nano-banana](https://github.com/JimmyLv/awesome-nano-banana)** | `Community` | 社区早期标杆合集，系统整理了 Nano Banana 系列的创意编辑案例与工作流。 |
| **[ZeroLu/awesome-nanobanana-pro](https://github.com/ZeroLu/awesome-nanobanana-pro)** | `Gallery` | 多语言高密度 Prompt 案例画廊，收录大量 3D 微缩场景、等距剖面与商业视觉模板。 |

<br/>

## 🤝 社区共建：3 步让你的 3D 卡片上墙

1. 将 4 张透明 PNG 与 `scene.json` 放入 `scenes/<你的英文目录名>/` *（也可在[在线 DIY 工坊](https://neonbanana.xyz/zh-TW/nano-banana-3d-layers?studio=1)调好景深后一键导出 `scene.json`）*。
2. 运行 `npm run validate && npm run build-readme` 完成资产校验与 README 同步。
3. 提交 Pull Request — GitHub Actions 会自动体检，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

---

<div align="center">

**由 [NeonBanana.xyz](https://neonbanana.xyz) 与开源社区共同打造**

如果这 20 组多层 3D 作品给了你灵感，欢迎点一个 **⭐ Star** 收藏并分享给更多创作者！

</div>
