# Foldlight 实验室 · 基础组件与交互

[在线预览](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/all) · [组件目录](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/directory) · [基础交互](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/interactions) · [设计规范](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/spec) · [返回项目首页](../README.md)

当前覆盖 7 类 60 个基础组件，共 149 个可调示例。见[逐项增强清单](features.md)。使用仓库已有的 Vite 和 Playwright，独立于官网 site 和已发布的组件库。数据仅存于页面内存，刷新后复原。保存、删除和更新均为本地模拟。

另有 [16 项基础交互](#基础交互)，可在同一页面直接操作。

## 本地运行

在仓库根目录运行 `npm ci`，然后任选一个命令启动服务。端口被占用时会报错，便于固定访问地址。

| 命令                  | 本机地址                           | 用途                                                                |
| --------------------- | ---------------------------------- | ------------------------------------------------------------------- |
| `npm run dev:lab`     | [开发版](http://127.0.0.1:5176/)   | 修改样式可热更新，修改脚本后页面会重新加载                          |
| `npm run preview:lab` | [构建预览](http://127.0.0.1:4176/) | 启动前自动构建，开发中可运行 `npm run build:lab` 更新预览后刷新页面 |

两个服务都监听所有 IPv4 网卡。请在可信局域网使用。手机或其他电脑接入同一网络后，打开终端输出的 Network 地址，端口保持不变。按 Ctrl+C 可停止对应服务。

## 源码导航

| 内容                     | 入口                                              |
| ------------------------ | ------------------------------------------------- |
| 页面结构                 | index.html                                        |
| 极光主题与布局           | style.css                                         |
| 路由、顶部导航与滚动恢复 | router.jsx                                        |
| 交互状态、目录与键盘     | main.js                                           |
| 总览卡片插图             | particles.js                                      |
| 类型、属性与极光主题效果 | catalog.js                                        |
| 属性面板、预览与文档     | details.js、examples.js、controls.js、details.css |
| 图标定义、SVG 输出       | icons.js                                          |

## 基础组件

React Router 的 HashRouter 管理本地导航。新链接使用 `#/b`、`#/i` 等路径，旧的 `#b` 和 `#i` 书签仍可直接打开。页面切换只更新内容区，按页面记录滚动位置。返回已访问的页面会恢复位置，重新加载会清空本次会话的状态。

[全部组件目录](http://127.0.0.1:5176/#/directory)支持按中文、英文或类别过滤。输入关键词后按 Enter 打开首项，Esc 清空。桌面版也可以从左侧搜索，移动版点菜单栏放大镜进入目录。总览保留五张常用组件卡片。

| 分类     | 数量 | 组件                                                                                                                                                             |
| -------- | ---: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 通用     |    5 | 按钮、按钮组、图标、链接、文字排版                                                                                                                               |
| 布局     |    7 | 页面容器、应用框架、弹性排列、栅格、分割线、分割面板、滚动区域                                                                                                   |
| 导航     |    8 | 导航菜单、下拉菜单、标签页、面包屑、分页、步骤条、分段选择、锚点导航                                                                                             |
| 数据录入 |   18 | 表单、输入框、多行输入、数字输入、自动补全、下拉选择、级联选择、树形选择、单选框、多选框、开关、滑动选择、日期选择、时间选择、颜色选择、文件上传、标签输入、评分 |
| 数据展示 |   12 | 头像、徽标、标签、卡片、图片、列表、表格、树形控件、折叠面板、描述列表、统计数值、空状态                                                                         |
| 浮层     |    4 | 对话框、抽屉、气泡卡片、文字提示                                                                                                                                 |
| 反馈     |    6 | 警告提示、全局消息、加载指示、进度条、骨架屏、结果页                                                                                                             |

清单和入口由 foundation/plan.js 统一定义。foundation/kit.js 提供控件和效果，layout、navigation、fields、pickers、display 和 overlay 分别维护各类组件。原有的五个组件保留短链接。新增组件需同时注册属性、类型示例、渲染逻辑和主题默认效果。异步任务与浮层通过 cleanup 在重新渲染和离开页面时释放。

点击卡片右上角的箭头或目录中的组件名进入详情。每种类型有独立的预览、属性编辑器、初始值和 JSON 配置。页面内切换组件会保留修改。文档列出本地原型的属性与用法，不代表已发布的 npm 接口。

交互动效作用于控件及其内部元素。每个示例保留三种节奏，分别为回弹、滑移和聚合。为兼容已有 JSON，effect 仍用 ripple、sweep、particles 作为标识。名称按具体动作显示。开关移动滑块，输入框聚焦时响应图标和文字，数值更新时只动变化的内容。静态展示组件支持悬停或重播。标有「默认」的选项对应 theme。选中即播放，点「重播」可在不触发实际操作的情况下重复观看。点「关闭」设为 none，再选任一效果即可恢复。系统减少动态效果优先。输入框用底色区分聚焦和错误。链接示例在新标签页打开目标组件，切换组件时保留目录位置和搜索词。当前只启用极光，在 themes 中注册第二套主题后，页头会显示选择器。

图标页面包含 60 个折光组件图标和已有的 256 个 Lucide 通用图标。可搜索图标、调整尺寸与风格、复制 SVG。通用图标沿用 dist/LUCIDE-LICENSE，复制时在 metadata 中保留许可。

可在仓库根目录运行 `npm run test:lab` 或 `ENGINE=webkit npm run test:lab`。测试需要相应 Playwright 浏览器，自动启动独立的临时本机服务，结束后关闭。

文件选择与拖放只读取文件名和大小并模拟进度、失败和重试。表单、图片异常、任务状态和保存操作可在本机演示，不接入后端。

本地开发不触发部署，官网入口及其发布流程保持独立。

## 基础交互

打开[在线交互总览](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/interactions)，或在顶部选择「基础交互」。总览里的 16 张卡片可以直接操作。点击标题或左侧菜单进入详情，共 32 个独立示例。每一项的第一个示例与总览共享状态，第二个用于比较不同设置。

| 分组 | 交互 | 试一试 |
| --- | --- | --- |
| 拖拽 | [拖动](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/draggable) · [放置](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/droppable) · [拖拽排序](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/sortable) · [调整尺寸](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/resizable) | 将「设计」拖过「开发」，看相邻行让位。继续拖到「测试」后松手，或按 Esc 还原 |
| 画布 | [平移](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/pannable) · [缩放](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/zoomable) · [旋转](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/rotatable) · [吸附](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/snap) | 按住空白处平移，用滚轮或双指缩放。拖近网格或中心线观察吸附 |
| 选择 | [点选](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/selectable) · [框选](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/marquee) | 按 Shift 连选，或从空白处画框。切换到「完整包围」比较结果 |
| 连接 | [连接端口](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/port) · [连接线](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/connector) · [节点连接](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/connectable) | 从「采集」右侧连到「清洗」或「存储」。拖动节点观察连线，再连一次断开 |
| 手势 | [滑动](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/swipeable) · [长按](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/long-press) · [悬浮感应](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/hoverable) | 左滑归档、右滑标为已读，或按住圆钮直到进度走满 |

### 用排序体验检查换位效果

1. 在「拖拽排序体验」中拖动「设计」。拖动项跟随指针，相邻行在越过半行后开始让位。松手后，卡片从当前位置滑入目标行。让位和落位采用 220 毫秒缓动，快速反向拖动时从当前画面继续。
2. 点「配置」核对 `order`。切到「锁定首项」，试着把「待办」移到「收件箱」之前。第一行会保持固定。
3. 聚焦可移动行后按 ↑ ↓ 也能换位。拖动中按 Esc 可取消。点击「关闭」或启用系统「减少动态效果」后，排序仍然可用，位置直接更新。

**状态与配置**　重置只影响当前示例。配置 JSON 包含可编辑属性，例如排序顺序和线型。节点坐标、框选结果和连接关系只保存在当前会话，刷新会重置。

源码位于 interactions/，其中 core.js 处理指针捕获、取消、键盘操作及尺寸变化，index.js 维护分组与菜单。测试入口为 tests/lab-interactions.mjs，随 npm run test:lab 执行。这些交互由实验室提供，尚未作为 npm 组件导出。
