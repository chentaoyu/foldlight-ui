# @foldlight/cli · 折光

首个 npm 正式版为 `@foldlight/cli@1.1.0`。之前随 UI 库提供的测试命令已移除。

v1.1.1 的 `plan` 输出已使用 `npx @foldlight/cli create`，可直接复制执行。

使用 59 个模板、11 套主题创建 React + TypeScript + Vite 工程或静态 HTML 页面。支持中文需求选型和 Studio 导出的看板 JSON v1（page.json）。

[官网](https://chentaoyu.github.io/foldlight-ui/) · [Studio](https://chentaoyu.github.io/foldlight-ui/#studio/canvas) · [GitHub](https://github.com/chentaoyu/foldlight-ui)

## Studio 3.3

执行 `npx @foldlight/cli@3.3.0 studio` 后，从首页打开「基础组件实验室」。60 个组件的交互示例随 CLI 提供，打开实验室无需再访问官网。

本机运行 `npx @foldlight/cli@3.3.0 studio`。外部客户端使用 `npx -y @foldlight/cli@3.3.0 mcp`。调用 open_studio，打开其返回的本机地址，在 Agent 面板点击允许连接。[完整指南](https://github.com/chentaoyu/foldlight-ui/blob/main/docs/agent-studio.md)

## 快速开始

建议使用 Node.js 22.12+ 和 npm。请指定一个尚未创建的目录。

```sh
npx @foldlight/cli@latest create my-app --template dashboard --theme aurora
cd my-app
npm install
npm run dev
```

## 浏览和创建

```sh
npx @foldlight/cli list templates
npx @foldlight/cli list themes
npx @foldlight/cli list components
npx @foldlight/cli plan '深色数据中台'
npx @foldlight/cli create warehouse --prompt '深色数据中台'
npx @foldlight/cli create custom --spec ./page.json
npx @foldlight/cli create landing-page --template html
```

静态 HTML 项目直接打开 index.html。React 项目自带 vendor/foldlight-ui，从 v1.1.2 起通过 `@foldlight/ui` 导入这个本地副本。请保留 vendor 目录。安装项目依赖时仍需获取 React、Vite 等包。模板数据仅供演示。

## 全局使用

```sh
npm install -g @foldlight/cli
foldlight --version
foldlight --help
foldlight create my-site --template landing
```

npm 包提供 foldlight 命令。组件库和可选的 MCP 服务见 [Foldlight UI 仓库](https://github.com/chentaoyu/foldlight-ui)。


## License

Copyright (c) 2026 chentaoyu · [Apache-2.0](https://github.com/chentaoyu/foldlight-ui/blob/main/LICENSE)

CLI 和模板附带 [NOTICE](https://github.com/chentaoyu/foldlight-ui/blob/main/NOTICE) 与[第三方声明](https://github.com/chentaoyu/foldlight-ui/blob/main/THIRD_PARTY_NOTICES.md)。React 项目将许可放入 `public/licenses/foldlight-ui/`，构建后保留在 `dist/licenses/foldlight-ui/`。静态页面使用 `licenses/foldlight-ui/`。这些文件仅说明随附代码和资源的许可，应用自己的代码可另选许可。
