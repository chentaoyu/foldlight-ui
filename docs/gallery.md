# 示例库与动效 Playground

[在线浏览](https://chentaoyu.github.io/foldlight-ui/?v=1.2.0) · [离线下载](https://github.com/chentaoyu/foldlight-ui/releases/latest)

## 从任务开始

| 想做什么 | 从这里打开 | 试一个动作 |
|---|---|---|
| 选基础控件 | [94 个组件用例](https://chentaoyu.github.io/foldlight-ui/?v=1.2.0#gallery/components) | 选择表单，打开下拉选择。切换多选，查看代码与属性 API |
| 搭业务页 | [59 个页面模板](https://chentaoyu.github.io/foldlight-ui/?v=1.2.0#gallery/templates) | 按场景筛选，打开模板后切换主题、宽度和密度 |
| 看交互过程 | [52 个动画](https://chentaoyu.github.io/foldlight-ui/?v=1.2.0#gallery/motion) | 打开共享元素转场，切换基础版对照，再拖动进度条 |
| 找材质与光影 | [45 个特效](https://chentaoyu.github.io/foldlight-ui/?v=1.2.0#gallery/effects) | 在液态玻璃透镜上移动指针，试试 0.5 倍速 |
| 做动态背景 | [14 个粒子示例](https://chentaoyu.github.io/foldlight-ui/?v=1.2.0#gallery/particles) | 打开点云球体，移动光标，切换轻量绘制并复制接入代码 |

精选页把 264 项铺开，推荐项排在前面。按 / 或 ⌘/Ctrl + K 搜索当前分类的名称、编号、关键词。点星标保存在当前浏览器。手机从左上角打开分类。详情页可点上一项和下一项，焦点在页面空白处时也可以用左右方向键。用返回链接回到同一分类和浏览位置。收藏与搜索内容均在本机处理。

组件用例包括 78 个具名 React 导出各自的独立用法与 16 个组合示例。常用属性从发布的类型声明生成。Button、Select、Input、Textarea、Checkbox、Switch、Badge、Alert 和 Progress 提供专属参数，代码随面板调整。主题与密度由外层 Theme 负责。手机宽度按钮限制预览容器宽度，视口媒体查询仍由当前浏览器决定。

## 在项目里用动效

React 18.2+ 项目可直接使用 [111 个具名动效组件](motion.md)。下方为底层接口。

从 v1.1.1 开始，安装包与在线示例均支持主题联动。浏览器挂载示例时传入空容器。React 中在 useEffect 里挂载并在清理函数中调用 destroy。每个动效的代码页都提供可复制的 TSX。

```ts
import { mountMotion, motionIds } from '@foldlight/ui/motion'

const host = document.getElementById('hero')!
const player = mountMotion(host, 'sphere', { theme: 'aurora', mode: 'dark', speed: 0.5, low: true })
console.log(motionIds.length)
player.play(false)
player.seek(0.4)
player.play(true)
// 离开页面、切换示例或卸载组件时调用 player.destroy()
```

| 参数 | 用法 |
|---|---|
| theme / mode | 与组件共用 11 个主题。传主题名或编号以及 light 或 dark。切换时销毁旧实例，重新挂载并传入原进度。金属、机械键帽和发光材质保留物理色彩。 |\n| running | 默认尊重系统减少动态效果偏好。手动播放传 true，暂停传 false |
| progress / onProgress | 初始位置和绘制回调都用 0 到 1 的数值。页面上的滑杆换算为百分比 |
| speed | 播放倍率，1 为默认。教学预览的循环时长适合观察，生产界面按实际反馈时长调节 |
| low | Canvas 场景降低绘制分辨率，部分场景也减少粒子或采样点 |
| before | C 系列切换到基础处理，方便比较过渡方式 |

动效库提供 39 个 A 系列 SVG 演示、56 个 C 系列交互研究、10 个 P 系列 Canvas 场景和 6 个新增光影场景。分类按用途划分，条目只计一次。部分控件动画展示时间轴，业务逻辑仍由应用接入。C 系列基于 Continuity Craft 的交互和物理算法改编，示例文案及界面按折光规范调整，随包保留 [MIT 许可](../dist/continuity-license.txt)。动效入口可单独导入，React 组件入口不加载绘制引擎。页面不可见时暂停绘制。WebGL 的具体表现取决于浏览器及设备。

## 参考的浏览方式

分类与多用例参考 [Mantine](https://mantine.dev/core/button/) 和 [Ant Design](https://ant.design/components/button/)。预览与代码切换参考 [shadcn/ui Blocks](https://ui.shadcn.com/blocks)，运行时参数参考 [Storybook Controls](https://storybook.js.org/docs/essentials/controls)。动态分类与可操作背景参考 [Motion Examples](https://motion.dev/examples) 和 [React Bits Particles](https://www.reactbits.dev/backgrounds/particles)。

## 本地复验

执行 npm run build、npm run preview:offline 和 npm run test:gallery。测试覆盖 264 个桌面详情入口和 1440、390、320 像素宽度下的导航、收藏、搜索、参数与代码切换。ENGINE 可设为 webkit 或 firefox。线上运行 npm run test:live 会先比对完整 HTML 的 SHA-256。
