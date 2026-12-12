#!/usr/bin/env node
// Read-only stdio transport. All filenames come from the packaged registry.
import { createInterface } from 'node:readline'
import { readFileSync } from 'node:fs'
import { planProject, parsePage, pageSource, pageCSS, kinds } from '../dist/studio.js'
import { themes, getTokens } from '../dist/index.js'
import * as icons from '../dist/icons.js'
const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8')
const { version } = JSON.parse(read('package.json'))
const templates = JSON.parse(read('starters/templates.json'))
const components = JSON.parse(read('dist/components.json'))
const records = []
for (const id of components)
  records.push({ kind: 'component', id, title: id, source: read('site/examples/' + id + '.tsx') })
for (const [id, [title, category]] of Object.entries(templates))
  records.push({
    kind: 'template',
    id,
    title,
    category,
    source: read('starters/' + (id === 'html' ? 'static.html' : id + '.tsx')),
  })
for (const [id, g] of Object.entries(icons))
  records.push({
    kind: 'icon',
    id,
    title: g.label,
    category: g.category,
    alias: g.name,
    source:
      "import { Icon } from '@chentaoyu/foldlight-ui/react'\nimport { " +
      id +
      " } from '@chentaoyu/foldlight-ui/icons'\nexport default () => <Icon glyph={" +
      id +
      '} />',
  })
for (const [key, t] of Object.entries(themes))
  records.push({ kind: 'theme', id: t.slug, title: t.name, alias: key })
const str = { type: 'string' }
function tool(name, description, properties, required) {
  return {
    name,
    description,
    inputSchema: { type: 'object', properties, required, additionalProperties: false },
    annotations: {
      readOnlyHint: true,
      destructiveHint: false,
      idempotentHint: true,
      openWorldHint: false,
    },
  }
}
const tools = [
  tool(
    'plan_project',
    '用中英文关键词推荐一个项目，返回组件、命令、入口页面和样式。多场景请先拆分。自定义看板需将 page 保存为 page.json，细化内容用 compose_page。',
    { prompt: str },
    ['prompt'],
  ),
  tool(
    'compose_page',
    '将用户的自然语言需求转为页面。请先自行规划布局和文案，再传入配置。返回可导入搭建器的 JSON、TSX 与 CSS。',
    {
      page: {
        type: 'object',
        required: ['version', 'title', 'theme', 'mode', 'density', 'blocks'],
        additionalProperties: false,
        properties: {
          version: { type: 'integer', enum: [1] },
          title: str,
          theme: { ...str, enum: Object.values(themes).map((t) => t.slug) },
          mode: { ...str, enum: ['light', 'dark'] },
          density: { ...str, enum: ['regular', 'compact'] },
          accent: { ...str, pattern: '^#[0-9a-fA-F]{6}$' },
          gap: { type: 'integer', minimum: 6, maximum: 36 },
          radius: { type: 'integer', minimum: 0, maximum: 32 },
          blocks: {
            type: 'array',
            minItems: 1,
            maxItems: 36,
            items: {
              type: 'object',
              required: ['kind', 'title', 'span', 'value'],
              additionalProperties: false,
              properties: {
                kind: { ...str, enum: Object.keys(kinds) },
                title: str,
                span: { type: 'integer', minimum: 1, maximum: 3 },
                value: {
                  ...str,
                  description:
                    'stat 或 text 用文字，progress 用 0 到 100 的数字字符串，其他区块用逗号分隔数列，如 华东:60,华南:40。样例数据需明确标注。',
                },
              },
            },
          },
        },
      },
    },
    ['page'],
  ),
  tool(
    'search_library',
    '按名称、分类或示例内容检索折光库，最多返回 30 项。可传空 query 并用 offset 分页。',
    {
      query: str,
      kind: { ...str, enum: ['component', 'template', 'icon', 'theme'] },
      offset: { type: 'integer', minimum: 0 },
    },
    ['query'],
  ),
  tool('get_component', '获取组件的独立 React 示例。', { id: str }, ['id']),
  tool('get_template', '获取模板源码和创建命令。', { id: str }, ['id']),
  tool('get_icon', '获取图标路径和按需导入示例。', { id: str }, ['id']),
  tool(
    'get_theme',
    '按英文名、中文名或编号读取主题。',
    {
      id: str,
      mode: { ...str, enum: ['dark', 'light'] },
      density: { ...str, enum: ['compact', 'regular'] },
    },
    ['id'],
  ),
]
function run(name, args) {
  if (name === 'plan_project') {
    const plan = planProject(args.prompt)
    const files = {
      'App.tsx': plan.page ? pageSource(plan.page) : read('starters/' + plan.template + '.tsx'),
      'layout.css': read('starters/layout.css'),
    }
    if (plan.page) files['page.json'] = JSON.stringify(plan.page, null, 2)
    return { ...plan, files }
  }
  if (name === 'compose_page') {
    const page = parsePage(args.page)
    return { page, source: pageSource(page), css: pageCSS(page) }
  }
  if (name === 'search_library') {
    const q = args.query.trim().toLowerCase(),
      start = args.offset ?? 0
    const hits = records
      .filter((r) => !args.kind || args.kind === r.kind)
      .map(({ source, ...r }) => {
        const rank = [r.id, r.title, r.alias, r.category].filter(Boolean).map((s) => s.toLowerCase())
        return [
          rank.includes(q)
            ? 0
            : rank.some((s) => s.includes(q))
              ? 1
              : source?.toLowerCase().includes(q)
                ? 2
                : 3,
          r,
        ]
      })
      .filter(([rank]) => rank < 3)
      .sort(([a], [b]) => a - b)
    return { total: hits.length, items: hits.slice(start, start + 30).map(([, r]) => r) }
  }
  const kind = name.slice(4)
  const record = records.find(
    (r) => r.kind === kind && (r.id === args.id || r.alias === args.id || r.title === args.id),
  )
  if (!record) throw Error('未收录该条目，请先使用 search_library')
  if (kind === 'theme')
    return {
      ...record,
      tokens: getTokens({ theme: record.id, mode: args.mode, density: args.density }),
    }
  if (kind === 'template')
    return { ...record, command: 'npx @foldlight/cli create my-app --template ' + record.id }
  if (kind === 'icon')
    return { ...record, glyph: icons[record.id], license: read('dist/LUCIDE-LICENSE') }
  return {
    ...record,
    css: "import '@chentaoyu/foldlight-ui/style.css'",
    templates: records
      .filter((r) => r.kind === 'template' && r.source.includes('<' + record.id))
      .map((r) => r.id),
  }
}
const protocols = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
function respond(id, data) {
  process.stdout.write(JSON.stringify({ jsonrpc: '2.0', id, ...data }) + '\n')
}
function error(id, code, message) {
  respond(id, { error: { code, message } })
}
function handle(line) {
  let request
  try {
    request = JSON.parse(line)
  } catch {
    return error(null, -32700, 'Parse error')
  }
  if (request?.jsonrpc !== '2.0' || typeof request.method !== 'string')
    return error(null, -32600, 'Invalid Request')
  const { id, method, params } = request
  if (id === undefined) return
  if (typeof id !== 'string' && !Number.isInteger(id)) return error(null, -32600, 'Invalid id')
  const ok = (result) => respond(id, { result })
  if (method === 'initialize')
    return ok({
      protocolVersion: protocols.includes(params?.protocolVersion)
        ? params.protocolVersion
        : protocols[0],
      capabilities: { tools: {} },
      serverInfo: { name: 'foldlight-ui', version },
    })
  if (method === 'ping') return ok({})
  if (method === 'tools/list') return ok({ tools })
  if (method !== 'tools/call') return error(id, -32601, 'Method not found')
  const schema = tools.find((t) => t.name === params?.name)?.inputSchema
  if (!schema) return error(id, -32602, 'Unknown tool')
  const args = params.arguments
  const content = (text, isError = false) => ok({ content: [{ type: 'text', text }], isError })
  if (
    !args ||
    schema.required.some((k) => !Object.hasOwn(args, k)) ||
    Object.entries(args).some(([k, v]) => {
      if (!Object.hasOwn(schema.properties, k)) return true
      const field = schema.properties[k]
      if (field.type === 'object') return !v || typeof v !== 'object' || Array.isArray(v)
      return field.type === 'integer'
        ? !Number.isSafeInteger(v) || v < 0
        : typeof v !== 'string' || (field.enum && !field.enum.includes(v))
    })
  )
    return content('参数无效，请检查工具定义', true)
  try {
    content(JSON.stringify(run(params.name, args)))
  } catch (e) {
    content(e.message, true)
  }
}
createInterface({ input: process.stdin, crlfDelay: Infinity }).on('line', handle)
