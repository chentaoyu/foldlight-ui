import { Badge, Card, EmptyState, Row, Stack, Trend } from './core.js'
import type { ReactNode } from 'react'
export type Datum = { label: string; value: number; color?: string }
type Chart = { label: string; data: readonly Datum[]; format?: (value: number) => string }
const valid = (data: readonly Datum[]) =>
  data.length > 0 && data.every((d) => Number.isFinite(d.value) && d.value >= 0)
const color = (d: Datum, i: number) =>
  d.color ??
  [
    'var(--vc-accent)',
    'var(--fl-series-blue)',
    'var(--fl-series-orange)',
    'var(--fl-series-purple)',
    'var(--fl-series-cyan)',
    'var(--fl-series-rose)',
  ][i % 6]
const fallback = <EmptyState title="暂无有效数据" />
export function Progress({
  value,
  max = 100,
  label,
  display,
}: {
  value: number
  max?: number
  label: string
  display?: ReactNode
}) {
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0 || value < 0) return fallback
  return (
    <div className="fl-meter">
      <div>
        <span>{label}</span>
        <b>{display ?? Math.round((value / max) * 100) + '%'}</b>
      </div>
      <progress aria-label={label} value={Math.min(value, max)} max={max} />
    </div>
  )
}
export function BarChart({ data, label, format = String }: Chart) {
  if (!valid(data)) return fallback
  const max = Math.max(...data.map((d) => d.value)) || 1
  return (
    <div role="group" aria-label={label} className="fl-bars">
      {data.map((d, i) => (
        <div key={i}>
          <small>{format(d.value)}</small>
          <div>
            <i style={{ height: (d.value / max) * 100 + '%', background: d.color }} />
          </div>
          <small>{d.label}</small>
        </div>
      ))}
    </div>
  )
}
export function DonutChart({
  data,
  label,
  format = String,
  center,
}: Chart & { center?: ReactNode }) {
  const sum = data.reduce((s, d) => s + d.value, 0)
  if (!valid(data) || !sum || !Number.isFinite(sum)) return fallback
  let start = 0
  return (
    <div className="fl-donut" role="group" aria-label={label}>
      <div>
        <svg aria-hidden="true" viewBox="0 0 120 120">
          {data.map((d, i) => {
            const offset = start,
              length = (d.value / sum) * 100
            start += length
            return (
              <circle
                key={i}
                cx="60"
                cy="60"
                r="51"
                pathLength="100"
                fill="none"
                stroke={color(d, i)}
                strokeWidth="14"
                strokeDasharray={length + ' 100'}
                strokeDashoffset={-offset}
                transform="rotate(-90 60 60)"
              />
            )
          })}
        </svg>
        <b>{center ?? format(sum)}</b>
      </div>
      <ul>
        {data.map((d, i) => (
          <li key={i}>
            <i style={{ background: color(d, i) }} />
            {d.label}
            <strong>{format(d.value)}</strong>
          </li>
        ))}
      </ul>
    </div>
  )
}
export function Ranking({ data, label, format = String }: Chart) {
  if (!valid(data)) return fallback
  const items = [...data].sort((a, b) => b.value - a.value)
  return (
    <div role="group" aria-label={label}>
      <Stack>
        {items.map((d, i) => (
          <Progress
            key={i}
            label={d.label}
            value={d.value}
            max={items[0].value || 1}
            display={format(d.value)}
          />
        ))}
      </Stack>
    </div>
  )
}
export function Funnel({ data, label, format = String }: Chart) {
  if (!valid(data) || !data[0].value || data.some((d, i) => i > 0 && data[i - 1].value < d.value))
    return fallback
  return (
    <ol className="fl-funnel" aria-label={label}>
      {data.map((d, i) => (
        <li key={i}>
          <div>
            <span>
              {d.label} · {format(d.value)}
            </span>
            <b>{((d.value / data[0].value) * 100).toFixed(1)}%</b>
          </div>
          <i style={{ width: (100 * d.value) / data[0].value + '%' }} />
        </li>
      ))}
    </ol>
  )
}
export function Heatmap({
  label,
  columns,
  rows,
}: {
  label: string
  columns: readonly string[]
  rows: readonly { label: string; values: readonly (number | null)[] }[]
}) {
  const nums = rows.flatMap((r) => r.values.filter((x): x is number => x !== null))
  if (
    !nums.length ||
    !nums.every(Number.isFinite) ||
    rows.some((r) => r.values.length !== columns.length)
  )
    return fallback
  const min = Math.min(0, ...nums),
    span = Math.max(...nums) - min || 1
  return (
    <div className="fl-table fl-heat" role="region" tabIndex={0} aria-label={label}>
      <table aria-label={label}>
        <thead>
          <tr>
            <td />
            {columns.map((c, i) => (
              <th key={i} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              <th scope="row">{r.label}</th>
              {r.values.map((n, j) => (
                <td
                  key={j}
                  style={{
                    background:
                      n === null
                        ? undefined
                        : 'color-mix(in srgb, var(--vc-accent) ' +
                          (5 + (30 * (n - min)) / span) +
                          '%,var(--vc-surface))',
                  }}
                >
                  {n ?? '—'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export function SparkStat({
  label,
  values,
  display,
  change,
}: {
  label: string
  values: readonly number[]
  display?: ReactNode
  change?: number
}) {
  if (
    !values.length ||
    !values.every(Number.isFinite) ||
    (change != null && !Number.isFinite(change))
  )
    return fallback
  return (
    <Card className="fl-spark">
      <Row>
        <span className="fl-muted">{label}</span>
        {change != null && (
          <Badge tone={change < 0 ? 'danger' : 'positive'}>
            {change > 0 ? '+' : ''}
            {change}%
          </Badge>
        )}
      </Row>
      <strong>{display ?? values.at(-1)}</strong>
      <Trend label={label + ' ' + values.join('、')} values={values} />
    </Card>
  )
}
export function Gauge({ label, value, max = 100 }: { label: string; value: number; max?: number }) {
  if (!Number.isFinite(max) || !Number.isFinite(value) || max <= 0 || value < 0) return fallback
  const pct = (value / max) * 100
  return (
    <div className="fl-gauge">
      <svg
        viewBox="0 0 120 68"
        fill="none"
        aria-hidden="true"
        strokeWidth="10"
        strokeLinecap="round"
      >
        <path d="M8 60A52 52 0 0 1 112 60" stroke="var(--vc-rule)" />
        {pct > 0 && (
          <path
            d="M8 60A52 52 0 0 1 112 60"
            pathLength="100"
            stroke="var(--vc-accent)"
            strokeDasharray={Math.min(pct, 100) + ' 100'}
          />
        )}
      </svg>
      <strong>{+pct.toFixed(1)}%</strong>
      {label}
    </div>
  )
}
