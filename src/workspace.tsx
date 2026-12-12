import { createElement, useState, useId, useRef } from 'react'
import type { ReactNode } from 'react'
import type { Glyph } from './icons.js'
import { Button, Row } from './core.js'
import { panelLeft, x } from './icons.js'

export function Icon({
  glyph,
  size = 20,
  label,
  stroke = 1.8,
}: {
  glyph: Glyph
  size?: number
  label?: string
  stroke?: number
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {glyph.nodes.map(([tag, attrs], i) => createElement(tag, { ...attrs, key: i }))}
    </svg>
  )
}

export type WorkspacePage = { id: string; title: string; icon?: Glyph; content: ReactNode }
export function AppShell({
  brand,
  actions,
  groups,
  initial,
}: {
  brand: ReactNode
  actions?: ReactNode
  groups: { title: string; pages: WorkspacePage[] }[]
  initial?: string
}) {
  const pages = groups.flatMap((g) => g.pages)
  const first = pages.find((p) => p.id === initial) ?? pages[0]
  const [active, setActive] = useState(first?.id)
  const [opened, setOpened] = useState<string[]>(first ? [first.id] : [])
  const [collapsed, setCollapsed] = useState(false)
  const nav = useId()
  if (!first) return null
  const current = pages.find((p) => p.id === active) ?? first
  const tabs = Array.from(new Set([...opened, current.id])).flatMap((id) =>
    pages.filter((p) => p.id === id),
  )
  function select(id: string) {
    setActive(id)
    setOpened(Array.from(new Set([...tabs.map((p) => p.id), id])))
  }
  function close(index: number) {
    const next = tabs.filter((_, i) => i !== index)
    if (!next.length) return
    if (current.id === tabs[index].id) setActive(next[Math.max(index - 1, 0)].id)
    setOpened(next.map((p) => p.id))
  }
  return (
    <div className="fl-shell">
      <Row className="fl-topbar">
        <Button
          variant="quiet"
          aria-controls={nav}
          aria-expanded={!collapsed}
          aria-label="切换侧栏"
          onClick={() => setCollapsed(!collapsed)}
        >
          <Icon glyph={panelLeft} />
        </Button>
        <strong style={{ flex: 1 }}>{brand}</strong>
        {actions}
      </Row>
      <div className="fl-shell-body" data-collapsed={collapsed}>
        <nav aria-label="工作区导航" id={nav} hidden={collapsed}>
          {groups.map((g) => (
            <details key={g.title} open>
              <summary>{g.title}</summary>
              {g.pages.map((p) => (
                <Button
                  key={p.id}
                  variant="quiet"
                  aria-current={p.id === current.id ? 'page' : undefined}
                  onClick={() => select(p.id)}
                >
                  {p.icon && <Icon glyph={p.icon} size={17} />}
                  {p.title}
                </Button>
              ))}
            </details>
          ))}
        </nav>
        <div style={{ minWidth: 0 }}>
          <div className="fl-pages" role="group" aria-label="已打开页面">
            {tabs.map((p, i) => (
              <div data-current={p.id === current.id} key={p.id}>
                <Button variant="quiet" aria-pressed={p.id === current.id} onClick={() => select(p.id)}>
                  {p.title}
                </Button>
                {tabs.length > 1 && (
                  <Button aria-label={'关闭' + p.title} variant="quiet" onClick={() => close(i)}>
                    <Icon glyph={x} size={14} />
                  </Button>
                )}
              </div>
            ))}
          </div>
          {tabs.map((p) => (
            <section
              key={p.id}
              aria-label={p.title}
              hidden={p.id !== current.id}
              style={{ padding: 'var(--vc-gap)' }}
            >
              {p.content}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}

const clamp = (n: number) => Math.max(25, Math.min(75, Math.round(n)))
export function SplitPane({
  left,
  right,
  initial = 58,
  label = '调整左右面板宽度',
}: {
  left: ReactNode
  right: ReactNode
  initial?: number
  label?: string
}) {
  const [ratio, set] = useState(() => clamp(initial))
  const box = useRef<HTMLDivElement>(null)
  return (
    <div className="fl-split-host">
      <div
        ref={box}
        className="fl-split"
        style={{
          gridTemplateColumns: 'minmax(0,' + ratio + 'fr) 20px minmax(0,' + (100 - ratio) + 'fr)',
        }}
      >
        <div>{left}</div>
        <div
          className="fl-divider"
          role="separator"
          aria-label={label}
          tabIndex={0}
          aria-orientation="vertical"
          aria-valuemin={25}
          aria-valuemax={75}
          aria-valuenow={ratio}
          onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
          onPointerMove={(e) => {
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) return
            const r = box.current!.getBoundingClientRect()
            set(clamp((100 * (e.clientX - r.left - 10)) / (r.width - 20)))
          }}
          onKeyDown={(e) => {
            const value = (
              { ArrowLeft: ratio - 5, ArrowRight: ratio + 5, Home: 25, End: 75 } as Record<
                string,
                number
              >
            )[e.key]
            if (typeof value === 'number') {
              e.preventDefault()
              set(clamp(value))
            }
          }}
        />
        <div>{right}</div>
      </div>
    </div>
  )
}
