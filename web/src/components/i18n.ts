import type { Lang } from '../types';

export interface CopyDict {
  navGallery: string;
  navStudio: string;
  navAwesome: string;
  navStar: string;
  heroBadge: string;
  heroTitleA: string;
  heroTitleHighlight: string;
  heroTitleB: string;
  heroSubtitle: string;
  ctaStudio: string;
  ctaExplode: string;
  ctaAssemble: string;
  ctaReel: string;
  ctaInspect: string;
  heroHintTilt: string;
  heroHintExplode: string;
  heroHintReel: string;
  layerStripHint: string;
  galleryEyebrow: string;
  galleryTitle: string;
  gallerySub: string;
  catAll: string;
  layersUnit: string;
  howEyebrow: string;
  howTitle: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
  resourcesEyebrow: string;
  resourcesTitle: string;
  resourcesSub: string;
  promptsTitle: string;
  copyBtn: string;
  copiedBtn: string;
  cliTitle: string;
  modeTilt: string;
  modeExplode: string;
  modeReel: string;
  modeScroll: string;
  spreadLabel: string;
  tiltLabel: string;
  scrollHint: string;
  autoScrub: string;
  gyroEnable: string;
  gyroActive: string;
  layersHeading: string;
  promptHeading: string;
  exportHtmlBtn: string;
  exportingBtn: string;
  studioTitle: string;
  studioSub: string;
  studioDropTitle: string;
  studioDropSub: string;
  studioLoadSample: string;
  studioAddFiles: string;
  studioSceneTitle: string;
  studioAspect: string;
  studioDownloadHtml: string;
  studioCopyJson: string;
  studioDownloadJson: string;
  studioEmptyHint: string;
  footerTagline: string;
  footerPr: string;
}

export const COPY: Record<Lang, CopyDict> = {
  en: {
    navGallery: '3D Gallery',
    navStudio: 'DIY Studio',
    navAwesome: 'Awesome List',
    navStar: 'Star on GitHub',
    heroBadge: 'NANO BANANA 3 · LAYER DECOMPOSITION',
    heroTitleA: 'Flat Images, ',
    heroTitleHighlight: 'Exploded',
    heroTitleB: ' Into 3D Space.',
    heroSubtitle:
      'Stack Nano Banana 3 transparent RGBA layers along the Z-axis into 60fps interactive dioramas, isometric exploded slices, and zero-dependency HTML cards.',
    ctaStudio: 'Open DIY Studio',
    ctaExplode: 'Explode Layers',
    ctaAssemble: 'Assemble 3D',
    ctaReel: '2.5D Cinema Reel',
    ctaInspect: 'Full Inspector',
    heroHintTilt: 'Move pointer to tilt · Hover slices below to spotlight',
    heroHintExplode: 'Drag across canvas to orbit the exploded 3D stack',
    heroHintReel: 'Playing 2.5D Cinema Parallax Drift · Zero AI Morphing',
    layerStripHint: 'Hover any layer to spotlight in Z-space',
    galleryEyebrow: 'CURATED MULTI-PLANE SHOWCASE',
    galleryTitle: 'Interactive 3D Gallery',
    gallerySub: 'Every card below renders 5 real transparent PNG layers in 3D space. Hover to feel depth, click to inspect or export.',
    catAll: 'All',
    layersUnit: 'LAYERS',
    howEyebrow: 'THE NEW PARADIGM',
    howTitle: 'From Flat AI Art to Living 3D in 3 Steps',
    step1Title: 'Decompose into RGBA Planes',
    step1Desc: 'Prompt Nano Banana 3 (gemini-nano-banana-3) to split any scene into 3–6 aligned transparent PNGs with an automatically inpainted background.',
    step2Title: 'Stack & Choreograph Z-Depth',
    step2Desc: 'Drop layers into the DIY Studio to sculpt depth spacing, optical blend modes, and exploded isometric anatomy in real time.',
    step3Title: 'Export < 6KB HTML or Submit PR',
    step3Desc: 'Download a zero-dependency single HTML card for your portfolio/blog, or drop scene.json into scenes/ to publish straight into this gallery.',
    resourcesEyebrow: 'AWESOME ECOSYSTEM',
    resourcesTitle: 'Tools, Pipelines & Prompt Blueprints',
    resourcesSub: 'Hand-picked open-source 3D viewers, official Gemini skills, and prompt templates tuned for crisp alpha separation.',
    promptsTitle: 'Layer-Separation Prompt Blueprints',
    copyBtn: 'Copy',
    copiedBtn: 'Copied!',
    cliTitle: 'Decompose via Nano Banana 3 CLI',
    modeTilt: 'Tilt 3D',
    modeExplode: 'Exploded Stack',
    modeReel: '2.5D Cinema Reel',
    modeScroll: 'Scroll Parallax',
    spreadLabel: 'Explode Spread',
    tiltLabel: 'Tilt Intensity',
    scrollHint: 'Scroll inside this viewport to scrub multi-plane parallax',
    autoScrub: 'Auto Play',
    gyroEnable: 'Enable Gyro',
    gyroActive: 'Gyro On',
    layersHeading: 'Layer Anatomy (Hover to Spotlight)',
    promptHeading: 'Nano Banana 3 Prompt Recipe',
    exportHtmlBtn: 'Export Standalone 3D HTML',
    exportingBtn: 'Bundling HTML…',
    studioTitle: 'Zero-Backend Multi-Layer 3D Studio',
    studioSub: 'Drop 2–8 transparent PNGs from Nano Banana 3, dial in Z-depth, and export a standalone 3D HTML card or GitHub PR pack.',
    studioDropTitle: 'Drop transparent PNG / WebP layers here',
    studioDropSub: 'Ordered bottom (L0 backdrop) → top (foreground FX). All processing stays 100% local in your browser.',
    studioLoadSample: 'Load Sample Pack',
    studioAddFiles: 'Choose PNG Files',
    studioSceneTitle: 'Scene Title',
    studioAspect: 'Aspect Ratio',
    studioDownloadHtml: 'Download Standalone .html',
    studioCopyJson: 'Copy scene.json (PR)',
    studioDownloadJson: 'Download scene.json',
    studioEmptyHint: 'Add at least 2 layers or load a sample pack to preview in 3D.',
    footerTagline: 'Open-source MIT showcase for Google Nano Banana 3 Layer Decomposition.',
    footerPr: 'Submit Your 3D Scene (PR)',
  },
  zh: {
    navGallery: '3D 画廊',
    navStudio: 'DIY 工坊',
    navAwesome: '精选资源',
    navStar: 'GitHub 点 Star',
    heroBadge: 'NANO BANANA 3 · 原生图层分解新玩法',
    heroTitleA: '平面图片，瞬息',
    heroTitleHighlight: '分层拆解',
    heroTitleB: '为 3D 立体空间',
    heroSubtitle:
      '将 Nano Banana 3 原生输出的 3–6 张透明 PNG 按 Z 轴景深重新叠合——60fps 丝滑视差、一键斜角分层爆炸、零后端单文件 HTML 导出。',
    ctaStudio: '打开 DIY 3D 工坊',
    ctaExplode: '一键分层爆炸',
    ctaAssemble: '合拢为 3D',
    ctaReel: '2.5D 电影运镜',
    ctaInspect: '进入全功能舞台',
    heroHintTilt: '移动鼠标感受 3D 视差 · 悬停下方切片单独点亮图层',
    heroHintExplode: '在画布上左右拖动，自由旋转观察分层爆炸结构',
    heroHintReel: '正在播放 2.5D 电影运镜视差 · 零 AI 变形',
    layerStripHint: '悬停任意图层缩略图，在三维空间中单独聚焦',
    galleryEyebrow: '精选多层 3D 示范作品',
    galleryTitle: '可交互 3D 画廊墙',
    gallerySub: '每张卡片均由 5 张真实透明 PNG 在浏览器三维空间实时叠合。悬停体验纵深，点击进入爆炸视图或一键导出。',
    catAll: '全部',
    layersUnit: '层',
    howEyebrow: '全新创作范式',
    howTitle: '3 步把平面 AI 图变成可交互 3D 作品',
    step1Title: '调用 Nano Banana 3 原生拆层',
    step1Desc: '利用 gemini-nano-banana-3 的 Layer Decomposition 能力，一键拆出 3–6 张全画布对齐的透明 PNG 与自动补全背景层。',
    step2Title: '在浏览器中编排 Z 轴景深',
    step2Desc: '把透明图层直接拖进 DIY 工坊，实时微调景深间距、混合模式与爆炸展开幅度，零代码看到电影级视差。',
    step3Title: '导出 < 6KB 单文件或提 PR 上墙',
    step3Desc: '一键下载独立单文件 .html 嵌入博客/作品集，或导出 scene.json 提 PR，你的作品将自动登上本画廊与双语 README。',
    resourcesEyebrow: 'AWESOME 生态导航',
    resourcesTitle: '开源工具、3D 引擎与拆层 Prompt 配方',
    resourcesSub: '精选 Nano Banana 3 官方技能、社区 3D 渲染器与专为干净透明抠层优化的提示词蓝图。',
    promptsTitle: '专为清晰拆层设计的 Prompt 模板',
    copyBtn: '复制',
    copiedBtn: '已复制!',
    cliTitle: '命令行一键拆层 (Nano Banana 3 CLI)',
    modeTilt: '3D 倾斜视差',
    modeExplode: '分层爆炸视图',
    modeReel: '2.5D 电影运镜',
    modeScroll: '滚动视差剧场',
    spreadLabel: '分层展开间距',
    tiltLabel: '倾斜幅度',
    scrollHint: '在下方视口内上下滚动，体验前景/中景/背景错速视差',
    autoScrub: '自动演示',
    gyroEnable: '开启陀螺仪',
    gyroActive: '陀螺仪已启',
    layersHeading: '图层解剖（悬停高亮 · 点击显隐）',
    promptHeading: 'Nano Banana 3 提示词配方',
    exportHtmlBtn: '导出独立单文件 3D HTML',
    exportingBtn: '正在打包内嵌图片…',
    studioTitle: '零后端拖拽 DIY 3D 工坊',
    studioSub: '直接把 Nano Banana 3 导出的 2–8 张透明 PNG 拖进来调景深，纯本地运行，一键导出独立 3D 网页或 GitHub PR 配置。',
    studioDropTitle: '将透明 PNG / WebP 图层拖拽到此处',
    studioDropSub: '按 L0（底层背景）→ 顶层前景排列，图片完全在浏览器本地处理、不上传服务器。',
    studioLoadSample: '加载内置样本体验',
    studioAddFiles: '选择本地 PNG 文件',
    studioSceneTitle: '作品标题',
    studioAspect: '画幅比例',
    studioDownloadHtml: '下载独立单文件 .html',
    studioCopyJson: '复制 scene.json (提 PR)',
    studioDownloadJson: '下载 scene.json',
    studioEmptyHint: '请至少添加 2 张图层，或点击「加载内置样本」立即体验。',
    footerTagline: 'MIT 开源项目 · 为 Google Nano Banana 3 原生多层 3D 玩法打造。',
    footerPr: '提交你的 3D 作品 (PR)',
  },
};
