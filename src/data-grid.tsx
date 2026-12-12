import { useState, useMemo, useRef, useEffect } from 'react'
import type { Key, ReactNode } from 'react'
import { EmptyState } from './core.js'

export type GridColumn<T> = {
  id: string
  title: string
  group?: string
  width?: number
  align?: 'left' | 'right'
  value: (row: T) => number | string
  render?: (row: T) => ReactNode
  editable?: boolean
  validate?: (text: string, row: T) => string | undefined
}
export type GridEdit<T> = { row: T; column: string; value: string }
type Sort = { id: string; direction: 'ascending' | 'descending' }
const size = 44,
  overscan = 4

/** Fixed-height rows. Keep edits in the parent so filtering never changes row identity. */
export function DataGrid<T>({
  rows,
  columns,
  rowKey,
  onEdit,
  label,
  height = 400,
  frozen = 1,
}: {
  rows: readonly T[]
  columns: readonly GridColumn<T>[]
  rowKey: (row: T) => Key
  onEdit?: (edit: GridEdit<T>) => void
  label: string
  height?: number
  frozen?: number
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const [top, scroll] = useState(0)
  const [sort, order] = useState<Sort>()
  const [editing, edit] = useState<{ key: Key; id: string; text: string }>()
  const [error, warn] = useState('')
  const sorted = useMemo(() => {
    const column = columns.find((c) => c.id === sort?.id)
    if (!sort || !column) return rows
    const collator = new Intl.Collator('zh-CN', { numeric: true })
    return [...rows].sort((a, b) => {
      const x = column.value(a),
        y = column.value(b)
      const cmp =
        typeof x === 'number' && typeof y === 'number' ? x - y : collator.compare(String(x), String(y))
      return sort.direction === 'ascending' ? cmp : -cmp
    })
  }, [rows, columns, sort])
  const grouped = columns.some((c) => c.group)
  const heading = grouped ? 2 : 1
  const h = Math.max(160, height)
  const count = Math.ceil(h / size) + 2 * overscan
  const first = Math.min(
    Math.max(0, sorted.length - count),
    Math.max(0, Math.floor(top / size) - overscan - heading),
  )
  const last = Math.min(first + count, sorted.length)
  useEffect(() => {
    if (editing && !sorted.slice(first, last).some((r) => rowKey(r) === editing.key)) {
      edit(undefined)
      warn('')
    }
  }, [editing, sorted, first, last, rowKey])
  const widths = columns.map((c) => Math.max(c.width ?? 148, 88))
  const offsets: number[] = []
  let width = 0
  for (const w of widths) {
    offsets.push(width)
    width += w
  }
  const groups: { start: number; title: string; span: number }[] = []
  columns.forEach((c, i) => {
    const prev = groups.at(-1)
    if (prev && prev.title === (c.group ?? '') && i !== frozen) prev.span++
    else groups.push({ start: i, title: c.group ?? '', span: 1 })
  })
  const pin = (i: number) => (i < frozen ? { left: offsets[i] } : undefined)
  function reset() {
    if (viewport.current) viewport.current.scrollTop = 0
    scroll(0)
    edit(undefined)
    warn('')
  }
  useEffect(reset, [rows.length])
  if (!columns.length) return <EmptyState title="未配置表格列" />
  function gap(n: number) {
    return (
      n > 0 && (
        <tr aria-hidden="true">
          <td colSpan={columns.length} style={{ height: size * n, padding: 0, border: 0 }} />
        </tr>
      )
    )
  }
  function finish(el: HTMLInputElement) {
    edit(undefined)
    warn('')
    const cell = el.closest('td')
    requestAnimationFrame(() => cell?.querySelector('button')?.focus({ preventScroll: true }))
  }
  return (
    <div>
      <div
        ref={viewport}
        className="fl-data-grid"
        role="region"
        aria-label={label}
        tabIndex={0}
        style={{ maxHeight: h }}
        onScroll={(e) => scroll(e.currentTarget.scrollTop)}
      >
        <table aria-label={label} aria-rowcount={sorted.length + heading} style={{ width }}>
          <colgroup>
            {columns.map((c, i) => (
              <col key={c.id} style={{ width: widths[i] }} />
            ))}
          </colgroup>
          <thead>
            {grouped && (
              <tr>
                {groups.map((g) => (
                  <th
                    key={g.start}
                    data-frozen={g.start < frozen}
                    style={pin(g.start)}
                    colSpan={g.span}
                    scope="colgroup"
                  >
                    {g.title}
                  </th>
                ))}
              </tr>
            )}
            <tr>
              {columns.map((c, i) => {
                const dir = sort?.id === c.id ? sort.direction : undefined
                return (
                  <th
                    key={c.id}
                    data-frozen={i < frozen}
                    style={{ ...pin(i), textAlign: c.align }}
                    aria-sort={dir ?? 'none'}
                    scope="col"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        reset()
                        order(
                          dir === 'descending'
                            ? undefined
                            : { id: c.id, direction: dir ? 'descending' : 'ascending' },
                        )
                      }}
                    >
                      {c.title}{' '}
                      <span aria-hidden="true">{dir === 'descending' ? '↓' : dir ? '↑' : '↕'}</span>
                    </button>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {gap(first)}
            {sorted.slice(first, last).map((row, j) => {
              const key = rowKey(row)
              return (
                <tr key={key} aria-rowindex={first + j + heading + 1}>
                  {columns.map((c, i) => {
                    const data = c.value(row)
                    const shown = c.render ? c.render(row) : data
                    const name = c.title + ' · ' + String(key)
                    return (
                      <td
                        key={c.id}
                        data-frozen={i < frozen}
                        style={{ ...pin(i), textAlign: c.align }}
                        title={String(data)}
                      >
                        {c.editable && onEdit ? (
                          editing?.id === c.id && editing.key === key ? (
                            <input
                              autoFocus
                              aria-label={name}
                              aria-invalid={!!error}
                              value={editing.text}
                              onFocus={(e) => e.target.select()}
                              onChange={(e) => {
                                warn('')
                                edit({ ...editing, text: e.target.value })
                              }}
                              onBlur={() => {
                                edit(undefined)
                                warn('')
                              }}
                              onKeyDown={(e) => {
                                if (e.nativeEvent.isComposing) return
                                if (e.key === 'Escape') {
                                  e.preventDefault()
                                  finish(e.currentTarget)
                                }
                                if (e.key === 'Enter') {
                                  e.preventDefault()
                                  const message = c.validate?.(editing.text, row)
                                  if (message) {
                                    warn(message)
                                    return
                                  }
                                  if (String(data) !== editing.text)
                                    onEdit({ row, column: c.id, value: editing.text })
                                  finish(e.currentTarget)
                                }
                              }}
                            />
                          ) : (
                            <button
                              type="button"
                              aria-label={'编辑 ' + name}
                              onClick={() => {
                                warn('')
                                edit({ id: c.id, key, text: String(data) })
                              }}
                            >
                              {shown} <span aria-hidden="true">✎</span>
                            </button>
                          )
                        ) : (
                          <div>{shown}</div>
                        )}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
            {gap(sorted.length - last)}
          </tbody>
        </table>
        {!rows.length && <EmptyState title="没有匹配记录" />}
      </div>
      {error && (
        <p role="alert" style={{ color: 'var(--vc-danger)' }}>
          {error}
        </p>
      )}
    </div>
  )
}
