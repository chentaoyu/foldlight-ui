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
const reference = (key: string) => '#components/' + key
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
const projectList = '#studio?cat=projects'
const matrixLink = projectList + '&panel=coverage'
const link = (id: string) => '#studio/project-' + id

export function ProjectsRail({ route }: { route: string }) {
  return (
    <>
      <nav className="gl-group" aria-label="项目目录">
        <h2>项目模板</h2>
        <a href={projectList} aria-current={!route ? 'page' : undefined}>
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
        <a href={matrixLink} aria-current={route === 'coverage' ? 'page' : undefined}>
          <ListChecks size={17} />
          组件覆盖
        </a>
        <a href="#scenes">
          <BookOpen size={17} />
          场景与视觉指南
        </a>
      </nav>
      <LicenseFooter />
    </>
  )
}
function componentTitles(items: Entry[]) {
  return new Map(
    items.filter((x) => x.kind === 'components' || motions.has(x.id)).map((x) => [x.id, x.title]),
  )
}
export function ProjectDetail({
  id,
  dark,
  items = [],
}: {
  id: string
  dark: boolean
  items?: Entry[]
}) {
  const project = projects.find((p) => p.id === id)
  const titles = componentTitles(items)
  return (
    <div className="gl-detail project-detail" key={id}>
      <div className="gl-line gl-intro">
        <h1>{project?.name ?? '找不到项目模板'}</h1>
        <a href={projectList} className="gl-back">
          ← 返回项目模板
        </a>
      </div>
      {project && (
        <>
          <p>{project.description}</p>
          <div className="project-bar">
            <details className="project-details">
              <summary>查看使用位置 · {project.keys.length} 项</summary>
              {project.steps.map(([path, keys]) => (
                <section key={path}>
                  <b>{path}</b>
                  <div className="project-links">
                    {keys.map((k) => (
                      <a key={k} href={reference(k)}>
                        {motions.get(k)?.name ?? k}
                        {titles.has(k) ? ' · ' + titles.get(k) : motions.has(k) ? ' · ' + k : ''}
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
              <Layers size={16} /> 添加到 Studio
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
          <div className="project-tip">
            {project.hint} 预览数据仅在本页保留。添加模板会在草稿中新建一页，可撤销。
          </div>
          <div className="project-live">
            <project.App dark={dark} />
          </div>
        </>
      )}
    </div>
  )
}

export function Projects({ route, items, dark }: { route: string; items: Entry[]; dark: boolean }) {
  const [search, filter] = useState('')
  const matrix = route === 'coverage'
  const titles = componentTitles(items)
  const matches = names.filter((k) =>
    (k + ' ' + titles.get(k) + ' ' + (motions.get(k)?.name ?? ''))
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  )

  if (route && !matrix) return <ProjectDetail id={route} dark={dark} items={items} />
  return (
    <>
      <div className="gl-line gl-intro">
        {matrix ? (
          <>
            <h2>组件覆盖</h2>
            <a href={projectList} className="gl-back">
              收起覆盖统计
            </a>
          </>
        ) : (
          <>
            <h1>项目模板</h1>
            <a href={matrixLink} className="gl-back">
              组件覆盖 · {summary}
            </a>
          </>
        )}
      </div>
      <p>
        {matrix
          ? '业务项目按组件首次出现的位置记录，并按标识去重。动效实验室单独统计，事件绑定尚未统计。'
          : '从六个可运行的项目开始，体验完整操作，下载源码。'}
      </p>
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
                : '业务项目 · ' + summary + '　动效实验室 · ' + motions.size + ' 动效'}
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
  )
}
