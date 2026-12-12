# Foldlight UI 发布指南

## 日常开发

- 每次 push 和 pull request 运行 CI，校验源码构建、授权、单元测试、离线预览、UI 安装包、MCP、React 和 HTML 脚手架及无障碍检查。
- main 更新后，Pages 从该提交构建并部署官网，按 SHA-256 核对线上 HTML。官网和 npm 版本可能不同。官网同时提供经过安装测试的 @foldlight/ui 压缩包，下载文件名与代码示例使用同一版本。
- 在 Actions → Foldlight npm release → Run workflow 可手动演练打包、模拟发布和全部模板构建。改动发布流程的主分支提交也会演练。这两种事件都不会写入 npm 或 Release。

## 发布正式版

1. 在 main 合入版本变更，保持 package.json 和 package-lock.json 的版本一致，例如运行 `npm version patch --no-git-tag-version` 后核对改动，更新文档及安装示例。仓库根包保持私有。运行 `npm run build && npm run pack:ui` 可单独生成不含开发脚本的组件包。正式发布前确认 UI 和 CLI 均已在 npm 公开，并分别配置可信发布者。
2. CI 和 Pages 通过后，在 GitHub Releases 选择该提交，创建与 package.json 对应的稳定标签，例如版本 2.0.0 使用 `v2.0.0`。点击 Publish release。只推送标签、保存草稿或发布预发行版都不会向 npm 发布。
3. 在 Actions → Foldlight npm release 查看结果。工作流核对提交来自 main、标签、包名和许可证，使用同一个 CLI 压缩包分组构建全部模板。通过后用 GitHub OIDC 依次发布 `@foldlight/ui` 和 `@foldlight/cli` 并生成来源证明。
4. 在独立任务中从 npm 下载 latest，校验 SHA-512，创建 React 和 HTML 项目。成功后将 UI 组件包、离线预览、授权、文档和 SHA256SUMS 等附件上传至原 Release，并核对各附件摘要。CLI 仅通过 npm 分发。

## 权限与失败恢复

- npm 的可信发布者限定仓库 `chentaoyu/foldlight-ui`、工作流 `release.yml`、环境 `npm-production`。该 GitHub 环境只允许版本标签。只有发布作业获取 npm 所需的 OIDC 身份，附件上传单独使用仓库写权限。不需要 NPM_TOKEN。
- GitHub Pages 使用 `github-pages` 环境，发布源为 GitHub Actions。可在 main 上单独重跑 Pages。
- 网络故障先在原运行中选择 Re-run failed jobs。若 npm 已成功，重试会比较相同版本的摘要和 latest。遇到同版本不同包、旧版本覆盖新版本、同名附件内容不一致都会停止。已发布到 npm 的版本不能复用，修复代码应使用新版本。
- npm 返回权限错误时核对仓库名、工作流文件名和环境名。调试发布流程可使用手动演练。演练不请求 npm 发布身份，真实写入只在正式发布时发生。
