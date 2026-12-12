import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  RotateCcw,
  Search,
  Target,
} from 'lucide-react'
import { catalog, getBrief, searchVisuals } from '../dist/catalog.js'
import { Button, Dialog, Input, Row, Theme } from '../dist/react.js'
import { ExamplePanel, Movie, useVisible } from './gallery'
import { LiveLab } from './LiveLab'
import { motions } from './motions'
import { liveExamples } from './routes'
import { withContext } from './detailLinks'
import type { Entry } from './entries'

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

type Selection = { name: string; choose?: (name: string) => void; dark: boolean }

// Retain the previous entry point while the site shell takes over scene navigation.
export function SceneRail(_props: Selection) {
  return null
}

function Approval({ dark }: { dark: boolean }) {
  const [step, move] = useState<'waiting' | 'review' | 'approved' | 'returned'>('waiting')
  const status = {
    waiting: '等待复核',
    review: '请核对采购金额',
    approved: '已通过，采购单已更新',
    returned: '已退回，等待补充附件',
  }
  const done = step === 'approved' || step === 'returned'
  return (
    <Theme theme="11" mode={dark ? 'dark' : 'light'} className="case-approval">
      <Row>
        <div className="case-request">
          <small>模拟审批　/　采购申请 0024</small>
          <h3>设计团队设备采购 · ¥ 6,280</h3>
          <p role="status">{status[step]}</p>
        </div>
        <Button onClick={() => move(done ? 'waiting' : 'review')}>
          {done ? '重新演示' : '复核申请'}
        </Button>
      </Row>
      <Dialog
        open={step === 'review'}
        title="确认采购申请"
        onClose={() => move('waiting')}
        transition="particles"
      >
        <p>模拟审批通过后将进入采购流程。</p>
        <Row>
          <Button variant="quiet" onClick={() => move('returned')}>
            退回补充
          </Button>
          <Button onClick={() => move('approved')}>确认通过</Button>
        </Row>
      </Dialog>
    </Theme>
  )
}

type CaseProps = { id: string; title: string; recipe?: Entry; live?: string; dark: boolean }

export function CasePage({ id, title, recipe, live, dark }: CaseProps) {
  const demo =
    id === 'approval' ? (
      <Approval dark={dark} />
    ) : live && liveExamples.includes(live) ? (
      <LiveLab id={live} dark={dark} />
    ) : null
  const hasExample = !!(demo || recipe?.Demo)
  return (
    <div key={id} className="case-page">
      <div className="gl-line gl-intro">
        <h1>{title}</h1>
        <a className="gl-back" href={withContext('#scenes')}>
          <ArrowLeft size={16} /> 返回场景
        </a>
      </div>
      <p>
        {catalog.cases[title].project}　·　{hasExample ? '局部交互 · 模拟数据' : '指南'}
      </p>
      {hasExample && (
        <section aria-label="交互演示">
          <h2>交互演示</h2>
          {demo}
          {recipe?.Demo && <ExamplePanel item={recipe} dark={dark} />}
        </section>
      )}
      <Scenes name={title} dark={dark} />
    </div>
  )
}

type ReferenceProps = { v: (typeof library)[number]; dark: boolean }

function MotionReference({ v, dark }: ReferenceProps) {
  const { ref, visible } = useVisible()
  const [hover, play] = useState(false)
  const start = () => play(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  return (
    <div ref={ref} className="gl-thumb" data-id={v.id}>
      {visible && (
        <div className="ref-motion" aria-hidden="true" inert>
          <Movie id={v.id} run={hover} dark={dark} thumb />
        </div>
      )}
      <a
        className="ref-open"
        href={'#components/' + v.id}
        aria-label={'打开' + v.name}
        onFocus={start}
        onBlur={() => play(false)}
        onPointerEnter={start}
        onPointerLeave={() => play(false)}
      />
    </div>
  )
}

function Reference({ v, dark }: ReferenceProps) {
  const motion = motions.has(v.id)
  const colors = tones.get(v.id) ?? tones.get(v.details.join(' ').match(/\bT\d{2}\b/)?.[0] ?? '')
  return (
    <article className="ref-card">
      {motion && <MotionReference v={v} dark={dark} />}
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
          <a className="gl-back" href={'#components/' + v.id}>
            打开交互示例 <ArrowRight size={14} />
          </a>
        )}
      </details>
      <small>
        {kind(v.id)} · {v.group} · {motion ? '可交互动效' : '设计参考'}
      </small>
    </article>
  )
}

export function Scenes({ name, dark }: Selection) {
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
      <section className="case-brief">
        <h2>任务指南</h2>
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
