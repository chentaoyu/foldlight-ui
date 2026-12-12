import { toStudio } from './studio/transfer'
import { projectMotionIds } from './Lab'
import { motions } from './motions'
import usage from '../projects/motions.json'
import { useState, type ComponentType } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  ChartCandlestick,
  Download,
  LayoutGrid,
  Layers,
  ListChecks,
  Store,
  Users,
  Wallet,
} from 'lucide-react'
import { Theme, SearchField } from '../dist/react.js'
import * as ui from '../dist/react.js'
import { LicenseFooter } from './LicenseFooter'
import type { Entry } from './entries'
import catalog from '../projects/catalog.json'
import coverage from '../projects/coverage.json'
import './projects.css'

const apps = import.meta.glob<ComponentType<{ dark?: boolean }>>(
  ['../projects/*.tsx', '!../projects/frame.tsx'],
  { eager: true, import: 'default' },
)
const shots = import.meta.glob<string>('./shots/*.jpg', {
  eager: true,
  import: 'default',
  query: '?inline',
})
const components: Record<string, Record<string, string[]>> = coverage
const uiNames = Object.keys(ui).sort()
const reference = (key: string) =>
  motions.has(key) ? '#gallery/lab/' + key : '#gallery/components/' + key
const names = [...uiNames, ...motions.keys()]
const projects = catalog.map((p, i) => ({
  ...p,
  Icon: [Store, ChartCandlestick, Wallet, BookOpen, Users, Layers][i],
  App: apps['../projects/' + p.id + '.tsx'],
  steps: [
    ...Object.entries(components[p.id]),
    ...Object.entries(usage[p.id as keyof typeof usage]).map(([path, ids]): [string, string[]] => [
      '动效 · ' + path,
      ids,
    ]),
  ],
  keys: [
    ...Object.values(components[p.id]).flat(),
    ...Object.values(usage[p.id as keyof typeof usage]).flat(),
  ],
}))
const summary =
  uiNames.filter((k) => projects.some((p) => p.keys.includes(k))).length +
  ' UI · ' +
  projectMotionIds.size +
  ' 动效'
const link = (id: string) => '#scenes/' + id

export function ProjectsRail({ route }: { route: string }) {
  return (
    <>
      <nav className="gl-group" aria-label="项目目录">
        <h2>项目实战</h2>
        <a href="#scenes" aria-current={!route ? 'page' : undefined}>
          <LayoutGrid size={17} />
          全部项目<small>{projects.length}</small>
        </a>
        {projects.map(({ id, category, Icon, keys }) => (
          <a key={id} href={link(id)} aria-current={route === id ? 'page' : undefined}>
            <Icon size={17} />
            {category}
            <small>{keys.length}</small>
          </a>
        ))}
      </nav>
      <nav className="gl-group" aria-label="项目参考">
        <h2>参考资料</h2>
        <a href={link('coverage')} aria-current={route === 'coverage' ? 'page' : undefined}>
          <ListChecks size={17} />
          组件覆盖
        </a>
        <a href={link('guide')}>
          <BookOpen size={17} />
          场景与视觉指南
        </a>
      </nav>
      <LicenseFooter />
    </>
  )
}
export function Projects({ route, items, dark }: { route: string; items: Entry[]; dark: boolean }) {
  const [search, filter] = useState('')
  const project = projects.find((p) => p.id === route)
  const matrix = route === 'coverage'
  const titles = new Map(
    items.filter((x) => x.kind === 'components' || motions.has(x.id)).map((x) => [x.id, x.title]),
  )
  const matches = names.filter((k) =>
    (k + ' ' + titles.get(k) + ' ' + (motions.get(k)?.name ?? ''))
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  )
  return (
    <>
      <div className="gl-line gl-intro">
        <h1>{project?.name ?? (matrix ? '组件覆盖' : '场景与视觉')}</h1>
        {project || matrix ? (
          <a href="#scenes" className="gl-back">
            ← 全部项目
          </a>
        ) : (
          <a className="gl-back" href={link('coverage')}>
            {summary}
          </a>
        )}
      </div>
      <p>
        {project
          ? project.description
          : matrix
            ? '业务项目按组件首次出现的位置记录。动效实验室单独列出，重复使用只计一次。'
            : '从六个可运行的项目开始，体验完整操作，下载源码。'}
      </p>
      {project ? (
        <>
          <div className="project-bar">
            <details className="project-details">
              <summary>使用的 {project.keys.length} 个组件</summary>
              {project.steps.map(([path, keys]) => (
                <section key={path}>
                  <b>{path}</b>
                  <div className="project-links">
                    {keys.map((k) => (
                      <a key={k} href={reference(k)}>
                        {motions.get(k)?.name ?? k} · {titles.get(k)}
                      </a>
                    ))}
                  </div>
                </section>
              ))}
            </details>
            <button
              className="gl-send"
              onClick={() =>
                toStudio({
                  action: 'page',
                  kind: 'project:' + project.id,
                  look: { theme: 'studio', mode: dark ? 'dark' : 'light', density: 'regular' },
                })
              }
            >
              复制到 Studio
            </button>
            <a
              className="project-download"
              href={'https://chentaoyu.github.io/foldlight-ui/projects/' + project.id + '.zip'}
              download
            >
              <Download size={16} />
              下载源码
            </a>
          </div>
          <div className="project-tip">{project.hint} 数据仅保留到离开项目。</div>
          <div className="project-live">
            <project.App dark={dark} />
          </div>
        </>
      ) : (
        <>
          <nav className="gl-tabs" aria-label="项目视图">
            <a href="#scenes" aria-current={!matrix ? 'page' : undefined}>
              示例项目
            </a>
            <a href={link('coverage')} aria-current={matrix ? 'page' : undefined}>
              组件覆盖
            </a>
            <a href="#gallery/lab">动效实验室</a>
            <a href={link('guide')}>场景指南</a>
          </nav>
          {matrix ? (
            <section aria-label="组件索引">
              <div className="project-filters">
                <Theme className="gl-search" theme="11" mode={dark ? 'dark' : 'light'}>
                  <SearchField
                    label="查找组件"
                    placeholder="例如，表格或 DataGrid"
                    value={search}
                    onChange={filter}
                  />
                </Theme>
                <span role="status">
                  {search
                    ? '匹配 ' + matches.length + ' 个组件'
                    : '六项目 · ' + summary + '　实验室 · ' + motions.size + ' 动效'}
                </span>
              </div>
              <div className="project-index">
                {matches.map((k) => (
                  <article key={k}>
                    <a className="project-key" href={reference(k)}>
                      <b>{titles.get(k)}</b> {motions.get(k)?.name ?? k}
                    </a>
                    <div className="project-links">
                      {motions.has(k) && <a href={reference(k)}>动效实验室 ↗</a>}
                      {projects
                        .filter((p) => p.keys.includes(k))
                        .map((p) => (
                          <a href={link(p.id)} key={p.id}>
                            {p.category} · {p.steps.find(([, keys]) => keys.includes(k))?.[0]} ↗
                          </a>
                        ))}
                    </div>
                  </article>
                ))}
              </div>
              {!matches.length && (
                <button className="gl-back" onClick={() => filter('')}>
                  没有匹配的组件，清空搜索
                </button>
              )}
            </section>
          ) : (
            <div className="gl-grid project-grid">
              {projects.map(({ id, name, category, Icon, keys, description }) => (
                <a href={link(id)} key={id}>
                  <div className="project-shot">
                    <img src={shots['./shots/' + id + '.jpg']} alt="" width={720} height={476} />
                  </div>
                  <div className="project-name">
                    <Icon size={18} />
                    <b>{category}</b>
                    <span>{name}</span>
                    <ArrowUpRight size={17} />
                  </div>
                  <p>{description}</p>
                  <small>{keys.length} 个组件</small>
                </a>
              ))}
            </div>
          )}
        </>
      )}
    </>
  )
}
