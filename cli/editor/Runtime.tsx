import {
  Transition,
  createFlow,
  EntitySphere,
  StreamFlow,
  indexGraph,
  type Graph,
  type TransitionEffect,
} from '@foldlight/ui/live'
import { useMemo, useId, useState, type ComponentType, type CSSProperties } from 'react'
import {
  Theme,
  Dialog,
  PageCanvas,
  Card,
  Grid,
  Stack,
  Row,
  Button,
  Input,
  Textarea,
  Select,
  Checkbox,
  Switch,
  Badge,
  Avatar,
  DataTable,
} from '@foldlight/ui/react'
import { flatten, type Layer, type CanvasPage } from '@foldlight/ui/canvas'
import { brandVars, starterPage, type BlockKind } from '@foldlight/ui/studio'
import logo from '../../brand/icon.svg'
import { motions } from '../motions'
import './runtime.css'
const examples = import.meta.glob<ComponentType>('../../site/examples/*.tsx', {
  eager: true,
  import: 'default',
})
const templates = import.meta.glob<ComponentType>('../../starters/*.tsx', {
  eager: true,
  import: 'default',
})
const recipes = import.meta.glob<ComponentType>('../../site/recipes/*.tsx', {
  eager: true,
  import: 'default',
})
const projects = import.meta.glob<ComponentType<{ dark?: boolean }>>(
  ['../../projects/*.tsx', '!../../projects/frame.tsx'],
  { eager: true, import: 'default' },
)
const staticPages = import.meta.glob<string>('../../starters/static.html', {
  query: '?raw',
  eager: true,
  import: 'default',
})
export const direct = [
  'Heading',
  'Text',
  'Metric',
  'Chart',
  'Timeline',
  'Grid',
  'Stack',
  'Row',
  'Card',
  'Button',
  'Badge',
  'Avatar',
  'Input',
  'Select',
  'Switch',
  'Checkbox',
  'Textarea',
  'DataTable',
]
function Chart({ title, text }: Layer) {
  const [range, set] = useState(1)
  const gid = useId()
  const all = (text || '')
    .split(/[,，\s]+/)
    .filter(Boolean)
    .map(Number)
    .filter((x) => Number.isFinite(x) && Math.abs(x) < 1e12)
    .slice(0, 365)
  const a = all.slice(-Math.max(2, Math.ceil(all.length * [1 / 12, 0.25, 0.5, 1][range])))
  if (a.length < 2) return <p role="alert">需要至少两个数值</p>
  const lo = Math.min(...a),
    span = Math.max(...a) - lo || 1
  const points = a.map((v, i) => [46 + (i * 546) / (a.length - 1), 146 - ((v - lo) / span) * 126])
  const d = 'M' + points.map((p) => p.join(',')).join(' L')
  return (
    <>
      <div className="fs-line">
        <strong>{title}</strong>
        <div>
          {['近1月', '近3月', '近6月', '近1年'].map((t, i) => (
            <button type="button" key={i} aria-pressed={range === i} onClick={() => set(i)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <svg
        role="img"
        aria-label={title + ' · ' + a.length + ' 个点，最新 ' + a.at(-1)}
        viewBox="0 0 604 178"
        style={{ display: 'block', width: '100%', color: 'var(--fs-ink)' }}
      >
        <defs>
          <linearGradient id={gid} x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".34" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".04" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={'translate(0 ' + (146 - i * 31.5) + ')'}>
            <path d="M46 0H592" stroke="var(--vc-rule)" />
            <text fill="var(--vc-muted)" fontSize="11" y="4">
              {Math.round((lo + (i * span) / 4) * 100) / 100}
            </text>
          </g>
        ))}
        <path d={d + ' V150 H46Z'} fill={'url(#' + gid + ')'} />
        <path d={d} stroke="currentColor" strokeWidth="1.8" fill="none" />
        <circle cx="592" cy={points.at(-1)![1]} r="4" fill="currentColor" />
        {[0, 0.25, 0.5, 0.75, 1].map((i) => (
          <text
            key={i}
            x={46 + i * 546}
            y="169"
            fontSize="10"
            textAnchor="middle"
            fill="var(--vc-muted)"
          >
            {i === 1 ? '今天' : Math.round([30, 90, 180, 365][range] * (1 - i)) + ' 天前'}
          </text>
        ))}
      </svg>
    </>
  )
}
type Props = {
  page: CanvasPage
  navigate?: (id: string) => void
  selected?: string
  select?: (id: string) => void
}
export function Canvas(props: Props) {
  if (!props.navigate) return <Paper {...props} />
  return (
    <Transition scene={props.page.id} effect={props.page.look?.transition || 'none'}>
      <Paper {...props} />
    </Transition>
  )
}
function Modal({
  title,
  text,
  transition,
}: {
  title: string
  text: string
  transition?: TransitionEffect
}) {
  const [open, toggle] = useState(false)
  return (
    <>
      <Button onClick={() => toggle(true)}>打开{title}</Button>
      <Dialog title={title} open={open} onClose={() => toggle(false)} transition={transition}>
        {text || '已完成结算。'}
      </Dialog>
    </>
  )
}
function GraphLayer({ text }: { text: string }) {
  const graph = useMemo(() => {
    try {
      const g = JSON.parse(text) as Graph
      indexGraph(g)
      return g
    } catch {
      return null
    }
  }, [text])
  return graph ? (
    <EntitySphere graph={graph} />
  ) : (
    <p role="status">
      请检查实体 JSON，节点要有唯一 id 和 label，连线的 source 和 target 需匹配节点。
    </p>
  )
}
function Paper({ page, selected, select, navigate }: Props) {
  const [flow] = useState(createFlow)
  const [hidden, hide] = useState<string[]>([])
  const toggled = new Set(
    flatten(page.children)
      .filter((n) => n.event === 'toggle')
      .map((n) => n.target),
  )
  const [values, bind] = useState<Record<string, string>>({})
  const [message, report] = useState('')
  const [busy, pending] = useState(false)
  const expand = (s: string) =>
    s
      .replace(/\{\{(\w+)\}\}/g, (token, key) => (Object.hasOwn(values, key) ? values[key] : token))
      .slice(0, 5000)
  async function act(n: Layer) {
    const target = n.target || ''
    if (n.event === 'toggle') {
      hide((ids) => (ids.includes(target) ? ids.filter((v) => v !== target) : [...ids, target]))
      return
    }
    if (n.event === 'navigate') {
      navigate?.(target)
      return
    }
    if (n.event !== 'post' && n.event !== 'get') {
      report(expand(target || '已点击 ' + n.title))
      return
    }
    if (!/^\/api\/[\w/-]+$/.test(target) || !/^https?:$/.test(location.protocol)) {
      report('接口需在同源 Web 服务下运行')
      return
    }
    const post = n.event === 'post'
    if (!confirm((post ? '提交当前表单到 ' : '读取数据自 ') + target + '？')) return
    pending(true)
    const payload = post ? JSON.stringify(values) : undefined
    flow.emit({
      direction: 'send',
      bytes: payload ? new TextEncoder().encode(payload).byteLength : 0,
    })
    try {
      const response = await fetch(target, {
        method: post ? 'POST' : 'GET',
        redirect: 'error',
        credentials: 'omit',
        signal: AbortSignal.timeout(10000),
        ...(post ? { headers: { 'Content-Type': 'application/json' }, body: payload } : {}),
      })
      if (!response.ok) throw Error('HTTP ' + response.status)
      const body = response.body
        ? await new Response(response.body.pipeThrough(flow.tap())).text()
        : await response.text()
      if (body.length > 100000) throw Error('响应过大')
      const data = body ? JSON.parse(body) : {}
      if (!data || Array.isArray(data) || typeof data !== 'object') throw Error('请返回 JSON 对象')
      const pairs = Object.entries(data)
        .filter(
          ([k, v]) =>
            /^[A-Za-z]\w{0,39}$/.test(k) && ['string', 'number', 'boolean'].includes(typeof v),
        )
        .slice(0, 100)
      bind((old) => ({
        ...old,
        ...Object.fromEntries(pairs.map(([key, v]) => [key, String(v).slice(0, 1000)])),
      }))
      report(post ? '已提交' : '已更新数据')
    } catch (e) {
      flow.emit({ direction: 'receive', state: 'error' })
      report('请求失败 · ' + String(e))
    } finally {
      pending(false)
    }
  }
  const look = page.look
  const Background = motions.get(look?.background || '')?.Component
  const vars = brandVars({
    ...starterPage,
    theme: look?.theme === 'studio' ? 'aurora' : look?.theme || 'aurora',
    mode: look?.mode || 'light',
    density: look?.density || 'regular',
    accent: look?.accent,
    radius: look?.radius,
    gap: look?.gap,
  })
  function draw(n: Layer) {
    const { kind, id } = n
    const transition =
      n.motion === 'particles' || n.motion === 'wave' || n.motion === 'fold' ? n.motion : undefined
    const Effect = motions.get(n.effect || '')?.Component
    const title = expand(n.title),
      text = expand(n.text || '')
    const set = (v: string) => {
      if (n.field) bind((old) => ({ ...old, [n.field!]: v }))
    }
    const input = n.field
      ? {
          value: Object.hasOwn(values, n.field) ? values[n.field] : '',
          onChange: (e: { target: { value: string } }) => set(e.target.value),
        }
      : {}
    const check = n.field
      ? {
          checked: values[n.field] === 'true',
          onChange: (e: { target: { checked: boolean } }) => set(String(e.target.checked)),
        }
      : {}
    const children = n.children?.map(draw)
    function render() {
      if (kind === 'Dialog') return <Modal title={title} text={text} transition={transition} />
      if (n.live === 'entities') return <GraphLayer text={n.text || ''} />
      if (n.live === 'transport') return <StreamFlow flow={flow} />
      const lines = text.split('\n').filter(Boolean)
      if (kind.startsWith('block:'))
        return (
          <PageCanvas
            block={0}
            page={{
              ...starterPage,
              blocks: [
                {
                  kind: kind.slice(6) as BlockKind,
                  title: n.title,
                  value: n.text || '',
                  span: n.span || 1,
                },
              ],
            }}
          />
        )
      if (kind === 'template:html') {
        const pageHTML = staticPages['../../starters/static.html']
        const html = new DOMParser()
          .parseFromString(pageHTML, 'text/html')
          .querySelector('main')
          ?.innerHTML.replace('./icon.svg', logo)
        return <div className="fl-stack" dangerouslySetInnerHTML={{ __html: html || '' }} />
      }
      const [type, key] = kind.split(':')
      const Template =
        type === 'template'
          ? templates['../../starters/' + key + '.tsx']
          : type === 'recipe'
            ? recipes['../../site/recipes/' + key + '.tsx']
            : undefined
      const Project = type === 'project' ? projects['../../projects/' + key + '.tsx'] : undefined
      if (Template)
        return (
          <div className={type === 'template' ? 'starter fs-template' : 'fs-example'}>
            <Template />
          </div>
        )
      if (Project)
        return (
          <div className="fs-project">
            <Project dark={look?.mode === 'dark'} />
          </div>
        )
      switch (kind) {
        case 'Heading':
          return <h1>{title}</h1>
        case 'Text':
          return <div className="fs-text">{text || title}</div>
        case 'Metric':
          return (
            <div className="fs-metric">
              {title}
              <div>
                <b>{text.split('|')[0]}</b> {text.split('|')[1]}
              </div>
            </div>
          )
        case 'Chart':
          return <Chart {...n} title={title} text={text} />
        case 'Timeline':
          return (
            <>
              <strong>{title}</strong>
              {lines.map((line, i) => {
                const [time, ...rest] = line.split('|')
                return (
                  <div className="fs-event" key={i}>
                    <time>{time}</time>
                    <span>{rest.join(' ')}</span>
                  </div>
                )
              })}
            </>
          )
        case 'Grid':
          return (
            <Grid className="fs-grid" style={{ '--count': n.columns || 3 } as CSSProperties}>
              {children}
            </Grid>
          )
        case 'Stack':
          return <Stack>{children}</Stack>
        case 'Row':
          return <Row>{children}</Row>
        case 'Card':
          return (
            <Card>
              <strong>{title}</strong>
              {children}
            </Card>
          )
        case 'Button':
          return (
            <Button disabled={busy} onClick={() => act(n)}>
              {title}
            </Button>
          )
        case 'Badge':
          return <Badge>{title}</Badge>
        case 'Avatar':
          return <Avatar name={title} />
        case 'Input':
          return <Input {...input} label={title} placeholder={text} />
        case 'Textarea':
          return <Textarea {...input} label={title} placeholder={text} />
        case 'Select':
          return (
            <Select {...input} label={title}>
              {n.field && <option value="">请选择</option>}
              {lines.map((v, i) => (
                <option key={i}>{v}</option>
              ))}
            </Select>
          )
        case 'Switch':
          return <Switch {...check} label={title} />
        case 'Checkbox':
          return <Checkbox {...check} label={title} />
        case 'DataTable':
          return (
            <DataTable
              label={title}
              rows={lines.map((s, i) => ({ cells: s.split('|'), i }))}
              rowKey={(r) => String(r.i)}
              columns={title.split('|').map((header, i) => ({
                id: String(i),
                header,
                cell: (r: { cells: string[] }) => r.cells[i] ?? '',
              }))}
            />
          )
        default: {
          const Scene = motions.get(kind.slice(3))?.Component
          if (kind.startsWith('fx:') && Scene)
            return (
              <Scene label={title} low style={{ display: 'block', width: '100%', height: 220 }} />
            )
          const Demo = examples['../../site/examples/' + kind + '.tsx']
          return Demo ? (
            <>
              <strong>{title}</strong>
              <div className="fs-example">
                <Demo />
              </div>
            </>
          ) : (
            <span role="alert">找不到 {kind}</span>
          )
        }
      }
    }
    const content = Effect ? (
      <Effect low label={title}>
        {render()}
      </Effect>
    ) : (
      render()
    )
    return (
      <section
        key={id}
        data-layer={id}
        data-kind={kind}
        data-selected={id === selected || undefined}
        data-motion={n.motion}
        data-toggle={toggled.has(id) || undefined}
        data-span={n.span}
        data-effect={n.effect || undefined}
        style={{ width: n.width || undefined }}
        onClickCapture={
          select
            ? (e) => {
                const t = (e.target as Element).closest<HTMLElement>('[data-layer]')
                if (t) {
                  e.stopPropagation()
                  e.preventDefault()
                  select(t.dataset.layer!)
                }
              }
            : undefined
        }
      >
        {(transition && kind !== 'Dialog') || toggled.has(id) ? (
          <Transition
            open={!hidden.includes(id)}
            effect={transition || (n.motion === 'none' ? 'none' : 'particles')}
            key={transition}
          >
            {content}
          </Transition>
        ) : (
          content
        )}
      </section>
    )
  }
  return (
    <Theme
      className="fs-paper"
      style={
        {
          ...(look?.accent
            ? { '--vc-accent': vars['--vc-accent'], '--vc-on-accent': vars['--vc-on-accent'] }
            : {}),
          ...(look?.radius !== undefined ? { '--vc-radius': vars['--vc-radius'] } : {}),
          ...(look?.gap !== undefined
            ? { '--vc-gap': vars['--vc-gap'], '--fs-space': vars['--vc-gap'] }
            : {}),
        } as CSSProperties
      }
      theme={page.look?.theme === 'studio' ? undefined : page.look?.theme}
      data-studio={!page.look || page.look.theme === 'studio' || undefined}
      mode={page.look?.mode}
      density={page.look?.density}
      data-editing={!!select || undefined}
    >
      {Background && (
        <div aria-hidden="true" className="fs-backdrop">
          <Background low style={{ width: '100%', height: '100%', display: 'block' }} />
        </div>
      )}
      {page.children.map(draw)}
      {message && <p role="status">{message}</p>}
    </Theme>
  )
}
