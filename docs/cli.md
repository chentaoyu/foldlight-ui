# @foldlight/cli · 折光

首个 npm 正式版为 `@foldlight/cli@1.1.0`。之前随 UI 库提供的测试命令已移除。

> 1.1.0 的 `plan` 输出中，`command` 字段仍使用旧包名。请用 `npx @foldlight/cli create` 开头，保留后面的目录名和参数。直接运行下方创建命令即可。

使用 59 个模板、11 套主题创建 React + TypeScript + Vite 工程或静态 HTML 页面。支持中文需求选型和搭建器导出的 page.json。

[在线示例库](https://chentaoyu.github.io/foldlight-ui/) · [搭建器](https://chentaoyu.github.io/foldlight-ui/#builder) · [GitHub](https://github.com/chentaoyu/foldlight-ui)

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

静态 HTML 项目直接打开 index.html。React 项目自带 vendor/foldlight-ui，保留现有的 @chentaoyu/foldlight-ui 导入路径。请保留 vendor 目录。安装项目依赖时仍需获取 React、Vite 等包。模板数据仅供演示。

## 全局使用

```sh
npm install -g @foldlight/cli
foldlight --version
foldlight --help
foldlight create my-site --template landing
```

npm 包提供 foldlight 命令。组件库和可选的 MCP 服务见 [Foldlight UI 仓库](https://github.com/chentaoyu/foldlight-ui)。
