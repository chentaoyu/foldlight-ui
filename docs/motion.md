# Foldlight 1.2 · React 动效

[组件显隐、页面转场、实体关系和流式传输](live-motion.md)

[动效实验室](https://chentaoyu.github.io/foldlight-ui/#gallery/lab) · [业务使用路径](https://chentaoyu.github.io/foldlight-ui/#scenes/coverage)

安装与官网同版的组件包和 React 18.2+。保留了原有 [mountMotion](gallery.md) 接口。

```sh
npm install https://chentaoyu.github.io/foldlight-ui/foldlight-ui-2.0.0.tgz
```

## 把动效用到内容上

```tsx
'use client'
import { Button, Theme } from '@foldlight/ui/react'
import { FadeIn, CountUp } from '@foldlight/ui/animation'
import { Aurora, Shimmer } from '@foldlight/ui/effects'
import { ParticleSphere } from '@foldlight/ui/particles'
import '@foldlight/ui/style.css'

export function Summary({ revenue }: { revenue: number }) {
  return (
    <Theme theme="cobalt" mode="dark">
      <Aurora opacity={0.25} style={{ padding: 24 }}>
        <FadeIn duration={600}>
          <h2>本月收入</h2>
          <CountUp value={revenue} format={n => '¥' + Math.round(n).toLocaleString('zh-CN')} />
        </FadeIn>
        <Shimmer trigger="hover" style={{ width: 'fit-content' }}>
          <Button>查看明细</Button>
        </Shimmer>
      </Aurora>
      <ParticleSphere density={120} trigger="click" label="播放点云" />
    </Theme>
  )
}
```

- 不传 children 时，组件播放与实验室一致的完整独立场景。C 系列展示交互原理，涉及的工作流和业务数据需应用自行实现。
- FadeIn、Crossfade、SlideForward、CircleReveal、DialogLift、BottomSheet、ScrollReveal、PressBounce、FocusGlow、Shimmer 接收 children 后，对真实 DOM 内容做进入、按压或扫光。默认播放一次。PressBounce 默认点击触发，FocusGlow 默认悬停触发。Shimmer 内部裁切扫光区域，弹出层建议放在外侧。
- CountUp 传 value 启用数值模式，从旧值滚到新值，可传 format、duration、speed 和 onFinish。服务端渲染显示最终值。
- 其余场景传 children 时，场景成为不可交互的装饰背景，内容仍能正常点击。用 opacity 调节背景不透明度，默认 0.32。优先给内容留足对比度。
- 完整场景在客户端加载绘制引擎。离开视口、标签页隐藏时暂停绘制，卸载时清理监听和画布。组件默认尊重系统减少动态效果设置。独立场景显式设置 running 或用户主动播放可覆盖默认行为。低配设备可用 low 降低画布分辨率和帧率。

## 独立场景参数

| 属性 | 作用 |
| --- | --- |
| theme、mode | 指定主题及 light / dark，默认继承最近的 Theme |
| color | 六位十六进制主色，例如 `#00866c` |
| speed、duration | 默认 1 倍速。duration 以毫秒指定一轮时长 |
| trigger | auto 自动、hover 悬停或聚焦、click 点击或回车、manual 手动 |
| running、loop | 直接控制播放和循环，click 默认只播放一轮 |
| direction | normal 正播、reverse 倒播 |
| progress | 0 至 1。配合 running={false} 定格 |
| onProgress、onFinish | 接收每帧的位置，非循环播放结束时通知 |
| density | 粒子量 10 至 150，默认 100，文字及图像粒子会兼顾轮廓 |
| before | C 系列与未优化版本对照 |
| low | 降低渲染开销 |
| style、className、label | 外层样式与辅助名称 |

下表每个链接可查看该组件的预览、TSX 和属性说明。各入口具名导出，核心 UI 入口不会自动引入动效。

## 动画 · 52 项 · `@foldlight/ui/animation`

| 组件 | 场景 | ID |
| --- | --- | --- |
| [UnderlineIn](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A01) | 下划线划入 | A01 |
| [FocusGlow](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A02) | 柔光聚焦 | A02 |
| [PressBounce](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A03) | 轻压回弹 | A03 |
| [WaterRipple](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A04) | 水波扩散 | A04 |
| [FocusRing](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A05) | 焦点光环 | A05 |
| [FloatingLabel](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A06) | 浮动标签 | A06 |
| [CheckStroke](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A07) | 勾选描线 | A07 |
| [RadioDot](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A08) | 单选圆点 | A08 |
| [AnchorExpand](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A09) | 锚点展开 | A09 |
| [SubmenuSlide](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A10) | 子菜单推入 | A10 |
| [DialogLift](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A11) | 浮起对话框 | A11 |
| [BottomSheet](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A12) | 底部抽屉 | A12 |
| [Crossfade](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A13) | 交叉淡化 | A13 |
| [SlideForward](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A14) | 横向推进 | A14 |
| [AccordionExpand](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A16) | 手风琴展开 | A16 |
| [ReadProgress](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A17) | 阅读进度 | A17 |
| [StickyCollapse](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A18) | 吸顶收拢 | A18 |
| [ScrollReveal](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A20) | 入屏揭示 | A20 |
| [SkeletonFade](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A21) | 骨架过渡 | A21 |
| [StaggerList](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A22) | 列表错峰 | A22 |
| [DrawChart](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A23) | 图表绘线 | A23 |
| [FadeIn](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A25) | 首屏轻入 | A25 |
| [RouteLoading](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A26) | 跳转等待条 | A26 |
| [InlineSpinner](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A27) | 行内旋转环 | A27 |
| [WaitingDots](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A28) | 三点等待 | A28 |
| [SkeletonPulse](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A29) | 骨架微动 | A29 |
| [TaskProgress](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A30) | 任务进度条 | A30 |
| [ArcIntro](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A33) | 弧幕开场 | A33 |
| [BlockSweep](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A34) | 分块扫光 | A34 |
| [SweepLight](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A35) | 整区共同扫光 | A35 |
| [SkeletonSections](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A36) | 骨架分区过渡 | A36 |
| [NavStack](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A37) | 导航栈推拉 | A37 |
| [SharedElement](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C1.1) | 共享元素转场 | C1.1 |
| [ExpandCard](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C1.2) | 卡片展开与下拉关闭 | C1.2 |
| [MiniPlayer](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C1.3) | 迷你栏纵深展开 | C1.3 |
| [DockSearch](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C1.4) | 搜索框停靠 | C1.4 |
| [ChartZoom](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C1.5) | 图表连续放大 | C1.5 |
| [MenuCascade](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C1.6) | 菜单逐项展开 | C1.6 |
| [ElasticTabs](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C1.7) | 弹性标签滑块 | C1.7 |
| [FlipList](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C1.8) | 列表重排 FLIP | C1.8 |
| [StatusPill](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C2.1) | 状态胶囊变高 | C2.1 |
| [MorphButton](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C2.2) | 按钮变形 | C2.2 |
| [ToastStack](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C2.3) | 通知堆叠 | C2.3 |
| [CountUp](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C2.4) | 数字滚轮 | C2.4 |
| [Typewriter](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C2.5) | 流式文本 | C2.5 |
| [StepPanel](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C2.6) | 分步面板 | C2.6 |
| [CommandDrill](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C7.1) | 命令面板下钻 | C7.1 |
| [MenuAim](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C7.2) | 子菜单指针容错 | C7.2 |
| [SnapGrid](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C7.3) | 网格对齐 | C7.3 |
| [PullRefresh](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C7.4) | 弹性下拉刷新 | C7.4 |
| [LassoSelect](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C7.5) | 框选与套索 | C7.5 |
| [SplitDrag](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C7.6) | 分栏拖拽 | C7.6 |

## 特效 · 45 项 · `@foldlight/ui/effects`

| 组件 | 场景 | ID |
| --- | --- | --- |
| [SilkWaves](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/silk) | 流光波纹 | silk |
| [Aurora](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/aurora) | 极光帷幕 | aurora |
| [CircleReveal](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A15) | 圆形揭幕 | A15 |
| [ParallaxLayers](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A19) | 分层视差 | A19 |
| [PixelTransition](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A24) | 像素分格切换 | A24 |
| [TextPreload](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A31) | 逐字预载 | A31 |
| [ImageDissolve](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A32) | 影像叠切 | A32 |
| [WaveMask](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A38) | 波浪遮罩 | A38 |
| [TouchRipple](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/A39) | 触点涟漪 | A39 |
| [StickySplit](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C3.1) | 黏性分裂 | C3.1 |
| [ElasticSlider](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C3.2) | 弹性滑杆 | C3.2 |
| [MagneticButton](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C3.3) | 磁吸按钮 | C3.3 |
| [DockZoom](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C3.4) | 工具栏联动放大 | C3.4 |
| [SwipeSnap](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C3.5) | 侧滑吸附 | C3.5 |
| [Shimmer](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C3.6) | 金属倾斜反光 | C3.6 |
| [CursorScale](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C4.1) | 游标刻度 | C4.1 |
| [FlipClock](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C4.2) | 机械翻牌 | C4.2 |
| [CardShuffle](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C4.3) | 卡牌洗叠 | C4.3 |
| [SelectionBar](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C4.4) | 选区浮栏 | C4.4 |
| [RotaryDial](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C4.5) | 旋转拨盘 | C4.5 |
| [WeightWave](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C4.6) | 字重波浪 | C4.6 |
| [LiquidLens](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C5.1) | 液态玻璃透镜 | C5.1 |
| [FlutedGlass](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C5.2) | 长虹玻璃帘幕 | C5.2 |
| [ElasticLink](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C5.3) | 弹性连线 | C5.3 |
| [PixelLens](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C5.4) | 像素放大镜 | C5.4 |
| [DepthLayers](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C5.5) | 三层景深 | C5.5 |
| [MagneticDots](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C5.6) | 磁性点阵 | C5.6 |
| [VoiceWave](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C6.1) | 语音波形 | C6.1 |
| [Crosshair](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C6.2) | 十字线读数 | C6.2 |
| [DecodeText](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C6.3) | 字符解码 | C6.3 |
| [ProgressRings](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C6.4) | 同心进度环 | C6.4 |
| [ElasticStroke](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C6.5) | 弹性笔触 | C6.5 |
| [AudioScrub](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C6.6) | 音频波形定位 | C6.6 |
| [ToggleLever](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C8.1) | 实体拨动开关 | C8.1 |
| [LedToggle](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C8.2) | 点阵灯切换 | C8.2 |
| [KeyPress](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C8.3) | 机械键帽 | C8.3 |
| [StepKnob](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C8.4) | 分档旋钮 | C8.4 |
| [InertiaGauge](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C8.5) | 惯性表针 | C8.5 |
| [Iris](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C8.6) | 光圈开合 | C8.6 |
| [VoiceOrb](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C9.1) | 流体语音球 | C9.1 |
| [ProcessCollapse](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C9.2) | 过程区折叠 | C9.2 |
| [CanvasSplit](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C9.3) | 画布分屏 | C9.3 |
| [InlineDiff](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C9.4) | 行内差异 | C9.4 |
| [AgentFlow](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C9.5) | 任务节点协作 | C9.5 |
| [ToolMorph](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/C9.6) | 工具调用变形 | C9.6 |

## 粒子 · 14 项 · `@foldlight/ui/particles`

| 组件 | 场景 | ID |
| --- | --- | --- |
| [ParticleSphere](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/sphere) | 点云球体 | sphere |
| [AtomOrbit](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/atom) | 原子轨道 | atom |
| [ParticleOcean](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/ocean) | 粒子波峰 | ocean |
| [StarTunnel](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/warp) | 星际穿梭 | warp |
| [Galaxy](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P01) | 星河旋臂 | P01 |
| [ColorFlow](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P02) | 彩光流场 | P02 |
| [DotWave](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P03) | 波浪点阵 | P03 |
| [Fireflies](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P04) | 萤火微光 | P04 |
| [GravityLinks](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P05) | 引力连线 | P05 |
| [SparkTrail](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P06) | 星火拖尾 | P06 |
| [Fireworks](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P07) | 点击烟花 | P07 |
| [StarBurst](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P08) | 收藏迸星 | P08 |
| [ParticleText](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P09) | 文字聚合 | P09 |
| [PixelDust](https://chentaoyu.github.io/foldlight-ui/#gallery/lab/P10) | 图像消散 | P10 |
