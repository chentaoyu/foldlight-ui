# 字体与排版

选型看 [10 组字体方案](visual-atlas.md) 的 F 表或 [离线预览](../assets/studio/type.html)。查单项用 `python3 scripts/atlas.py F01`。下文依次说明角色、交互与验收、字库来源。需要夸张标题时可借用[卧云的大字标题与排版参考](../assets/offline/posts/index.html#2120469968060043639)，参考图片不代表已获相应字库的使用权。

## 先定角色

- 先确认项目语言、目标系统、阅读距离、篇幅和品牌字的授权。复用项目已定字体。做对照时锁定内容、画布与布局，按实际界面选最长标签、输入值、段落或数字，同一组样文用于各版。给字体独立 F 编号，用户可按角色混搭。
- F01–F03 用于编辑与长读，F04–F06 用于工具、看板与极简页面，F07–F10 用于品牌和短标题。优先一套正文字，加一套标题字或数字字。套用前检查字形覆盖、加载成本与实际观感。保留选定方案的具体参数。
- 每版说明主标题、正文、界面、数字分别用什么字、字号、字重、行高与字距。无法展示选择的字体时注明具体回退，别把回退样张当作原字。预览可对照标题，在详情切换上一组、下一组。切换正文、数字字体或移动滑杆会修改本次草稿，点加入组合或保存调整才保存参数。自填文本不写入组合。

## 从主要内容到控件

下表为中文 Web 起点，可根据文字长度和产品密度调整。将 px 换成相对根字号的 rem，保留用户缩放，行高用倍数。App 使用平台动态字号和语义文字样式。

| 角色 | 起始设置 | 首轮必须看到 |
|---|---|---|
| 品牌题字与主标题 | 28–40 px，行高 1.2–1.4，按字形选重 | 逐步缩窄观察自然折行。正文页保留可选择、可朗读的真实标题。像素或书法字仅用于短标题 |
| 副标题与章节 | 20–24 px，行高 1.35–1.55 | 别把正文字重加粗当作唯一层级。目录、锚点与粘性标题收拢后仍可读 |
| 导语、正文与引文 | 16–18 px，行高 1.6–1.9，正文近零字距 | 先试每行 28–38 个汉字，长读限制行宽。段间距和首行缩进按文体取舍。允许用户调大字号 |
| 辅助标签、时间、计数、图注与脚注 | 14–16 px，行高 1.5 | 次要信息用层级和位置区分，保持对比度。引用可跳回，计数增长不挤动标题 |
| 按钮、菜单、输入、提示、弹窗 | 14–16 px，移动输入先试 16 px，行高 1.4–1.6 | 统一界面字，确认外置浮层和表单继承变量。校验、占位符、选中和键盘焦点可辨 |
| 价格、比例、数据表、图表标注 | 14–16 px，等宽数字，右对齐 | 表头写单位，相同精度对齐小数点。数字与单位成组，正负变化有符号，缺值与零不同 |
| 代码、时间码、标识符 | 等宽西文字体，加中文回退 | 检查 0/O、1/I/l、负号和小数点。链接和长 ID 允许安全换行，代码块局部横滚 |

## 控件与加载

- 用文字角色变量分别定义 family、size、weight、line-height 和 letter-spacing。按钮、输入、选项、textarea 显式继承字体，弹窗、Portal、图表和次级界面同步。图标按文字基线对齐，图标的可访问名称保持独立。
- 字重按文件实际范围取值。单字重题字避免伪粗和伪斜，可用字号、留白或替代字体表达强调。链接悬停与菜单选中优先用下划线、色块或独立标记，避免字重变化撑宽整行。数字用 `font-variant-numeric: tabular-nums` 或等宽字，实际量字宽。
- 设正确 lang，简体、繁体、日文、韩文分别查区域字形。测试中英标点、长外文词、全半角、表情、生僻姓名、人民币和负号。正文避免全局逐字符断词和硬性不换行。窄屏只给短单位和数值设置不换行。
- 使用同风格系统回退，黑体可用 PingFang SC、Microsoft YaHei 和 sans-serif，宋体可用 Songti SC、SimSun 和 serif。不要复制系统字库。只加载项目选定且确有必要的字重和字符范围，许可允许时考虑 WOFF2 与按 Unicode 范围分片。别把整套预览字库直接放进线上首屏。
- 测冷启动和字体失败时的回退。给图文和数值底栏稳定尺寸，必要时实测回退字体后调整字面与基线。正文可立即阅读，加载后不重置焦点或滚动。只对少量标题试字重动画，关闭动态效果仍显示完整文字。
- 验收桌面、390/320 px、文字放大 200%、明暗、最短与最长标题，确认正文、菜单、弹窗和表格无裁切。检查字体是否真正渲染（浏览器 Rendered Fonts 或同等工具），测数字宽度和行长。仅看 computed font-family 或字体加载成功不足以判断每个字用了哪款字体。

## 本地字库与来源

7 份中文字体保留原文件字节。两份西文字体复用 Continuity Craft 已有副本。全包附相应许可与声明。用于其他项目时先读每项许可，分发时带上相应版权声明和许可，修改时核对保留名称等要求。[SIL OFL 原文](https://openfontlicense.org/open-font-license-official-text/)。

表中的覆盖数按每个文件的 Unicode 映射统计，仅包括 U+4E00–U+9FFF 基本汉字区，共 20,992 个码位。选型册对自填标题检查主标题字库的码位，不能替代连字、变体序列、实际渲染或多语言校验。字库缺字时依次尝试包内和系统回退，仍可能出现缺字方框。

| 字体文件 | 形式 | 所附字重 | 基本汉字覆盖 | MB | 原版与声明 |
|---|---|---|---|---|---|
| [Noto Sans SC](../assets/fonts/notosanssc/NotoSansSC-VF.ttf) | 现代黑体 | 100–900 | 20976 | 17.77 | [来源](https://github.com/google/fonts/tree/4662aa00aa3cbe69de11428b65ead922c2ab9683/ofl/notosanssc) · [许可](../assets/fonts/notosanssc/OFL.txt) |
| [Noto Serif SC](../assets/fonts/notoserifsc/NotoSerifSC-VF.ttf) | 宋体 | 200–900 | 20992 | 25.13 | [来源](https://github.com/google/fonts/tree/4662aa00aa3cbe69de11428b65ead922c2ab9683/ofl/notoserifsc) · [许可](../assets/fonts/notoserifsc/OFL.txt) |
| [霞鹜文楷](../assets/fonts/wenkai/LXGWWenKai-Regular.ttf) | 阅读楷体 | 400 | 20992 | 25.93 | [来源](https://github.com/lxgw/LxgwWenKai/tree/f4cc16fa07f7d115135d203065e711d43c3076d3) · [许可](../assets/fonts/wenkai/OFL.txt) |
| [马善政楷书](../assets/fonts/mashanzheng/MaShanZheng-Regular.ttf) | 毛笔题字 | 400 | 6763 | 5.86 | [来源](https://github.com/google/fonts/tree/4662aa00aa3cbe69de11428b65ead922c2ab9683/ofl/mashanzheng) · [许可](../assets/fonts/mashanzheng/OFL.txt) |
| [站酷小薇](../assets/fonts/zcoolxiaowei/ZCOOLXiaoWei-Regular.ttf) | 装饰宋体 | 400 | 6763 | 6.31 | [来源](https://github.com/google/fonts/tree/4662aa00aa3cbe69de11428b65ead922c2ab9683/ofl/zcoolxiaowei) · [许可](../assets/fonts/zcoolxiaowei/OFL.txt) |
| [站酷快乐体](../assets/fonts/zcoolkuaile/ZCOOLKuaiLe-Regular.ttf) | 趣味标题 | 400 | 6766 | 1.51 | [来源](https://github.com/google/fonts/tree/4662aa00aa3cbe69de11428b65ead922c2ab9683/ofl/zcoolkuaile) · [许可](../assets/fonts/zcoolkuaile/OFL.txt) |
| [缝合像素体](../assets/fonts/pixel/fusion-pixel-12px-monospaced-zh_hans.ttf.woff2) | 12px 简体等宽 | 400 | 19546 | 0.96 | [来源](https://github.com/TakWolf/fusion-pixel-font/releases/tag/2026.11.10) · [许可](../assets/fonts/pixel/OFL.txt) |
| [Mona Sans](../assets/offline/continuity-craft/monasans.ttf) | 西文与等宽数字 | 200–900 | 0 | 0.35 | [来源](https://github.com/WoYun520/continuity-craft/tree/228f4f3ad6221092f16b119a29c00787119e0919) · [许可](../assets/offline/continuity-craft/monasans-OFL.txt) |
| [JetBrains Mono](../assets/offline/continuity-craft/jetbrainsmono.ttf) | 代码与等宽数字 | 100–800 | 0 | 0.19 | [来源](https://github.com/WoYun520/continuity-craft/tree/228f4f3ad6221092f16b119a29c00787119e0919) · [许可](../assets/offline/continuity-craft/jetbrainsmono-OFL.txt) |

缝合像素体附[Ark Pixel](../assets/fonts/pixel/LICENSES/ark-pixel/OFL.txt)、[Cubic 11](../assets/fonts/pixel/LICENSES/cubic-11/OFL.txt)和[Galmuri](../assets/fonts/pixel/LICENSES/galmuri/LICENSE.txt)声明。CSS 字体别名和加载位置见[字体样式](../assets/fonts/faces.css)。[字符表](../assets/fonts/coverage.js)根据字体 cmap 导出，替换文件时重新核对字重、字符覆盖、声明和哈希。包内 SHA256SUMS 从技能根目录校验。
