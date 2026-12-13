# Foldlight CLI 3.4.0

面向 React + TypeScript 项目的脚手架、组件查询工具和只读 MCP 服务。使用 Node 20.19、22.12 或更高的受支持 LTS 版本。

```sh
npx --yes @foldlight/cli@3.4.0 create my-app --template dispatch
cd my-app
npm install
npm run dev
npm run build
```

| 模板 | 操作 |
| --- | --- |
| dispatch | 新建工单、分派团队、完成和重新打开 |
| rundown | 上下键或拖拽节目、固定开场、重算时间线 |
| inventory | 按仓库筛查一万条记录、固定首尾列、虚拟滚动、导出已选 JSON |

项目使用同版 @foldlight/ui，数据只在浏览器内存中，刷新后重置。创建目录必须不存在。3.4.0 删除了旧模板、旧子路径和 Studio 接口，使用旧版的项目请先锁定 3.3.0 再迁移。

## Agent 接入

把下面的配置合并到支持 stdio 的客户端，保留已有服务。若使用本地安装的 UI 包，也可以把 command 指向 node_modules/.bin/foldlight-mcp 并移除 args。两种方式任选其一。

```json
{"mcpServers":{"foldlight":{"command":"npx","args":["--yes","@foldlight/cli@3.4.0","mcp"]}}}
```

使用 list_templates、get_template、search_library、get_component 查询。get_template 返回项目文本，CLI create 另附授权文件。读取资源 foldlight://skill/visual-choice 或调用提示词 visual-choice。服务不会写入项目或启动网页。

```sh
npx --yes @foldlight/cli@3.4.0 list
npx --yes @foldlight/cli@3.4.0 inspect Sortable
npx --yes @foldlight/cli@3.4.0 prompt '搭建一个演出排期页'
npx --yes @foldlight/cli@3.4.0 skill ~/.codex/skills/visual-choice
```

最后一条适用于 Codex 全新安装。已有 Skill 时先导出到其他目录对比并合并。其他客户端请使用其支持的技能目录。重启客户端或新建会话后使用。

> 使用 $visual-choice 和 Foldlight MCP，先查询模板与组件的真实属性。用极光主题搭建库存核查页，支持表格固定列、虚拟滚动、低库存筛查及导出。用键盘、手机宽度和一万条示例数据验证，并说明哪些数据还需要接后端。

[组件官网](https://chentaoyu.github.io/foldlight-ui/) · [源代码](https://github.com/chentaoyu/foldlight-ui) · Apache-2.0
