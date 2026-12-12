# 组件、场景与 Studio

[官网首页](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#home) · [离线下载](https://github.com/chentaoyu/foldlight-ui/releases/latest)

## 从任务开始

| 你想做什么 | 入口 | 可以试试 |
|---|---|---|
| 调试基础控件 | [基础组件实验室](https://chentaoyu.github.io/foldlight-ui/projects/lab/) | 切换交互动效，试用开关失败回退，复制当前配置。离线使用时将 foldlight-lab.html 和 foldlight-ui.html 放在一起。 |
| 复用一个元素 | [组件](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#components) | 进入「表单」，打开下拉选择，切换多选并查看代码与属性 API |
| 为界面加入动效 | [动效实验室](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#components?panel=lab) | 组件下的动画、特效、粒子共 111 项，可按名称和编号检索 |
| 看业务流程 | [场景](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#scenes) | 在[审批流](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#scenes/approval)复核一笔模拟采购、模拟提交失败并重试，或在[服务预约](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#scenes/booking)里试地区与城市联动 |
| 从已有模板开始 | [Studio](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio) | 预览项目或页面模板，添加到画布后可撤销 |
| 与 Agent 搭建 | [接入指南](agent-studio.md) | 回到首页点击「复制给 Agent」，按提示在本机允许连接 |

组件包含 78 个 UI 组件及 111 个动效。48 个场景按 12 类业务任务组织，其中嵌入 16 个组合示例。场景标注了指南或局部交互，演示数据为模拟数据。Studio 有 6 个项目模板和 59 个页面模板。合计 302 个详情页，组合示例沿用对应场景地址。业务项目实际使用的动效在[覆盖清单](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#studio?cat=projects&panel=coverage)中单列。

## 在目录和详情之间切换

点击 Foldlight 标志回到首页。选择栏目后，子菜单只显示这个栏目的分类。分类、筛选词和详情面板会保留在地址中。例如 [Select 的属性](https://chentaoyu.github.io/foldlight-ui/?v=3.3.0#components/Select?view=api) 可以直接分享。按 / 或 ⌘/Ctrl + K 搜索全站，按 Esc 关闭。星标保存在当前浏览器，旧收藏会按资源标识迁移。通过浏览器返回上一个列表时会恢复筛选和浏览位置。

旧组件、示例和项目链接会自动跳转。原财务项目 `#scenes/ledger` 归入 `#studio/project-ledger`，记账场景使用 `#scenes/bookkeeping`。旧搭建器 `#builder` 进入画布，开发示例 `#preview/builder` 进入页面模板详情。

常用属性从发布的类型声明生成。Button、Select、Input、Textarea、Checkbox、Switch、Badge、Alert 和 Progress 提供专属参数，代码随面板调整。主题与密度由外层 Theme 负责。手机宽度按钮限制预览容器宽度，视口媒体查询仍由当前浏览器决定。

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
| theme / mode | 与组件共用 11 个主题。传主题名或编号以及 light 或 dark。切换时销毁旧实例，重新挂载并传入原进度。金属、机械键帽和发光材质保留物理色彩。 |
| running | 默认尊重系统减少动态效果偏好。手动播放传 true，暂停传 false |
| progress / onProgress | 初始位置和绘制回调都用 0 到 1 的数值。页面上的滑杆换算为百分比 |
| speed | 播放倍率，1 为默认。教学预览的循环时长适合观察，生产界面按实际反馈时长调节 |
| low | Canvas 场景降低绘制分辨率，部分场景也减少粒子或采样点 |
| before | C 系列切换到基础处理，方便比较过渡方式 |

动效库提供 39 个 A 系列 SVG 演示、56 个 C 系列交互研究、10 个 P 系列 Canvas 场景和 6 个新增光影场景。分类按用途划分，条目只计一次。部分控件动画展示时间轴，业务逻辑仍由应用接入。C 系列基于 Continuity Craft 的交互和物理算法改编，示例文案及界面按折光规范调整，随包保留 [MIT 许可](../dist/continuity-license.txt)。动效入口可单独导入，React 组件入口不加载绘制引擎。页面不可见时暂停绘制。WebGL 的具体表现取决于浏览器及设备。

## 参考的浏览方式

分类与多用例参考 [Mantine](https://mantine.dev/core/button/) 和 [Ant Design](https://ant.design/components/button/)。预览与代码切换参考 [shadcn/ui Blocks](https://ui.shadcn.com/blocks)，运行时参数参考 [Storybook Controls](https://storybook.js.org/docs/essentials/controls)。动态分类与可操作背景参考 [Motion Examples](https://motion.dev/examples) 和 [React Bits Particles](https://www.reactbits.dev/backgrounds/particles)。

## 本地复验

执行 `npm run build`、`npm run preview:offline`、`node --test tests/ia.mjs` 和 `npm run test:gallery`。分别检查 302 个详情地址、264 个原始示例入口和 1440、390、320 像素宽度下的导航、收藏、搜索、参数与代码切换。ENGINE 可设为 webkit 或 firefox。线上运行 npm run test:live 会先比对完整 HTML 的 SHA-256。
