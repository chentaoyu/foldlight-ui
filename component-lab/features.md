# 基础组件增强清单

打开组件后可在属性面板里修改设置，点击「配置」查看示例的 JSON。下列功能属于 main 分支的组件实验室，已发布的 3.3.0 离线版和 npm 接口保持原样。

## 先试一张长表

在[表格](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/t)选择「固定列与虚拟滚动」。横向滚动可核对首尾列，纵向滚动可核对表头。输入行号 5001 并勾选这一行，改变排序后搜索 05001，仍能看到之前的勾选。切到 50,000 行会换一批数据，清空之前的勾选和筛选。

示例使用固定行高。屏幕内约 6 行，上下各预留 4 行，另加一行处理滚到半行的情况。排序和筛选在本机处理整个数据集。虚拟滚动减少的是页面节点数量，不包含远程分页和可变行高。

## 通用

| 组件 | 可以尝试的操作 |
|---|---|
| [按钮 Button](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/b) | 切换选中状态，可占满所在行 |
| [按钮组 ButtonGroup](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/button-group) | 在同组内多选，再切回单选 |
| [图标 Icon](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/icons) | 旋转与水平镜像可叠加 |
| [链接 Link](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/link) | 直接复制目标地址，示例链接在新标签页打开 |
| [文字排版 Typography](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/typography) | 高亮关键词，截断后仍可复制全文 |

## 布局

| 组件 | 可以尝试的操作 |
|---|---|
| [页面容器 Container](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/container) | 切换流式宽度和左右留白 |
| [应用框架 AppShell](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/app-shell) | 交换侧栏与内容的位置，保留折叠操作 |
| [弹性排列 Stack](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/stack) | 切换排列顺序和等分宽度 |
| [栅格 Grid](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/grid) | 让首项占满整行 |
| [分割线 Divider](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/divider) | 在水平分割线上插入说明文字 |
| [分割面板 SplitPane](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/split-pane) | 拖动靠近中线自动吸附，Enter 回到中间 |
| [滚动区域 ScrollArea](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/scroll-area) | 定位首项或末项并同步键盘焦点 |

## 导航

| 组件 | 可以尝试的操作 |
|---|---|
| [导航菜单 Menu](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/menu) | 筛选后按回车选中首个匹配项 |
| [下拉菜单 Dropdown](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/dropdown) | 归档操作可先确认或取消 |
| [标签页 Tabs](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/tabs) | 关闭当前标签后焦点移至可用项，支持 Delete |
| [面包屑 Breadcrumb](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/breadcrumb) | 折叠中间层，点击省略号展开 |
| [分页 Pagination](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/pagination) | 按页码跳转，切换每页条数时保留原首条记录所在页 |
| [步骤条 Steps](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/steps) | 按顺序前进，失败时重试再继续 |
| [分段选择 Segmented](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/segmented) | 切换纵向布局与均分显示 |
| [锚点导航 Anchor](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/anchor) | 滚动吸附章节，键盘定位首尾 |

## 数据录入

| 组件 | 可以尝试的操作 |
|---|---|
| [表单 Form](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/form) | 选择输入时、失焦时或提交时校验 |
| [输入框 Input](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/i) | 检查邮箱或网址，失焦时可自动去掉首尾空格 |
| [多行输入 Textarea](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/textarea) | 随内容增高，达到上限后在框内滚动 |
| [数字输入 NumberInput](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/number-input) | 调整显示精度，用 Home 和 End 设为边界值 |
| [自动补全 AutoComplete](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/auto-complete) | 选择匹配方式，限制建议条数 |
| [下拉选择 Select](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/s) | 设置多选上限，达到上限时可取消或清空 |
| [级联选择 Cascader](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/cascader) | 省、市、区三级联动，更换上级时清理下级 |
| [树形选择 TreeSelect](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/tree-select) | 搜索并批量勾选匹配项 |
| [单选框 Radio](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/radio) | 单独禁用某个选项 |
| [多选框 Checkbox](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/checkbox) | 限制选择数量 |
| [开关 Switch](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/switch) | 切换前确认或取消 |
| [滑动选择 Slider](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/slider) | 选择数值区间并约束上下界 |
| [日期选择 DatePicker](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/date-picker) | 快捷选今天或近七天，遵循不可选日期规则 |
| [时间选择 TimePicker](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/time-picker) | 切换十二小时制，保留原始时间值 |
| [颜色选择 ColorPicker](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/color-picker) | 调整不透明度，输出带透明度的十六进制色值 |
| [文件上传 Upload](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/upload) | 本地检查文件后缀与大小 |
| [标签输入 TagInput](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/tag-input) | 批量粘贴多个标签并去重 |
| [评分 Rating](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/rating) | 清除评分后可重新打分 |

## 数据展示

| 组件 | 可以尝试的操作 |
|---|---|
| [头像 Avatar](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/avatar) | 在头像旁标注在线状态 |
| [徽标 Badge](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/badge) | 标记已读，选择是否显示零值 |
| [标签 Tag](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/tag) | 点选或取消标签 |
| [卡片 Card](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/card) | 折叠内容，保留标题 |
| [图片 Image](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/image) | 切换倍率，滚动查看局部 |
| [列表 List](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/list) | 搜出目标项后全选或批量移除，保留筛选外的选择 |
| [表格 Table](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/t) | 固定表头、首尾列和虚拟滚动，按行号定位，跨筛选与排序保留勾选 |
| [树形控件 Tree](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/tree) | 搜索时自动展开，父子联动显示半选或全选 |
| [折叠面板 Accordion](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/accordion) | 单独禁用指定面板 |
| [描述列表 Descriptions](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/descriptions) | 长字段名与值分行显示 |
| [统计数值 Statistic](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/statistic) | 输入上期值查看变化幅度，基数为零时省略比值 |
| [空状态 Empty](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/empty) | 清空筛选并恢复结果 |

## 浮层

| 组件 | 可以尝试的操作 |
|---|---|
| [对话框 Dialog](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/d) | 要求输入指定文字后才能确认，关闭再打开时清空 |
| [抽屉 Drawer](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/drawer) | 关闭再打开时可保留或丢弃草稿 |
| [气泡卡片 Popover](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/popover) | 选择对齐方式，靠近窗口边缘时避让 |
| [文字提示 Tooltip](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/tooltip) | 设置悬停延时，键盘聚焦即时显示 |

## 反馈

| 组件 | 可以尝试的操作 |
|---|---|
| [警告提示 Alert](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/alert) | 在错误提示内重试，成功后更新提示 |
| [全局消息 Toast](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/toast) | 可选手动关闭，消息保持到用户处理 |
| [加载指示 Spinner](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/spinner) | 短任务在延迟内结束时不闪现加载图标 |
| [进度条 Progress](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/progress) | 设置每次推进的步长 |
| [骨架屏 Skeleton](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/skeleton) | 预留多条记录的空间并切换加载状态 |
| [结果提示 Result](https://chentaoyu.github.io/foldlight-ui/projects/lab/#/result) | 展开查看详细说明 |

## 参考与回归

本轮对照了 [Ant Design 表格](https://ant.design/components/table/)、[选择器](https://ant.design/components/select/)、[分页](https://ant.design/components/pagination/)和[标签页](https://ant.design/components/tabs/)，以及 Element Plus 的[虚拟化表格](https://element-plus.org/en-US/component/table-v2.html)和[树形控件](https://element-plus.org/en-US/component/tree.html)。

在仓库根目录运行 `npm run test:lab` 或 `ENGINE=webkit npm run test:lab`。测试在临时本机服务中操作组件，无需连接线上网站。
