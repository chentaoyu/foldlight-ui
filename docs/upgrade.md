# 迁移到 @foldlight/ui

v1.1.2 起，组件、图标、样式、动效、MCP 示例和搭建器导出共用 `@foldlight/ui`。原有项目可以继续使用锁定的旧版。迁移时先保存源码和锁文件。

1. 从[官网代码页](https://chentaoyu.github.io/foldlight-ui/#components/Select?view=code)下载组件包，放到项目的 vendor 目录。执行 `npm install ./vendor/foldlight-ui-3.3.0.tgz`。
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

## 验证范围

兼容测试使用旧版导出清单、模板和页面配置，不能覆盖所有下游代码。Chrome 跑三档交互，Firefox 和 WebKit 跑宽窄屏渲染和三档基础控件交互。无障碍自动检查覆盖经营看板、搭建器、多标签工作台、基础控件和展开菜单，仍需结合目标项目进行读屏实测。图标中心在同一桌面视口从一次展示 256 个图标改为每页 32 个，预览区 DOM 元素由 1694 降至 270。独立 HTML 内含全部示例和源码，适合离线使用。业务项目请按需引入。

## 从 v1.0.2 使用示例库

新版默认打开[示例库](gallery.md)。原首页可用 #dashboard 直达。原组件工作台仍在 #controls，模板链接不变。新动效模块使用独立的 /motion 入口。
