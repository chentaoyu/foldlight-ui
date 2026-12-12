# Foldlight UI v0.3.0 进阶组件

入口使用 `@chentaoyu/foldlight-ui/react`，在应用入口加载 `@chentaoyu/foldlight-ui/style.css` 并用 Theme 包裹页面。已有 DataTable 和 workflow 模板保持兼容。所有示例都用本地数据。

## 长表 DataGrid

[完整页面](../starters/ledger.tsx) · [最小用例](../site/examples/DataGrid.tsx)

- 传入 rows、columns、rowKey、label。每行使用全局唯一且稳定的键。行和列的数组按不可变数据更新，避免原地修改。用数字作为 value，格式化显示交给 render。排序按 value 计算。
- height 限定滚动区的最大高度，默认 400 像素。行高固定 44 像素，只挂载可见行与缓冲区。分组采用相邻列的 group，支持两层表头。frozen 指定左侧冻结列数，默认 1，设为 0 可关闭。冻结列总宽要小于可视宽度。
- 设置列 editable 并传入 onEdit。validate 返回错误文字或 undefined。点击编辑后回车提交，Esc 或移开焦点放弃。父组件接收 { row, column, value }，value 为字符串，由业务层校验转换、保存和处理错误。
- 1 万行示例为前端内存数据，排序与筛选仍处理全量数据。服务端请求、批量粘贴和变高行需另行接入。

## 图表

| 组件与示例 | 数据和交互 |
|---|---|
| [CandleChart](../site/examples/CandleChart.tsx) | 依时间传入 label、open、high、low、close。高低点须覆盖开收盘。示例用主题色表示上涨、警示色表示下跌。 |
| [DualAxisChart](../site/examples/DualAxisChart.tsx) | 每点含 label、left、right，左柱与右线分别计算包含零的刻度。用 leftLabel 和 rightLabel 说明单位。 |
| [SankeyChart](../site/examples/SankeyChart.tsx) | 每条路径为 from、to 和正数 value。按左右两列汇总并按值分配宽度。点击路径或按钮高亮。 |
| [TreeMap](../site/examples/TreeMap.tsx) | 一层正数叶节点 label、value、可选 color。面积表示占比。小格省略文字，可点击或键盘选择查看详情。 |
| [NetworkGraph](../site/examples/NetworkGraph.tsx) | nodes 含唯一 id 与简短 label，edges 引用 from 和 to。适用于小型网络，点选后居中并高亮直连邻居。连线显示关联，方向详见模板的明细表。 |

时间图支持悬停、点击与键盘方向键操作下方滑杆。长序列建议先在业务层聚合。行情模板只展示算法生成的模拟序列，未连接真实市场。

## 工作流 WorkflowCanvas

[完整页面](../starters/canvas.tsx) · [最小用例](../site/examples/WorkflowCanvas.tsx)

使用受控的 value 与 onChange，value 包含 nodes 和 edges。保存变更时替换整个对象，节点 id 需为非空唯一字符串。坐标使用 960 × 460 的逻辑画布，节点宽 154、高 64。初始位置建议 x 在 0–806，y 在 0–396。

1. 拖动节点或聚焦后用方向键移动。缩放不修改节点坐标。全览用于查看整张图，点击百分比回到原始比例。
2. 选起点，点「开始连线」，再选目标。重复边、自环、缺失端点与循环依赖均被拒绝。点底部对应连线可移除。
3. 回放按拓扑顺序依次高亮，独立分支串行显示。支持暂停、继续和结束。修改图会中止当前回放。
4. 模板保留最近 50 个图状态，可撤销并导出 JSON。切换模板或查看源码会重建示例。此组件不执行外部脚本、不持久化数据，也不提供后台任务调度。
