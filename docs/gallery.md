# 折光官网

[基础组件](https://chentaoyu.github.io/foldlight-ui/#/all) · [全部交互](https://chentaoyu.github.io/foldlight-ui/#/interactions) · [设计规范](https://chentaoyu.github.io/foldlight-ui/#/spec)

在左侧搜索组件，按 Enter 打开首个结果。每个示例可以单独调整属性、复制 JSON 或重置。手机可从顶部菜单进入目录。站内切换保留编辑状态，刷新后恢复默认值。

## 本地检查

执行 `npm run dev` 启动官网，执行 `npm run preview:offline` 生成单文件网页。运行 `npm run test:lab` 检查导航与交互，运行 `node tests/a11y.mjs` 检查离线页面的键盘操作与无障碍。

## 在项目里用动效

React 18.2+ 项目可直接使用 [111 个具名动效组件](motion.md)。下方为底层接口。

使用 npm 包时，浏览器挂载示例需要空容器。在 React 中用 useEffect 挂载，清理时调用 destroy。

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
