import { toStudio, templateRoute } from './studio/transfer'
import { Editor } from './studio/Editor'
import { LicenseFooter } from './LicenseFooter'
import { useState, useLayoutEffect } from 'react'
import { resolve, sceneName } from './routes'
import { SiteHeader, Trail, type Appearance } from './SiteHeader'
import { PanelsTopLeft, ExternalLink } from 'lucide-react'
import { createRoot } from 'react-dom/client'
import { Icon } from '../dist/react.js'
import {
  panelsTopLeft,
  palette,
  fileText,
  listFilter,
  blocks,
  bot,
  type Glyph,
} from '../dist/icons.js'
import { planProject, starterPage, type PageSpec } from '../dist/studio.js'
import { themes, themeId } from '../dist/index.js'
import {
  Theme,
  Card,
  Stack,
  Row,
  Input,
  Button,
  Select,
  Badge,
  Stat,
  Dialog,
  Grid,
  Alert,
  EmptyState,
  Segmented,
  Switch,
  PageHeader,
  Trend,
  DataTable,
} from '../dist/react.js'
import '../dist/style.css'
import '../starters/layout.css'
import './site.css'
import logo from '../brand/icon.svg'
import registry from '../starters/templates.json'
import * as parts from '../dist/react.js'
import type { ComponentType } from 'react'
import { Gallery } from './gallery'
import { Projects, ProjectsRail } from './Projects'
import { SceneRail, Scenes } from './Scenes'
import { entries } from './entries'
import staticSource from '../starters/static.html?raw'

const apps = import.meta.glob<ComponentType>('../starters/*.tsx', {
  eager: true,
  import: 'default',
})
const sources = import.meta.glob<string>('../starters/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
})
const badges: Record<string, Glyph> = {
  builder: palette,
  evidence: fileText,
  research: listFilter,
  workspace: panelsTopLeft,
  documents: fileText,
  filters: listFilter,
  icons: blocks,
  assistant: bot,
}
const pages = Object.entries(registry).map(([key, [label, group]]) => {
  const path = '../starters/' + key + '.tsx'
  return {
    key,
    label,
    group,
    Component: key === 'html' ? StaticPage : apps[path],
    source: key === 'html' ? staticSource : sources[path],
  }
})
const names = Object.keys(parts).sort()
const demos = import.meta.glob<ComponentType>('./examples/*.tsx', {
  eager: true,
  import: 'default',
})
const snippets = import.meta.glob<string>('./examples/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
})
function StaticPage() {
  return (
    <div
      className="fl-stack"
      dangerouslySetInnerHTML={{
        __html: new DOMParser()
          .parseFromString(staticSource, 'text/html')
          .querySelector('main')!
          .innerHTML.replace('./icon.svg', logo),
      }}
    />
  )
}
function Components() {
  const [on, setOn] = useState(true)
  const [open, setOpen] = useState(false)
  const [range, setRange] = useState('1')
  const [name, setName] = useState('')
  const [freq, update] = useState('week')
  const [limit, adjust] = useState(40)
  return (
    <Stack>
      <PageHeader
        title="基础控件"
        actions={<Button onClick={() => setOpen(true)}>打开对话框</Button>}
      />
      <Grid>
        <Stat label="Stat · 统计" value="13,840" note={<Badge tone="positive">已更新</Badge>} />
        <Card>
          <Stack>
            <h2>Button · 按钮</h2>
            <Row>
              <Button onClick={() => setOpen(true)}>主操作</Button>
              <Button variant="outline" onClick={() => setOpen(true)}>
                次操作
              </Button>
              <Button disabled>禁用</Button>
            </Row>
          </Stack>
        </Card>
      </Grid>
      <Card>
        <Stack>
          <h2>表单与反馈</h2>
          <Grid>
            <Input
              label="项目名称"
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={name.length > 12 ? '请缩短至 12 个字以内' : undefined}
            />
            <Select label="项目类型">
              <option>工作台</option>
              <option>品牌首页</option>
              <option>数据中台</option>
              <option>知识库</option>
              <option disabled>移动应用 · 暂未开放</option>
            </Select>
          </Grid>
          <Row>
            <Switch label="开启提醒" checked={on} onChange={() => setOn(!on)} />
            <parts.Checkbox label="发送副本" defaultChecked />
            <parts.Checkbox label="仅管理员" disabled />
          </Row>
          <parts.RadioGroup
            label="推送频率"
            value={freq}
            onChange={update}
            options={[
              { value: 'week', label: '每周' },
              { value: 'month', label: '每月' },
            ]}
          />
          <Grid minWidth={175}>
            <Input label="生效日期" type="date" />
            <Input label="发送时间" type="time" defaultValue="09:00" />
            <Input label="标记颜色" type="color" defaultValue="#08675e" />
          </Grid>
          <Grid>
            <Input type="file" label="本地附件" />
            <parts.RangeField label="提醒阈值" value={limit} onChange={adjust} unit="%" />
          </Grid>
          <Alert tone={on ? 'positive' : 'neutral'}>{on ? '提醒已启用' : '提醒已暂停'}</Alert>
        </Stack>
      </Card>
      <Card>
        <Stack>
          <Row className="spread">
            <h2>Trend · 趋势</h2>
            <Segmented
              label="序列"
              options={[
                { label: '访问', value: '1' },
                { label: '收藏', value: '2' },
              ]}
              value={range}
              onChange={setRange}
            />
          </Row>
          <Trend
            label="模拟趋势"
            values={range === '1' ? [4, 7, 6, 9, 8, 12] : [2, 6, 3, 5, 2, 4]}
          />
          <DataTable
            label="组件状态"
            rows={[{ name: 'DataTable', note: '横向滚动' }]}
            columns={[
              { id: 'name', header: '名称', cell: (r) => r.name },
              { id: 'note', header: '特性', cell: (r) => r.note },
            ]}
            rowKey={(r) => r.name}
          />
          <EmptyState title="暂无更多记录" />
        </Stack>
      </Card>
      <Dialog open={open} onClose={() => setOpen(false)} title="项目预览">
        <p>{name || '未命名项目'}</p>
      </Dialog>
    </Stack>
  )
}
function Showcase({
  hash,
  dark,
  toggle,
  route,
}: Appearance & { hash: string; route: (hash: string) => void }) {
  const projectKey = hash.split('/')[1] || ''
  const tab =
    hash === '#scenes' || hash.startsWith('#scenes/')
      ? 'assets'
      : hash.split('/')[0] === '#controls'
        ? 'components'
        : 'templates'
  const index = Math.max(
    0,
    pages.findIndex((p) => templateRoute(p.key) === hash),
  )
  const [drawer, open] = useState(false)
  const [scene, setScene] = useState('经营看板')
  const chooseScene = (name: string) => {
    setScene(name)
    open(false)
    window.scrollTo(0, 0)
  }
  useLayoutEffect(() => {
    open(false)
    setCode(false)
    edited(undefined)
    window.scrollTo(0, 0)
  }, [hash])
  useLayoutEffect(() => {
    function reset() {
      search('')
      filter('')
      report('')
    }
    window.addEventListener('hashchange', reset)
    return () => window.removeEventListener('hashchange', reset)
  }, [])
  const [query, search] = useState('')
  const [group, filter] = useState('')
  const part = tab === 'components' ? projectKey : ''
  const matches = pages.filter(
    (p) =>
      (!group || group === p.group) &&
      [p.key, p.label, p.group].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  )
  function choose(p: (typeof pages)[number]) {
    const target = templateRoute(p.key)
    if (location.hash !== target) {
      history.pushState(null, '', target)
      route(target)
    }
    open(false)

    setCode(false)
    window.scrollTo(0, 0)
  }
  const examples = pages.filter(
    (p) =>
      p.source.includes('<' + part + ' ') ||
      p.source.includes('<' + part + '>') ||
      p.source.includes('<' + part + '\n'),
  )
  const demoPath = './examples/' + part + '.tsx'
  const Demo = demos[demoPath]
  const snippet = 'import { ' + part + " } from '@foldlight/ui/react'"

  const [theme, setTheme] = useState('11')
  const [compact, setCompact] = useState(false)
  const [code, setCode] = useState(false)
  const [notice, setNotice] = useState('')
  const [board, edited] = useState<PageSpec>()
  const [feedback, report] = useState('')
  const { Component, key, source } = pages[index]
  const shownSource = tab === 'components' ? "'use client'\n" + snippets[demoPath] : source
  const command =
    'npx @foldlight/cli create my-app --template ' +
    key +
    ' --theme ' +
    themes[theme].slug +
    (dark ? ' --dark' : '') +
    (compact ? ' --compact' : '')
  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setNotice('已复制')
    } catch {
      setNotice('请选中内容手动复制')
    }
    setTimeout(() => setNotice(''), 2000)
  }
  const builder = key === 'builder' && tab === 'templates'
  const mode = dark ? 'dark' : 'light'
  const active = tab === 'assets' ? 'scenes' : tab
  return (
    <div className="gallery studio" data-dark={dark}>
      <SiteHeader
        active={active}
        dark={dark}
        toggle={toggle}
        drawer={drawer}
        open={open}
        clear={() => {
          open(false)
        }}
      />
      <div className="shell" data-builder={builder}>
        <aside className="gl-rail" data-open={drawer} id="site-rail">
          {tab === 'assets' ? (
            projectKey === 'guide' ? (
              <SceneRail dark={dark} name={scene} choose={chooseScene} />
            ) : (
              <ProjectsRail route={projectKey} />
            )
          ) : (
            <>
              <Theme className="tools" theme="11" mode={mode}>
                {tab === 'templates' && (
                  <section>
                    <h2>
                      起步模板 · {matches.length} / {pages.length}
                    </h2>
                    <details className="planner">
                      <summary>用一句话选型</summary>
                      <form
                        onSubmit={(event) => {
                          event.preventDefault()
                          try {
                            const plan = planProject(
                              String(new FormData(event.currentTarget).get('intent')),
                            )
                            search('')
                            filter('')
                            if (plan.page) {
                              toStudio({ action: 'legacy', page: plan.page })
                              return
                            }
                            choose(pages.find((p) => p.key === plan.template)!)
                            setTheme(themeId(plan.theme))
                            toggle(plan.mode === 'dark')
                            setCompact(plan.density === 'compact')
                            report('推荐 ' + plan.template + ' · ' + plan.components.join(' / '))
                          } catch (e) {
                            report((e as Error).message)
                          }
                        }}
                      >
                        <small>匹配模板预览，数据看板会在 Studio 新建一页。</small>
                        <parts.Textarea
                          label="页面需求"
                          rows={2}
                          name="intent"
                          maxLength={1000}
                          placeholder="深色数据中台，或带趋势和排名的看板"
                        />
                        <Button type="submit">生成预览</Button>
                        <small role="status">{feedback}</small>
                      </form>
                    </details>
                    <div className="catalog-filter">
                      <Input
                        label={null}
                        aria-label="搜索模板"
                        type="search"
                        placeholder="搜索模板或英文名"
                        value={query}
                        onChange={(e) => search(e.target.value)}
                      />
                      <Select
                        label={null}
                        aria-label="模板类别"
                        value={group}
                        onChange={(e) => filter(e.target.value)}
                      >
                        <option value="">全部分类</option>
                        {Array.from(new Set(pages.map((p) => p.group))).map((g) => (
                          <option key={g}>{g}</option>
                        ))}
                      </Select>
                    </div>
                    {!matches.length && (
                      <button
                        onClick={() => {
                          search('')
                          filter('')
                        }}
                      >
                        没有匹配 · 重置
                      </button>
                    )}
                    <div className="layouts">
                      {matches.map((p) => (
                        <button
                          key={p.key}
                          title={p.key}
                          aria-pressed={key === p.key}
                          onClick={() => choose(p)}
                        >
                          {badges[p.key] ? (
                            <Icon glyph={badges[p.key]} size={19} />
                          ) : (
                            <PanelsTopLeft size={18} aria-hidden="true" />
                          )}
                          {p.label}
                          <small aria-hidden="true">
                            {[
                              'portfolio',
                              'copilot',
                              'warehouse',
                              'tenant',
                              'publisher',
                              'agency',
                            ].includes(p.key)
                              ? '新'
                              : p.group}
                          </small>
                        </button>
                      ))}
                    </div>
                  </section>
                )}
                {tab === 'components' && (
                  <section>
                    <h2>可导入组件 · {names.length}</h2>
                    <Select
                      label={null}
                      className="part-picker"
                      aria-label="查看组件用法"
                      value={part}
                      onChange={(e) => {
                        const target = '#controls' + (e.target.value ? '/' + e.target.value : '')
                        if (location.hash !== target) {
                          history.pushState(null, '', target)
                          route(target)
                        }
                        open(false)
                        window.scrollTo(0, 0)
                        setCode(false)
                      }}
                    >
                      <option value="">常用组件总览</option>
                      {names.map((n) => (
                        <option key={n}>{n}</option>
                      ))}
                    </Select>
                  </section>
                )}
                <section>
                  <h2>{key === 'builder' && tab === 'templates' ? '编辑器外观' : '界面主题'}</h2>
                  <div className="palette">
                    {Object.entries(themes)
                      .sort(
                        ([a], [b]) => Number(b === '11') - Number(a === '11') || a.localeCompare(b),
                      )
                      .map(([id, t]) => (
                        <button
                          key={id}
                          title={t.slug}
                          aria-pressed={id === theme}
                          onClick={() => setTheme(id)}
                        >
                          <i
                            style={{
                              background:
                                t.variants[dark ? 'dark-regular' : 'light-regular'].accent,
                            }}
                          />
                          {t.name}
                        </button>
                      ))}
                  </div>
                </section>
                <button
                  className="gl-send"
                  onClick={() =>
                    toStudio({
                      action: 'theme',
                      look: {
                        theme: themes[theme].slug,
                        mode,
                        density: compact ? 'compact' : 'regular',
                      },
                    })
                  }
                >
                  应用主题到 Studio
                </button>
                <section className="toggles">
                  <Switch label="深色模式" checked={dark} onChange={() => toggle(!dark)} />
                  <Switch
                    label="紧凑布局"
                    checked={compact}
                    onChange={() => setCompact(!compact)}
                  />
                </section>
              </Theme>
              <LicenseFooter />
            </>
          )}
        </aside>
        <div
          className="gl-main display"
          role="main"
          id="display"
          tabIndex={-1}
          inert={drawer || undefined}
        >
          <Trail
            steps={
              tab === 'assets'
                ? [
                    ['场景与视觉', '#scenes'],
                    ...(projectKey ? [[sceneName(projectKey)!] as [string]] : []),
                  ]
                : tab === 'templates'
                  ? [
                      ['页面模板', '#gallery/templates'],
                      [pages[index].label, '#gallery/templates/' + key],
                      ['工作台'],
                    ]
                  : [
                      ['组件', '#gallery/components'],
                      ...(part ? [[part, '#gallery/components/' + part] as [string, string]] : []),
                      ['工作台'],
                    ]
            }
          />
          {tab === 'assets' ? (
            projectKey === 'guide' ? (
              <Scenes dark={dark} name={scene} choose={chooseScene} />
            ) : (
              <Projects key={projectKey} route={projectKey} items={items} dark={dark} />
            )
          ) : (
            <>
              <div className="gl-line gl-intro">
                <h1>
                  {builder
                    ? 'PageBuilder 模板示例'
                    : tab === 'templates'
                      ? pages[index].label
                      : part || '组件工作台'}
                </h1>
                <a
                  href={tab === 'templates' ? '#gallery/templates' : '#gallery/components'}
                  className="gl-back"
                >
                  浏览{tab === 'templates' ? '模板' : '组件'} <ExternalLink size={14} />
                </a>
              </div>
              <p className="studio-note">
                {builder
                  ? '嵌入式编辑器 · 组件示例'
                  : tab === 'templates'
                    ? pages[index].group + ' · ' + key
                    : '查看 ' + names.length + ' 个组件的交互、代码和模板用法。'}
              </p>
              <div className="gl-tabs view">
                <button aria-pressed={!code} onClick={() => setCode(false)}>
                  预览
                </button>
                {(tab === 'templates' || part) && (
                  <button aria-pressed={code} onClick={() => setCode(true)}>
                    源码
                  </button>
                )}
                {(tab === 'templates' || part) && (
                  <button
                    className="gl-send"
                    onClick={() => {
                      const look = {
                        theme: themes[theme].slug,
                        mode,
                        density: compact ? ('compact' as const) : ('regular' as const),
                      } as const
                      toStudio(
                        builder
                          ? { action: 'legacy', page: board ?? { ...starterPage, ...look } }
                          : tab === 'templates'
                            ? { action: 'page', kind: 'template:' + key, look }
                            : { action: 'insert', kind: part },
                      )
                    }}
                  >
                    添加到 Studio
                  </button>
                )}
                <a className="gl-external" href={tab === 'templates' ? '#controls' : '#dashboard'}>
                  {tab === 'templates' ? '组件工作台' : '模板工作台'} <ExternalLink size={14} />
                </a>
              </div>
              {tab === 'components' && part && (
                <section className="examples">
                  <div className="command">
                    <code>{snippet}</code>
                    <button onClick={() => copy(snippet)}>复制导入</button>
                  </div>
                  <p>使用前在入口导入 @foldlight/ui/style.css，并用 Theme 包裹应用。</p>
                  {examples.length ? (
                    <>
                      <b>在模板中查看 {part}</b>
                      <div>
                        {examples.map((p) => (
                          <button
                            key={p.key}
                            onClick={() => {
                              search('')
                              filter('')
                              choose(p)
                            }}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </>
                  ) : (
                    <p>
                      {part === 'Theme'
                        ? '所有 React 模板在 main.tsx 中使用 Theme。'
                        : part === 'PasswordInput'
                          ? '可在账号入口的 AuthForm 中使用。'
                          : '单独示例'}
                    </p>
                  )}
                </section>
              )}
              {code && (
                <div className="code">
                  <button onClick={() => copy(shownSource)}>复制源码</button>
                  <pre>{shownSource}</pre>
                </div>
              )}
              {(!code || (tab === 'templates' && key === 'builder')) && (
                <Theme
                  hidden={code}
                  className="starter"
                  data-preview-route={tab === 'templates' ? key : 'controls'}
                  theme={theme}
                  mode={dark ? 'dark' : 'light'}
                  density={compact ? 'compact' : 'regular'}
                >
                  {tab === 'templates' ? (
                    builder ? (
                      <main style={{ maxWidth: 1400 }}>
                        <parts.PageBuilder draftKey="preview" onChange={edited} />
                      </main>
                    ) : (
                      <Component />
                    )
                  ) : Demo ? (
                    <Stack>
                      <h2>{part}</h2>
                      <Demo />
                    </Stack>
                  ) : (
                    <Components />
                  )}
                </Theme>
              )}
              {tab === 'templates' && (
                <div className="command">
                  <code>{command}</code>
                  <button onClick={() => copy(command)}>复制命令</button>
                </div>
              )}
              <div role="status" className="notice">
                {notice}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
const items = entries(pages, demos, snippets)
function Root() {
  const [requested, setHash] = useState(location.hash)
  const resolved = resolve(requested, items, names)
  const hash = resolved ?? requested
  useLayoutEffect(() => {
    if (resolved !== null && resolved !== requested) {
      history.replaceState(null, '', resolved)
      setHash(resolved)
    }
    if (resolved === null) window.scrollTo(0, 0)
    if (hash.startsWith('#studio') || hash === '#builder') document.title = 'Foldlight Studio'
  }, [requested, resolved])
  const [dark, toggle] = useState(false)
  useLayoutEffect(() => {
    history.scrollRestoration = 'manual'
    const sync = () => setHash(location.hash)
    window.addEventListener('hashchange', sync)
    sync()
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  if (resolved === null)
    return (
      <main className="gallery fl-missing" data-dark={dark}>
        <Trail steps={[['找不到页面']]} />
        <h1>这个地址没有对应的页面</h1>
        <p>可以回到首页，或从示例库按名称搜索。</p>
        <a href="#home">返回首页</a>　<a href="#gallery">浏览示例库 →</a>
      </main>
    )
  const legacy = hash.split('?')[0] === '#builder'
  if (legacy || hash.split('?')[0] === '#studio') return <Editor items={items} legacy={legacy} />
  return !hash || hash === '#home' || hash === '#gallery' || hash.startsWith('#gallery/') ? (
    <Gallery items={items} hash={hash} dark={dark} toggle={toggle} />
  ) : (
    <Showcase hash={hash} dark={dark} toggle={toggle} route={setHash} />
  )
}
createRoot(document.getElementById('root')!).render(<Root />)
