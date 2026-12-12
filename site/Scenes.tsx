import { useState } from 'react'
import {
  Activity,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  Code2,
  FileCheck2,
  GraduationCap,
  Handshake,
  Image,
  LayoutList,
  Megaphone,
  MessageCircle,
  RotateCcw,
  Search,
  ShoppingBag,
  Smartphone,
  Target,
  X,
} from 'lucide-react'
import { catalog, getBrief, searchVisuals } from '../dist/catalog.js'
import { Input, Select, Theme } from '../dist/react.js'
import { Movie } from './gallery'
import { LicenseFooter } from './LicenseFooter'

const cases = Object.keys(catalog.cases)
const groups = [...new Set(Object.values(catalog.cases).map((c) => c.project))]
const icons = [
  BookOpen,
  Activity,
  BriefcaseBusiness,
  ShoppingBag,
  Handshake,
  Image,
  Code2,
  Smartphone,
  GraduationCap,
  MessageCircle,
  Megaphone,
  FileCheck2,
]
const types = {
  S: '风格',
  F: '字体',
  T: '配色',
  M: '材质',
  A: '动画',
  C: '交互',
  P: '粒子',
  V: '视觉方案',
  R: '组合',
}
const library = searchVisuals('')
const tones = new Map(
  library.filter((v) => v.id.startsWith('T')).map((v) => [v.id, v.details[1].split(' ')]),
)
const kind = (id: string) => types[id[0] as keyof typeof types]

type Selection = { name: string; choose: (name: string) => void; dark: boolean }

export function SceneRail({ name, choose, dark }: Selection) {
  const [query, search] = useState('')
  const project = catalog.cases[name].project
  const q = query.trim().toLowerCase()
  return (
    <>
      <Theme className="gl-search" theme="11" mode={dark ? 'dark' : 'light'}>
        <Search size={17} />
        <Input
          label={null}
          aria-label="搜索场景"
          placeholder="搜索业务场景"
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        {query && (
          <button className="gl-icon" aria-label="清空场景搜索" onClick={() => search('')}>
            <X size={15} />
          </button>
        )}
      </Theme>
      <div className="gl-group scene-groups">
        <h2>业务场景 · {cases.length}</h2>
        {groups.map((group, i) => {
          const names = cases.filter(
            (n) => catalog.cases[n].project === group && (group + n).toLowerCase().includes(q),
          )
          const Icon = icons[i] ?? LayoutList
          if (!names.length) return null
          return (
            <div key={group}>
              <button
                className="scene-family"
                aria-pressed={project === group}
                onClick={() => choose(names[0])}
              >
                <Icon size={18} />
                {group}
                <small>{names.length}</small>
              </button>
              {(group === project || q) && (
                <div className="scene-cases">
                  {names.map((n) => (
                    <button
                      key={n}
                      aria-current={name === n ? 'page' : undefined}
                      onClick={() => choose(n)}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        })}
        {!cases.some((n) => (catalog.cases[n].project + n).toLowerCase().includes(q)) && (
          <button className="gl-back" onClick={() => search('')}>
            没有匹配 · 清空搜索
          </button>
        )}
      </div>
      <LicenseFooter />
    </>
  )
}

function Reference({ v, dark }: { v: (typeof library)[number]; dark: boolean }) {
  const motion = 'ACP'.includes(v.id[0])
  const [hover, play] = useState(false)
  const colors = tones.get(v.id) ?? tones.get(v.details.join(' ').match(/\bT\d{2}\b/)?.[0] ?? '')
  return (
    <article className="ref-card">
      {motion && (
        <a
          className="gl-thumb"
          data-id={v.id}
          href={'#gallery/all/' + v.id}
          aria-label={'打开' + v.name}
          onPointerEnter={() => play(!matchMedia('(prefers-reduced-motion: reduce)').matches)}
          onPointerLeave={() => play(false)}
        >
          <Movie id={v.id} run={hover} dark={dark} thumb />
        </a>
      )}
      {colors && (
        <div className="ref-colors">
          {colors.map((c, i) => (
            <span
              key={i}
              style={{ backgroundColor: c, color: i === 2 ? colors[0] : colors[1 - i] }}
            >
              {c}
            </span>
          ))}
        </div>
      )}
      <details>
        <summary>
          <span className="ref-id">{v.id}</span>
          {v.name}
          <ChevronDown size={16} />
        </summary>
        <p>{v.details.filter(Boolean).join(' · ')}</p>
        {motion && (
          <a className="gl-back" href={'#gallery/all/' + v.id}>
            打开交互示例 <ArrowRight size={14} />
          </a>
        )}
      </details>
      <small>
        {kind(v.id)} · {v.group}
      </small>
    </article>
  )
}

export function Scenes({ name, choose, dark }: Selection) {
  const brief = getBrief(name)
  const [term, search] = useState('')
  const [type, filter] = useState('')
  const [limit, more] = useState(12)
  const matches = searchVisuals(term).filter((v) => !type || v.id.startsWith(type))
  const preferred = [
    ...Object.keys(brief.motion),
    'C1.1',
    'A01',
    'P01',
    'T01',
    'T03',
    'T05',
    'V09',
    'V01',
    'V02',
    'T04',
    'T08',
    'T06',
  ]
  const rank = (id: string) => (preferred.includes(id) ? preferred.indexOf(id) : preferred.length)
  if (!term && !type) matches.sort((a, b) => rank(a.id) - rank(b.id))
  return (
    <>
      <div className="gl-line gl-intro scene-title">
        <h1>场景与视觉</h1>
        <Theme className="scene-select" theme="11" mode={dark ? 'dark' : 'light'}>
          <Select
            label={null}
            aria-label="业务场景"
            value={name}
            onChange={(e) => choose(e.target.value)}
          >
            {cases.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </Select>
        </Theme>
      </div>
      <p>
        {brief.project} · {name}
      </p>
      <a className="gl-back" href="#scenes">← 全部示例项目</a>
      <section className="case-brief">
        <ol className="case-steps">
          {brief.steps.map((step, i) => (
            <li key={step}>
              <b>{String(i + 1).padStart(2, '0')}</b>
              {step}
              {i < brief.steps.length - 1 && <ArrowRight size={18} />}
            </li>
          ))}
        </ol>
        <div className="case-notes">
          <div>
            <Target size={17} />
            <b>设计重点</b>
            <p>{brief.guard}</p>
          </div>
          <div>
            <RotateCcw size={17} />
            <b>异常处理</b>
            <p>{brief.recovery}</p>
          </div>
        </div>
        <details key={name}>
          <summary>
            <CheckCheck size={17} />
            验收条件 · {Object.keys(brief.checks).length} 项<ChevronDown size={16} />
          </summary>
          <dl>
            {Object.entries(brief.checks).map(([key, item]) => (
              <div key={key}>
                <dt>
                  {key} · {item[1]}
                </dt>
                <dd>{item[3]}</dd>
              </div>
            ))}
          </dl>
        </details>
      </section>
      <section className="reference">
        <div className="gl-line">
          <h2>
            视觉参考 <small aria-live="polite">{matches.length} 条匹配</small>
          </h2>
          <Theme className="gl-search" theme="11" mode={dark ? 'dark' : 'light'}>
            <Search size={17} />
            <Input
              type="search"
              label={null}
              aria-label="查找视觉参考"
              placeholder="搜索关键词或编号，如 V09"
              value={term}
              onChange={(e) => {
                search(e.target.value)
                more(12)
              }}
            />
          </Theme>
        </div>
        <div className="gl-tabs" role="group" aria-label="视觉类型">
          {[['', '全部'], ...Object.entries(types)].map(([id, label]) => (
            <button
              key={id}
              aria-pressed={id === type}
              onClick={() => {
                filter(id)
                more(12)
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="gl-grid">
          {matches.slice(0, limit).map((v) => (
            <Reference key={v.id} v={v} dark={dark} />
          ))}
        </div>
        {matches.length === 0 && (
          <div className="gl-empty">
            <CircleHelp />
            <h2>没有找到匹配的参考</h2>
            <button
              className="gl-back"
              onClick={() => {
                search('')
                filter('')
              }}
            >
              清空筛选
            </button>
          </div>
        )}
        {matches.length > limit && (
          <button className="more-refs" onClick={() => more(limit + 12)}>
            加载更多 <ChevronDown size={16} />
          </button>
        )}
      </section>
    </>
  )
}
