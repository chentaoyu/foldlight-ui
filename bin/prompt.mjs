export function agentPrompt(version, goal = '请先向我确认要解决的业务问题') {
  return [
    '使用 $visual-choice 和 Foldlight ' + version + '，目标为「' + goal + '」。',
    '如果当前客户端已配置 foldlight MCP，先用 list_templates 和 search_library 选型，用 get_component 核对属性、默认值、事件和交互限制，再用 get_template 读取起点。没有 MCP 时运行 npx --yes @foldlight/cli@' +
      version +
      ' list 以及 inspect <名称>，不要猜 API。',
    '用 @foldlight/ui@' +
      version +
      ' 及 @foldlight/ui/style.css，默认极光主题。接入真实业务状态，检查键盘、窄屏、空状态和减少动效。给出改动和验证结果，未经授权不覆盖现有目录或发布。',
  ].join('\n')
}
