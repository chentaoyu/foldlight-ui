# Foldlight 示例项目

[项目预览](https://chentaoyu.github.io/foldlight-ui/#scenes) · [按组件查操作路径](https://chentaoyu.github.io/foldlight-ui/#scenes/coverage)

每个项目都使用 @foldlight/ui 的公共接口。页面内数据仅用于演示，刷新后重置。下载项目 ZIP 后，在解压目录执行 `npm install` 和 `npm run dev`。ZIP 内附与网站配套的 UI 压缩包，无需从 npm 单独下载组件库。

| 项目 | 试一试 |
| --- | --- |
| [潮屿生活](./harbor.tsx) | 搜索库存，修改缺货商品的可用数量，回到经营概览。 |
| [棱镜研究](./prism.tsx) | 切换自选标的，调整周期，保存带标签的研究笔记。 |
| [栖木财务](./ledger.tsx) | 预览本地票据，测试超预算提醒，提交后查看明细。 |
| [墨屿编辑部](./folio.tsx) | 选择稿件，编辑正文，发送留言，送审或撤回。 |
| [星桥团队](./orbit.tsx) | 邀请限期访客，修改角色权限，核对影响人数。 |
| [展台空间](./stage.tsx) | 增加展板区块，编辑流程，核对并模拟发布。 |

## 本地验证

在仓库根目录运行，需安装 Chrome 和 Node.js 22.12+。

```sh
npm ci
npm run build
node tests/projects.mjs
npm run preview:offline
node tests/layout.mjs
npm run pack:ui
python3 -B scripts/projects.py
```

下载包生成在 `preview/projects/`。开发时用 `npm run dev`，打开 `/#scenes`。

## 覆盖率口径

分母取构建产物 `@foldlight/ui/react` 的公开组件。分子取 Playwright 操作六个项目时，通过 React Profiler 记录的已提交渲染的组件并集。按组件名称去重，只追踪项目直接使用的组件。弹窗、隐藏标签、文件预览等需实际走到对应步骤。同一项目中只记录每个组件首次出现的操作路径。

新增组件后将它加入适用的业务流程，在 `tests/projects.mjs` 补相应操作，再运行 `node tests/projects.mjs --update` 并核对 `coverage.json`。有公开组件未覆盖时更新会失败。CI 对比完整清单，确保路径和组件没有悄悄变化。

另以 projects/motions.json 记录业务页面实际可见的动效，使用 `npm run test:motion` 检查三个动效入口和实验室全部场景。业务项目与实验室分别统计，合并按标识去重。

此指标不衡量每个属性、状态组合或代码分支。配方、模板和图标素材不单独计入组件总数。
