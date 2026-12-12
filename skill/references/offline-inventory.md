# 离线资料清单

从[离线资料库](../assets/offline/index.html)浏览交互、风格和原帖。通用入口为[视觉选型册](../assets/studio/atlas.html)。[完整阅读器案例](../assets/studio/index.html)和[基础阅读器案例](../assets/compare.html)用模拟内容展示控件和版式。项目指南与元素清单可独立选用。

[视觉选型册](../assets/studio/atlas.html)与[选型目录](visual-atlas.md)于 2026-12-05 添加。F 的[10 组排版](../assets/studio/type.html)附 7 份中文字体，复用 2 份西文字体，见[来源、覆盖和许可](typography.md)。S、T、M、A 的示意图、[P 的粒子动画](../assets/studio/particles.html)与 R 的搭配为本地编制。[C 进阶交互](../assets/studio/interactions.html)在选型册内按需加载本地动画引擎。它取自下表固定版本的 Continuity Craft，无需启动原站。原版和许可保存在资料库中。用 `python3 scripts/studies.py --check` 核对引擎。变更目录表格后运行 `python3 scripts/atlas.py --build`，再用 `--check` 核对。

[A31–A39 动效案例](visual-atlas.md#动效案例来源)用自绘场景演示首屏开场、骨架加载和转场。每条附作者演示与 GitHub 入口。

[图表预览](../assets/studio/charts.html)含 34 套本地搭配、26 种通用图形，默认使用模拟数据。按需另开[行业案例](case-market.md)。[ECharts 示例索引](echarts-gallery.md)收录官网索引与代表源码。GitHub 源文件、提交、Blob、路径和许可另存，X 原帖附设计笔记，见[图表索引](chart-sources.md)。

## 范围

2026-12-04（北京时间）的快照覆盖原技能的 103 个直接入口。复查时另收录精选帖直接引用或回复的 10 条原帖、短链指向的两个 GitHub 项目，以及说明页使用的四张徽标。[来源映射](../assets/offline/source/manifest.json)记录原网址、包内路径、源码提交号、归档校验值和分镜帧号。媒体路径以 posts 目录为基准。

| 资料 | 包内内容 | 来源与许可 |
|---|---|---|
| Continuity Craft | 56 个中文交互对照、本地字体和构建后页面 | [固定版本](https://github.com/WoYun520/continuity-craft/tree/228f4f3ad6221092f16b119a29c00787119e0919) · [MIT](../assets/offline/continuity-craft/LICENSE) |
| CodeFilm Studio | 33 套风格资料，原项目提供 31 个 HTML 样例，覆盖 30 套风格 | [固定版本](https://github.com/WoYun520/codefilm-studio/tree/f290796b241972ab5b4080aa22c678b943c5bc2a) · [Apache-2.0](../assets/offline/codefilm-studio/LICENSE) |
| gif-factory | [项目归档](../assets/offline/source/gif-factory.tar.gz)，含示例 | [固定版本](https://github.com/WoYun520/gif-factory/tree/e89003a4a6ca4fd0e9e39c8859851b58c82bc368) · [MIT](../assets/offline/source/gif-factory-LICENSE.txt) |
| lemo-opuscar | [项目归档](../assets/offline/source/lemo-opuscar.tar.gz)，含风格说明、素材与示例源码 | [固定版本](https://github.com/lemomo-ai/lemo-opuscar/tree/439b98af08b04400f8fd8a8dd19cd773c0c96532) · [分项许可](../assets/offline/source/lemo-opuscar-LICENSE.txt) |
| X 精选与关联帖 | 12 条精选及 10 条关联帖的公开正文，24 张图片或封面，16 段 MP4 | [精选依据](sources.md) · [引用与回复](../assets/offline/posts/related.html) |
| @Leviwoyun 历史索引 | [335 条快照](../assets/offline/posts/archive.html)，含 5 篇长文的可读文字。精选与关联帖中 20 条来自这份索引。另 2 条出自其他作者 | [覆盖说明](coverage.md) |

## 原作缺口与离线版改动

- 四份 tar.gz 保留固定版本源码及原始许可。只收录仓库文件。独立发布的附件、外部网站和第三方服务未进行整站镜像。gif-factory 和 lemo-opuscar 仅作资料归档，未安装或执行其工具。
- Continuity Craft 的浏览版使用本地脚本、样式和字体。CodeFilm 的浏览版增加了自适应的无声播放器，支持暂停、重播、拖动和慢放。系统开启减少动态效果后需手动播放。样例 33 原来仅渲染单帧。部分页面依赖 WebGL 2。完整视频和配乐制作参见[项目文档](../assets/offline/codefilm-studio/README_CN.md)。
- CodeFilm 原仓库的 01、02、09 只有文档、文字分镜和脚本。补入 [01 的成片](../assets/offline/posts/archive.html#2126313278335000897)、[09 的成片](../assets/offline/posts/archive.html#2126286683754885465)和 [02 的本机动画示意](../assets/offline/codefilm-studio/styles/02-macro-ui-shader/references/local-motion.html)。02 保留九幕时间安排，画面和文案为本机制作，省去频闪。30 的[原帖成片](../assets/offline/posts/archive.html#2127051586761560470)含活动照片，源码播放页缺少独立的照片文件，使用作者内置备用画面。成片与编号的对应依据是时长、镜头和分镜比对。18 有两个样例。20 份上游说明链接到仓库未收录的分镜 PNG。原版 HTML 对应的 31 张分镜以及 02 的示意分镜均在本机从样例各采样 16 帧，标为“本地分镜”。浏览版还调整了文档路径和徽标，上游技能说明保存为 upstream-guide.md。
- 本包用于个人离线查阅。原帖与媒体保留原作者署名。复用资源前核对相应许可，尤其是 lemo-opuscar 中按非商业条款提供的文档和第三方素材。

## 复核文件

[SHA256SUMS](../assets/offline/source/SHA256SUMS) 列出本次发布的文件摘要。在技能根目录执行 `shasum -a 256 -c assets/offline/source/SHA256SUMS` 可检测文件是否丢失或变化。修改技能或导入 CSV 后，相应文件的摘要会变化。
