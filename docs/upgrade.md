# 迁移到 @foldlight/ui

v1.1.2 起，组件、图标、样式、动效、MCP 示例和搭建器导出共用 `@foldlight/ui`。原有项目可以继续使用锁定的旧版。迁移时先保存源码和锁文件。

1. 执行 `npm install @foldlight/ui@3.3.0` 安装组件包。
2. 在源码、样式和构建别名中把旧组件包名替换为 `@foldlight/ui`，保留 `/react`、`/style.css` 等后缀。更新 MCP 的本地启动路径。旧 CLI 生成的项目也可以将 vendor/foldlight-ui 的 package.json 名称和项目依赖键一起改为新名称，保留原 file: 路径。
3. 移除不再使用的旧依赖，重新安装并提交锁文件。检查 TypeScript、构建和交互。回退时恢复原源码、依赖文件和锁文件。

## 从 v1.0.1 更新基础控件

请一起更新 JS、类型声明和样式文件。已有源码通过组件名引入时无需改动。手动替换模板或自行维护复制代码的项目，需将旧版直接使用的文件输入与复选框改为 Input 和 Checkbox。自定义 CSS 和自动化脚本若依赖旧版 select 或日期输入的可见 DOM，请按[控件指南](controls.md)调整。

## 企业控件的适用范围

| 控件 | 集成方式 |
|---|---|
| [SmartTable](../site/examples/SmartTable.tsx) | 在 DataGrid 上增加客户端检索和列选择。为每行提供稳定唯一键，大数据服务端分页需自行接入。 |
| [TreeView](../site/examples/TreeView.tsx) | 提供层级数据和选中项，支持键盘移动与展开。 |
| [ConditionalForm](../site/examples/ConditionalForm.tsx) | 用 when 控制字段可见性，隐藏项不提交，后端仍需独立校验。 |
| [PermissionMatrix](../site/examples/PermissionMatrix.tsx) | 在前端编辑角色权限，支持锁定角色。实际授权由服务端执行。 |
| [RichTextEditor](../site/examples/RichTextEditor.tsx) | 支持有限的 Markdown 格式，预览采用 React 文本节点。 |
| [FileManager](../site/examples/FileManager.tsx) | 本地文件选择、改名、下载、删除与撤销。应用负责存储。 |

## 官网与本地验证

[官网](gallery.md)使用基础组件、基础交互和设计规范三个栏目。运行 `npm run test:lab` 检查 1440、390、320 像素下的交互，运行 `npm run preview:offline && node tests/a11y.mjs` 检查离线页面。兼容测试使用旧版导出清单、模板和页面配置，业务项目仍需自行验证。
