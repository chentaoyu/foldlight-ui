# 发布 Foldlight

根目录 package.json 是 UI 和 CLI 的共同版本来源。变更版本时同步锁文件、提示词、Skill、文档和示例命令。用 npm ci、npm run build、npm test、npm run preview:offline、npm run test:lab、npm run test:package 和 npm run test:cli 检查。根工作区为 private。

main 推送触发 CI 与 Pages。工作流文件或打包脚本变动会额外模拟发布。可手动运行 release.yml 演练。在 main 上创建与版本号完全匹配的 vX.Y.Z 正式 GitHub Release，才会通过 npm-production 环境的 OIDC 发布。两个 npm 包的可信发布者均为 chentaoyu/foldlight-ui 的 release.yml，须允许直接发布。

工作流从同一提交构建两个候选包，测试真实 CLI 模板和 UI，按内容摘要发布 UI 再发布 CLI。相同版本只能重用完全相同的包。核对 latest 后上传附件。若内容已发生变化，使用新的补丁版本。
