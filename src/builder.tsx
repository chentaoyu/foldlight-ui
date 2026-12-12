import { Checkbox } from './controls.js'
import { useState, useRef } from 'react'
import type { CSSProperties, ReactNode, DragEvent } from 'react'
import { Button, Card, DataTable, Input, Row, Select, Stack, Stat, Theme, Trend } from './core.js'
import { BarChart, DonutChart, Ranking, Progress } from './analytics.js'
import { Icon } from './workspace.js'
import {
  blocks,
  chartLine,
  chartBar,
  chartPie,
  percent,
  type as textGlyph,
  table,
  listFilter,
  undo,
  redo,
  download,
  upload,
  copy,
  trash2,
  plus,
} from './icons.js'
import {
  themes,
  kinds,
  defaults,
  blockError,
  points,
  parsePage,
  pageCSS,
  pageSource,
  starterPage,
  brandVars,
} from './studio.js'
import type { BlockKind, PageSpec, PageBlock } from './studio.js'
const glyphs = {
  stat: blocks,
  trend: chartLine,
  bar: chartBar,
  donut: chartPie,
  progress: percent,
  text: textGlyph,
  table,
  ranking: listFilter,
}

function renderBlock(block: PageBlock) {
  const { title, kind, value } = block
  const error = blockError(block)
  if (error)
    return (
      <Card>
        <strong>{title}</strong>
        <p role="alert">{error}</p>
      </Card>
    )
  if (kind === 'stat') return <Stat label={title} value={value} />
  const data = points(value)
  let body: ReactNode
  switch (kind) {
    case 'text':
      body = <p style={{ whiteSpace: 'pre-wrap' }}>{value}</p>
      break
    case 'trend':
      body = <Trend label={title} values={data.map((d) => d.value)} />
      break
    case 'progress':
      body = <Progress label={title} value={data[0].value} />
      break
    case 'bar':
      body = <BarChart label={title} data={data} />
      break
    case 'ranking':
      body = <Ranking label={title} data={data} />
      break
    case 'donut':
      body = <DonutChart label={title} data={data} />
      break
    case 'table':
      body = (
        <DataTable
          label={title}
          rows={data.map((d, id) => ({ ...d, id }))}
          columns={[
            { id: 'label', header: '项目', cell: (r) => r.label },
            { id: 'value', header: '数值', cell: (r) => r.value, align: 'right' },
          ]}
          rowKey={(r) => r.id}
        />
      )
      break
  }
  return (
    <Card>
      <Stack>
        {kind !== 'progress' && <h2>{title}</h2>}
        {body}
      </Stack>
    </Card>
  )
}
type Editor = {
  index: number
  select: (i: number) => void
  start: (e: DragEvent, i: number) => void
  drop: (e: DragEvent, i: number) => void
}
function Surface({ page, editor }: { page: PageSpec; editor?: Editor }) {
  return (
    <Theme
      className="fl-page"
      theme={page.theme}
      mode={page.mode}
      density={page.density}
      style={brandVars(page) as CSSProperties}
    >
      <h1>{page.title}</h1>
      <div className="fl-page-grid">
        {page.blocks.map((block, i) => (
          <div
            key={i}
            className="fl-tile"
            data-size={block.span}
            data-selected={editor ? editor.index === i : undefined}
            draggable={!!editor}
            onDragStart={(e) => editor?.start(e, i)}
            onDragOver={(e) => {
              if (editor) e.preventDefault()
            }}
            onDrop={(e) => editor?.drop(e, i)}
            onClick={() => editor?.select(i)}
          >
            {editor && (
              <button
                className="fl-handle"
                type="button"
                aria-pressed={editor.index === i}
                aria-label={'编辑区块 ' + (i + 1) + ' ' + block.title}
                onClick={() => editor.select(i)}
              >
                {i + 1}
              </button>
            )}
            {renderBlock(block)}
          </div>
        ))}
      </div>
    </Theme>
  )
}
export function PageCanvas({ page, block }: { page: PageSpec; block?: number }) {
  if (block !== undefined) {
    const item = page.blocks[block]
    return item ? renderBlock(item) : null
  }
  return <Surface page={parsePage(page)} />
}

function downloadFile(name: string, body: string) {
  const url = URL.createObjectURL(new Blob([body], { type: 'text/plain;charset=utf-8' }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
type Snapshot = { page: PageSpec; index: number }
const dragType = 'application/x-foldlight-block'
const choices = Object.keys(kinds) as BlockKind[]
export function PageBuilder({
  initial = starterPage,
  onChange,
  draftKey,
}: {
  draftKey?: string
  initial?: PageSpec
  onChange?: (value: PageSpec) => void
}) {
  const [current, set] = useState<Snapshot>(() => ({ page: parsePage(initial), index: 0 }))
  const { page, index } = current
  const [past, back] = useState<Snapshot[]>([])
  const [future, forward] = useState<Snapshot[]>([])
  const [narrow, resize] = useState(false)
  const [preview, toggle] = useState(false)
  const [notice, tell] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const list = page.blocks,
    block = list[index],
    full = list.length >= 36
  const [panel, pick] = useState<'field' | 'theme'>('field')
  const vars = brandVars(page)
  let invalid = ''
  try {
    parsePage(page)
  } catch (e) {
    invalid = (e as Error).message
  }
  function apply(s: Snapshot) {
    set(s)
    tell('')
    let valid: PageSpec
    try {
      valid = parsePage(s.page)
    } catch {
      return
    }
    onChange?.(valid)
  }
  function change(patch: Partial<PageSpec>, i = index) {
    back([...past.slice(-59), current])
    forward([])
    apply({ page: { ...page, ...patch }, index: i })
  }
  function edit(patch: Partial<PageBlock>) {
    change({ blocks: list.map((b, i) => (i === index ? { ...b, ...patch } : b)) })
  }
  function travel(reverse: boolean) {
    const from = reverse ? past : future
    if (!from.length) return
    if (reverse) {
      back(past.slice(0, -1))
      forward([...future, current])
    } else {
      forward(future.slice(0, -1))
      back([...past, current])
    }
    apply(from[from.length - 1])
  }
  function insert(item: PageBlock, at = list.length) {
    if (full) return tell('最多可放 36 个区块')
    const updated = list.slice()
    updated.splice(at, 0, { ...item })
    change({ blocks: updated }, at)
    pick('field')
  }
  function move(from: number, to: number) {
    if (
      !Number.isInteger(from) ||
      from < 0 ||
      from >= list.length ||
      from === to ||
      to < 0 ||
      to >= list.length
    )
      return
    const updated = list.slice()
    updated.splice(to, 0, updated.splice(from, 1)[0])
    change({ blocks: updated }, to)
  }
  function drop(e: DragEvent, i: number) {
    e.preventDefault()
    e.stopPropagation()
    const raw = e.dataTransfer.getData(dragType)
    const kind = choices.find((k) => k === raw)
    if (kind) insert(defaults[kind], i)
    else if (/^\d+$/.test(raw)) move(Number(raw), Math.min(i, list.length - 1))
  }
  function draft(action: 'save' | 'restore' | 'clear') {
    if (!draftKey) return
    const key = 'foldlight:page:1:' + draftKey
    try {
      if (action === 'clear') {
        localStorage.removeItem(key)
        tell('已删除本机草稿')
        return
      }
      if (action === 'save') {
        localStorage.setItem(key, JSON.stringify(parsePage(page)))
        tell('已保存到本机浏览器')
        return
      }
      const raw = localStorage.getItem(key)
      if (!raw) return tell('本机没有已保存的草稿')
      change(parsePage(JSON.parse(raw)), 0)
      toggle(false)
      pick('field')
      tell('已恢复本机草稿')
    } catch {
      tell('本机存储不可用或草稿不兼容，请使用 JSON 文件')
    }
  }
  async function load(file: File) {
    try {
      if (file.size > 512 * 1024) throw Error('配置不能超过 512 KB')
      const next = parsePage(JSON.parse(await file.text()))
      change(next, 0)
      tell('已导入配置')
      toggle(false)
    } catch (e) {
      tell('导入失败 · ' + (e instanceof SyntaxError ? '请使用有效 JSON' : (e as Error).message))
    }
  }
  return (
    <div className="fl-builder" data-narrow={narrow}>
      <Row className="fl-build-head">
        <Row>
          <Button
            variant="outline"
            disabled={!past.length}
            onClick={() => travel(true)}
            aria-label="撤销编辑"
          >
            <Icon glyph={undo} size={16} />
          </Button>
          <Button
            variant="outline"
            disabled={!future.length}
            onClick={() => travel(false)}
            aria-label="重做编辑"
          >
            <Icon glyph={redo} size={16} />
          </Button>
          <Button variant="quiet" onClick={() => toggle(!preview)}>
            {preview ? '返回编辑' : '预览成品'}
          </Button>
        </Row>
        <Row>
          <input
            hidden
            ref={input}
            type="file"
            aria-label="页面配置文件"
            accept=".json"
            onChange={(e) => {
              const f = e.target.files?.[0]
              e.target.value = ''
              if (f) void load(f)
            }}
          />
          <Button variant="outline" onClick={() => input.current?.click()}>
            <Icon glyph={upload} size={16} />
            导入
          </Button>
          <Button
            variant="outline"
            disabled={!!invalid}
            onClick={() => downloadFile('page.json', JSON.stringify(parsePage(page), null, 2))}
          >
            导出 JSON
          </Button>
          <Button
            variant="outline"
            disabled={!!invalid}
            onClick={() => downloadFile('brand.css', pageCSS(page))}
          >
            主题 CSS
          </Button>
          <Button disabled={!!invalid} onClick={() => downloadFile('App.tsx', pageSource(page))}>
            <Icon glyph={download} size={16} />
            下载 TSX
          </Button>
        </Row>
      </Row>
      <Row className="fl-drafts">
        {draftKey && (
          <>
            <Button variant="outline" disabled={!!invalid} onClick={() => draft('save')}>
              保存草稿
            </Button>
            <Button variant="quiet" onClick={() => draft('restore')}>
              恢复草稿
            </Button>
            <Button variant="quiet" onClick={() => draft('clear')}>
              清除草稿
            </Button>
          </>
        )}
        <Button variant="quiet" aria-pressed={narrow} onClick={() => resize(!narrow)}>
          {narrow ? '自适应画布' : '手机画布'}
        </Button>
      </Row>
      {(invalid || notice) && <p role="status">{notice || invalid}</p>}
      {preview ? (
        <Surface page={page} />
      ) : (
        <>
          <div className="fl-palette" aria-label="添加区块">
            {choices.map((k) => (
              <Button
                variant="quiet"
                key={k}
                draggable={!full}
                disabled={full}
                onDragStart={(e) => e.dataTransfer.setData(dragType, k)}
                onClick={() => insert(defaults[k])}
                aria-label={'添加' + kinds[k]}
              >
                <Icon glyph={glyphs[k]} size={17} />
                {kinds[k]}
              </Button>
            ))}
          </div>
          <div className="fl-build-grid">
            <div
              className="fl-board-pad"
              onDrop={(e) => drop(e, list.length)}
              onDragOver={(e) => e.preventDefault()}
            >
              <Surface
                page={page}
                editor={{
                  index,
                  select: (i) => {
                    set({ page, index: i })
                    pick('field')
                  },
                  start: (e, i) => e.dataTransfer.setData(dragType, String(i)),
                  drop,
                }}
              />
              <div className="fl-drop-end">
                <Icon glyph={plus} size={14} /> 点击上方组件或拖到这里 · {list.length} / 36
              </div>
            </div>
            <Card className="fl-inspector">
              <Stack>
                <Row>
                  <Button
                    variant={panel === 'field' ? 'primary' : 'quiet'}
                    onClick={() => pick('field')}
                  >
                    区块属性
                  </Button>
                  <Button
                    variant={panel === 'theme' ? 'primary' : 'quiet'}
                    onClick={() => pick('theme')}
                  >
                    页面主题
                  </Button>
                </Row>
                {panel === 'field' ? (
                  <>
                    <Select
                      label="选中区块"
                      value={index}
                      onChange={(e) => set({ page, index: Number(e.target.value) })}
                    >
                      {list.map((b, i) => (
                        <option key={i} value={i}>
                          {i + 1} · {b.title}
                        </option>
                      ))}
                    </Select>
                    <Input
                      label="区块标题"
                      maxLength={80}
                      value={block.title}
                      onChange={(e) => edit({ title: e.target.value })}
                    />
                    <label className="fl-field">
                      {block.kind === 'text' || block.kind === 'stat'
                        ? '显示内容'
                        : block.kind === 'progress'
                          ? '进度（0–100）'
                          : '数列（名称:数字，逗号分隔）'}
                      <textarea
                        aria-label="区块内容"
                        rows={3}
                        className="fl-control"
                        maxLength={2000}
                        value={block.value}
                        onChange={(e) => edit({ value: e.target.value })}
                      />
                    </label>
                    <Select
                      label="占用列数"
                      value={block.span}
                      onChange={(e) => edit({ span: Number(e.target.value) as PageBlock['span'] })}
                    >
                      {[1, 2, 3].map((n) => (
                        <option key={n} value={n}>
                          {n} 列
                        </option>
                      ))}
                    </Select>
                    <Row>
                      <Button
                        variant="outline"
                        disabled={!index}
                        onClick={() => move(index, index - 1)}
                      >
                        前移
                      </Button>
                      <Button
                        variant="outline"
                        disabled={index === list.length - 1}
                        onClick={() => move(index, index + 1)}
                      >
                        后移
                      </Button>
                    </Row>
                    <Row>
                      <Button
                        variant="quiet"
                        disabled={full}
                        onClick={() => insert(block, index + 1)}
                      >
                        <Icon glyph={copy} size={15} />
                        复制
                      </Button>
                      <Button
                        variant="quiet"
                        disabled={list.length === 1}
                        onClick={() =>
                          change(
                            { blocks: list.filter((_, i) => i !== index) },
                            Math.min(index, list.length - 2),
                          )
                        }
                      >
                        <Icon glyph={trash2} size={15} />
                        删除
                      </Button>
                    </Row>
                  </>
                ) : (
                  <>
                    <Input
                      label="页面标题"
                      maxLength={80}
                      value={page.title}
                      onChange={(e) => change({ title: e.target.value })}
                    />
                    <Select
                      label="基础主题"
                      value={page.theme}
                      onChange={(e) => change({ theme: e.target.value })}
                    >
                      {Object.values(themes).map((t) => (
                        <option key={t.slug} value={t.slug}>
                          {t.name}
                        </option>
                      ))}
                    </Select>
                    <Row>
                      <Checkbox
                        label="深色画布"
                        checked={page.mode === 'dark'}
                        onChange={(e) => change({ mode: e.target.checked ? 'dark' : 'light' })}
                      />
                      <Checkbox
                        label="紧凑间距"
                        checked={page.density === 'compact'}
                        onChange={(e) =>
                          change({ density: e.target.checked ? 'compact' : 'regular' })
                        }
                      />
                    </Row>
                    <Input
                      label="品牌色"
                      type="color"
                      value={vars['--vc-accent']}
                      onChange={(e) => change({ accent: e.target.value })}
                    />
                    <Input
                      label={'圆角 · ' + vars['--vc-radius']}
                      type="range"
                      min={0}
                      max={32}
                      value={parseInt(vars['--vc-radius'])}
                      onChange={(e) => change({ radius: Number(e.target.value) })}
                    />
                    <Input
                      label={'间距 · ' + vars['--vc-gap']}
                      type="range"
                      min={6}
                      max={36}
                      value={parseInt(vars['--vc-gap'])}
                      onChange={(e) => change({ gap: Number(e.target.value) })}
                    />
                    <Button
                      variant="outline"
                      onClick={() =>
                        change({ accent: undefined, gap: undefined, radius: undefined })
                      }
                    >
                      恢复主题默认值
                    </Button>
                  </>
                )}
              </Stack>
            </Card>
          </div>
        </>
      )}
      <details>
        <summary>查看页面代码与配置说明</summary>
        <p>
          切换或刷新前请保存。本机草稿会覆盖上次保存的内容，请勿写入敏感数据。下载 JSON
          可稍后恢复，下载 TSX 可替换折光工程里的 App.tsx。配置可由已连接 MCP 的助手通过
          compose_page 生成。
        </p>
        {!invalid && <pre>{pageSource(page)}</pre>}
      </details>
    </div>
  )
}
