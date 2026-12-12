import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { themes } from '../dist/index.js'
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
import Dashboard from '../starters/dashboard'
import Customers from '../starters/customers'
import Settings from '../starters/settings'
import Landing from '../starters/landing'
import dashboardSource from '../starters/dashboard.tsx?raw'
import customersSource from '../starters/customers.tsx?raw'
import settingsSource from '../starters/settings.tsx?raw'
import landingSource from '../starters/landing.tsx?raw'
import staticSource from '../starters/static.html?raw'

const pages = [
  { key: 'dashboard', label: '经营看板', Component: Dashboard, source: dashboardSource },
  { key: 'customers', label: '客户管理', Component: Customers, source: customersSource },
  { key: 'settings', label: '权限管理', Component: Settings, source: settingsSource },
  { key: 'landing', label: '产品首页', Component: Landing, source: landingSource },
  { key: 'html', label: '静态网页', Component: StaticPage, source: staticSource },
]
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
  return (
    <Stack>
      <PageHeader title="组件示例" actions={<Button onClick={() => setOpen(true)}>打开对话框</Button>} />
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
            </Select>
          </Grid>
          <Switch label="开启提醒" checked={on} onChange={() => setOn(!on)} />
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
  const [index, setIndex] = useState(0)
  const [tab, setTab] = useState('templates')
  const [theme, setTheme] = useState('11')
  const [dark, setDark] = useState(true)
  const [compact, setCompact] = useState(false)
  const [code, setCode] = useState(false)
  const [notice, setNotice] = useState('')
  const { Component, key, source } = pages[index]
  const command =
    'npx foldlight create my-app --template ' +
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
      <header className="top">
        <div className="wordmark">
          <img src={logo} width="36" height="36" alt="" />
          Foldlight UI
        </div>
        <nav>
          {[
            ['templates', '页面模板'],
            ['components', '组件'],
            ['assets', '场景与视觉'],
          ].map(([id, label]) => (
            <button
              aria-pressed={tab === id}
              key={id}
              onClick={() => {
                setTab(id)
                setCode(false)
              }}
            >
              {label}
            </button>
          ))}
        </nav>
        <a href="https://github.com/chentaoyu/foldlight-ui">GitHub ↗</a>
      </header>
      <div className="shell">
        <aside className="tools">
          {tab === 'templates' && (
            <section>
              <h2>起步模板</h2>
              <div className="layouts">
                {pages.map((p, i) => (
                  <button key={p.key} aria-pressed={index === i} onClick={() => setIndex(i)}>
                    <i className={'wire ' + p.key} aria-hidden="true" />
                    {p.label}
                  </button>
                ))}
              </div>
            </section>
          )}
          <section>
            <h2>主题配色</h2>
            <div className="palette">
              {Object.entries(themes)
                .sort(([a], [b]) => Number(b === '11') - Number(a === '11') || a.localeCompare(b))
                .map(([id, t]) => (
                  <button key={id} title={t.slug} aria-pressed={id === theme} onClick={() => setTheme(id)}>
                    <i style={{ background: t.variants[dark ? 'dark-regular' : 'light-regular'].accent }} />
                    {t.name}
                  </button>
                ))}
            </div>
          </section>
          <section className="toggles">
            <label>
              <input type="checkbox" checked={dark} onChange={() => setDark(!dark)} />
              深色模式
            </label>
            <label>
              <input type="checkbox" checked={compact} onChange={() => setCompact(!compact)} />
              紧凑布局
            </label>
          </section>
        </aside>
        <div className="display">
          <div className="display-head">
            <h1>
              {tab === 'templates' ? pages[index].label : tab === 'assets' ? '场景与视觉' : '基础组件'}
            </h1>
            {tab === 'templates' && (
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
          {code ? (
            <div className="code">
              <button onClick={() => copy(source)}>复制源码</button>
              <pre>{source}</pre>
            </div>
          ) : (
            <Theme
              className="starter"
              theme={theme}
              mode={dark ? 'dark' : 'light'}
              density={compact ? 'compact' : 'regular'}
            >
              {tab === 'templates' ? <Component /> : tab === 'assets' ? <Assets /> : <Components />}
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
        </div>
      </div>
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Studio />)
