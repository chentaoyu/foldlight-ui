import { parsePage, kinds as blocks, type BlockKind, type PageSpec } from './studio.js'
import { themeId } from './index.js'
/** Studio document protocol. No React, DOM or transport dependencies. */
export type Layer = {
  id: string
  kind: string
  title: string
  text?: string
  width?: number
  locked?: boolean
  children?: Layer[]
  motion?: 'rise' | 'fade' | 'none' | 'particles' | 'wave' | 'fold'
  live?: 'entities' | 'transport' | 'none'
  columns?: number
  span?: 1 | 2 | 3
  effect?: string
  field?: string
  event?: 'notice' | 'navigate' | 'toggle' | 'get' | 'post'
  target?: string
}
export type Look = {
  accent?: string
  radius?: number
  gap?: number
  background?: string
  transition?: 'particles' | 'wave' | 'fold' | 'none'
  theme: string
  mode: 'dark' | 'light'
  density: 'regular' | 'compact'
}
export type CanvasPage = { id: string; name: string; children: Layer[]; look?: Look }
export type CanvasDoc = { version: 2; pages: CanvasPage[] }
export type Selection = { page: string; id: string }
export type ToolOp =
  | { action: 'insert'; parent: string; node: Layer; index?: number }
  | { action: 'update'; id: string; patch: Partial<Layer> }
  | { action: 'move'; id: string; parent: string; index: number }
  | { action: 'remove'; id: string }
  | { action: 'page_style'; look: Look }
  | { action: 'page_add'; id: string; name: string }
  | { action: 'page_open'; id: string }
  | { action: 'page_rename'; name: string }
  | { action: 'page_remove' }
  | { action: 'lock'; id: string; locked: boolean }
export type Batch = { baseRevision: number; operations: ToolOp[] }
export type View = Selection & { doc: CanvasDoc }
export type StudioState = View & { revision: number; past: View[]; future: View[] }
export const containers = ['Stack', 'Grid', 'Row', 'Card']
export const blockKinds = Object.keys(blocks).map((k) => 'block:' + k)
export const core = ['Heading', 'Text', 'Metric', 'Chart', 'Timeline', ...containers, ...blockKinds]
export const probe = (v: unknown, message = '无效参数'): void => {
  if (!v) throw Error(message)
}
function fields(obj: object, allowed: string) {
  probe(
    obj &&
      typeof obj === 'object' &&
      !Array.isArray(obj) &&
      Object.keys(obj).every((k) => allowed.split(' ').includes(k)),
    '未知字段或格式错误',
  )
}
function identifier(id: string) {
  probe(typeof id === 'string' && /^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(id), 'ID 格式错误')
}
export const flatten = (nodes: Layer[]): Layer[] =>
  nodes.flatMap((n) => [n, ...flatten(n.children || [])])
export function validate(doc: CanvasDoc, kinds: readonly string[] = core) {
  fields(doc, 'version pages')
  probe(
    doc.version === 2 && Array.isArray(doc.pages) && doc.pages.length > 0 && doc.pages.length <= 20,
    '文档需要 1–20 页',
  )
  const seen = new Set<string>()
  function add(id: string) {
    identifier(id)
    probe(!seen.has(id), '重复 ID ' + id)
    seen.add(id)
    probe(seen.size <= 500, '最多 500 个节点')
  }
  function walk(nodes: Layer[], depth: number) {
    probe(Array.isArray(nodes) && depth <= 12, '无效子层或嵌套过深')
    for (const n of nodes) {
      fields(
        n,
        'id kind title text width locked children live motion columns span effect field event target',
      )
      add(n.id)
      probe(kinds.includes(n.kind), '未注册的组件 ' + n.kind)
      probe(typeof n.title === 'string' && n.title.length <= 120, '标题最多 120 字')
      if (n.text !== undefined)
        probe(typeof n.text === 'string' && n.text.length <= 5000, '内容最多 5000 字')
      if (n.width !== undefined)
        probe(
          Number.isInteger(n.width) && (n.width === 0 || (n.width >= 80 && n.width <= 1600)),
          '宽度取 0 或 80–1600',
        )
      if (n.columns !== undefined)
        probe(
          n.kind === 'Grid' && Number.isInteger(n.columns) && n.columns >= 1 && n.columns <= 6,
          '网格列数为 1–6',
        )
      if (n.span !== undefined)
        probe(blockKinds.includes(n.kind) && [1, 2, 3].includes(n.span), '区块列宽须为 1–3')
      if (n.effect)
        probe(typeof n.effect === 'string' && kinds.includes('fx:' + n.effect), '未注册的图层动效')
      else if (n.effect !== undefined) probe(n.effect === '')
      if (n.motion !== undefined)
        probe(['rise', 'fade', 'none', 'particles', 'wave', 'fold'].includes(n.motion))
      if (n.live !== undefined)
        probe(
          n.live === 'none' ||
            (n.live === 'entities' && n.kind === 'fx:sphere') ||
            (n.live === 'transport' && n.kind === 'fx:P02'),
          '数据绑定与图层不匹配',
        )
      if (n.field !== undefined)
        probe(
          ['Input', 'Textarea', 'Switch', 'Checkbox', 'Select'].includes(n.kind) &&
            typeof n.field === 'string' &&
            /^(?:[A-Za-z][a-zA-Z0-9_]{0,39})?$/.test(n.field),
          '字段名须以字母开头，仅含字母、数字、下划线',
        )
      if (n.event !== undefined || n.target !== undefined) {
        probe(
          n.kind === 'Button' &&
            n.event &&
            ['notice', 'navigate', 'toggle', 'get', 'post'].includes(n.event) &&
            typeof n.target === 'string' &&
            n.target.length <= 200,
          '无效按钮事件',
        )
        if (n.event === 'navigate')
          probe(
            doc.pages.some((p) => p.id === n.target),
            '目标页面不存在',
          )
        if (n.event === 'post' || n.event === 'get')
          probe(/^\/api\/[\w/-]+$/.test(n.target || ''), '仅支持 /api/ 下的同源路径')
      }
      if (n.locked !== undefined) probe(typeof n.locked === 'boolean')
      if (n.children !== undefined) {
        probe(containers.includes(n.kind), '目标不支持嵌套')
        walk(n.children, depth + 1)
      }
    }
  }
  for (const p of doc.pages) {
    fields(p, 'id name children look')
    if (p.look !== undefined) {
      fields(p.look, 'theme mode density accent radius gap background transition')
      if (p.look.transition !== undefined)
        probe(['none', 'particles', 'wave', 'fold'].includes(p.look.transition), '未知页面转场')
      const { accent, radius, gap, background } = p.look
      if (accent !== undefined)
        probe(
          typeof accent === 'string' && /^#[a-f0-9]{6}$/i.test(accent),
          '品牌色需要六位十六进制色值',
        )
      if (radius !== undefined)
        probe(Number.isInteger(radius) && radius >= 0 && radius <= 32, '圆角范围 0–32')
      if (gap !== undefined) probe(Number.isInteger(gap) && gap >= 6 && gap <= 36, '间距范围 6–36')
      if (background !== undefined)
        probe(
          typeof background === 'string' && (!background || kinds.includes('fx:' + background)),
          '未注册的背景',
        )
      probe(
        typeof p.look.theme === 'string' &&
          ['light', 'dark'].includes(p.look.mode) &&
          ['regular', 'compact'].includes(p.look.density),
        '主题设置无效',
      )
      if (p.look.theme !== 'studio') themeId(p.look.theme)
    }
    add(p.id)
    probe(typeof p.name === 'string' && p.name.trim() && p.name.length <= 80, '页面名称无效')
    walk(p.children, 1)
    const layers = flatten(p.children)
    for (const node of layers)
      if (node.event === 'toggle') {
        const layer = layers.find((n) => n.id === node.target)
        probe(
          layer && !flatten([layer]).includes(node),
          '请选择同页其他图层，不能隐藏触发按钮自身或其父级',
        )
      }
    const names = layers.map((n) => n.field).filter(Boolean)
    probe(names.length === new Set(names).size, '同页字段名不能重复')
  }
  probe(JSON.stringify(doc).length <= 300000, '文档过大')
  return doc
}
/** Keep the v1 block values verbatim, including punctuation and numeric formatting. */
export function migratePage(
  input: unknown,
  uid: () => string = () => 'n' + crypto.randomUUID().replaceAll('-', ''),
): CanvasPage {
  const { title, blocks, version, ...look } = parsePage(input)
  return {
    id: uid(),
    name: title,
    look,
    children: [
      { id: uid(), kind: 'Heading', title },
      {
        id: uid(),
        kind: 'Grid',
        columns: 3,
        title: '数据区块',
        children: blocks.map((b) => ({
          id: uid(),
          kind: 'block:' + b.kind,
          title: b.title,
          text: b.value,
          span: b.span,
        })),
      },
    ],
  }
}
/** Refuse lossy legacy export after the canvas grows beyond PageSpec. */
export function legacyPage(p: CanvasPage): PageSpec {
  const [heading, grid] = p.children
  const { background, transition, ...look } = p.look || {}
  probe(
    !background &&
      (!transition || transition === 'none') &&
      p.children.length === 2 &&
      heading?.kind === 'Heading' &&
      grid?.kind === 'Grid' &&
      (grid.columns ?? 3) === 3 &&
      grid.children?.length &&
      flatten(p.children).every((n) => !n.effect && !n.width && (!n.motion || n.motion === 'none')),
    '此布局需要导出 Studio JSON 或 React 工程',
  )
  return parsePage({
    version: 1,
    title: heading.title,
    ...look,
    blocks: grid.children!.map((n) => {
      probe(blockKinds.includes(n.kind), '此布局需要导出 Studio JSON 或 React 工程')
      return {
        kind: n.kind.slice(6) as BlockKind,
        title: n.title,
        value: n.text,
        span: n.span ?? 1,
      }
    }),
  })
}
export function start(doc: CanvasDoc, kinds: readonly string[] = core): StudioState {
  validate(doc, kinds)
  return {
    doc: structuredClone(doc),
    page: doc.pages[0].id,
    id: doc.pages[0].children[0]?.id || '',
    revision: 0,
    past: [],
    future: [],
  }
}
export function locate(
  list: Layer[],
  id: string,
  blocked = false,
): { list: Layer[]; node: Layer; blocked: boolean } | undefined {
  for (const node of list) {
    if (node.id === id) return { list, node, blocked }
    const child = node.children && locate(node.children, id, blocked || !!node.locked)
    if (child) return child
  }
}
export function pageOf(view: View) {
  const page = view.doc.pages.find((p) => p.id === view.page)
  if (!page) throw Error('页面不存在')
  return page
}
function view({ doc, id, page }: View) {
  return { doc, id, page }
}
function record(s: StudioState, v: View) {
  return { ...v, past: [...s.past.slice(-59), view(s)], future: [], revision: s.revision + 1 }
}
export function travel(s: StudioState, redo = false): StudioState {
  const from = redo ? s.future : s.past
  const prev = from.at(-1)
  if (!prev) return s
  return {
    ...prev,
    revision: s.revision + 1,
    past: redo ? [...s.past, view(s)] : s.past.slice(0, -1),
    future: redo ? s.future.slice(0, -1) : [...s.future, view(s)],
  }
}
export function transaction(
  s: StudioState,
  b: Batch,
  kinds: readonly string[] = core,
  agent = false,
): StudioState {
  fields(b, 'baseRevision operations')
  probe(s.revision === b.baseRevision, '版本过期，请重新读取画布')
  probe(
    Array.isArray(b.operations) && b.operations.length > 0 && b.operations.length <= 80,
    '每批 1–80 步',
  )
  const next = { ...view(s), doc: structuredClone(s.doc) }
  let page = pageOf(next)
  function lookup(id: string, unlock = false) {
    const hit = locate(page.children, id)
    if (!hit) throw Error('找不到节点 ' + id)
    probe(!hit.blocked && (unlock || !hit.node.locked), '图层已锁定')
    return hit
  }
  for (const op of structuredClone(b.operations)) {
    if (op.action === 'page_add' || op.action === 'page_open') {
      fields(op, op.action === 'page_add' ? 'action id name' : 'action id')
      if (op.action === 'page_add') next.doc.pages.push({ id: op.id, name: op.name, children: [] })
      next.page = op.id
      page = pageOf(next)
      next.id = ''
    } else if (op.action === 'page_style') {
      fields(op, 'action look')
      probe(!flatten(page.children).some((n) => n.locked), '请先解锁图层再更换页面主题')
      page.look = op.look
    } else if (op.action === 'page_rename') {
      fields(op, 'action name')
      page.name = op.name
    } else if (op.action === 'page_remove') {
      fields(op, 'action')
      probe(
        next.doc.pages.length > 1 && !flatten(page.children).some((n) => n.locked),
        '不可删除唯一页面或包含锁定图层的页面',
      )
      next.doc.pages.splice(next.doc.pages.indexOf(page), 1)
      page = next.doc.pages[0]
      next.page = page.id
      next.id = ''
    } else if (op.action === 'insert' || op.action === 'move') {
      fields(op, op.action === 'insert' ? 'action parent node index' : 'action parent id index')
      let node: Layer
      if (op.action === 'move') {
        const hit = lookup(op.id)
        probe(!flatten([hit.node]).some((n) => n.locked), '包含锁定图层')
        node = hit.node
        hit.list.splice(hit.list.indexOf(node), 1)
      } else {
        node = op.node
      }
      const parent = page.id === op.parent ? page : lookup(op.parent).node
      const list = (parent.children ??= [])
      const i = op.index === undefined ? list.length : op.index
      probe(Number.isInteger(i) && i >= 0 && i <= list.length, '插入位置超出范围')
      list.splice(i, 0, node)
      next.id = node.id
    } else if (op.action === 'lock') {
      fields(op, 'action id locked')
      probe(!agent && typeof op.locked === 'boolean', '锁定状态仅可手动修改')
      lookup(op.id, true).node.locked = op.locked
    } else if (op.action === 'remove') {
      fields(op, 'action id')
      const hit = lookup(op.id)
      probe(!flatten([hit.node]).some((n) => n.locked), '包含锁定图层')
      hit.list.splice(hit.list.indexOf(hit.node), 1)
      if (!locate(page.children, next.id)) next.id = page.children[0]?.id || ''
    } else if (op.action === 'update') {
      fields(op, 'action id patch')
      fields(op.patch, 'kind title text width live motion columns span effect field event target')
      const { node } = lookup(op.id)
      if (node.children?.length)
        probe(!flatten(node.children).some((n) => n.locked), '包含锁定图层')
      Object.assign(node, op.patch)
      next.id = node.id
    } else throw Error('未知操作')
    validate(next.doc, kinds)
    if (agent && op.action === 'insert')
      probe(!flatten([op.node]).some((n) => n.locked), 'Agent 不能锁定图层')
  }
  return record(s, next)
}
