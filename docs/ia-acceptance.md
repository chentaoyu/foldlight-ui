# Foldlight 3.1 路由验收

在仓库根目录运行，使用与现有浏览器套件一致的本机 Chrome、Node.js 和锁定的 Playwright。先构建待测分支，避免读到旧的单文件预览。

```sh
npm ci --prefer-offline
npm run preview:offline
node --test tests/ia.mjs
```

也可以用 `FOLDLIGHT_URL` 指向完整的 HTTP(S) 或 file URL，保留站点的版本查询串，省略 hash。测试只使用新建的浏览器上下文。以下命令分别检查指定站点、独立数据、所有目录及详情，最后只复跑返回行为。

```sh
FOLDLIGHT_URL=http://127.0.0.1:5173/ node --test tests/ia.mjs
node --test --test-name-pattern=fixture tests/ia.mjs
node --test --test-name-pattern='catalog|details|aliases|recipes' tests/ia.mjs
node --test --test-name-pattern='legacy|filter|panels' tests/ia.mjs
```

完整命令必须退出 0。失败时先看组名、宽度、当前 hash 和首个失败断言。每组遇错即停，其他组继续执行。按名称筛选适用于定位问题。此套件独立运行，未加入 `npm test`，也不替代原有测试。

## 数据与判据

- `tests/fixtures/ia-routes.tsv` 固化正式 CSV 的 318 行顺序、目标和旧入口。附加分类取自 84c32bb 的 `site/entries.ts`、动效导出、场景业务组和原型分类键。组合行显示名取自同一基线的 recipes，英文 ID 保留在旧入口。不要从待测路由表再生成预期值。
- `fixture` 将 302 条唯一路径与实际导出、任务、项目和模板清单交叉核对。组件含 78 个 UI、52 个动画、45 个特效、14 个粒子。场景 12 组各 4 个。Studio 含 6 个项目和 59 个页面，包括 HTML。16 个组合均落在已有场景中。首页、画布、统计面板、视觉参考不增加详情计数。
- `catalog` 比对各分类实际链接，保留重复值以发现重项。`details` 逐个访问 302 个地址，检查 h1、文档标题、当前父子菜单和稳定路径。`aliases` 覆盖 248 个 CSV 组件和页面旧入口。`recipes` 检查 16 个旧入口、场景内对应示例和中文名搜索，另操作地区联动并查看代码。
- `legacy` 从记账工具进入旧链，检查归一化后一次后退即可回到原任务。48 个旧指南入口同为 `#scenes/guide`，统一回目录。覆盖 6 个旧项目、覆盖矩阵、API、代码、live，以及 `#builder` 画布和 `#preview/builder` 模板的区别。`panels` 复核刷新、历史记录与直接打开详情后的返回。
- `navigation`、`filter`、`search` 在 1360、390、320 px 检查分类切换、子菜单卸载、三级路径、横向溢出、非首屏键盘进入和返回后的分类、词、滚动与焦点，另检查快捷键、Esc 和同名「经营看板」的场景与模板归属。`missing` 检查错误页返回所属目录。`favorites` 注入旧收藏 ID，`appearance` 检查深色跨区及切回浅色。
- `AgentStart` 直接运行已有 `agent-start.mjs`，核对版本、提示词、MCP 配置和剪贴板失败回退。`pair` 使用一次性模拟值，单文件模式下由 Playwright 在模拟 127.0.0.1 来源返回相同 HTML，拦截画布 WebSocket。检查授权前无连接、URL 和存储清理、刷新不可重用。外站不应出现允许连接按钮。真实 CLI 授权和工具调用另跑 `tests/studio-mcp.mjs`。
- `canvas` 用画布 JSON 比对页面模板和项目的应用结果、旧内容、撤销重做、历史前进后退和刷新。第二次应用以第一次持久化的文档为原稿。

## 集成时需要迁移的旧断言

| 旧测试 | 需要迁移的入口与断言 | 仍要保留的验证 |
| --- | --- | --- |
| `gallery.mjs`、`choose.mjs` | 首页 264 张卡片、旧双侧栏、收藏分类和 Logo 回示例库。改为从三个栏目进入，收藏走工具，Logo 回首页 | 列表视图、收藏持久化、缩略图、主题、播放暂停、源码、安装与示例交互 |
| `layout.mjs`、`browser.mjs` | 单个高亮项、独立动效菜单、`#gallery/particles/P02/code`、指南选择器、旧项目网格、Studio 直达编辑器和旧缺页链接。按父子项、`#components/P02?view=code`、场景任务及 Studio 项目与画布分别断言 | 容器宽度与基线、主题、动效、视觉参考、历史、表单、计划器和异常恢复 |
| `templates.mjs`、`engines.mjs` | `.layouts`、`.part-picker`、`#<key>`、`#preview/builder`、`#controls/<name>`。改查 `#studio/page-<key>` 和 `#components/<id>`，旧链仍须验证跳转 | 全部 59 页、78 个公开组件、布局、控件审计、源码、命令和多浏览器交互 |
| `fields.mjs`、`enterprise.mjs`、`a11y.mjs` | `#controls` 原址不变、组件工作台按钮、抽屉及旧预览容器。改从目标详情进入，跳转焦点按实际主内容和预览区域检查 | 弹层边界、键盘、字段校验、焦点、减少动态效果与 axe 全部规则 |
| `motion.mjs`、`live-motion.mjs` | 单独实验室 111 张卡片改为三组并集，项目链接改为 `#studio/project-stage`。保留旧 live 深链并核对 `?view=live` | 每个动效的渲染、参数、源码、覆盖关联、连续切换、断线恢复和送入画布 |
| `studio-browser.mjs`、`studio-unified.mjs` | 编辑器起点、`#builder` 跳转结果改为 `#studio/canvas`，原画廊和项目操作使用新详情。另验旧草稿迁移 | 原稿保留、撤销、锁定、背景和效果、导出下载、ZIP 重建及重载 |
| `live.mjs`、`studio-mcp.mjs` | 前者串联多份旧脚本，后者使用 CLI 生成的配对地址。复核新旧配对格式、发布站点和单文件结果一致 | 预览摘要、拒绝未授权、真实授权、画布读写、版本冲突和导出 |

## 覆盖边界

本套件抽查交互，302 页逐页检查的是路由归属。集成后仍需运行上表现有功能测试、真实 MCP 和完整无障碍回归。还要核对 221 条视觉参考与 105 个共享 ID、业务项目与实验室覆盖分列、静态 HTML 的能力边界、组合和跨栏目收藏迁移、构建时别名冲突与循环检测。原型未实现正式配对、收藏迁移、深色和完整缺页恢复，不能将原型试跑当作正式验收。
