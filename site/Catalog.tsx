import { useState, useRef, useLayoutEffect, type ReactNode } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Workflow,
  Layers,
  Check,
  CircleCheck,
  NotebookText,
  SlidersHorizontal,
  X,
  Search,
  Pause,
  Play,
  LayoutGrid,
  List,
} from 'lucide-react'
import { Theme, Button, Textarea, PageCanvas } from '../dist/react.js'
import { planProject, type ProjectPlan } from '../dist/studio.js'
import { toStudio } from './studio/transfer'
import { AgentStart } from './AgentStart'
import { Movie, Thumbnail } from './gallery'
import { CopyButton } from './DetailCode'
import { Lab } from './Lab'
import { LiveLab } from './LiveLab'
import { Projects } from './Projects'
import { cats, primary, roots, url, coverage, lab, type RootName } from './routes'
import { filter, savedKey, type Destination, type Directory } from './directory'
import type { Entry } from './entries'

type Playback = { run: boolean; setRun: (v: boolean) => void }
const photos = import.meta.glob<string>('./shots/*.jpg', {
  eager: true,
  query: '?inline',
  import: 'default',
})
const icons = { components: Box, scenes: Workflow, studio: Layers }
const hints = {
  components: '选一个可复用的控件或动效。',
  scenes: '从用户要完成的任务找交互。',
  studio: '从项目或页面模板开始搭建。',
}
export function Home({ run, setRun }: Playback) {
  return (
    <>
      <section className="ia-hero">
        <div className="ia-copy">
          <span className="ia-eyebrow">
            <i /> FOLDLIGHT　/　设计系统
          </span>
          <h1>
            从组件到场景，
            <br />在 Studio 里搭建。
          </h1>
          <p>找一个控件，试一段交互，或从完整项目开始。</p>
          <a href={location.protocol === 'file:' ? './foldlight-lab.html' : './projects/lab/'}>
            基础组件实验室 <ArrowRight size={17} />
          </a>
          <a href="#components">
            浏览组件 <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="ia-orb">
          <Movie id="sphere" run={run} dark={true} />
          <div>
            <a href="#components/sphere?view=live">点云球体 · 实体关系 ↗</a>
            <button onClick={() => setRun(!run)}>{run ? '暂停' : '播放'}</button>
          </div>
        </div>
      </section>
      <AgentStart />
      <div className="ia-head">
        <h2>选择起点</h2>
        <span>按需浏览，随时进入画布</span>
      </div>
      <div className="ia-grid ia-start">
        {roots.map((id, i) => {
          const Icon = icons[id]
          return (
            <a key={id} href={url(id)} className={'ia-card c' + i}>
              <div className="ia-art" aria-hidden="true">
                {i === 0 ? (
                  <div className="ia-parts">
                    <div>
                      <Check size={16} /> 确认
                    </div>
                    <div>
                      <SlidersHorizontal size={18} />
                    </div>
                    <div>
                      <i />
                    </div>
                    <div>
                      <span />
                    </div>
                    <div>⌘ K</div>
                  </div>
                ) : i === 1 ? (
                  <div className="ia-flow">
                    {['提交', '复核', '完成'].map((x, i) => (
                      <div key={x}>
                        {i === 0 ? (
                          <CircleCheck size={17} />
                        ) : i === 1 ? (
                          <NotebookText size={17} />
                        ) : (
                          <Check size={17} />
                        )}{' '}
                        {x}
                      </div>
                    ))}
                  </div>
                ) : (
                  <img src={photos['./shots/prism.jpg']} alt="棱镜研究项目预览" />
                )}
              </div>
              <div className="ia-pad">
                <h3>
                  <Icon size={20} />
                  {primary[id]}
                  <ArrowUpRight size={18} />
                </h3>
                <p>{hints[id]}</p>
                <small>
                  {
                    [
                      '78 个 UI 组件　·　111 个动效',
                      '48 个任务　·　16 个组合示例',
                      '6 个项目模板　·　59 个页面模板',
                    ][i]
                  }
                </small>
              </div>
            </a>
          )
        })}
      </div>
    </>
  )
}

type PlannerProps = {
  pages: Destination[]
  dark: boolean
  openPlan: (plan: ProjectPlan) => void
}

function Planner({ pages, dark, openPlan }: PlannerProps) {
  const [plan, show] = useState<ProjectPlan>()
  const [error, report] = useState('')
  const page = pages.find((d) => d.entry?.id === plan?.template)
  const Preview = page?.entry?.Demo
  return (
    <details className="ia-panel">
      <summary>用一句话选型</summary>
      <Theme theme="11" mode={dark ? 'dark' : 'light'}>
        <form
          onSubmit={(ev) => {
            ev.preventDefault()
            try {
              show(planProject(String(new FormData(ev.currentTarget).get('intent'))))
              report('')
            } catch (e) {
              show(undefined)
              report((e as Error).message)
            }
          }}
        >
          <Textarea
            label="页面需求"
            rows={2}
            name="intent"
            maxLength={1000}
            placeholder="深色数据中台，或带趋势和排名的看板"
          />
          <Button type="submit">生成预览</Button>
          <span role="status">{error || plan?.components.join(' / ')}</span>
        </form>
      </Theme>
      {plan && page && Preview && (
        <>
          <div className="ia-head">
            <a
              href={page.href}
              onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                openPlan(plan)
              }}
            >
              {page.title} · 查看详情 ↗
            </a>
            <button
              className="ia-go"
              onClick={() =>
                toStudio(
                  plan.page
                    ? { action: 'legacy', page: plan.page }
                    : {
                        action: 'page',
                        kind: 'template:' + plan.template,
                        look: { theme: plan.theme, mode: plan.mode, density: plan.density },
                      },
                )
              }
            >
              添加到 Studio
            </button>
          </div>
          {!plan.page && (
            <div className="gl-install">
              <code>{plan.command}</code>
              <CopyButton key={plan.command} text={plan.command} label="复制命令" />
            </div>
          )}
          <Theme
            key={plan.template}
            theme={plan.theme}
            mode={plan.mode}
            density={plan.density}
            className="starter"
          >
            {plan.page ? <PageCanvas page={plan.page} /> : <Preview />}
          </Theme>
        </>
      )}
    </details>
  )
}

type CatalogProps = Playback & {
  openPlan: PlannerProps['openPlan']
  items: Entry[]
  root: RootName
  cat: string
  q: string
  group: string
  panel: string
  base: Destination[]
  visible: Destination[]
  dark: boolean
  star: (d: Destination) => ReactNode
  list: boolean
  layout: (list: boolean) => void
  update: (href: string) => void
}

export function Catalog({
  openPlan,
  items,
  root,
  cat,
  q,
  group,
  panel,
  base,
  visible,
  dark,
  star,
  run,
  setRun,
  list,
  layout,
  update,
}: CatalogProps) {
  const input = useRef<HTMLInputElement>(null)
  const groups = Array.from(new Set(base.map((d) => d.group)))
  const inLab = panel === 'lab'
  const matrix = panel === 'coverage'
  const title = inLab ? '动效实验室' : cat ? cats[root][cat] : primary[root]
  const search = (value: string) => update(url(root, cat, value, group, panel))
  const suffix = url(root, cat, q, group, panel).slice(root.length + 1)
  return (
    <>
      <div className="ia-head">
        <div>
          <h1>
            {title} <sup aria-live="polite">{visible.length}</sup>
          </h1>
          <p>
            {root === 'studio'
              ? '先预览模板，选择「添加到 Studio」后再编辑。'
              : root === 'scenes'
                ? '按任务查看操作步骤、组合示例与验收条件。'
                : '查看控件或动效，试用参数并复制代码。'}
          </p>
        </div>
        <div className="ia-tools">
          <div className="ia-search">
            <Search size={17} />
            <input
              ref={input}
              aria-label="在当前分类搜索"
              placeholder="在当前分类搜索"
              value={q}
              onChange={(ev) => search(ev.target.value)}
              onKeyDown={(ev) => {
                if (ev.nativeEvent.isComposing) return
                if (ev.key === 'Escape') search('')
                if (ev.key === 'Enter' && visible.length === 1)
                  location.hash = visible[0].href + suffix
              }}
            />
            {q && (
              <button
                aria-label="清空搜索"
                onClick={() => {
                  search('')
                  input.current?.focus()
                }}
              >
                <X size={15} />
              </button>
            )}
          </div>
          <div className="gl-pill">
            <button
              className="gl-icon"
              aria-label="网格视图"
              aria-pressed={!list}
              onClick={() => layout(false)}
            >
              <LayoutGrid />
            </button>
            <button
              className="gl-icon"
              aria-label="列表视图"
              aria-pressed={list}
              onClick={() => layout(true)}
            >
              <List />
            </button>
          </div>
          {root === 'components' && (
            <button
              className="gl-icon"
              aria-label={run ? '暂停动效' : '播放动效'}
              onClick={() => setRun(!run)}
            >
              {run ? <Pause /> : <Play />}
            </button>
          )}
        </div>
      </div>
      <div className="ia-filters">
        {root !== 'scenes' && groups.length > 1 && (
          <select
            aria-label={cat === 'pages' ? '模板类别' : '分组筛选'}
            value={group}
            onChange={(ev) => update(url(root, cat, q, ev.target.value, panel))}
          >
            <option value="">全部分组</option>
            {groups.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        )}
        {root === 'components' && (
          <a href={inLab ? '#components' : lab}>{inLab ? '返回全部组件' : '动效实验室'} ↗</a>
        )}
        {cat === 'projects' && (
          <a href={matrix ? url('studio', 'projects') : coverage} aria-expanded={matrix}>
            {matrix ? '收起组件覆盖' : '查看 6 个项目的组件覆盖'}
          </a>
        )}
      </div>
      {matrix && (
        <section className="ia-panel" aria-label="覆盖矩阵">
          <Projects route="coverage" items={items} dark={dark} />
        </section>
      )}
      {cat === 'pages' && <Planner pages={base} dark={dark} openPlan={openPlan} />}
      {inLab && !q && !group && (
        <>
          <LiveLab dark={dark} />
          <Lab dark={dark} run={run} />
        </>
      )}
      {visible.length ? (
        <div className="ia-grid" data-list={list}>
          {visible.map((d) => (
            <article key={d.href} className={'ia-card ' + (d.task ? 'ia-sc' : '')}>
              {!list &&
                (d.project ? (
                  <img
                    className="ia-shot"
                    src={photos['./shots/' + d.project.id + '.jpg']}
                    alt=""
                  />
                ) : d.entry ? (
                  <Thumbnail item={d.entry} dark={dark} run={run} />
                ) : null)}
              <div className="ia-pad">
                {d.task && (
                  <small>
                    {d.group}　·　{d.recipe || d.live ? '局部交互' : '指南'}
                  </small>
                )}
                <h2>
                  <a href={d.href + suffix}>
                    {d.title}
                    <ArrowUpRight size={16} />
                  </a>
                  {star(d)}
                </h2>
                {d.task ? (
                  <>
                    <p>{d.task.guard}</p>
                    {!list && (
                      <div className="ia-steps">
                        {d.task.steps.slice(0, 2).map((step) => (
                          <span key={step}>{step}</span>
                        ))}
                      </div>
                    )}
                  </>
                ) : d.project ? (
                  <p>{d.project.description}</p>
                ) : (
                  <small>
                    {d.entry?.subtitle}　·　{d.group}
                  </small>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="ia-none" role="status">
          当前分类没有匹配项。 <a href={url(root, cat)}>重置筛选</a>
        </div>
      )}
    </>
  )
}

export type SearchState = { saved: boolean; term: string; index: number }
export function Finder({
  directory,
  saved,
  initial,
  close,
  remember,
}: {
  directory: Directory
  saved: string[]
  initial: SearchState
  close: () => void
  remember: (state: SearchState) => void
}) {
  const [term, change] = useState(initial.term)
  const [index, select] = useState(initial.index)
  const ref = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const list = initial.saved
    ? filter(
        directory.all.filter((d) => saved.includes(savedKey(d))),
        term,
      )
    : term.trim()
      ? filter(directory.all, term)
      : [
          '#components/Select',
          '#components/sphere',
          '#scenes/approval',
          '#scenes/alerts',
          '#studio/project-prism',
        ].map((key) => directory.routes.get(key)!)
  const current = Math.min(index, list.length - 1)
  useLayoutEffect(() => {
    const dialog = ref.current!
    if (document.activeElement === document.body || document.activeElement?.id === 'display')
      document
        .querySelector<HTMLButtonElement>(
          initial.saved ? '.ia-actions button[aria-label="我的收藏"]' : '.ia-find',
        )
        ?.focus({ preventScroll: true })
    dialog.showModal()
    input.current?.focus()
    return () => dialog.close()
  }, [])
  useLayoutEffect(() => {
    ref.current?.querySelector('[aria-selected=true]')?.scrollIntoView({ block: 'nearest' })
  }, [current, term])
  const label = initial.saved ? '我的收藏' : '全站搜索'
  return (
    <dialog
      className="ia-finder"
      ref={ref}
      aria-label={label}
      onCancel={close}
      onClick={(ev) => {
        if (ev.target === ref.current) close()
      }}
    >
      <div>
        <div className="ia-search">
          <Search size={20} />
          <input
            ref={input}
            aria-label={initial.saved ? '搜索收藏' : '搜索组件、场景、模板'}
            role="combobox"
            aria-expanded="true"
            aria-controls="ia-results"
            aria-autocomplete="list"
            aria-activedescendant={current >= 0 ? 'ia-result-' + current : undefined}
            placeholder={initial.saved ? '搜索收藏' : '搜索组件、场景、模板'}
            value={term}
            onChange={(ev) => {
              change(ev.target.value)
              select(0)
            }}
            onKeyDown={(ev) => {
              if (ev.nativeEvent.isComposing || !list.length) return
              if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') {
                ev.preventDefault()
                select((current + (ev.key === 'ArrowUp' ? -1 : 1) + list.length) % list.length)
              }
              if (ev.key === 'Enter') {
                ev.preventDefault()
                document.getElementById('ia-result-' + current)?.click()
              }
            }}
          />
          <button onClick={close} aria-label="关闭搜索">
            <X size={18} />
          </button>
        </div>
        <p role="status">
          {initial.saved
            ? '我的收藏 · ' + list.length + ' 项'
            : term.trim()
              ? '匹配 ' + list.length + ' 项'
              : '常用入口'}
        </p>
        <div id="ia-results" role="listbox" aria-label={label}>
          {list.map((d, i) => (
            <a
              key={d.href}
              id={'ia-result-' + i}
              role="option"
              tabIndex={-1}
              aria-selected={i === current}
              href={d.href}
              onClick={(ev) => {
                if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return
                if (location.hash !== d.href) remember({ saved: initial.saved, term, index: i })
                close()
              }}
            >
              <span>
                {d.title}
                {d.recipe && (
                  <small>
                    {' '}
                    · {d.recipe.title} {d.recipe.id}
                  </small>
                )}
              </span>
              <small>
                {primary[d.root]} / {cats[d.root][d.cat]}
              </small>
            </a>
          ))}
        </div>
        {!list.length && (
          <p>
            {initial.saved && !term
              ? '点击星标收藏内容，收藏保存在当前浏览器中。'
              : '没有找到匹配项，请尝试其他关键词。'}
          </p>
        )}
      </div>
    </dialog>
  )
}
