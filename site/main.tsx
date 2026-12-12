import { LicenseFooter } from './LicenseFooter'
import { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { Icon } from '../dist/react.js'
import { panelsTopLeft, palette, fileText, listFilter, blocks, bot, type Glyph } from '../dist/icons.js'
import { planProject, type PageSpec } from '../dist/studio.js'
import { themes, themeId } from '../dist/index.js'
import { catalog, getBrief, searchVisuals } from '../dist/catalog.js'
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
import meta from '../package.json'
import registry from '../starters/templates.json'
import * as parts from '../dist/react.js'
import type { ComponentType } from 'react'
import { Gallery } from './gallery'
import { entries } from './entries'
import staticSource from '../starters/static.html?raw'

const apps = import.meta.glob<ComponentType>('../starters/*.tsx', { eager: true, import: 'default' })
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
const demos = import.meta.glob<ComponentType>('./examples/*.tsx', { eager: true, import: 'default' })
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
function Assets() {
  const [term, setTerm] = useState('')
  const [name, setName] = useState('经营看板')
  const matches = searchVisuals(term)
  const brief = getBrief(name)
  return (
    <Stack>
      <Card>
        <Stack>
          <Select label="业务场景" value={name} onChange={(e) => setName(e.target.value)}>
            {Object.keys(catalog.cases).map((n) => (
              <option key={n}>{n}</option>
            ))}
          </Select>
          <h2>{brief.steps.join(' → ')}</h2>
          <p>{brief.recovery}</p>
          <details>
            <summary>查看 {Object.keys(brief.checks).length} 项验收条件</summary>
            {Object.entries(brief.checks).map(([key, item]) => (
              <p key={key}>
                <b>
                  {key} · {item[1]}
                </b>
                　{item[3]}
              </p>
            ))}
          </details>
        </Stack>
      </Card>
      <Card>
        <Stack>
          <Input
            label="查找视觉参考"
            placeholder="输入关键词或编号，如 V09"
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
          <span>{matches.length} 条匹配</span>
          {matches.map((v) => (
            <details key={v.id}>
              <summary>
                {v.id}　{v.name}
              </summary>
              <p>{v.details.join(' · ')}</p>
            </details>
          ))}
        </Stack>
      </Card>
    </Stack>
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
          <Trend label="模拟趋势" values={range === '1' ? [4, 7, 6, 9, 8, 12] : [2, 6, 3, 5, 2, 4]} />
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
function Studio() {
  const hashIndex = () =>
    Math.max(
      0,
      pages.findIndex((p) => location.hash === '#' + p.key),
    )
  const [index, setIndex] = useState(hashIndex)
  useEffect(() => {
    function navigate() {
      if (location.hash === '#scenes') {
        setTab('assets')
        setCode(false)
        return
      }
      if (location.hash === '#controls') {
        selectPart('')
        setCode(false)
        setTab('components')
        return
      }
      if (!location.hash || pages.some((p) => '#' + p.key === location.hash)) {
        setSeed(undefined)
        setIndex(hashIndex())
        setTab('templates')
        setCode(false)
        search('')
        filter('')
      }
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  const [query, search] = useState('')
  const [group, filter] = useState('')
  const [part, selectPart] = useState('')
  const matches = pages.filter(
    (p) =>
      (!group || group === p.group) &&
      [p.key, p.label, p.group].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  )
  function choose(p: (typeof pages)[number]) {
    if (location.hash !== '#' + p.key) history.pushState(null, '', '#' + p.key)
    setSeed(undefined)
    setIndex(pages.indexOf(p))
    setTab('templates')
    setCode(false)
  }
  const examples = pages.filter(
    (p) =>
      p.source.includes('<' + part + ' ') ||
      p.source.includes('<' + part + '>') ||
      p.source.includes('<' + part + '\n'),
  )
  const demoPath = './examples/' + part + '.tsx'
  const Demo = demos[demoPath]
  const snippet = 'import { ' + part + " } from '@chentaoyu/foldlight-ui/react'"

  const [tab, setTab] = useState(
    location.hash === '#scenes' ? 'assets' : location.hash === '#controls' ? 'components' : 'templates',
  )
  const [theme, setTheme] = useState('11')
  const [dark, setDark] = useState(true)
  const [compact, setCompact] = useState(false)
  const [code, setCode] = useState(false)
  const [notice, setNotice] = useState('')
  const [seed, setSeed] = useState<PageSpec>()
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
  return (
    <div className="studio">
      <a
        className="fl-skip"
        href="#display"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('display')?.focus()
        }}
      >
        跳到预览
      </a>
      <header className="top">
        <div className="wordmark">
          <img src={logo} width="36" height="36" alt="" />
          Foldlight UI <small className="version">v{meta.version}</small>
        </div>
        <nav>
          <a href="#gallery">示例库</a>
          {[
            ['templates', '页面模板'],
            ['components', '组件'],
            ['assets', '场景与视觉'],
          ].map(([id, label]) => (
            <button
              aria-pressed={tab === id}
              key={id}
              onClick={() => {
                if (id === 'components' && location.hash !== '#controls')
                  history.pushState(null, '', '#controls')
                else if (id === 'assets' && location.hash !== '#scenes')
                  history.pushState(null, '', '#scenes')
                else if (id === 'templates' && ['#controls', '#scenes'].includes(location.hash))
                  history.pushState(null, '', '#' + key)
                setTab(id)
                setCode(false)
              }}
            >
              {label}
            </button>
          ))}
          <button
            className="launch"
            onClick={() => {
              search('')
              filter('')
              choose(pages.find((p) => p.key === 'builder')!)
            }}
          >
            搭建器
          </button>
        </nav>
        <a href="https://github.com/chentaoyu/foldlight-ui">GitHub ↗</a>
      </header>
      <div className="shell" data-builder={key === 'builder' && tab === 'templates'}>
        <aside className="tools fl" data-theme="11">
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
                      const plan = planProject(String(new FormData(event.currentTarget).get('intent')))
                      search('')
                      filter('')
                      choose(pages.find((p) => p.key === plan.template)!)
                      setTheme(themeId(plan.theme))
                      setDark(plan.mode === 'dark')
                      setCompact(plan.density === 'compact')
                      setSeed(plan.page)
                      report(
                        '推荐 ' +
                          plan.template +
                          ' · ' +
                          plan.components.join(' / ') +
                          (plan.page ? '。示例数据可编辑，请在搭建器中导出。' : ''),
                      )
                    } catch (e) {
                      report((e as Error).message)
                    }
                  }}
                >
                  <small>本地关键词匹配 · 新方案会替换当前预览，请先导出编辑内容。</small>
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
                      <i className={'wire ' + p.key} aria-hidden="true" />
                    )}
                    {p.label}
                    <small aria-hidden="true">
                      {['portfolio', 'copilot', 'warehouse', 'tenant', 'publisher', 'agency'].includes(
                        p.key,
                      )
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
                  selectPart(e.target.value)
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
                .sort(([a], [b]) => Number(b === '11') - Number(a === '11') || a.localeCompare(b))
                .map(([id, t]) => (
                  <button
                    key={id}
                    title={t.slug}
                    aria-pressed={id === theme}
                    onClick={() => setTheme(id)}
                  >
                    <i
                      style={{ background: t.variants[dark ? 'dark-regular' : 'light-regular'].accent }}
                    />
                    {t.name}
                  </button>
                ))}
            </div>
          </section>
          <section className="toggles">
            <Switch label="深色模式" checked={dark} onChange={() => setDark(!dark)} />
            <Switch label="紧凑布局" checked={compact} onChange={() => setCompact(!compact)} />
          </section>
        </aside>
        <div className="display" id="display" tabIndex={-1}>
          <div className="display-head">
            <h1>
              {tab === 'templates'
                ? pages[index].label
                : tab === 'assets'
                  ? '场景与视觉'
                  : '组件 · ' + names.length}
            </h1>
            {(tab === 'templates' || (tab === 'components' && part)) && (
              <div className="view">
                <button aria-pressed={!code} onClick={() => setCode(false)}>
                  预览
                </button>
                <button aria-pressed={code} onClick={() => setCode(true)}>
                  源码
                </button>
              </div>
            )}
          </div>
          {tab === 'components' && part && (
            <section className="examples">
              <div className="command">
                <code>{snippet}</code>
                <button onClick={() => copy(snippet)}>复制导入</button>
              </div>
              <p>使用前在入口导入 @chentaoyu/foldlight-ui/style.css，并用 Theme 包裹应用。</p>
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
              theme={theme}
              mode={dark ? 'dark' : 'light'}
              density={compact ? 'compact' : 'regular'}
            >
              {tab === 'templates' ? (
                seed ? (
                  <main style={{ maxWidth: 1400 }}>
                    <parts.PageBuilder key={JSON.stringify(seed)} initial={seed} />
                  </main>
                ) : (
                  <Component />
                )
              ) : tab === 'assets' ? (
                <Assets />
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
          <LicenseFooter />
        </div>
      </div>
    </div>
  )
}
const items = entries(pages, demos, snippets)
function Root() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const sync = () => setHash(location.hash)
    window.addEventListener('hashchange', sync)
    sync()
    return () => window.removeEventListener('hashchange', sync)
  }, [])
  return !hash || hash === '#gallery' || hash.startsWith('#gallery/') ? (
    <Gallery items={items} hash={hash} />
  ) : (
    <Studio />
  )
}
createRoot(document.getElementById('root')!).render(<Root />)
