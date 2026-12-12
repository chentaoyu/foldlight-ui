# ECharts 图表示例索引

2026-12-07 核对[官方中文示例库](https://echarts.apache.org/examples/zh/index.html)。保留 [377 条常规示例索引](../assets/chart-sources/echarts-examples/src/data/chart-list-data.js.txt)和 [59 条 GL 示例索引](../assets/chart-sources/echarts-examples/src/data/chart-list-data-gl.js.txt)。每条都有官方示例 ID 和类别，可按 ID 找原页。原文件保留在 [GitHub 固定提交](https://github.com/apache/echarts-examples/tree/88ca004030e999073a15303e5fe32462b8fefae2)，核对 [Apache 许可](../assets/chart-sources/echarts-examples/LICENSE)与[文件校验记录](../assets/chart-sources/manifest.json)。

## 可在选型册试用的新增图形

V23–V34 使用本地 SVG 和模拟数据，支持触控和键盘取值、固定读数、明细表及复制提示词。正式项目已使用 ECharts 时，照当前版本的 `series`、坐标系和数据字段改写，保持原有主题、数据和交互。实现和验收见[本地选图规则](charts.md)。

| 本地条目 | 图形 | ECharts 配置要点 | 官方入口与离线源码 |
|---|---|---|---|
| [V23](../assets/studio/atlas.html?view=V23) | 箱线 | `boxplot` 数据含下须、Q1、中位数、Q3 和上须。离群点用散点叠加。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=boxplot-light-velocity) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/boxplot-light-velocity.ts.txt) |
| [V24](../assets/studio/atlas.html?view=V24) | 雷达 | 用 `radar.indicator` 固定名称和量程，各方案给同顺序的数值。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=radar) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/radar.ts.txt) |
| [V25](../assets/studio/atlas.html?view=V25) | 漏斗 | 用 `funnel` 读取阶段、人数和排序。业务顺序与自动排序分开确认。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=funnel) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/funnel.ts.txt) |
| [V26](../assets/studio/atlas.html?view=V26) | 仪表 | 用 `gauge` 设置量程与 `progress`。保留目标刻线和精确标签。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=gauge-progress) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/gauge-progress.ts.txt) |
| [V27](../assets/studio/atlas.html?view=V27) | 旭日 | 把父子层级填进 `children`，父级值与叶值加总核对。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=sunburst-simple) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/sunburst-simple.ts.txt) |
| [V28](../assets/studio/atlas.html?view=V28) | 平行坐标 | 用 `parallelAxis` 对应各数据维度和量纲，保留轴标题与单位。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=parallel-simple) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/parallel-simple.ts.txt) |
| [V29](../assets/studio/atlas.html?view=V29) | 树图 | 用 `tree` 读取层级 `children`，移植时明确树方向和折叠行为。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=tree-basic) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/tree-basic.ts.txt) |
| [V30](../assets/studio/atlas.html?view=V30) | 关系图 | `graph` 系列的 `data` 保存节点，`links` 保存边方向与类别。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=graph-simple) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/graph-simple.ts.txt) |
| [V31](../assets/studio/atlas.html?view=V31) | 主题河流 | 为 `themeRiver` 配置时间 `singleAxis` 与日期、数量、系列三列。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=themeRiver-basic) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/themeRiver-basic.ts.txt) |
| [V32](../assets/studio/atlas.html?view=V32) | 象形柱 | 用 `pictorialBar` 固定符号大小和重复比例，视需要用 `symbolClip` 表达未满格。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=pictorialBar-dotted) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/pictorialBar-dotted.ts.txt) |
| [V33](../assets/studio/atlas.html?view=V33) | 和弦 | 用 `chord` 的节点与 `links` 对照当前版本支持的有向或无向关系。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=chord-simple) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/chord-simple.ts.txt) |
| [V34](../assets/studio/atlas.html?view=V34) | 直方图 | 先按边界聚合，再把分箱范围和频数传给 `custom` 的 `renderItem`。示例的统计转换另有依赖。 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=bar-histogram) · [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/bar-histogram.ts.txt) |

折线、柱状、环形、散点、矩形热力、日历热力、矩形树和桑基可在 V01–V22 中选择。蜡烛图在[市场案例](../assets/studio/atlas.html?view=V09&case=market)可试。按任务在[选型目录](visual-atlas.md)查编号。

## 其他可查的官方示例

这些示例用于核对配置和坐标系。地理与 GL 示例可能需要外部地图数据、纹理、第三方组件或 WebGL。准备好对应资源后再在目标项目里运行。

| 类型 | 适配时优先检查 | 官方入口 | 离线示例 |
|---|---|---|---|
| 堆叠柱 | 同一量纲比较构成与总量，保留共同零线 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=bar-stack) | [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/bar-stack.ts.txt) |
| 矩阵坐标 | 按行列维度组织图形，对照各小图的尺度 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=matrix-simple) | [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/matrix-simple.ts.txt) |
| 地图 | 需准备允许使用的地理边界和投影，给区域标签及数据缺失样式 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=map-iceland-pie) | [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/map-iceland-pie.ts.txt) |
| 地理连线 | 标明起点与终点，稠密航线按条件筛选 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=lines-airline) | [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/lines-airline.ts.txt) |
| 地图上的涟漪散点 | 核对地图组件和外部 SDK，正式交互保留静态标记 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=effectScatter-bmap) | [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/effectScatter-bmap.ts.txt) |
| 甘特排期 | 保留开始与结束时刻，并排重叠任务，为时间轴提供缩放 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=custom-gantt-flight) | [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/custom-gantt-flight.js.txt) |
| 三维柱 | 相机角度会影响读数，需同时提供精确值与二维对照 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=bar3d-simplex-noise&gl=1) | [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/gl/bar3d-simplex-noise.js.txt) |
| 三维曲面 | 说明两个自变量与高度映射，确认 WebGL 和颜色范围 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=simple-surface&gl=1) | [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/gl/simple-surface.js.txt) |
| 三维地球 | 需要本地图层和纹理的许可，低性能设备可用平面地图 | [官方示例](https://echarts.apache.org/examples/zh/editor.html?c=globe-echarts-gl-hello-world&gl=1) | [源码快照](../assets/chart-sources/echarts-examples/public/examples/ts/gl/globe-echarts-gl-hello-world.js.txt) |
