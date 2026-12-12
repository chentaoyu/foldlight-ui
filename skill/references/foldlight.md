# Foldlight UI · 折光

[在线预览](https://chentaoyu.github.io/foldlight-ui/) · [GitHub 仓库](https://github.com/chentaoyu/foldlight-ui) 的 `skill/` 保存技能源码。项目根目录含库、交互站点和脚手架。开发工作区若只有已安装的技能，先在目标项目检查 `@chentaoyu/foldlight-ui`，现有项目可从 GitHub Release 下载 foldlight-ui-library 组件包。CLI 首发为 npm 的 `@foldlight/cli@1.1.0`。只需要视觉选型时可直接使用离线选型册。

## 已有项目

在已有项目中复用 `@chentaoyu/foldlight-ui/react` 的具名组件，入口导入一次 `@chentaoyu/foldlight-ui/style.css`，用 `Theme` 限定应用区域。已有业务组件优先通过语义变量接入。无需 React 的项目以 `.fl` 作为作用域，在容器设置 `data-theme="aurora"`、`data-mode="dark"`、`data-density="compact"`。默认极光为库主题 11，保留技能原有 01–10 的配色编号。

- 包根入口提供 `themes`、`themeId`、`getTokens`、`themeCSS`、`applyTheme`。
- `@chentaoyu/foldlight-ui/catalog` 提供 `catalog`、`getBrief`、`searchVisuals`。用 `getBrief("市场日报", {theme:"cobalt", visuals:["V09"]})` 取任务、恢复路径和视觉参考。
- 主要页面组件有 PageHeader、Grid、Stack、Row、Card、Stat、DataTable、Trend。交互组件有 Button、Input、Select、Switch、Segmented、Dialog、Badge、Alert、EmptyState。对话框受控，表格传稳定行键，趋势图提供文字说明和等价数据。

v0.3.0 新增 DataGrid、CandleChart、DualAxisChart、SankeyChart、TreeMap、NetworkGraph、WorkflowCanvas。长表选 ledger，K 线和双轴选 markets，流向与占比选 attribution，关系图选 network，拖动和回放选 canvas。画布按有向无环图回放，不执行真实任务。预览支持在网址末尾追加 # 和模板名。见[进阶组件](https://github.com/chentaoyu/foldlight-ui/blob/v1.1.0/docs/advanced.md)。

v0.4.0 新增 AppShell、SplitPane、FileDropzone、PdfViewer、DateRange、FilterBuilder、Icon、ChatComposer、MessageList、AgentTimeline。用 `@chentaoyu/foldlight-ui/icons` 按需导入图标。PDF 仅在浏览器预览，智能体任务为手动模拟。客户端已接入折光 MCP 时，先用 search_library 检索，再用 get_component、get_template、get_icon 或 get_theme 查看详情。见[使用与接入](https://github.com/chentaoyu/foldlight-ui/blob/v1.1.0/docs/workspace.md)。

v1.0.2 的[基础控件](https://github.com/chentaoyu/foldlight-ui/blob/v1.1.0/docs/controls.md)统一了下拉菜单、复选框、单选、时间、日期、颜色和文件入口。

v1.0.1 支持 plan_project 和 CLI 的 plan、create --prompt。关键词匹配只用于初选。组合压力测试用 portfolio，问答用 copilot，数据中台用 warehouse，租户用 tenant，内容发布用 publisher，官网用 agency。

v1.0.0 新增 PageBuilder、PageCanvas、CompareChart。搭建器可导出 page.json 和 App.tsx。使用 `npx @foldlight/cli create my-app --spec ./page.json` 生成工程。连接 MCP 时可以先规划页面内容，再用 compose_page 校验并生成配置。详见[页面搭建指南](https://github.com/chentaoyu/foldlight-ui/blob/v1.1.0/docs/studio.md)。

## 新目录

在目标项目的父目录执行 `npx @foldlight/cli create my-app --template dashboard --theme aurora --dark`。使用 `npx @foldlight/cli list templates` 查看当前版本模板，`npx @foldlight/cli list components` 列出具名导出。v1.1.0 共 78 个 React 组件，59 个起步模板。html 直接打开 index.html，其余 58 个模板在生成目录运行 `npm install` 和 `npm run dev`。

- 协作、内容与设计　builder、evidence、workspace、documents、icons
- 经营　filters、ledger、attribution、dashboard、customers、analytics、performance、reports、board
- 系统　settings、auth、integrations、notifications
- 网站　landing、html、help
- 安全　secrets、security、video、audit、policies
- 营销　mail、campaigns、content、segments
- 智能体　assistant、canvas、network、agents、pipeline、evaluation、workflow、review、comparison、runs、datasets
- 财务　research、markets、finance、spending、team-spend、subscriptions、approvals、transactions、cards、invoices、goals、forecast

[示例库](https://chentaoyu.github.io/foldlight-ui/?v=1.1.0)按分类展示 94 个组件用例、59 个页面和 111 个动态示例。动效使用独立的 @chentaoyu/foldlight-ui/motion 入口，卸载时调用 destroy()。见[接入说明](https://github.com/chentaoyu/foldlight-ui/blob/v1.1.0/docs/gallery.md)。可对照[模板索引](https://github.com/chentaoyu/foldlight-ui/blob/v1.1.0/docs/coverage.md)。搭建器可手动保存本机草稿，生产接入另行处理数据、权限及错误恢复。

脚手架要求新的目标目录。对已有业务项目只引用需要的组件，保留现有路由、状态和构建工具。

示例项目带有可移动的本地运行库快照。要追踪团队更新，在新项目用经确认的仓库版本替换 `file:vendor/foldlight-ui` 依赖。
