import { useState } from 'react'
import { EmptyState, Row, Stack } from './core.js'
export type ComparisonSeries = { name: string; values: readonly number[]; color?: string }
const colors = [
  'var(--vc-accent)',
  'var(--fl-series-orange)',
  'var(--fl-series-purple)',
  'var(--fl-series-blue)',
]
export function CompareChart({
  label,
  labels,
  series,
  format = String,
}: {
  label: string
  labels: readonly string[]
  series: readonly ComparisonSeries[]
  format?: (value: number) => string
}) {
  const [cursor, set] = useState<number>()
  if (
    !labels.length ||
    !series.length ||
    series.some((s) => s.values.length !== labels.length || !s.values.every(Number.isFinite))
  )
    return <EmptyState title="暂无有效数据" />
  let high = -Infinity,
    low = Infinity
  for (const s of series)
    for (const n of s.values) {
      high = Math.max(high, n)
      low = Math.min(low, n)
    }
  if (!Number.isFinite(high - low)) return <EmptyState title="暂无有效数据" />
  const n = labels.length
  const index = Math.min(cursor ?? n - 1, n - 1)
  const x = (i: number) => (n === 1 ? 300 : (i / (n - 1)) * 600)
  const y = (value: number) => (high === low ? 100 : 184 - ((value - low) / (high - low)) * 168)
  const point = (pos: number) => set(Math.max(0, Math.min(n - 1, Math.round(pos * (n - 1)))))
  return (
    <Stack>
      <Row>
        <strong>{labels[index]}</strong>
        {series.map((s, i) => (
          <span key={i}>
            <span aria-hidden="true" style={{ color: s.color ?? colors[i % 4] }}>
              ●{' '}
            </span>
            {s.name}　{format(s.values[index])}
          </span>
        ))}
      </Row>
      <div className="fl-compare">
        <small>{format(high)}</small>
        <svg
          role="img"
          aria-label={label}
          viewBox="0 0 600 200"
          preserveAspectRatio="none"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            point((e.clientX - r.left) / r.width)
          }}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            point((e.clientX - r.left) / r.width)
          }}
        >
          <path
            d="M0 16H600 M0 58H600 M0 100H600 M0 142H600 M0 184H600"
            fill="none"
            stroke="var(--vc-rule)"
            strokeDasharray="4 5"
          />
          {low < 0 && high > 0 && (
            <line x1={0} x2={600} y1={y(0)} y2={y(0)} stroke="var(--vc-muted)" />
          )}
          <line
            x1={x(index)}
            x2={x(index)}
            y1={0}
            y2={200}
            stroke="var(--vc-muted)"
            strokeDasharray="4 3"
          />
          {series.map((s, i) => (
            <g key={i} stroke={s.color ?? colors[i % 4]}>
              <polyline
                points={s.values.map((v, j) => x(j) + ',' + y(v)).join(' ')}
                strokeWidth={2.5}
                strokeDasharray={i % 2 ? '7 4' : undefined}
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
              <circle
                cx={x(index)}
                cy={y(s.values[index])}
                r={5}
                strokeWidth={3}
                fill="var(--vc-surface)"
              />
            </g>
          ))}
        </svg>
        <small>{format(low)}</small>
      </div>
      <input
        type="range"
        min={0}
        max={n - 1}
        value={index}
        onChange={(e) => set(Number(e.target.value))}
        aria-label={label + '时间点'}
        aria-valuetext={
          labels[index] + ' ' + series.map((s) => s.name + format(s.values[index])).join(' ')
        }
        style={{ width: '100%', margin: 0 }}
      />
      <Row style={{ justifyContent: 'space-between' }}>
        <small>{labels[0]}</small>
        <small>{labels[n - 1]}</small>
      </Row>
    </Stack>
  )
}
