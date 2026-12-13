#!/usr/bin/env node
import { createInterface } from 'node:readline'
import { version, lookup, search, templates, starter, skill, prompt } from './library.mjs'
const tools = [
  ['search_library', '按名称、用途或类别查找基础组件和交互', 'query', search, false],
  ['get_component', '读取真实属性、用法、事件和样例', 'name', lookup, true],
  ['list_templates', '列出新版项目模板', null, () => templates, false],
  [
    'get_template',
    '返回 React 项目文本文件，不写磁盘。分发时需附 npm 包内的许可声明。',
    'id',
    starter,
    true,
  ],
]
const schemas = tools.map(([name, description, k, , required]) => ({
  name,
  description,
  annotations: { readOnlyHint: true },
  inputSchema: {
    type: 'object',
    properties: k ? { [k]: { type: 'string' } } : {},
    required: required ? [k] : [],
    additionalProperties: false,
  },
}))
const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
const resource = {
  uri: 'foldlight://skill/visual-choice',
  name: 'visual-choice',
  mimeType: 'text/markdown',
}
function call(method, p) {
  switch (method) {
    case 'initialize':
      return {
        protocolVersion: versions.includes(p.protocolVersion) ? p.protocolVersion : versions[0],
        capabilities: { tools: {}, resources: {}, prompts: {} },
        serverInfo: { name: 'foldlight', version },
      }
    case 'ping':
      return {}
    case 'resources/list':
      return { resources: [resource] }
    case 'resources/templates/list':
      return { resourceTemplates: [] }
    case 'resources/read':
      if (p.uri !== resource.uri) throw Error('Unknown resource')
      return { contents: [{ ...resource, text: skill }] }
    case 'prompts/list':
      return {
        prompts: [
          {
            name: 'visual-choice',
            description: '使用折光组件规划界面',
            arguments: [{ name: 'goal', description: '业务目标', required: false }],
          },
        ],
      }
    case 'prompts/get':
      if (p.name !== 'visual-choice') throw Error('Unknown prompt')
      return {
        messages: [{ role: 'user', content: { type: 'text', text: prompt(p.arguments?.goal) } }],
      }
    case 'tools/list':
      return { tools: schemas }
    case 'tools/call': {
      const tool = tools.find((t) => t[0] === p.name)
      if (!tool) throw Error('Unknown tool')
      const [, , key, execute, required] = tool,
        args = p.arguments ?? {}
      if (
        typeof args !== 'object' ||
        Array.isArray(args) ||
        Object.keys(args).some((k) => k !== key) ||
        ((required || args[key] !== undefined) && typeof args[key] !== 'string')
      )
        throw Error('Invalid arguments')
      try {
        return { content: [{ type: 'text', text: JSON.stringify(execute(args[key])) }] }
      } catch (e) {
        return { isError: true, content: [{ type: 'text', text: e.message }] }
      }
    }
    default:
      throw Object.assign(Error('Unknown method'), { code: -32601 })
  }
}
for await (const line of createInterface({ input: process.stdin, crlfDelay: Infinity })) {
  let id = null
  try {
    const req = JSON.parse(line)
    if (req?.jsonrpc !== '2.0' || typeof req.method !== 'string')
      throw Object.assign(Error('Invalid request'), { code: -32600 })
    if (!Object.hasOwn(req, 'id')) continue
    id = req.id
    const result = call(req.method, req.params ?? {})
    console.log(JSON.stringify({ jsonrpc: '2.0', id, result }))
  } catch (e) {
    console.log(
      JSON.stringify({
        jsonrpc: '2.0',
        id,
        error: { code: e instanceof SyntaxError ? -32700 : (e.code ?? -32602), message: e.message },
      }),
    )
  }
}
