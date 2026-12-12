import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import { EmptyState, Row, Badge } from './core.js'

export type Candle = { label: string; open: number; high: number; low: number; close: number }
export type DualPoint = { label: string; left: number; right: number }
type Chart<T> = { label: string; data: readonly T[] }
const empty = <EmptyState title="暂无有效数据" />
const mint = 'var(--vc-accent)',
  blue = 'var(--fl-series-blue)'
const palette = [
  mint,
  blue,
  'var(--fl-series-orange)',
  'var(--fl-series-purple)',
  'var(--fl-series-cyan)',
  'var(--fl-series-rose)',
]
const number = (v: number) => v.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
const positions = [0, 0.25, 0.5, 0.75, 1]
function useNarrow() {
  const [ref, attach] = useState<HTMLDivElement | null>(null)
  const [small, set] = useState(false)
  useEffect(() => {
    if (!ref || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(([entry]) => set(entry.contentRect.width < 520))
    observer.observe(ref)
    return () => observer.disconnect()
  }, [ref])
  return [attach, small] as const
}
function scale(min: number, max: number) {
  const span = max - min || 1
  return (v: number) => 226 - (204 * (v - min)) / span
}
// A shared cursor allows keyboard and pointer users to inspect the same values.
function Plot({
  label,
  labels,
  left,
  right,
  read,
  draw,
}: {
  label: string
  labels: string[]
  left: [number, number]
  right?: [number, number]
  read: (i: number) => ReactNode
  draw: (x: (i: number) => number, step: number) => ReactNode
}) {
  const [ref, small] = useNarrow()
  const width = small ? 350 : 720
  const [hover, set] = useState<number>()
  const i = Math.min(labels.length - 1, hover ?? labels.length - 1)
  if (!Number.isFinite(left[1] - left[0]) || (right && !Number.isFinite(right[1] - right[0])))
    return empty
  const start = small ? 48 : 69,
    end = width - (right ? start : 18),
    step = (end - start) / labels.length
  const x = (index: number) => start + step * (index + 0.5)
  const tick = (range: [number, number], p: number) => number(range[1] - (range[1] - range[0]) * p)
  return (
    <div className="fl-plot" role="group" aria-label={label}>
      <Row>
        <Badge>{labels[i]}</Badge>
        {read(i)}
      </Row>
      <div
        ref={ref}
        className="fl-plot-scroll"
        tabIndex={0}
        role="region"
        aria-label={label + ' 图形'}
      >
        <svg
          viewBox={'0 0 ' + width + ' 260'}
          aria-hidden="true"
          onPointerMove={(e) => {
            if (e.pointerType === 'mouse' && e.buttons === 0) {
              const rect = e.currentTarget.getBoundingClientRect()
              const pos = ((e.clientX - rect.left) * width) / rect.width
              set(Math.max(0, Math.min(labels.length - 1, Math.floor((pos - start) / step))))
            }
          }}
        >
          {positions.map((p) => (
            <g key={p}>
              <path
                d={'M' + start + ' ' + (22 + 204 * p) + 'H' + end}
                stroke="var(--vc-rule)"
                strokeDasharray="3 4"
              />
              <text x={start - 9} y={26 + 204 * p} textAnchor="end">
                {tick(left, p)}
              </text>
              {right && (
                <text x={end + 8} y={26 + 204 * p} style={{ fill: blue }}>
                  {tick(right, p)}
                </text>
              )}
            </g>
          ))}
          {draw(x, step)}
          <path
            d={'M' + x(i) + ' 14V232'}
            stroke="var(--vc-ink)"
            strokeDasharray="3 4"
            opacity=".65"
          />
          {labels.map(
            (v, n) =>
              n % Math.ceil(labels.length / (small ? 4 : 7)) === 0 && (
                <text key={n} x={x(n)} y="250" textAnchor="middle">
                  {v}
                </text>
              ),
          )}
          {labels.map((v, n) => (
            <rect
              key={n}
              x={x(n) - step / 2}
              y={10}
              width={step}
              height={225}
              fill="transparent"
              onClick={() => set(n)}
            />
          ))}
        </svg>
      </div>
      <input
        aria-label={label + ' 时间点'}
        type="range"
        min={0}
        max={labels.length - 1}
        disabled={labels.length === 1}
        value={i}
        aria-valuetext={labels[i]}
        onChange={(e) => set(e.target.valueAsNumber)}
      />
    </div>
  )
}
export function CandleChart({ label, data }: Chart<Candle>) {
  if (
    !data.length ||
    data.some(
      (d) =>
        ![d.low, d.high, d.open, d.close].every(Number.isFinite) ||
        d.low > Math.min(d.open, d.close) ||
        d.high < Math.max(d.open, d.close),
    )
  )
    return empty
  const bottom = data.reduce((n, d) => Math.min(d.low, n), Infinity),
    top = data.reduce((n, d) => Math.max(d.high, n), -Infinity)
  const pad = (top - bottom) * 0.06 || 1
  const range: [number, number] = [bottom - pad, top + pad],
    y = scale(...range)
  return (
    <Plot
      label={label}
      labels={data.map((d) => d.label)}
      left={range}
      read={(i) => (
        <>
          <span>开 {number(data[i].open)}</span>
          <span>高 {number(data[i].high)}</span>
          <span>低 {number(data[i].low)}</span>
          <b>收 {number(data[i].close)}</b>
          <Badge>
            {data[i].close > data[i].open
              ? '上涨'
              : data[i].close === data[i].open
                ? '平盘'
                : '下跌'}
          </Badge>
        </>
      )}
      draw={(x, w) =>
        data.map((d, i) => {
          const color = d.close >= d.open ? mint : 'var(--vc-danger)'
          return (
            <g key={i} stroke={color}>
              <line x1={x(i)} x2={x(i)} y1={y(d.low)} y2={y(d.high)} />
              <rect
                x={x(i) - w * 0.31}
                width={w * 0.62}
                y={Math.min(y(d.close), y(d.open))}
                height={Math.max(1, Math.abs(y(d.close) - y(d.open)))}
                fill={color}
                rx="1"
              />
            </g>
          )
        })
      }
    />
  )
}
export function DualAxisChart({
  label,
  data,
  leftLabel,
  rightLabel,
}: Chart<DualPoint> & { leftLabel: string; rightLabel: string }) {
  if (!data.length || data.some((d) => ![d.left, d.right].every(Number.isFinite))) return empty
  function bounds(key: 'left' | 'right'): [number, number] {
    const a = data.map((d) => d[key]),
      min = a.reduce((n, x) => Math.min(x, n), 0),
      max = a.reduce((n, x) => Math.max(x, n), 0)
    return [min, min === max ? 1 : max]
  }
  const l = bounds('left'),
    r = bounds('right'),
    y = scale(...l),
    z = scale(...r)
  return (
    <Plot
      label={label}
      labels={data.map((d) => d.label)}
      left={l}
      right={r}
      read={(i) => (
        <>
          <span>
            ▮ 左 · {leftLabel} {number(data[i].left)}
          </span>
          <b>
            ● 右 · {rightLabel} {number(data[i].right)}
          </b>
        </>
      )}
      draw={(x, w) => (
        <>
          {data.map((d, i) => (
            <rect
              key={i}
              x={x(i) - w * 0.3}
              y={Math.min(y(0), y(d.left))}
              width={w * 0.6}
              height={Math.abs(y(d.left) - y(0))}
              rx="3"
              fill={mint}
              opacity=".65"
            />
          ))}
          <polyline
            points={data.map((d, i) => [x(i), z(d.right)].join(',')).join(' ')}
            stroke={blue}
            strokeWidth="3"
            fill="none"
          />
          {data.map((d, i) => (
            <circle
              key={i}
              cx={x(i)}
              cy={z(d.right)}
              r={4.5}
              fill={blue}
              stroke="var(--vc-surface)"
              strokeWidth={2}
            />
          ))}
        </>
      )}
    />
  )
}

export type FlowValue = { from: string; to: string; value: number }
export function SankeyChart({ label, data }: Chart<FlowValue>) {
  const [ref, small] = useNarrow()
  const width = small ? 360 : 720,
    margin = small ? 90 : 145
  const [selected, choose] = useState(0)
  const total = data.reduce((s, d) => s + d.value, 0)
  if (!total || !Number.isFinite(total) || data.some((d) => d.value <= 0 || !d.from || !d.to))
    return empty
  const names = (field: 'from' | 'to') => Array.from(new Set(data.map((d) => d[field])))
  const from = names('from'),
    to = names('to'),
    gap = 20
  const max = Math.max(from.length, to.length),
    height = Math.max(270, max * 52),
    unit = (height - gap * (max - 1)) / total
  function nodes(side: 'from' | 'to', labels: string[]) {
    let y = 10 + (gap * (max - labels.length)) / 2
    return labels.map((name, i) => {
      const value = data.reduce((s, d) => s + (d[side] === name ? d.value : 0), 0)
      const h = value * unit
      const node = {
        name,
        value,
        y,
        h,
        cursor: y,
        x: side === 'from' ? margin : width - margin - 10,
        fill: side === 'from' ? palette[i % palette.length] : blue,
      }
      y += h + gap
      return node
    })
  }
  const a = nodes('from', from),
    b = nodes('to', to)
  const active = Math.min(data.length - 1, selected)
  return (
    <div className="fl-plot">
      <div ref={ref} className="fl-plot-scroll" role="region" aria-label={label} tabIndex={0}>
        <svg aria-hidden="true" viewBox={'0 0 ' + width + ' ' + (height + 20)}>
          {data.map((d, i) => {
            const left = a[from.indexOf(d.from)],
              right = b[to.indexOf(d.to)],
              w = d.value * unit
            const y = left.cursor + w / 2,
              z = right.cursor + w / 2
            left.cursor += w
            right.cursor += w
            return (
              <path
                key={i}
                d={
                  'M' +
                  (margin + 10) +
                  ' ' +
                  y +
                  ' C' +
                  width / 2 +
                  ' ' +
                  y +
                  ' ' +
                  width / 2 +
                  ' ' +
                  z +
                  ' ' +
                  (width - margin - 10) +
                  ' ' +
                  z
                }
                stroke={left.fill}
                strokeWidth={w}
                opacity={active === i ? 0.82 : 0.25}
                fill="none"
                onClick={() => choose(i)}
                style={{ cursor: 'pointer' }}
              />
            )
          })}
          {[...a, ...b].map(({ name, x, y, h, fill, value }, i) => (
            <g key={i}>
              <rect x={x} y={y} width="10" height={h} rx="3" fill={fill} />
              <text
                x={x === margin ? x - 6 : x + 16}
                y={y + h / 2 + 4}
                textAnchor={x === margin ? 'end' : 'start'}
              >
                {name} · {number(value)}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <Row>
        {data.map((d, i) => (
          <button
            className="fl-route"
            type="button"
            aria-pressed={active === i}
            onClick={() => choose(i)}
            key={i}
          >
            {d.from} → {d.to} · {number(d.value)}
          </button>
        ))}
      </Row>
    </div>
  )
}

type Leaf = { label: string; value: number; color?: string }
type Tile = { item: Leaf; x: number; y: number; w: number; h: number }
function layout(items: Leaf[], x = 0, y = 0, w = 100, h = 100): Tile[] {
  if (items.length === 1) return [{ item: items[0], x, y, w, h }]
  const total = items.reduce((s, d) => s + d.value, 0)
  let cut = 1,
    sum = items[0].value
  while (cut < items.length - 1 && sum < total / 2) {
    sum += items[cut++].value
  }
  const t = sum / total
  const a = items.slice(0, cut),
    b = items.slice(cut)
  return w * 1.7 >= h
    ? [...layout(a, x, y, w * t, h), ...layout(b, x + w * t, y, w * (1 - t), h)]
    : [...layout(a, x, y, w, h * t), ...layout(b, x, y + h * t, w, h * (1 - t))]
}
export function TreeMap({ label, data }: Chart<Leaf>) {
  const [index, set] = useState(0)
  const total = data.reduce((s, d) => s + d.value, 0)
  if (!total || !Number.isFinite(total) || data.some((d) => d.value <= 0)) return empty
  const tiles = layout([...data].sort((a, b) => b.value - a.value))
  const active = Math.min(index, tiles.length - 1),
    item = tiles[active].item
  return (
    <div role="group" aria-label={label}>
      <div className="fl-tiles">
        {tiles.map(({ item, x, y, w, h }, i) => (
          <button
            key={i}
            type="button"
            aria-label={item.label + ' ' + item.value}
            title={item.label + ' ' + item.value}
            aria-pressed={active === i}
            onClick={() => set(i)}
            style={{
              left: x + '%',
              top: y + '%',
              width: w + '%',
              height: h + '%',
              background:
                'color-mix(in srgb, ' +
                (item.color ?? palette[i % palette.length]) +
                ' 32%, var(--vc-surface))',
            }}
          >
            <b>{item.label}</b>
            <span>{number(item.value)}</span>
          </button>
        ))}
      </div>
      <p aria-live="polite">
        {item.label} · {number(item.value)} · 占 {((100 * item.value) / total).toFixed(1)}%
      </p>
    </div>
  )
}
export type GraphNode = { id: string; label: string }
export type Edge = { from: string; to: string }
export function NetworkGraph({
  label,
  nodes,
  edges,
}: {
  label: string
  nodes: readonly GraphNode[]
  edges: readonly Edge[]
}) {
  const [ref, small] = useNarrow()
  const width = small ? 400 : 720,
    half = small ? 47 : 62
  const [id, pick] = useState('')
  const ids = new Set(nodes.map((n) => n.id))
  if (
    !nodes.length ||
    ids.size !== nodes.length ||
    edges.some((e) => !ids.has(e.from) || !ids.has(e.to) || e.from === e.to)
  )
    return empty
  const active = nodes.find((n) => n.id === id) ?? nodes[0]
  const others = nodes.filter((n) => n !== active)
  const neighbors = others.filter((n) =>
    edges.some(
      (e) => (e.from === active.id && e.to === n.id) || (e.to === active.id && e.from === n.id),
    ),
  )
  const points = [
    { ...active, x: width / 2, y: 156 },
    ...others.map((n, i) => ({
      ...n,
      x: width / 2 + (small ? 145 : 245) * Math.cos((i * 2 * Math.PI) / others.length),
      y: 156 + 119 * Math.sin((i * 2 * Math.PI) / others.length),
    })),
  ]
  const map = new Map(points.map((n) => [n.id, n]))
  return (
    <div className="fl-plot" role="group" aria-label={label}>
      <div ref={ref} className="fl-plot-scroll" tabIndex={0}>
        <svg viewBox={'0 0 ' + width + ' 312'} aria-hidden="true">
          {edges.map((e, i) => {
            const a = map.get(e.from)!,
              b = map.get(e.to)!
            return (
              <line
                key={i}
                x1={a.x}
                x2={b.x}
                y1={a.y}
                y2={b.y}
                stroke={a === points[0] || b === points[0] ? mint : 'var(--vc-rule)'}
                strokeWidth="2"
              />
            )
          })}
          {points.map(({ x, y, id, label }, i) => (
            <g key={id} onClick={() => pick(id)} style={{ cursor: 'pointer' }}>
              <rect
                x={x - half}
                y={y - 21}
                width={half * 2}
                height={42}
                rx={21}
                fill={i ? 'var(--vc-surface)' : mint}
                stroke={mint}
              />
              <text
                x={x}
                y={y + 5}
                textAnchor="middle"
                style={{ fill: i ? 'var(--vc-ink)' : 'var(--vc-on-accent)', fontSize: 15 }}
              >
                {label}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <Row>
        {nodes.map((n) => (
          <button
            type="button"
            className="fl-route"
            key={n.id}
            onClick={() => pick(n.id)}
            aria-pressed={active.id === n.id}
          >
            {n.label}
          </button>
        ))}
      </Row>
      <p aria-live="polite">
        {active.label} · 直连 {neighbors.length} 个节点　{neighbors.map((n) => n.label).join('、')}
      </p>
    </div>
  )
}
