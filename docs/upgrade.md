# 从 v1.0.0 升级

历史标签保留。早期随 UI 包分发的脚手架仅用于测试，现已移除。0.5–0.9.1 是补做的开发快照，按[验收计划](roadmap.md)逐项检查。稳定用户直接升级到 v1.1.1。这个补充版本沿用既有公开入口、旧模板和 version 1 页面结构。后续修复升补丁号，兼容新增功能升次版本号，移除或不兼容变化升主版本号并附迁移说明。

1. 保存原锁文件、页面 JSON 和自定义源码。下载[正式版本附件](https://github.com/chentaoyu/foldlight-ui/releases/tag/v1.1.1)，在附件目录按 SHA256SUMS 校验。
2. 普通 React 工程执行 `npm install ./foldlight-ui-library-1.1.1.tgz`。旧脚手架使用 file 依赖，也可直接把依赖改为相对 tgz 路径后重装。若要继续使用目录依赖，在临时目录用新 CLI 生成模板，只更新原有 vendor/foldlight-ui，保留业务 App.tsx 和自定义布局。检查锁文件和实际安装版本。
3. 纯 HTML 复制新包的 dist/style.css，检查字号、留白、焦点和主题对比度。页面 JSON 继续用 parsePage 读取。MCP 客户端更新本机包后重启服务，保留原六项工具，并增加 plan_project。
4. 用原业务数据跑类型检查、构建、核心交互和窄屏回归。需回退时恢复依赖和锁文件，重新安装原版并恢复自定义样式。不要覆盖现有业务目录。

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
