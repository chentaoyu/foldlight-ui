# Foldlight UI v1.1.0 · 对照与使用索引

[264 个示例和动效接入](gallery.md) · [基础控件与下拉菜单](controls.md)

对照日期为 2026-12-12。参考 [Ingot UI 组件与页面分类](https://ingotui.com/categories/page-templates)、[公开模板](https://ingotui.com/templates)及[官网](https://ingotui.com/)。这里只比较可见的任务类型，折光独立编写代码、交互、示例数据和图形。

| 口径 | Ingot UI 公开页面 | 折光 |
|---|---|---|
| 组件 | 总目录显示 4,128 项，跨系统、含多种页面和状态 | 78 个具名 React 导出，每个有[独立 TSX 用例](../site/examples/) |
| 页面 | 分类显示 188 条，另列 17 个免费示例 | 59 个可用 CLI 创建的模板，共 58 个 React 与 1 个 HTML |
| 视觉 | 11 套设计系统 | 11 套主题，含排版、间距、导航、阴影与控件形状 |
| 图表 | 499 个目录条目 | 趋势、柱形、环图、排名、漏斗、热力图、仪表盘、K 线、双轴、桑基、矩形树图与关系图 |

两边统计单位不同。折光不把配色、弹层开关和同表单不同模式重复计数。下表只表示有对应业务入口，不表示页面细节、可用功能或代码与对方相同。尚未覆盖全部付费变体、完整图标库和 Figma 图层。已支持 256 个图标与[本地只读 MCP](workspace.md)。多级流量布局、大规模图自动排版、实时任务调度、服务端分页、复杂富文本排版和支付服务仍需专门实现。详见[进阶使用说明](advanced.md)。

## 17 个公开示例的场景映射

| 对方产品 | 业务场景 | 折光模板 |
|---|---|---|
| Loopo | 电商分析、概览 | analytics、dashboard |
| Veriq | 密钥、团队权限 | secrets、settings |
| MailPulse | 邮件指标、营销活动 | mail、campaigns |
| Auton | 智能体管理 | agents |
| Axon | 处理管线指标 | pipeline |
| Vantage | 业绩、客户 | performance、customers |
| Montra | 财务概览、支出分析 | finance、spending |
| Spendix | 团队费用、订阅 | team-spend、subscriptions |
| Abotix | AI 风险概览 | security |
| Vigil | 视频巡检概览 | video |
| Hue | 智能体评测概览 | evaluation |

## 按组件类别查找

| 分类 | 折光导出 |
|---|---|
| 搭建器 | PageBuilder、PageCanvas |
| 工作台与图标 | AppShell、SplitPane、Icon |
| 企业控件 | SmartTable、ConditionalForm、TreeView、RichTextEditor、FileManager、PermissionMatrix |
| 文档与筛选 | FileDropzone、PdfViewer、DateRange、FilterBuilder |
| 智能体协作 | ChatComposer、MessageList、AgentTimeline |
| 身份与支付 | AuthForm、PasswordInput、PaymentCard、InvoiceSummary |
| 指标 | Stat、SparkStat、Progress |
| 列表与表格 | DataGrid、DataTable、ActivityList、KeyValues、Pagination |
| 卡片与布局 | Theme、Grid、Row、Stack、Card、BudgetCard、Avatar |
| 模态框 | Dialog、ConfirmDialog |
| 抽屉 | Drawer |
| 表单 | Input、Select、Checkbox、Switch、RadioGroup、RangeField、SearchField、Textarea |
| 导航 | Tabs、Breadcrumbs、Steps、Segmented |
| 页头 | PageHeader |
| 菜单 | ActionMenu |
| 浮层 | Popover |
| 编辑 | TagEditor、NoteEditor、WorkflowCanvas |
| 反馈 | Skeleton、EmptyState、Alert、Toast |
| 操作与标记 | Button、Badge、Accordion |
| 图表 | CompareChart、Trend、BarChart、DonutChart、Funnel、Heatmap、Ranking、Gauge、CandleChart、DualAxisChart、SankeyChart、TreeMap、NetworkGraph |

在预览的「组件」里选择名称，可看实时用例、复制源码、跳到使用此组件的模板。引入 `@chentaoyu/foldlight-ui/style.css` 并把选中的用例放在 `Theme` 内。图表使用传入的数值，柱形、环图和排名面向非负值。漏斗按从大到小的步骤展示。热力图用 null 表示空单元格。弹窗和抽屉由调用方控制开关。菜单以按钮组方式支持 Tab 与 Esc。

## 按任务创建页面

在目标项目的父目录运行 `npx @foldlight/cli create my-app --template review --theme celadon`。模板目录与 CLI 共用[清单](../starters/templates.json)。页面自带模拟数据，编辑结果留在内存，切换模板会重置，搭建器可主动保存本机草稿或导出 JSON。账号、卡片和密钥均为演示，请勿填入真实凭证。字段复核演示使用结构化摘录，未解析 PDF。正式接入请替换数据层，补上鉴权、校验、审计、持久化及业务回归。

### 六个行业起点

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [组合压力测试](../starters/portfolio.tsx) | `portfolio` | 设置资产权重，检查输入约束，切换压力情景。 |
| [知识库问答](../starters/copilot.tsx) | `copilot` | 输入制度问题，按关键词查找条款并回到出处。 |
| [数据中台](../starters/warehouse.tsx) | `warehouse` | 按树选表，定位缺失字段，搜索和隐藏列。 |
| [租户开通](../starters/tenant.tsx) | `tenant` | 填写租户资料，设置角色权限，模拟开通。 |
| [内容发布台](../starters/publisher.tsx) | `publisher` | 编辑轻量 Markdown，管理附件，模拟发布与恢复。 |
| [工作室官网](../starters/agency.tsx) | `agency` | 筛选案例，生成本机咨询草稿。 |

### v1.0.0 新增

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [可视化搭建器](../starters/builder.tsx) | `builder` | 拖拽组合、修改属性、调主题、导入和导出 |
| [PDF 联动复核](../starters/evidence.tsx) | `evidence` | 按字段页码定位、确认、导出和恢复 |
| [投研对比](../starters/research.tsx) | `research` | 多标的区间收益与回撤对比 |

[接入指南和页面配置示例](studio.md)

### v0.4 新增

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [多标签工作台](../starters/workspace.tsx) | `workspace` | 展开侧栏，切换研报批注与收藏夹，拖动分隔条。 |
| [PDF 阅读器](../starters/documents.tsx) | `documents` | 预览示例或拖入本机 PDF，浏览器本地读取。 |
| [组合筛选](../starters/filters.tsx) | `filters` | 选择日期范围，叠加项目、金额和地区条件。 |
| [图标中心](../starters/icons.tsx) | `icons` | 中英文搜索 256 个图标，复制 SVG 或 JSX。 |
| [智能体协作](../starters/assistant.tsx) | `assistant` | 发送消息，分步查看模拟的资料检索、统计与审核记录。 |

### 经营

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [万行数据表](../starters/ledger.tsx) | `ledger` | 虚拟滚动、分组表头、冻结、筛选、排序与编辑 |
| [渠道归因](../starters/attribution.tsx) | `attribution` | 切换月份，高亮订单流向与占比 |
| [经营看板](../starters/dashboard.tsx) | `dashboard` | 切换时段，打开每日明细 |
| [客户管理](../starters/customers.tsx) | `customers` | 批量分派、撤销 |
| [电商分析](../starters/analytics.tsx) | `analytics` | 切换渠道，联动订单、漏斗和留存 |
| [团队业绩](../starters/performance.tsx) | `performance` | 调整目标，更新差额 |
| [报告中心](../starters/reports.tsx) | `reports` | 切换报告周期和下载 CSV |
| [任务看板](../starters/board.tsx) | `board` | 移动任务，联动完成率 |

### 系统

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [权限管理](../starters/settings.tsx) | `settings` | 检查角色开关变更并提交 |
| [账号入口](../starters/auth.tsx) | `auth` | 登录、注册与重置表单 |
| [应用集成](../starters/integrations.tsx) | `integrations` | 模拟连接、断开与过滤 |
| [通知偏好](../starters/notifications.tsx) | `notifications` | 选择订阅事件、时段与确认 |

### 网站

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [产品首页](../starters/landing.tsx) | `landing` | 章节导航与示例对话框 |
| [静态网页](../starters/static.html) | `html` | 浏览静态资源索引 |
| [帮助中心](../starters/help.tsx) | `help` | 搜索、展开与空状态恢复 |

### 安全

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [密钥管理](../starters/secrets.tsx) | `secrets` | 确认轮换并更新模拟版本号 |
| [AI 安全概览](../starters/security.tsx) | `security` | 风险条目复核、重开和过滤 |
| [视频巡检](../starters/video.tsx) | `video` | 选择巡检点并确认检查 |
| [审计日志](../starters/audit.tsx) | `audit` | 事件筛选和排序菜单 |
| [访问策略](../starters/policies.tsx) | `policies` | 切换身份测试授权结果 |

### 营销

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [邮件分析](../starters/mail.tsx) | `mail` | 切换批次查看互动分布 |
| [营销活动](../starters/campaigns.tsx) | `campaigns` | 活动草稿、重名校验与排期 |
| [内容编辑](../starters/content.tsx) | `content` | 正文、标题预览、标签和还原 |
| [读者分群](../starters/segments.tsx) | `segments` | 渠道与次数组合筛选 |

### 智能体

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [流程画布](../starters/canvas.tsx) | `canvas` | 增删移动节点、连接、回放、撤销与 JSON 导出 |
| [依赖关系](../starters/network.tsx) | `network` | 切换下游关联，按节点查看邻居 |
| [智能体管理](../starters/agents.tsx) | `agents` | 搜索、暂停和恢复 |
| [管线分析](../starters/pipeline.tsx) | `pipeline` | 切换任务及异常分组 |
| [智能体评测](../starters/evaluation.tsx) | `evaluation` | 切换评测对象和阈值 |
| [工作流编排](../starters/workflow.tsx) | `workflow` | 增删步骤、排序、单步模拟执行 |
| [字段复核](../starters/review.tsx) | `review` | 对照表格摘录，修改数值并确认 |
| [模型对比](../starters/comparison.tsx) | `comparison` | 切换质量与耗时指标 |
| [运行日志](../starters/runs.tsx) | `runs` | 查看日志并模拟失败重试 |
| [数据集管理](../starters/datasets.tsx) | `datasets` | 两列文本样本验证和导入预览 |

### 财务

| 模板源码 | CLI 名称 | 可试操作 |
|---|---|---|
| [行情研究](../starters/markets.tsx) | `markets` | 按时间段查看价格与成交情况 |
| [财务总览](../starters/finance.tsx) | `finance` | 切换账户与现金流 |
| [支出分析](../starters/spending.tsx) | `spending` | 对比账期及各类别占比 |
| [团队费用](../starters/team-spend.tsx) | `team-spend` | 按组调整预算与超支提醒 |
| [订阅管理](../starters/subscriptions.tsx) | `subscriptions` | 停止和恢复续费 |
| [费用审批](../starters/approvals.tsx) | `approvals` | 查看申请、填写意见并退回 |
| [交易流水](../starters/transactions.tsx) | `transactions` | 搜索、排序与翻页 |
| [企业卡片](../starters/cards.tsx) | `cards` | 冻结、恢复与额度修改 |
| [账单管理](../starters/invoices.tsx) | `invoices` | 按客户对账，标记收款与撤销 |
| [储蓄目标](../starters/goals.tsx) | `goals` | 目标进度与金额限制 |
| [现金流预测](../starters/forecast.tsx) | `forecast` | 调整收支查看未来 6 个月余额 |
