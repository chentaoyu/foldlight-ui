# React 动效

[业务事件与审批演示](motion-events.md)

[组件显隐、页面转场、实体关系和流式传输](live-motion.md)

安装组件包和 React 18.2+。保留了原有 [mountMotion](gallery.md) 接口。

```sh
npm install @foldlight/ui@3.3.0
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

- 不传 children 时，组件播放独立场景。C 系列展示交互原理，涉及的工作流和业务数据需应用自行实现。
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
| `UnderlineIn` | 下划线划入 | A01 |
| `FocusGlow` | 柔光聚焦 | A02 |
| `PressBounce` | 轻压回弹 | A03 |
| `WaterRipple` | 水波扩散 | A04 |
| `FocusRing` | 焦点光环 | A05 |
| `FloatingLabel` | 浮动标签 | A06 |
| `CheckStroke` | 勾选描线 | A07 |
| `RadioDot` | 单选圆点 | A08 |
| `AnchorExpand` | 锚点展开 | A09 |
| `SubmenuSlide` | 子菜单推入 | A10 |
| `DialogLift` | 浮起对话框 | A11 |
| `BottomSheet` | 底部抽屉 | A12 |
| `Crossfade` | 交叉淡化 | A13 |
| `SlideForward` | 横向推进 | A14 |
| `AccordionExpand` | 手风琴展开 | A16 |
| `ReadProgress` | 阅读进度 | A17 |
| `StickyCollapse` | 吸顶收拢 | A18 |
| `ScrollReveal` | 入屏揭示 | A20 |
| `SkeletonFade` | 骨架过渡 | A21 |
| `StaggerList` | 列表错峰 | A22 |
| `DrawChart` | 图表绘线 | A23 |
| `FadeIn` | 首屏轻入 | A25 |
| `RouteLoading` | 跳转等待条 | A26 |
| `InlineSpinner` | 行内旋转环 | A27 |
| `WaitingDots` | 三点等待 | A28 |
| `SkeletonPulse` | 骨架微动 | A29 |
| `TaskProgress` | 任务进度条 | A30 |
| `ArcIntro` | 弧幕开场 | A33 |
| `BlockSweep` | 分块扫光 | A34 |
| `SweepLight` | 整区共同扫光 | A35 |
| `SkeletonSections` | 骨架分区过渡 | A36 |
| `NavStack` | 导航栈推拉 | A37 |
| `SharedElement` | 共享元素转场 | C1.1 |
| `ExpandCard` | 卡片展开与下拉关闭 | C1.2 |
| `MiniPlayer` | 迷你栏纵深展开 | C1.3 |
| `DockSearch` | 搜索框停靠 | C1.4 |
| `ChartZoom` | 图表连续放大 | C1.5 |
| `MenuCascade` | 菜单逐项展开 | C1.6 |
| `ElasticTabs` | 弹性标签滑块 | C1.7 |
| `FlipList` | 列表重排 FLIP | C1.8 |
| `StatusPill` | 状态胶囊变高 | C2.1 |
| `MorphButton` | 按钮变形 | C2.2 |
| `ToastStack` | 通知堆叠 | C2.3 |
| `CountUp` | 数字滚轮 | C2.4 |
| `Typewriter` | 流式文本 | C2.5 |
| `StepPanel` | 分步面板 | C2.6 |
| `CommandDrill` | 命令面板下钻 | C7.1 |
| `MenuAim` | 子菜单指针容错 | C7.2 |
| `SnapGrid` | 网格对齐 | C7.3 |
| `PullRefresh` | 弹性下拉刷新 | C7.4 |
| `LassoSelect` | 框选与套索 | C7.5 |
| `SplitDrag` | 分栏拖拽 | C7.6 |

## 特效 · 45 项 · `@foldlight/ui/effects`

| 组件 | 场景 | ID |
| --- | --- | --- |
| `SilkWaves` | 流光波纹 | silk |
| `Aurora` | 极光帷幕 | aurora |
| `CircleReveal` | 圆形揭幕 | A15 |
| `ParallaxLayers` | 分层视差 | A19 |
| `PixelTransition` | 像素分格切换 | A24 |
| `TextPreload` | 逐字预载 | A31 |
| `ImageDissolve` | 影像叠切 | A32 |
| `WaveMask` | 波浪遮罩 | A38 |
| `TouchRipple` | 触点涟漪 | A39 |
| `StickySplit` | 黏性分裂 | C3.1 |
| `ElasticSlider` | 弹性滑杆 | C3.2 |
| `MagneticButton` | 磁吸按钮 | C3.3 |
| `DockZoom` | 工具栏联动放大 | C3.4 |
| `SwipeSnap` | 侧滑吸附 | C3.5 |
| `Shimmer` | 金属倾斜反光 | C3.6 |
| `CursorScale` | 游标刻度 | C4.1 |
| `FlipClock` | 机械翻牌 | C4.2 |
| `CardShuffle` | 卡牌洗叠 | C4.3 |
| `SelectionBar` | 选区浮栏 | C4.4 |
| `RotaryDial` | 旋转拨盘 | C4.5 |
| `WeightWave` | 字重波浪 | C4.6 |
| `LiquidLens` | 液态玻璃透镜 | C5.1 |
| `FlutedGlass` | 长虹玻璃帘幕 | C5.2 |
| `ElasticLink` | 弹性连线 | C5.3 |
| `PixelLens` | 像素放大镜 | C5.4 |
| `DepthLayers` | 三层景深 | C5.5 |
| `MagneticDots` | 磁性点阵 | C5.6 |
| `VoiceWave` | 语音波形 | C6.1 |
| `Crosshair` | 十字线读数 | C6.2 |
| `DecodeText` | 字符解码 | C6.3 |
| `ProgressRings` | 同心进度环 | C6.4 |
| `ElasticStroke` | 弹性笔触 | C6.5 |
| `AudioScrub` | 音频波形定位 | C6.6 |
| `ToggleLever` | 实体拨动开关 | C8.1 |
| `LedToggle` | 点阵灯切换 | C8.2 |
| `KeyPress` | 机械键帽 | C8.3 |
| `StepKnob` | 分档旋钮 | C8.4 |
| `InertiaGauge` | 惯性表针 | C8.5 |
| `Iris` | 光圈开合 | C8.6 |
| `VoiceOrb` | 流体语音球 | C9.1 |
| `ProcessCollapse` | 过程区折叠 | C9.2 |
| `CanvasSplit` | 画布分屏 | C9.3 |
| `InlineDiff` | 行内差异 | C9.4 |
| `AgentFlow` | 任务节点协作 | C9.5 |
| `ToolMorph` | 工具调用变形 | C9.6 |

## 粒子 · 14 项 · `@foldlight/ui/particles`

| 组件 | 场景 | ID |
| --- | --- | --- |
| `ParticleSphere` | 点云球体 | sphere |
| `AtomOrbit` | 原子轨道 | atom |
| `ParticleOcean` | 粒子波峰 | ocean |
| `StarTunnel` | 星际穿梭 | warp |
| `Galaxy` | 星河旋臂 | P01 |
| `ColorFlow` | 彩光流场 | P02 |
| `DotWave` | 波浪点阵 | P03 |
| `Fireflies` | 萤火微光 | P04 |
| `GravityLinks` | 引力连线 | P05 |
| `SparkTrail` | 星火拖尾 | P06 |
| `Fireworks` | 点击烟花 | P07 |
| `StarBurst` | 收藏迸星 | P08 |
| `ParticleText` | 文字聚合 | P09 |
| `PixelDust` | 图像消散 | P10 |
