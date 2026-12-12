import { AgentStart } from './AgentStart'
import { entryHref, withContext } from './detailLinks'
import { CopyButton } from './DetailCode'
import { toStudio } from './studio/transfer'
import { PageBuilder } from '@foldlight/ui/react'
import { starterPage, type PageSpec } from '@foldlight/ui/studio'
import { LiveLab } from './LiveLab'
import { Lab } from './Lab'
import { link, liveExamples, isMotion } from './routes'
import { SiteHeader, Trail, type Appearance } from './SiteHeader'
import { LicenseFooter } from './LicenseFooter'
import { useState, useRef, useEffect, useLayoutEffect, type ReactNode } from 'react'
import {
  Search,
  Layers,
  Star,
  Box,
  PanelsTopLeft,
  TextCursorInput,
  CircleCheck,
  LayoutGrid,
  Database,
  ChartColumn,
  Building,
  Play,
  Pause,
  Sparkles,
  Orbit,
  List,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  RotateCcw,
  Monitor,
  Smartphone,
  X,
  ExternalLink,
  Code2,
  type LucideIcon,
} from 'lucide-react'
import { Theme, Input, Select, RangeField, Switch } from '../dist/react.js'
import { themes } from '../dist/index.js'
import { motions, attributes, snippet, type MotionProps } from './motions'
import { sections, type Entry } from './entries'
import meta from '../package.json'
import { usePlayground } from './playground'
import SelectExample from './examples/Select'
import api from './props.json'
import './gallery.css'
const uiPackage = 'https://chentaoyu.github.io/foldlight-ui/foldlight-ui-' + meta.version + '.tgz'
const icons: Record<string, LucideIcon> = {
  all: Layers,
  favorites: Star,
  base: Box,
  form: TextCursorInput,
  feedback: CircleCheck,
  navigation: LayoutGrid,
  data: Database,
  charts: ChartColumn,
  enterprise: Building,
  lab: Sparkles,
  motion: Play,
  effects: Sparkles,
  particles: Orbit,
  templates: PanelsTopLeft,
}
const groups = [
  ['all', 'favorites'],
  ['base', 'form', 'feedback', 'navigation', 'data', 'charts', 'enterprise'],
  ['lab', 'motion', 'effects', 'particles'],
]
const routes = ['all', 'components', 'templates', 'lab', 'motion', 'effects', 'particles']
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)')
const storage = 'foldlight.saved.v1'
function loadSaved(): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(storage) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}
function control(label: string, Icon: LucideIcon, action: () => void, active?: boolean) {
  return (
    <button
      className="gl-icon"
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onClick={action}
    >
      <Icon size={18} />
    </button>
  )
}
export function useVisible() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, set] = useState(false)
  useEffect(() => {
    const o = new IntersectionObserver(([e]) => set(e.isIntersecting), { rootMargin: '100px' })
    o.observe(ref.current!)
    return () => o.disconnect()
  }, [])
  return { ref, visible }
}
export function Movie({
  id,
  run,
  dark,
  theme = '11',
  thumb,
  low,
  ...options
}: MotionProps & { id: string; run?: boolean; dark: boolean; thumb?: boolean }) {
  const { Component } = motions.get(id)!
  return (
    <Component
      {...options}
      className="gl-film"
      running={run}
      theme={theme}
      mode={dark ? 'dark' : 'light'}
      low={thumb || low}
    />
  )
}
export function Thumbnail({ item, run, dark }: { item: Entry; run: boolean; dark: boolean }) {
  const { ref, visible } = useVisible()
  const Demo = item.Demo
  const big =
    item.kind === 'templates' ||
    [
      'PageBuilder',
      'AppShell',
      'PageCanvas',
      'DataGrid',
      'SmartTable',
      'WorkflowCanvas',
      'PdfViewer',
      'FileManager',
      'PermissionMatrix',
    ].includes(item.id)
  const width = big
    ? 1040
    : item.id === 'Overview'
      ? 630
      : ['Area', 'Views'].includes(item.id)
        ? 400
        : 470
  const node = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!visible || !Demo) return
    const el = node.current!,
      stage = ref.current!
    const size = () => {
      el.style.transform =
        'scale(' +
        Math.min(
          stage.clientWidth / width,
          big ? Infinity : stage.clientHeight / Math.max(1, el.offsetHeight),
        ) +
        ')'
    }
    const o = new ResizeObserver(size)
    o.observe(stage)
    o.observe(el)
    size()
    return () => o.disconnect()
  }, [visible, Demo, width, big])
  return (
    <div className="gl-thumb" ref={ref} aria-hidden="true" inert data-id={item.id}>
      {visible &&
        (Demo ? (
          <div ref={node} className={'gl-scale' + (big ? ' gl-big' : '')} style={{ width }}>
            <Theme
              theme="11"
              mode={dark ? 'dark' : 'light'}
              className={'gl-mini' + (big ? ' starter' : '')}
            >
              <Demo />
            </Theme>
          </div>
        ) : (
          <Movie id={item.id} run={run} dark={dark} thumb />
        ))}
      {!Demo && <span className="gl-play">{run ? <Play size={14} /> : <Pause size={14} />}</span>}
    </div>
  )
}
function Tiles({
  items,
  section,
  run,
  dark,
  star,
  save,
}: {
  items: Entry[]
  section: string
  run: boolean
  dark: boolean
  star: (item: Entry) => ReactNode
  save: () => void
}) {
  return (
    <div className="gl-grid">
      {items.map((item) => (
        <article key={item.id} className="gl-tile">
          <Thumbnail item={item} run={run} dark={dark} />
          <div className="gl-caption">
            <a href={link(section, item.id)} onClick={save}>
              <strong>{item.title}</strong>
              <span>{item.subtitle}</span>
            </a>
            {star(item)}
          </div>
        </article>
      ))}
    </div>
  )
}
type PreviewLook = { theme: string; compact: boolean }
type DetailProps = {
  templateLook?: [PreviewLook, (next: PreviewLook) => void]
  item: Entry
  others: Entry[]
  run: boolean
  setRun: (v: boolean) => void
  section: string
  star: ReactNode
  dark: boolean
  all: Entry[]
}

function DetailNav({ item, others, all, section, star }: DetailProps) {
  const legacy = location.hash.startsWith('#gallery/')
  const template = item.kind === 'templates'
  const label = legacy ? sections[section] : template ? '页面模板' : '组件'
  const back = legacy ? link(section) : withContext(template ? '#studio' : '#components')
  const filtered = others.includes(item)
  const list = filtered
    ? others
    : all.filter((e) => e.section === item.section && (legacy || e.note !== '组合用法'))
  const index = list.indexOf(item)
  const sibling = (offset: number) => {
    const next = list[(index + offset + list.length) % list.length] ?? item
    if (legacy) return link(section, next.id)
    return filtered ? withContext(entryHref(next)) : entryHref(next)
  }
  const prev = sibling(-1)
  const next = sibling(1)
  useEffect(() => {
    function move(e: KeyboardEvent) {
      if (
        e.defaultPrevented ||
        e.isComposing ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        e.shiftKey ||
        !['ArrowLeft', 'ArrowRight'].includes(e.key) ||
        !(e.target instanceof HTMLElement) ||
        !e.target.matches('body, #display, .gl-intro h1, .detail-nav *')
      )
        return
      e.preventDefault()
      location.hash = e.key === 'ArrowLeft' ? prev : next
    }
    if (list.length < 2) return
    window.addEventListener('keydown', move)
    return () => window.removeEventListener('keydown', move)
  }, [prev, next, list.length])
  return (
    <div className="gl-line gl-intro">
      <h1>{item.title}</h1>
      <div className="gl-row detail-nav">
        <a className="gl-back" href={back} aria-label={'返回' + label} title={'返回' + label}>
          <ArrowLeft size={16} />
          <span>返回{label}</span>
        </a>
        {star}
        <small>
          {index + 1} / {list.length}
        </small>
        {list.length > 1 && (
          <>
            <a className="gl-icon" aria-label="上一个示例" href={prev}>
              <ChevronLeft />
            </a>
            <a className="gl-icon" aria-label="下一个示例" href={next}>
              <ChevronRight />
            </a>
          </>
        )}
      </div>
    </div>
  )
}

export function Detail(props: DetailProps) {
  return <ExamplePanel key={props.item.id} item={props.item} dark={props.dark} navigation={props} />
}

// Scenes embed the same interactive tools and source without a second page heading or pager.
export function ExamplePanel({
  item,
  dark,
  navigation,
}: {
  item: Entry
  dark: boolean
  navigation?: DetailProps
}) {
  const { run = false, setRun = () => {}, all = [] } = navigation ?? {}
  const live = liveExamples.includes(item.id)
  const localLook = useState({ theme: '11', compact: false })
  const [{ theme, compact }, setLook] = navigation?.templateLook ?? localLook
  const [mobile, narrow] = useState(false)
  const [speed, rate] = useState(1),
    [low, thin] = useState(false),
    [before, compare] = useState(false),
    [reset, bump] = useState(0)
  const [progress, seek] = useState<number>()
  const { id, Demo } = item
  const board = useRef<PageSpec | undefined>(undefined)
  const tune = usePlayground(id)
  const related = all.filter(
    (e) =>
      e.id !== id &&
      (item.kind === 'components' && Object.hasOwn(api, id)
        ? new RegExp('<' + id + '[ />\\n]').test(e.source)
        : e.kind === item.kind && e.group === item.group),
  )
  const motion = motions.get(id)
  const [direction, reverse] = useState<'normal' | 'reverse'>('normal')
  const [color, tint] = useState('')
  const [density, amount] = useState(100)
  const [trigger, fire] = useState<MotionProps['trigger']>('auto')
  const options: MotionProps = {
    theme: themes[theme].slug,
    mode: dark ? 'dark' : 'light',
    speed,
    low,
    before: id.startsWith('C') ? before : undefined,
    color: color || undefined,
    direction,
    density: motion?.pkg === 'particles' ? density : undefined,
    trigger,
  }
  const props = Object.hasOwn(api, id)
    ? (api as Record<string, string[][]>)[id]
    : motion
      ? attributes(id)
      : undefined
  const tabs: Record<string, string> = {
    预览: '',
    动效应用: 'live',
    代码: 'code',
    '属性 API': 'api',
  }
  const [path, query] = location.hash.split('?')
  const legacy = path.startsWith('#gallery/')
  const sub = legacy ? path.split('/')[3] : new URLSearchParams(query).get('view')
  const mode =
    sub === 'code'
      ? '代码'
      : sub === 'api' && props
        ? '属性 API'
        : sub === 'live' && live
          ? '动效应用'
          : '预览'
  const code = Demo
    ? id === 'html'
      ? item.source
      : "'use client'\nimport '@foldlight/ui/style.css'\n" +
        (tune?.source(item.source) ?? item.source)
    : snippet(id, {
        ...options,
        ...(!run && trigger === 'auto'
          ? { running: false, progress: Number((progress ?? 0).toFixed(3)) }
          : {}),
      })
  const look = {
    theme: themes[theme].slug,
    mode: dark ? 'dark' : 'light',
    density: compact ? 'compact' : 'regular',
  } as const
  const kind = motion ? 'fx:' + id : item.note === '组合用法' ? 'recipe:' + id : id
  const command =
    'npx @foldlight/cli create my-app --template ' +
    id +
    ' --theme ' +
    look.theme +
    (dark ? ' --dark' : '') +
    (compact ? ' --compact' : '')
  const importCode = 'import { ' + id + " } from '@foldlight/ui/react'"
  return (
    <div className="gl-detail" data-entry={id}>
      {navigation ? <DetailNav {...navigation} /> : <h2>{item.title}</h2>}
      <p>
        {motion ? motion.name + ' · ' + id : item.subtitle}　·　{item.note}
        {item.kind === 'templates' &&
          (id === 'html'
            ? ' · 可复制静态 HTML，在画布中以整页组合展示。'
            : id === 'builder'
              ? ' · 在预览中编辑区块后可带入画布。'
              : ' · 可复制 React 源码，在画布中以整页组合展示。')}
      </p>
      <div className="gl-tabs" role="group" aria-label={item.title + '示例面板'}>
        {['预览', ...(live ? ['动效应用'] : []), '代码', ...(props ? ['属性 API'] : [])].map(
          (x) => (
            <button
              key={x}
              aria-pressed={x === mode}
              onClick={() => {
                location.hash =
                  legacy && navigation
                    ? link(navigation.section, id) + (tabs[x] ? '/' + tabs[x] : '')
                    : withContext(path, tabs[x])
              }}
            >
              {!navigation && x === '代码' ? '查看组合代码' : x}
            </button>
          ),
        )}
      </div>
      {mode === '动效应用' ? <LiveLab id={id} dark={dark} /> : null}
      {(mode === '预览' || id === 'builder' || !navigation) && (
        <div hidden={mode !== '预览'}>
          <div className="gl-send-row">
            <button
              className="gl-send"
              onClick={() =>
                toStudio(
                  item.kind === 'templates'
                    ? id === 'builder'
                      ? { action: 'legacy', page: board.current ?? { ...starterPage, ...look } }
                      : { action: 'page', kind: 'template:' + id, look }
                    : { action: 'insert', kind },
                )
              }
            >
              <Layers size={15} />
              {item.kind === 'templates' ? '在 Studio 新建页面' : '添加到 Studio'}
            </button>
            {motion && (
              <button onClick={() => toStudio({ action: 'effect', kind })}>应用到选中图层</button>
            )}
            {motion && (
              <button onClick={() => toStudio({ action: 'background', kind })}>设为页面背景</button>
            )}
            {!motion && (
              <button onClick={() => toStudio({ action: 'theme', look })}>应用主题到当前页</button>
            )}
          </div>
          <div className="gl-toolbar" data-demo={!!Demo}>
            {Demo ? (
              <>
                <div className="gl-pill">
                  {control('桌面宽度', Monitor, () => narrow(false), !mobile)}
                  {control('手机宽度', Smartphone, () => narrow(true), mobile)}
                </div>
                <Theme className="gl-controls" theme="11" mode={dark ? 'dark' : 'light'}>
                  <Select
                    label="主题"
                    value={theme}
                    onChange={(e) => setLook({ theme: e.target.value, compact })}
                  >
                    {Object.entries(themes).map(([k, t]) => (
                      <option key={k} value={k}>
                        {t.name}
                      </option>
                    ))}
                  </Select>
                  <div className="gl-adjust">
                    {tune?.controls}
                    <Switch
                      label="紧凑"
                      checked={compact}
                      onChange={() => setLook({ theme, compact: !compact })}
                    />
                  </div>
                </Theme>
              </>
            ) : (
              <>
                {control(run ? '暂停' : '播放', run ? Pause : Play, () => {
                  fire('auto')
                  setRun(!run)
                })}
                <Theme className="gl-controls" theme="11" mode={dark ? 'dark' : 'light'}>
                  <Select
                    label="主题"
                    value={theme}
                    onChange={(e) => setLook({ theme: e.target.value, compact })}
                  >
                    {Object.entries(themes).map(([k, t]) => (
                      <option key={k} value={k}>
                        {t.name}
                      </option>
                    ))}
                  </Select>
                  <RangeField
                    label="进度"
                    unit="%"
                    value={Math.round((progress ?? 0.3) * 100)}
                    onChange={(p) => {
                      setRun(false)
                      fire('auto')
                      seek(p / 100)
                    }}
                  />
                  <Select
                    label="速度"
                    value={String(speed)}
                    onChange={(e) => rate(Number(e.target.value))}
                  >
                    {[0.25, 0.5, 1, 1.5, 2].map((v) => (
                      <option value={v} key={v}>
                        {v}×
                      </option>
                    ))}
                  </Select>
                  {id.startsWith('C') ? (
                    <Switch label="基础版对照" checked={before} onChange={() => compare(!before)} />
                  ) : (
                    !id.startsWith('A') && (
                      <Switch label="轻量绘制" checked={low} onChange={() => thin(!low)} />
                    )
                  )}
                </Theme>
              </>
            )}
            {control(Demo ? '重置示例' : '重新播放', RotateCcw, () => {
              board.current = undefined
              tune?.reset()
              bump(reset + 1)
              if (!Demo) {
                fire('auto')
                seek(direction === 'reverse' ? 1 : 0)
                setRun(true)
              }
            })}
          </div>
          {motion && (
            <Theme theme="11" mode={dark ? 'dark' : 'light'} className="lab-settings">
              <div className="lab-palette" role="group" aria-label="动效主色">
                {['', '#00866c', '#5371ef', '#b346b6', '#e77231'].map((v, i) => (
                  <button
                    key={v}
                    aria-label={['主题色', '青绿', '靛蓝', '兰紫', '橙色'][i]}
                    aria-pressed={color === v}
                    onClick={() => tint(v)}
                    style={{ background: v || 'var(--vc-accent)' }}
                  >
                    {color === v ? '✓' : ''}
                  </button>
                ))}
              </div>
              <Select
                label="触发"
                value={trigger}
                onChange={(e) => {
                  fire(e.target.value as MotionProps['trigger'])
                  setRun(e.target.value === 'auto')
                }}
              >
                <option value="auto">自动</option>
                <option value="hover">悬停</option>
                <option value="click">点击</option>
              </Select>
              <Switch
                label="反向"
                checked={direction === 'reverse'}
                onChange={() => reverse(direction === 'normal' ? 'reverse' : 'normal')}
              />
              {motion.pkg === 'particles' && (
                <RangeField
                  label="粒子密度"
                  min={10}
                  max={150}
                  step={10}
                  unit="%"
                  value={density}
                  onChange={amount}
                />
              )}
            </Theme>
          )}
          <div className={'gl-preview' + (mobile ? ' gl-mobile' : '')} key={reset}>
            {Demo ? (
              <Theme
                theme={theme}
                mode={dark ? 'dark' : 'light'}
                density={compact ? 'compact' : 'regular'}
                data-preview-route={item.kind === 'templates' ? id : 'controls'}
                className={'starter ' + (item.kind === 'templates' ? '' : 'gl-sample')}
              >
                {id === 'builder' ? (
                  <PageBuilder draftKey="preview" onChange={(p) => (board.current = p)} />
                ) : tune?.selectProps ? (
                  <SelectExample {...tune.selectProps} />
                ) : (
                  (tune?.current ?? <Demo />)
                )}
              </Theme>
            ) : (
              <Movie
                id={id}
                {...options}
                dark={dark}
                run={trigger === 'auto' ? run : undefined}
                progress={trigger === 'auto' ? progress : undefined}
                onProgress={seek}
              />
            )}
          </div>
          {!Demo && (
            <small className="gl-note">
              {motion?.name} ·{' '}
              {trigger === 'auto'
                ? '拖动进度条定格画面。'
                : trigger === 'hover'
                  ? '移入画面或聚焦开始播放。'
                  : '点击画面从头播放。'}
              {id.startsWith('C') ? '交互研究来自 Continuity Craft · MIT。' : ''}
            </small>
          )}
        </div>
      )}
      {mode === '代码' ? (
        <>
          <div className="gl-line gl-copy">
            <span>
              <Code2 size={16} /> {id === 'html' ? 'HTML' : 'React · TSX'}
            </span>
            <CopyButton text={code} label="复制代码" />
          </div>
          <pre tabIndex={0}>
            <code>{code}</code>
          </pre>
          {item.kind === 'templates' ? (
            <div className="gl-install">
              <code>{command}</code>
              <CopyButton key={command} text={command} label="复制命令" />
            </div>
          ) : (
            Demo && (
              <p>
                请在外层使用 Theme，当前主题为 {themes[theme].slug}。旧版脚手架项目请先安装
                @foldlight/ui。
              </p>
            )
          )}
          {id !== 'html' && (
            <div className="gl-install">
              <a className="gl-back" href={uiPackage}>
                下载 @foldlight/ui v{meta.version} <ExternalLink size={14} />
              </a>
              <CopyButton text={'npm install ' + uiPackage} label="复制安装命令" />
            </div>
          )}
        </>
      ) : mode === '属性 API' ? (
        <table>
          <caption>常用属性 · {id}</caption>
          <thead>
            <tr>
              <th>名称</th>
              <th>类型</th>
              <th>要求</th>
            </tr>
          </thead>
          <tbody>
            {props?.map(([name, type, required]) => (
              <tr key={name}>
                <td>{name}</td>
                <td>
                  <code>{type}</code>
                </td>
                <td>{required}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : null}
      {item.kind === 'components' && props && (
        <div className="gl-install">
          <code>{importCode}</code>
          <CopyButton text={importCode} label="复制导入" />
        </div>
      )}
      {related.length > 0 && (
        <>
          <h2>
            相关示例 <small>{related.length}</small>
          </h2>
          <div className="gl-related">
            {related.map((r) => (
              <a key={r.id} href={entryHref(r)}>
                {r.title}
                {r.note === '组合用法' ? ' · 场景' : r.kind === 'templates' ? ' · 页面模板' : ''}
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export function Gallery({
  items,
  hash,
  dark,
  toggle,
}: Appearance & { items: Entry[]; hash: string }) {
  const home = !hash || hash === '#home'
  const [, path, id] = hash.split('/')
  const section = Object.hasOwn(sections, path) ? path : 'all'
  const selected = items.find((x) => x.id === id)
  const active = isMotion(section)
    ? 'lab'
    : section === 'templates'
      ? 'templates'
      : section === 'components' || groups[1].includes(section)
        ? 'components'
        : 'gallery'
  const parent = active === 'gallery' ? 'all' : active
  const steps: [string, string?][] = [
    [sections[parent], parent === 'all' ? '#gallery' : link(parent)],
  ]
  if (section !== parent) steps.push([sections[section], link(section)])
  if (selected) steps.push([selected.title])
  const [q, search] = useState(''),
    [group, filter] = useState(''),
    [list, layout] = useState(false),
    [drawer, open] = useState(false)
  const [run, setRun] = useState(() => !reduce().matches),
    [saved, save] = useState(loadSaved)
  const input = useRef<HTMLInputElement>(null),
    scroll = useRef(0),
    was = useRef('')
  const match = (s: string, x: Entry) =>
    s === 'all' ||
    (s === 'lab' && motions.has(x.id)) ||
    s === x.kind ||
    s === x.section ||
    (s === 'favorites' && saved.includes(x.id))
  const base = items.filter((e) => match(section, e))
  const facets = [...new Set(base.map((x) => x.group))]
  const visible = base.filter(
    (e) =>
      (!group || e.group === group) &&
      [e.title, e.id, e.subtitle, e.group, e.note, sections[e.section], motions.get(e.id)?.name]
        .join(' ')
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  )
  useLayoutEffect(() => {
    const same = was.current === section
    if (!same || home) {
      filter('')
      search('')
    }
    was.current = section
    open(false)
    window.scrollTo(0, !id && same && !home ? scroll.current : 0)
    if (!id || !same) scroll.current = 0
    if (home) document.title = 'Foldlight UI · 折光'
  }, [hash])
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        open(false)
        if (document.activeElement === input.current) search('')
      }
      if (
        (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) ||
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')
      ) {
        if ((e.target as HTMLElement).isContentEditable) return
        e.preventDefault()
        if (matchMedia('(max-width:900px)').matches) open(true)
        requestAnimationFrame(() => input.current?.focus())
      }
    }
    const monitor = reduce(),
      changed = () => setRun(!monitor.matches)
    monitor.addEventListener('change', changed)
    window.addEventListener('keydown', keys)
    return () => {
      monitor.removeEventListener('change', changed)
      window.removeEventListener('keydown', keys)
    }
  }, [])
  function star(item: Entry) {
    const has = saved.includes(item.id)
    return control(
      (has ? '取消收藏' : '收藏') + item.title,
      Star,
      () => {
        const value = has ? saved.filter((s) => s !== item.id) : [...saved, item.id]
        save(value)
        try {
          localStorage.setItem(storage, JSON.stringify(value))
        } catch {}
      },
      has,
    )
  }
  function clear() {
    search('')
    filter('')
    open(false)
    if (!id) window.scrollTo(0, 0)
  }
  return (
    <div className="gallery" data-dark={dark} data-list={list} data-paused={!run}>
      <SiteHeader
        active={home ? 'home' : active}
        dark={dark}
        toggle={toggle}
        drawer={drawer}
        open={open}
        clear={clear}
      />
      <aside className="gl-rail" id="site-rail" data-open={drawer}>
        <Theme className="gl-search" theme="11" mode={dark ? 'dark' : 'light'}>
          <Search size={17} />
          <Input
            label={null}
            aria-label="搜索示例"
            placeholder="搜索示例、组件或效果"
            ref={input}
            value={q}
            onChange={(e) => {
              search(e.target.value)
              filter('')
              if (selected) {
                scroll.current = 0
                location.hash = link(section)
              }
              window.scrollTo(0, 0)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
                open(false)
                if (visible.length === 1) location.hash = link(section, visible[0].id)
              }
            }}
          />
          {q ? control('清空搜索', X, () => search('')) : <kbd>⌘ K</kbd>}
        </Theme>
        {q && (
          <button className="gl-results" onClick={() => open(false)}>
            查看 {visible.length} 个结果
          </button>
        )}
        {groups.map((g, i) => (
          <div className="gl-group" key={i}>
            {i > 0 && <h2>{i === 1 ? '设计组件' : '动态创意'}</h2>}
            {g.map((s) => {
              const Icon = icons[s]
              return (
                <a
                  key={s}
                  href={link(s)}
                  aria-current={section === s ? 'page' : undefined}
                  onClick={clear}
                >
                  <Icon size={18} />
                  {sections[s]}
                  <small>{items.filter((x) => match(s, x)).length}</small>
                </a>
              )
            })}
          </div>
        ))}
        <LicenseFooter />
      </aside>
      <main className="gl-main" id="display" tabIndex={-1} inert={drawer || undefined}>
        {home && !q ? (
          <>
            <section className="fl-welcome">
              <div>
                <small>FOLDLIGHT UI　 /　 3.0</small>
                <h2>
                  从一个组件，
                  <br />
                  到一整套应用。
                </h2>
                <p>挑选示例，带进 Studio。和你的 Agent 在同一张画布上编辑，导出 React 工程。</p>
                <div>
                  <a href="#studio">打开 Studio　↗</a>
                  <a href="#scenes">体验项目 →</a>
                </div>
              </div>
              <a
                className="fl-feature"
                href="#gallery/particles/sphere/live"
                aria-label="体验可交互的实体关系球"
              >
                <Movie id="sphere" run={run} dark={true} />
                <span>点云球体　/　查看数据应用 ↗</span>
              </a>
            </section>
            <AgentStart />
          </>
        ) : (
          <Trail steps={steps} />
        )}
        {selected ? (
          <Detail
            key={selected.id}
            item={selected}
            section={section}
            others={visible}
            run={run}
            setRun={setRun}
            star={star(selected)}
            dark={dark}
            all={items}
          />
        ) : (
          <>
            <div className="gl-line gl-intro">
              <h1>{section === 'all' ? '示例库' : sections[section]}</h1>
              <div className="gl-actions">
                <div className="gl-pill">
                  {control('网格视图', LayoutGrid, () => layout(false), !list)}
                  {control('列表视图', List, () => layout(true), list)}
                </div>
                <div className="gl-pill">
                  {control('播放动效', Play, () => setRun(true), run)}
                  {control('暂停动效', Pause, () => setRun(false), !run)}
                </div>
              </div>
            </div>
            <p>
              {section === 'lab' && !q
                ? '按名称搜索或选择分类，打开画面即可调参、查看属性和复制 React 代码。'
                : q
                  ? '“' + q + '” 的搜索结果'
                  : section === 'all'
                    ? '浏览组件、页面模板和创意动效，打开示例即可交互、调参和复制代码。'
                    : section === 'components' || section === 'templates'
                      ? null
                      : section === 'favorites'
                        ? '收藏保存在当前浏览器中。'
                        : '打开示例查看用法，使用左右箭头切换当前分类中的示例。'}{' '}
              <span>共 {visible.length} 项</span>
              {(section === 'templates' || section === 'components') && (
                <a className="gl-work" href={section === 'templates' ? '#dashboard' : '#controls'}>
                  打开{sections[section]}工作台 ↗
                </a>
              )}
            </p>
            <nav className="gl-tabs gl-sections" aria-label="示例类型">
              {(active === 'components'
                ? ['components', ...groups[1]]
                : active === 'lab'
                  ? groups[2]
                  : active === 'templates'
                    ? ['templates', 'favorites']
                    : routes
              ).map((s) => (
                <a
                  href={link(s)}
                  key={s}
                  onClick={clear}
                  aria-current={section === s ? 'page' : undefined}
                >
                  {s === 'all'
                    ? '全部'
                    : s === active && ['lab', 'components', 'templates'].includes(s)
                      ? '全部' + (s === 'lab' ? '动效' : sections[s])
                      : sections[s]}
                </a>
              ))}
            </nav>
            {section === 'lab' && !group && !q && <LiveLab dark={dark} />}
            {section === 'lab' && !group && !q && <Lab dark={dark} run={run} />}
            {section !== 'all' && facets.length > 1 && (
              <div className="gl-related gl-facets">
                {['', ...facets].map((g) => (
                  <button key={g} aria-pressed={group === g} onClick={() => filter(g)}>
                    {g || '全部'}
                  </button>
                ))}
              </div>
            )}
            {visible.length ? (
              <Tiles
                dark={dark}
                section={section}
                items={visible}
                run={run}
                star={star}
                save={() => {
                  scroll.current = scrollY
                }}
              />
            ) : (
              <div className="gl-empty">
                <h2>{section === 'favorites' && !q ? '点击星标收藏示例' : '没有找到匹配的示例'}</h2>
                <a className="gl-back" href={link('all')} onClick={clear}>
                  查看全部示例
                </a>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
