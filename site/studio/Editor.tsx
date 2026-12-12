import { syncStyles, tokens } from './system'
import { useMemo, useRef, useState, useEffect, type ReactNode } from 'react'
import { Theme, Input, Textarea, Select } from '@foldlight/ui/react'
import {
  ArrowLeft,
  ChevronUp,
  ChevronDown,
  Copy,
  Trash2,
  Undo2,
  Redo2,
  Monitor,
  Smartphone,
  Play,
  Upload,
  Lock,
  Unlock,
  Plus,
  List,
  File,
  Type,
  PanelsTopLeft,
  ChartLine,
  Grid2X2,
  Layers,
  Menu,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import {
  containers,
  flatten,
  migratePage,
  legacyPage,
  type CanvasPage,
  type Look,
  start,
  locate,
  pageOf,
  transaction,
  travel,
  type ToolOp,
  type Layer,
  type StudioState,
  type CanvasDoc,
} from '@foldlight/ui/canvas'
import { pageCSS, pageSource, starterPage } from '@foldlight/ui/studio'
import { canvasRoute, takeRequest, session, templateRoute } from './transfer'
import { themes } from '../../dist/index.js'
import { inspect } from './inspect'
import { localOptions, previewOptions, type Plan } from './plans'
import { useBridge } from './connect'
import { Canvas, direct } from './Runtime'
import { exportApp } from './export'
import { demoGraph, make, seed, library, copy, uid } from './model'
import type { Entry } from '../entries'
import logo from '../../brand/icon.svg'
import './editor.css'
const key = 'foldlight:studio:2'
// Keep the last successfully read/written value alongside the in-memory undo session.
let savedDraft: string | null = null
function icon(kind: string) {
  const Icon =
    kind === 'Grid'
      ? Grid2X2
      : kind === 'Chart'
        ? ChartLine
        : kind === 'Text' || kind === 'Heading'
          ? Type
          : kind === 'Timeline'
            ? List
            : PanelsTopLeft
  return <Icon />
}
function save(name: string, blob: Blob) {
  const a = document.createElement('a')
  a.download = name
  a.href = URL.createObjectURL(blob)
  a.click()
  setTimeout(() => URL.revokeObjectURL(a.href), 5000)
}
function readOldDraft() {
  try {
    return localStorage.getItem('foldlight:page:1:studio')
  } catch {
    return null
  }
}
export function Editor({ items, legacy = false }: { items: Entry[]; legacy?: boolean }) {
  const catalog = useMemo(() => library(items), [items])
  const kinds = useMemo(() => Object.keys(catalog), [catalog])
  const [s, set] = useState<StudioState>(() => {
    if (session.state) return session.state
    savedDraft = null
    try {
      const old = localStorage.getItem(key)
      if (old) {
        const state = start(JSON.parse(old), kinds)
        savedDraft = old
        try {
          const last = JSON.parse(sessionStorage.getItem(key + ':focus') || 'null')
          const page = state.doc.pages.find((p) => p.id === last?.page)
          if (page) {
            state.page = page.id
            state.id = locate(page.children, last.id)?.node.id || ''
          }
        } catch {}
        return state
      }
    } catch {}
    return { ...start(seed, kinds), id: 'feed' }
  })
  const [available] = useState(readOldDraft)
  const [oldDraft, dismiss] = useState(() => {
    const raw = available
    try {
      return legacy || !localStorage.getItem(key) ? raw : null
    } catch {
      return null
    }
  })
  const [downloads, menu] = useState(false)
  const [side, panel] = useState('属性'),
    [left, tab] = useState('图层'),
    [mobile, resize] = useState(false),
    [preview, show] = useState(false),
    [drawer, open] = useState(''),
    [query, search] = useState(''),
    [group, filter] = useState('全部'),
    [notice, tell] = useState(''),
    [saveWarning, warn] = useState('')
  const file = useRef<HTMLInputElement>(null)
  const page = pageOf(s),
    hit = locate(page.children, s.id),
    node = hit?.node,
    locked = hit?.blocked || node?.locked
  const targets =
    node?.kind === 'Button'
      ? flatten(page.children).filter((n) => !flatten([n]).includes(node))
      : []
  const [report, result] = useState<ReturnType<typeof inspect>>()
  useEffect(() => {
    if (side !== '检查' || preview) return
    result(inspect())
    const obs = new ResizeObserver(() => result(inspect()))
    const frame = document.querySelector('.fs-frame')
    if (frame) obs.observe(frame)
    return () => obs.disconnect()
  }, [side, s, mobile, preview])
  useEffect(() => {
    // The destination route owns the title on exit, even when its layout effect runs first.
    document.title = 'Foldlight Studio · 折光'
  }, [])
  const current = useRef(s)
  const [plans, choose] = useState<ReturnType<typeof previewOptions>>([]),
    [option, compare] = useState(0),
    [prompt, describe] = useState('生成「迅研」投研工作台')
  const candidate = plans[option]
  function propose(rev: number, batch: Plan[]) {
    const options = previewOptions(current.current, rev, batch, kinds)
    choose(options)
    compare(0)
    panel('Agent')
    show(false)
  }
  function generate(partial: boolean) {
    try {
      propose(s.revision, localOptions(s, prompt, partial))
      open('')
    } catch (e) {
      tell(String(e))
    }
  }
  const bridge = useBridge(current, commit, catalog, tell, propose)
  useEffect(() => {
    if (!bridge.pairing) return
    panel('Agent')
    show(false)
    open('right')
  }, [bridge.pairing])
  function commit(next: StudioState) {
    session.state = next
    current.current = next
    set(next)
    choose([])
    tell('')
  }
  useEffect(() => {
    if (!s.revision) return
    try {
      if (localStorage.getItem(key) !== savedDraft) {
        warn('本机草稿已变更或无法读取，已暂停自动保存。请导出画布 JSON 以保留本次修改。')
        return
      }
      const value = JSON.stringify(s.doc)
      localStorage.setItem(key, value)
      savedDraft = value
      warn('')
    } catch {
      warn('本机保存失败，请导出画布 JSON 以保留本次修改。')
    }
  }, [s.doc])
  useEffect(() => {
    try {
      sessionStorage.setItem(key + ':focus', JSON.stringify({ page: s.page, id: s.id }))
    } catch {}
  }, [s.page, s.id])
  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => tell(''), 4500)
    return () => clearTimeout(t)
  }, [notice])
  function select(id: string) {
    commit({ ...s, id, revision: s.revision + 1 })
    panel('属性')
  }
  function run(...operations: ToolOp[]) {
    try {
      commit(transaction(current.current, { baseRevision: s.revision, operations }, kinds))
      return true
    } catch (e) {
      tell(String(e))
      return false
    }
  }
  const look: Look = page.look || {
    theme: 'studio',
    mode: 'light' as const,
    density: 'regular' as const,
  }
  function update(patch: Partial<Layer>) {
    run({ action: 'update', id: s.id, patch })
  }
  function parentId(list: Layer[], nodes = page.children, pid = page.id): string {
    if (nodes === list) return pid
    for (const n of nodes) {
      if (!n.children) continue
      const id = parentId(list, n.children, n.id)
      if (id) return id
    }
    return ''
  }
  const insertTarget =
    node && containers.includes(node.kind)
      ? node.id
      : node?.kind.startsWith('block:') && hit
        ? parentId(hit.list)
        : page.id
  function insert(layer: Layer, dest = insertTarget) {
    if (run({ action: 'insert', parent: dest, node: layer })) {
      open('')
      panel('属性')
      requestAnimationFrame(() =>
        document.querySelector('[data-selected]')?.scrollIntoView({ block: 'nearest' }),
      )
    }
  }
  function append(p: CanvasPage) {
    const ops: ToolOp[] = [{ action: 'page_add', id: p.id, name: p.name }]
    if (p.look) ops.push({ action: 'page_style', look: p.look })
    for (const n of p.children) ops.push({ action: 'insert', parent: p.id, node: n })
    if (run(...ops)) {
      document.querySelector('.fs-stage')?.scrollTo(0, 0)
      open('')
      tab('图层')
      panel('属性')
      tell('已新建「' + p.name + '」 · 可撤销')
      return true
    }
    return false
  }
  function createPage(kind: string, style: Look = tokens(look)) {
    const label = catalog[kind].label
    append({ id: uid(), name: label, look: style, children: [make(kind, label)] })
  }
  function migrateLocal() {
    try {
      const raw = readOldDraft()
      if (!raw) throw Error('找不到旧版草稿')
      if (append(migratePage(JSON.parse(raw), uid))) dismiss(null)
    } catch (e) {
      tell('原稿已保留 · ' + String(e))
    }
  }
  function load(doc: CanvasDoc | { version: 1 }) {
    try {
      if (doc.version === 1) {
        append(migratePage(doc, uid))
        return
      }
      const next = start(doc, kinds)
      if (!confirm('用导入的文档替换当前草稿？可撤销此操作。')) return
      open('')
      commit({
        ...next,
        revision: s.revision + 1,
        past: [...s.past.slice(-59), { page: s.page, id: s.id, doc: s.doc }],
      })
    } catch (e) {
      tell(String(e))
    }
  }
  useEffect(() => {
    if (legacy) {
      dismiss(available)
      if (location.hash.split('?')[0] === '#builder') history.replaceState(null, '', canvasRoute)
      if (!available) tell('搭建器已合并到 Studio · 可以导入原版 JSON')
    }
    const request = takeRequest()
    if (!request) return
    if ('kind' in request && !Object.hasOwn(catalog, request.kind)) {
      tell('找不到该资源，已保留当前草稿')
      return
    }
    switch (request.action) {
      case 'legacy':
        load(request.page)
        break
      case 'transition':
        if (run({ action: 'page_style', look: { ...look, transition: request.effect } }))
          tell('页面转场已设置，点击预览查看')
        break
      case 'live': {
        const kind = request.kind
        const layer = make(kind, catalog[kind].label)
        if (kind === 'Dialog')
          insert({
            ...layer,
            motion: request.effect || 'particles',
            title: '订单详情',
            text: '已完成结算。',
          })
        else if (kind === 'fx:sphere') insert({ ...layer, live: 'entities', text: demoGraph })
        else insert({ ...layer, live: 'transport' })
        break
      }
      case 'insert':
        insert(make(request.kind, catalog[request.kind].label))
        break
      case 'page':
        createPage(request.kind, request.look)
        break
      case 'theme':
        if (run({ action: 'page_style', look: { ...look, ...request.look, accent: undefined } }))
          tell('已应用到当前页主题')
        break
      case 'effect':
        if (!node) tell('请先在画布选中图层')
        else if (
          run({
            action: 'update',
            id: node.id,
            patch: ['fx:P09', 'fx:P10'].includes(request.kind)
              ? { motion: 'particles' }
              : { effect: request.kind.slice(3) },
          })
        )
          tell('动效已应用到「' + node.title + '」')
        break
      case 'background':
        if (run({ action: 'page_style', look: { ...look, background: request.kind.slice(3) } }))
          tell('已设为当前页背景')
    }
  }, [legacy])
  function exportPage(format: 'css' | 'tsx' | 'json') {
    menu(false)
    try {
      if (format === 'css') {
        const { background, transition, theme, ...rest } = look
        const css = pageCSS({
          ...starterPage,
          ...rest,
          theme: theme === 'studio' ? 'aurora' : theme,
          accent:
            rest.accent ||
            (theme === 'studio' ? (look.mode === 'dark' ? '#b99bff' : '#6735ed') : undefined),
        })
        save('brand.css', new Blob([css], { type: 'text/css' }))
        return
      }
      const spec = legacyPage(page)
      save(
        format === 'tsx' ? 'App.tsx' : 'page.json',
        new Blob([format === 'tsx' ? pageSource(spec) : JSON.stringify(spec, null, 2)], {
          type: format === 'tsx' ? 'text/plain' : 'application/json',
        }),
      )
    } catch (e) {
      tell(String(e))
    }
  }
  function tool(
    label: string,
    action: () => void,
    content: ReactNode,
    disabled = false,
    active = false,
  ) {
    return (
      <button
        type="button"
        className="fs-tool"
        title={label}
        aria-label={label}
        onClick={action}
        disabled={disabled}
        data-active={active}
      >
        {content}
      </button>
    )
  }
  function tree(list: Layer[], parent: string, depth = 0): ReactNode {
    return list.map((n, i) => (
      <div key={n.id}>
        <button
          type="button"
          className="fs-layer"
          data-active={s.id === n.id}
          draggable
          onDragStart={(e) => e.dataTransfer.setData('text/plain', n.id)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault()
            run({ action: 'move', id: e.dataTransfer.getData('text/plain'), parent, index: i })
          }}
          style={{ paddingLeft: 10 + depth * 13 }}
          onClick={() => {
            select(n.id)
            open('')
          }}
        >
          {n.children ? <ChevronDown /> : null}
          {icon(n.kind)}
          <span>{n.title || catalog[n.kind].label}</span>
          {n.locked && <Lock />}
        </button>
        {n.children && tree(n.children, n.id, depth + 1)}
      </div>
    ))
  }
  function move(dir: number) {
    if (!hit) return
    run({
      action: 'move',
      id: s.id,
      parent: parentId(hit.list),
      index: hit.list.indexOf(hit.node) + dir,
    })
  }
  function tabs(opts: string[], active: string, fn: (t: string) => void) {
    return (
      <div className="fs-tabs">
        {opts.map((t) => (
          <button key={t} onClick={() => fn(t)} aria-pressed={active === t}>
            {t}
          </button>
        ))}
      </div>
    )
  }
  const pageResource = (k: string) => k.startsWith('template:') || k.startsWith('project:')
  const resources = Object.entries(catalog).filter(([k]) =>
    left === '模板'
      ? pageResource(k)
      : left === '区块'
        ? k.startsWith('block:') || k.startsWith('recipe:')
        : !pageResource(k) && !k.startsWith('block:') && !k.startsWith('recipe:'),
  )
  const matches = resources.filter(
    ([k, c]) =>
      (group === '全部' || group === c.group) &&
      [k, c.label, c.group, c.mode].join(' ').toLowerCase().includes(query.toLowerCase()),
  )
  return (
    <Theme className="fs-editor" data-preview={preview} data-drawer={drawer}>
      <header className="fs-bar">
        <div>
          <a href="#studio" aria-label="返回 Studio 模板" title="返回 Studio 模板">
            <ArrowLeft />
            <img src={logo} alt="" />
            <b>返回 Studio</b>
          </a>
          <span className="fs-crumb">{page.name}</span>
        </div>
        <div>
          {bridge.active && tool('断开 Agent', () => bridge.allow(false), '断开')}{' '}
          {!preview && (
            <>
              {tool('撤销', () => commit(travel(s)), <Undo2 />, !s.past.length)}
              {tool('重做', () => commit(travel(s, true)), <Redo2 />, !s.future.length)}
              <i />
            </>
          )}
          {tool('桌面画布', () => resize(false), <Monitor />, false, !mobile)}
          {tool('手机画布', () => resize(true), <Smartphone />, false, mobile)}
        </div>
        <div>
          {tool(
            preview ? '返回编辑' : '预览',
            () => {
              show(!preview)
              open('')
            },
            <>
              {preview ? <X /> : <Play />}
              <span>{preview ? '返回编辑' : '预览'}</span>
            </>,
          )}
          <div className="fs-export">
            {tool(
              '导出项目',
              () => menu(!downloads),
              <>
                <Upload />
                <span>导出项目</span>
              </>,
            )}
            {downloads && (
              <div className="fs-download">
                {tool(
                  'React 工程 ZIP',
                  () => {
                    menu(false)
                    save('foldlight-app.zip', exportApp(s.doc))
                  },
                  'React 工程 ZIP',
                )}
                {tool(
                  '画布 JSON',
                  () => {
                    menu(false)
                    save(
                      'studio.json',
                      new Blob([JSON.stringify(s.doc, null, 2)], { type: 'application/json' }),
                    )
                  },
                  '画布 JSON',
                )}
                {tool('品牌 CSS', () => exportPage('css'), '品牌 CSS')}
                {page.children[1]?.kind === 'Grid' &&
                  page.children[1].children?.some((n) => n.kind.startsWith('block:')) && (
                    <>
                      {tool('看板 TSX', () => exportPage('tsx'), '看板 TSX')}
                      {tool('看板 JSON v1', () => exportPage('json'), '看板 JSON v1')}
                    </>
                  )}
                {tool('关闭菜单', () => menu(false), '关闭')}
              </div>
            )}
          </div>
        </div>
      </header>
      {!preview && (
        <div className="fs-small">
          {tool(
            '图层与组件',
            () => open(drawer === 'left' ? '' : 'left'),
            <>
              <Menu />
              图层与组件
            </>,
          )}
          {tool(
            '编辑面板',
            () => open(drawer === 'right' ? '' : 'right'),
            <>
              <SlidersHorizontal />
              编辑面板
            </>,
          )}
        </div>
      )}
      {!preview && (
        <aside className="fs-left">
          <div className="fs-sources">
            <a href="#components">组件</a>
            <a href="#scenes">场景</a>
            <a href="#studio?cat=projects">项目模板</a>
            <a href="#studio?cat=pages">页面模板</a>
          </div>
          <div className="fs-pages">
            <div>
              <b style={{ flex: 1 }}>页面</b>
              {tool(
                '添加页面',
                () => {
                  if (
                    run(
                      { action: 'page_add', id: uid(), name: '页面 ' + (s.doc.pages.length + 1) },
                      { action: 'page_style', look: tokens(look) },
                    )
                  ) {
                    panel('属性')
                    tab('组件')
                  }
                },
                <Plus />,
              )}
              {tool('导入 JSON', () => file.current?.click(), <Upload />)}
              <input
                hidden
                type="file"
                ref={file}
                accept=".json"
                onChange={async (e) => {
                  const f = e.target.files?.[0]
                  e.target.value = ''
                  if (!f) return
                  try {
                    if (f.size > 1200000) throw Error('文件过大')
                    load(JSON.parse(await f.text()))
                  } catch (e) {
                    tell(String(e))
                  }
                }}
              />
            </div>
            {s.doc.pages.map((p) => (
              <button
                key={p.id}
                data-active={s.page === p.id}
                className="fs-layer"
                onClick={() => {
                  commit({ ...s, page: p.id, id: '', revision: s.revision + 1 })
                  panel('属性')
                  open('')
                }}
              >
                <File />
                {p.name}
              </button>
            ))}
          </div>
          {available && !oldDraft && tool('导入旧版草稿', migrateLocal, '导入旧版草稿')}
          {tabs(['图层', '组件', '区块', '模板'], left, (t) => {
            tab(t)
            filter('全部')
            search('')
          })}
          {left === '图层' ? (
            <div className="fs-tree">
              <button
                className="fs-layer"
                onClick={() => {
                  select('')
                  open('')
                }}
              >
                <ChevronDown />
                <Layers />
                {page.name}（画布）
              </button>
              {tree(page.children, page.id, 1)}
            </div>
          ) : (
            <div className="fs-lib">
              <Input
                label={'搜索 · ' + matches.length}
                value={query}
                placeholder={
                  left === '组件' ? '组件或动效' : left === '模板' ? '模板或项目' : '区块或组合'
                }
                onChange={(e) => search(e.target.value)}
              />
              <Select label="分类" value={group} onChange={(e) => filter(e.target.value)}>
                {['全部', ...new Set(resources.map(([, c]) => c.group))].map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </Select>
              {left === '模板' ? (
                <small>
                  模板会新建一页，内部内容请在导出工程中修改。静态网页保留 HTML 源文件。
                  <a href={templateRoute('builder')}>打开可视化搭建器</a>
                </small>
              ) : (
                <small>添加到 {locate(page.children, insertTarget)?.node.title || page.name}</small>
              )}
              {matches.map(([k, c]) => (
                <button
                  className="fs-layer"
                  draggable={!pageResource(k)}
                  onDragStart={(e) => e.dataTransfer.setData('application/x-foldlight-kind', k)}
                  data-kind-key={k}
                  key={k}
                  title={k + ' · ' + c.mode}
                  onClick={() => (pageResource(k) ? createPage(k) : insert(make(k, c.label)))}
                >
                  <Plus />
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </aside>
      )}
      <main
        id="display"
        className="fs-stage"
        onDragOver={(e) => {
          if (
            !preview &&
            !candidate &&
            e.dataTransfer.types.includes('application/x-foldlight-kind')
          )
            e.preventDefault()
        }}
        onDrop={(e) => {
          const k = e.dataTransfer.getData('application/x-foldlight-kind')
          if (!Object.hasOwn(catalog, k) || preview || candidate || pageResource(k)) return
          e.preventDefault()
          const target = (e.target as Element).closest<HTMLElement>('[data-layer]')?.dataset.layer
          const parent = target && locate(page.children, target)?.node
          insert(
            make(k, catalog[k].label),
            parent && containers.includes(parent.kind) ? parent.id : page.id,
          )
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            open('')
            select('')
          }
        }}
      >
        {saveWarning && (
          <div className="fs-compare" role="alert">
            {saveWarning}
          </div>
        )}
        {oldDraft && !preview && (
          <div className="fs-compare fs-migrate">
            <span>发现旧搭建器草稿</span>
            {tool('迁移为新页面', migrateLocal, '迁移为新页面')}
            {tool('暂不迁移', () => dismiss(null), '暂不迁移')}
          </div>
        )}
        {candidate && (
          <div className="fs-compare">
            {plans.map((plan, i) => (
              <button
                key={i}
                data-active={option === i}
                className="fs-tool"
                onClick={() => compare(i)}
              >
                {plan.label}
              </button>
            ))}
            {tool('采用方案', () => commit(candidate.state), '采用方案')}
            {tool('放弃', () => choose([]), '放弃')}
          </div>
        )}
        <div className="fs-frame" data-mobile={mobile}>
          {preview && s.doc.pages.length > 1 && (
            <nav className="fs-tabs">
              {s.doc.pages.map((p) => (
                <button
                  key={p.id}
                  aria-pressed={s.page === p.id}
                  onClick={() => commit({ ...s, page: p.id, id: '', revision: s.revision + 1 })}
                >
                  {p.name}
                </button>
              ))}
            </nav>
          )}
          <Canvas
            navigate={
              preview
                ? (id) => commit({ ...s, page: id, id: '', revision: s.revision + 1 })
                : undefined
            }
            key={
              (preview ? 'preview' : page.id) +
              String(preview) +
              (candidate ? '-candidate-' + option : '')
            }
            page={candidate ? pageOf(candidate.state) : page}
            selected={preview || candidate ? undefined : s.id}
            select={preview || candidate ? undefined : select}
          />
        </div>
      </main>
      {!preview && (
        <aside className="fs-right">
          {tabs(['属性', 'Agent', '检查'], side, panel)}
          <div className="fs-panel">
            {side === '检查' ? (
              <>
                <b>
                  当前画布 · {report?.width} × {report?.height}
                </b>
                <small>
                  检查同级重叠、横向溢出、截断、纯色文字对比度和空图层。切换手机画布可复查窄屏。
                </small>
                {tool('重新检查', () => result(inspect()), '重新检查')}
                {report && (
                  <strong>
                    {report.boxes.length} 个图层 · {report.findings.length} 项提醒
                  </strong>
                )}
                {report?.findings.map((f) => (
                  <button
                    className="fs-layer"
                    key={f.id + f.issue}
                    onClick={() => {
                      select(f.id)
                      document
                        .querySelector('[data-layer="' + f.id + '"]')
                        ?.scrollIntoView({ block: 'nearest' })
                    }}
                  >
                    {f.id} · {f.issue}
                  </button>
                ))}
              </>
            ) : side === 'Agent' ? (
              <>
                <b>方案预览</b>
                <Textarea
                  label="描述需求"
                  rows={3}
                  value={prompt}
                  onChange={(e) => describe(e.target.value)}
                />
                <small>
                  离线规则支持投研、电商和项目管理。选区支持改名「标题」、400px、淡入。完整语义由外部
                  Agent 处理。
                </small>
                <div className="fs-actions">
                  {tool('生成三案', () => generate(false), '生成三案')}
                  {tool('只改选区', () => generate(true), '只改选区', !node)}
                </div>
                <b>本机 Agent · {bridge.status}</b>
                {bridge.pairing ? (
                  <>
                    <p>
                      连接后，当前 MCP
                      会话可读取和修改项目、截取画布并触发工程下载。锁定图层受保护。仅连接你启动的本机服务。
                    </p>
                    {tool(
                      bridge.active ? '断开' : '允许连接',
                      () => bridge.allow(!bridge.active),
                      bridge.active ? '断开' : '允许连接',
                    )}
                  </>
                ) : (
                  <>
                    <p>
                      在支持 MCP 的客户端添加以下 stdio 命令，调用 open_studio 打开专属配对链接。
                    </p>
                    <code>npx -y @foldlight/cli mcp</code>
                    <small>需要 CLI 2.0 或以上。在线草稿可导出 JSON 后导入本机。</small>
                  </>
                )}
              </>
            ) : node && hit ? (
              <>
                <div className="fs-title">
                  {icon(node.kind)}
                  <div>
                    <b>{node.title || catalog[node.kind].label}</b>
                    <small>
                      {node.kind} · {catalog[node.kind].mode}
                    </small>
                  </div>
                </div>
                <Input
                  label="名称"
                  disabled={locked}
                  value={node.title}
                  onChange={(e) => update({ title: e.target.value })}
                />
                {node.kind.startsWith('block:') && (
                  <Select
                    label="占用列数"
                    value={node.span || 1}
                    disabled={locked}
                    onChange={(e) => update({ span: Number(e.target.value) as 1 | 2 | 3 })}
                  >
                    {[1, 2, 3].map((i) => (
                      <option key={i} value={i}>
                        {i} 列
                      </option>
                    ))}
                  </Select>
                )}
                {node.kind === 'fx:sphere' && (
                  <>
                    <Select
                      label="球体内容"
                      disabled={locked}
                      value={node.live || 'none'}
                      onChange={(e) =>
                        update({
                          live: e.target.value as Layer['live'],
                          text: node.text || demoGraph,
                        })
                      }
                    >
                      <option value="none">装饰点云</option>
                      <option value="entities">实体关系</option>
                    </Select>
                    {node.live === 'entities' && (
                      <>
                        <Textarea
                          label="实体与关系 JSON"
                          rows={9}
                          disabled={locked}
                          value={node.text || ''}
                          onChange={(e) => update({ text: e.target.value })}
                        />
                        <small>
                          预览时可旋转、点选和搜索。画布文本上限为 5000 字，大图请在导出后传入
                          graph。
                        </small>
                      </>
                    )}
                  </>
                )}
                {node.kind === 'fx:P02' && (
                  <>
                    <Select
                      label="流场驱动"
                      disabled={locked}
                      value={node.live || 'none'}
                      onChange={(e) => update({ live: e.target.value as Layer['live'] })}
                    >
                      <option value="none">循环动画</option>
                      <option value="transport">当前页面的 GET / POST</option>
                    </Select>
                    {node.live === 'transport' && (
                      <small>在同页添加接口按钮，预览发起请求，按请求方向和响应数据块绘制。</small>
                    )}
                  </>
                )}
                {(node.kind === 'Dialog' ||
                  direct.includes(node.kind) ||
                  node.kind.startsWith('block:')) &&
                  ![
                    'Button',
                    'Badge',
                    'Avatar',
                    'Switch',
                    'Checkbox',
                    'Heading',
                    ...containers,
                  ].includes(node.kind) && (
                    <Textarea
                      rows={6}
                      label="内容"
                      disabled={locked}
                      value={node.text || ''}
                      onChange={(e) => update({ text: e.target.value })}
                    />
                  )}
                {pageResource(node.kind) && (
                  <small>
                    这是完整的组合示例，预览可交互。可编辑图层名称、宽度和动效，内部业务逻辑请在导出工程中修改。
                  </small>
                )}
                {node.effect &&
                  tool(
                    '移除图层动效',
                    () => update({ effect: '' }),
                    '移除动效 · ' + catalog['fx:' + node.effect].label,
                    !!locked,
                  )}
                {node.kind === 'Grid' && (
                  <Select
                    label="列数"
                    disabled={locked}
                    value={node.columns || 3}
                    onChange={(e) => update({ columns: Number(e.target.value) })}
                  >
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </Select>
                )}
                {['Input', 'Textarea', 'Select', 'Switch', 'Checkbox'].includes(node.kind) && (
                  <Input
                    label="字段名"
                    placeholder="例如 company"
                    value={node.field || ''}
                    disabled={locked}
                    onChange={(e) => update({ field: e.target.value })}
                  />
                )}
                {node.kind === 'Button' && (
                  <>
                    <Select
                      disabled={locked}
                      label="点击行为"
                      value={node.event || 'notice'}
                      onChange={(e) => {
                        const event = e.target.value as Layer['event']
                        update({
                          event,
                          target:
                            event === 'toggle'
                              ? targets[0]?.id
                              : event === 'navigate'
                                ? page.id
                                : event === 'notice'
                                  ? '已完成'
                                  : '/api/data',
                        })
                      }}
                    >
                      <option value="notice">显示消息</option>
                      <option value="navigate">跳转页面</option>
                      {targets.length > 0 && <option value="toggle">显示 / 隐藏图层</option>}
                      <option value="get">读取数据 GET</option>
                      <option value="post">提交表单 POST</option>
                    </Select>
                    {node.event === 'toggle' ? (
                      <>
                        <Select
                          label="目标图层"
                          disabled={locked}
                          value={node.target}
                          onChange={(e) => update({ target: e.target.value })}
                        >
                          {targets.map((n, i) => (
                            <option value={n.id} key={n.id}>
                              {i + 1} · {n.title}
                            </option>
                          ))}
                        </Select>
                        <small>
                          预览时点击切换。默认粒子聚散，可在目标图层修改动效，隐藏会卸载内容。
                        </small>
                      </>
                    ) : node.event === 'navigate' ? (
                      <Select
                        label="目标页面"
                        disabled={locked}
                        value={node.target}
                        onChange={(e) => update({ target: e.target.value })}
                      >
                        {s.doc.pages.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </Select>
                    ) : (
                      <Input
                        key={node.id + node.event + node.target}
                        label={
                          !node.event || node.event === 'notice'
                            ? '消息 · 可用 {{company}}'
                            : '同源接口 · 回车保存'
                        }
                        disabled={locked}
                        defaultValue={node.target}
                        onBlur={(e) => {
                          if (e.target.value !== (node.target || ''))
                            update({ event: node.event || 'notice', target: e.target.value })
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') e.currentTarget.blur()
                        }}
                      />
                    )}
                  </>
                )}
                <Select
                  label="宽度"
                  disabled={locked}
                  value={node.width || 0}
                  onChange={(e) => update({ width: Number(e.target.value) })}
                >
                  {[
                    0,
                    240,
                    320,
                    400,
                    560,
                    720,
                    960,
                    ...(node.width && ![240, 320, 400, 560, 720, 960].includes(node.width)
                      ? [node.width]
                      : []),
                  ].map((i) => (
                    <option key={i} value={i}>
                      {i ? i + ' px' : '自适应'}
                    </option>
                  ))}
                </Select>
                <Select
                  label={node.kind === 'Dialog' ? '弹窗开合' : '入场动效'}
                  disabled={locked}
                  value={node.motion || 'none'}
                  onChange={(e) => update({ motion: e.target.value as Layer['motion'] })}
                >
                  <option value="none">无</option>
                  {node.kind !== 'Dialog' && <option value="fade">淡入</option>}
                  {node.kind !== 'Dialog' && <option value="rise">上移淡入</option>}
                  <option value="particles">粒子聚散</option>
                  <option value="wave">光幕扫过</option>
                  <option value="fold">翻折</option>
                </Select>
                <div className="fs-actions">
                  {tool(
                    node.locked ? '解锁' : '锁定',
                    () => run({ action: 'lock', id: s.id, locked: !node.locked }),
                    <>
                      {node.locked ? <Unlock /> : <Lock />}
                      {node.locked ? '解锁' : '锁定'}
                    </>,
                    hit.blocked,
                  )}
                  {tool(
                    '复制',
                    () =>
                      run({
                        action: 'insert',
                        parent: parentId(hit.list),
                        index: hit.list.indexOf(node) + 1,
                        node: copy(node),
                      }),
                    <>
                      <Copy />
                      复制
                    </>,
                  )}
                  {tool(
                    '删除',
                    () => run({ action: 'remove', id: s.id }),
                    <>
                      <Trash2 />
                      删除
                    </>,
                    !!locked,
                  )}
                  {tool('上移', () => move(-1), <ChevronUp />, !!locked || hit.list[0] === node)}
                  {tool(
                    '下移',
                    () => move(1),
                    <ChevronDown />,
                    !!locked || hit.list.at(-1) === node,
                  )}
                </div>
              </>
            ) : (
              <>
                <Input
                  label="页面名称"
                  defaultValue={page.name}
                  key={page.id + page.name}
                  onBlur={(e) => {
                    if (e.target.value !== page.name)
                      run({ action: 'page_rename', name: e.target.value })
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') e.currentTarget.blur()
                  }}
                />
                <b>项目样式</b>
                <small>新页继承当前样式。同步会跳过含锁定图层的页面，并保留各页背景与转场。</small>
                {tool(
                  '同步项目样式',
                  () => {
                    const ops = syncStyles(s)
                    if (ops.length && run(...ops))
                      tell('已同步 ' + (ops.length - 1) / 2 + ' 页，可撤销')
                  },
                  '同步到其他页面 · ' + Math.floor(syncStyles(s).length / 2),
                  !syncStyles(s).length,
                )}
                <Select
                  label="主题"
                  value={look.theme}
                  onChange={(e) =>
                    run({ action: 'page_style', look: { ...look, theme: e.target.value } })
                  }
                >
                  <option value="studio">折光紫</option>
                  {Object.values(themes).map((t) => (
                    <option key={t.slug} value={t.slug}>
                      {t.name}
                    </option>
                  ))}
                </Select>
                <Select
                  label="明暗"
                  value={look.mode}
                  onChange={(e) =>
                    run({
                      action: 'page_style',
                      look: { ...look, mode: e.target.value as 'light' | 'dark' },
                    })
                  }
                >
                  <option value="light">浅色</option>
                  <option value="dark">深色</option>
                </Select>
                <Select
                  label="密度"
                  value={look.density}
                  onChange={(e) =>
                    run({
                      action: 'page_style',
                      look: { ...look, density: e.target.value as 'compact' | 'regular' },
                    })
                  }
                >
                  <option value="regular">常规</option>
                  <option value="compact">紧凑</option>
                </Select>
                <Input
                  label="品牌色"
                  placeholder="#6735ed"
                  defaultValue={look.accent || ''}
                  key={page.id + look.accent}
                  onBlur={(e) => {
                    const accent = e.target.value.trim() || undefined
                    if (
                      accent !== look.accent &&
                      !run({ action: 'page_style', look: { ...look, accent } })
                    )
                      e.target.value = look.accent || ''
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') e.currentTarget.blur()
                  }}
                />
                {(['gap', 'radius'] as const).map((prop) => (
                  <Input
                    type="number"
                    key={page.id + prop + look[prop]}
                    label={prop === 'gap' ? '间距 (6–36 px)' : '圆角 (0–32 px)'}
                    placeholder="跟随主题"
                    defaultValue={look[prop] ?? ''}
                    onBlur={(e) => {
                      const val = e.target.value === '' ? undefined : Number(e.target.value)
                      if (
                        val !== look[prop] &&
                        !run({ action: 'page_style', look: { ...look, [prop]: val } })
                      )
                        e.target.value = String(look[prop] ?? '')
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') e.currentTarget.blur()
                    }}
                  />
                ))}
                <Select
                  label="页面转场"
                  value={look.transition || 'none'}
                  onChange={(e) =>
                    run({
                      action: 'page_style',
                      look: { ...look, transition: e.target.value as Look['transition'] },
                    })
                  }
                >
                  <option value="none">无</option>
                  <option value="particles">粒子聚散</option>
                  <option value="wave">光幕扫过</option>
                  <option value="fold">翻折</option>
                </Select>
                {look.background &&
                  tool(
                    '移除页面背景',
                    () => run({ action: 'page_style', look: { ...look, background: '' } }),
                    '移除背景 · ' + catalog['fx:' + look.background].label,
                  )}
                {tool('新建数据看板', () => append(migratePage(starterPage, uid)), '新建数据看板')}
                <p>选择图层编辑，或从组件库添加内容。</p>
                {tool(
                  '删除页面',
                  () => run({ action: 'page_remove' }),
                  '删除页面',
                  s.doc.pages.length === 1,
                )}
              </>
            )}
          </div>
        </aside>
      )}
      {notice && (
        <div role="status" className="fs-toast">
          {notice}
        </div>
      )}
    </Theme>
  )
}
