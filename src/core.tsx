import { Transition, type TransitionEffect } from './transition.js'
import { Picker } from './pickers.js'
import { forwardRef, useLayoutEffect, useId, useRef } from 'react'
import type { ComponentPropsWithoutRef, CSSProperties, Key, ReactNode } from 'react'
import { themeId } from './index.js'
import type { ThemeOptions } from './types.js'

type Box = ComponentPropsWithoutRef<'div'>
type Tone = 'neutral' | 'positive' | 'danger'
const cx = (...names: Array<string | undefined>) => names.filter(Boolean).join(' ')

export function Theme({
  theme,
  mode = 'light',
  density = 'regular',
  className,
  ...props
}: Box & ThemeOptions) {
  return (
    <div
      {...props}
      className={cx('fl', className)}
      data-theme={themeId(theme)}
      data-mode={mode}
      data-density={density}
    />
  )
}

export function Stack({ className, ...props }: Box) {
  return <div {...props} className={cx('fl-stack', className)} />
}

export function Row({ className, ...props }: Box) {
  return <div {...props} className={cx('fl-row', className)} />
}

export function Grid({ minWidth = 230, style, className, ...props }: Box & { minWidth?: number }) {
  return (
    <div
      {...props}
      className={cx('fl-grid', className)}
      style={{ '--fl-min': minWidth + 'px', ...style } as CSSProperties}
    />
  )
}

export function Card({ className, ...props }: Box) {
  return <div {...props} className={cx('fl-card', className)} />
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="fl-header">
      <div>
        <h1>{title}</h1>
        {description && <div className="fl-muted">{description}</div>}
      </div>
      {actions}
    </div>
  )
}

export const Button = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<'button'> & {
    variant?: 'primary' | 'outline' | 'quiet' | 'danger'
    busy?: boolean
  }
>(function Button(
  { variant = 'primary', type = 'button', className, busy, disabled, children, ...props },
  ref,
) {
  return (
    <button
      {...props}
      ref={ref}
      type={type}
      className={cx('fl-button', className)}
      data-variant={variant}
      aria-busy={busy}
      disabled={busy || disabled}
    >
      {children}
    </button>
  )
})

export function Badge({
  tone = 'neutral',
  className,
  ...props
}: ComponentPropsWithoutRef<'span'> & { tone?: Tone }) {
  return <span {...props} className={cx('fl-badge', className)} data-tone={tone} />
}

export function Alert({ tone = 'neutral', className, ...props }: Box & { tone?: Tone }) {
  return (
    <div
      role={tone === 'danger' ? 'alert' : 'status'}
      {...props}
      className={cx('fl-alert', className)}
      data-tone={tone}
    />
  )
}

export function Stat({
  label,
  value,
  note,
}: {
  label: ReactNode
  value: ReactNode
  note?: ReactNode
}) {
  return (
    <Card className="fl-stat">
      <div className="fl-muted">{label}</div>
      <strong>{value}</strong>
      {note}
    </Card>
  )
}

type FieldProps = { label: ReactNode; error?: string }
export const Input = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<'input'> & FieldProps>(
  function Input({ label, error, id, className, 'aria-describedby': description, ...props }, ref) {
    const generated = useId()
    const inputId = id ?? generated
    if (['color', 'time', 'date', 'file'].includes(props.type ?? ''))
      return (
        <Picker
          {...props}
          className={className}
          ref={ref}
          id={inputId}
          error={error}
          aria-describedby={description}
          label={label}
        />
      )
    return (
      <div className="fl-field">
        {label != null && <label htmlFor={inputId}>{label}</label>}
        <input
          {...props}
          id={inputId}
          ref={ref}
          className={cx('fl-control', className)}
          aria-invalid={error ? true : props['aria-invalid']}
          aria-describedby={cx(description, error ? inputId + '-error' : undefined) || undefined}
        />
        {error && (
          <span role="alert" id={inputId + '-error'}>
            {error}
          </span>
        )}
      </div>
    )
  },
)

export { Select } from './select.js'

export function Switch({
  label,
  ...props
}: Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'role'> & { label: ReactNode }) {
  return (
    <label className="fl-switch">
      <input {...props} type="checkbox" role="switch" />
      {label}
    </label>
  )
}

export function Segmented({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: ReadonlyArray<{ value: string; label: ReactNode }>
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div role="group" aria-label={label} className="fl-segmented">
      {options.map((item) => (
        <Button
          key={item.value}
          variant="quiet"
          aria-pressed={item.value === value}
          onClick={() => onChange(item.value)}
        >
          {item.label}
        </Button>
      ))}
    </div>
  )
}

export function EmptyState({ title, action }: { title: ReactNode; action?: ReactNode }) {
  return (
    <div className="fl-empty">
      <div>{title}</div>
      {action}
    </div>
  )
}

export type Column<T> = {
  id: string
  header: ReactNode
  cell: (row: T) => ReactNode
  align?: 'left' | 'right' | 'center'
}
export function DataTable<T>({
  label,
  columns,
  rows,
  rowKey,
  empty = '暂无数据',
}: {
  label: string
  columns: ReadonlyArray<Column<T>>
  rows: readonly T[]
  rowKey: (row: T) => Key
  empty?: ReactNode
}) {
  return (
    <div className="fl-table" role="region" aria-label={label} tabIndex={0}>
      <table aria-label={label}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.id} scope="col" style={{ textAlign: col.align }}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((col) => (
                <td key={col.id} style={{ textAlign: col.align }}>
                  {col.cell(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <EmptyState title={empty} />}
    </div>
  )
}

export function Dialog({
  open,
  title,
  onClose,
  children,
  closeLabel = '关闭',
  placement = 'center',
  transition,
}: {
  open: boolean
  title: ReactNode
  onClose: () => void
  children: ReactNode
  closeLabel?: string
  placement?: 'center' | 'end'
  transition?: TransitionEffect
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  useLayoutEffect(() => {
    const node = ref.current!
    if (open && !node.open) node.showModal()
    if (!open && node.open && !transition) node.close()
  }, [open, transition])
  const content = (
    <>
      <div className="fl-header">
        <h2 id={titleId}>{title}</h2>
        <Button variant="quiet" aria-label={closeLabel} onClick={onClose}>
          ×
        </Button>
      </div>
      {children}
    </>
  )
  return (
    <dialog
      ref={ref}
      className="fl-dialog"
      data-transition={transition}
      data-placement={placement}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClose={(event) => {
        if (open && !event.currentTarget.open) onClose()
      }}
    >
      {transition ? (
        <Transition
          open={open}
          effect={transition}
          onExited={() => {
            if (!open) ref.current?.close()
          }}
        >
          <div className="fl-dialog-panel">{content}</div>
        </Transition>
      ) : (
        content
      )}
    </dialog>
  )
}

export function Trend({ values, label }: { values: readonly number[]; label: string }) {
  const id = 'fl-' + useId().replaceAll(':', '')
  if (!values.length || !values.every(Number.isFinite)) return <EmptyState title="暂无有效数据" />
  let min = values[0],
    max = min
  for (const n of values) {
    min = Math.min(min, n)
    max = Math.max(max, n)
  }
  const points = values.map((n, i) => [
    (i * 600) / Math.max(1, values.length - 1),
    min === max ? 80 : 150 - (140 * (n - min)) / (max - min),
  ])
  const line = points.map((point) => point.join(',')).join(' ')
  return (
    <svg
      className="fl-trend"
      role="img"
      aria-label={label}
      viewBox="0 0 600 160"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".26" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 10H600M0 80H600M0 150H600" stroke="var(--vc-rule)" strokeDasharray="4 6" />
      {values.length === 1 ? (
        <circle cx="300" cy="80" r="5" fill="currentColor" />
      ) : (
        <>
          <polygon points={`0,160 ${line} 600,160`} fill={`url(#${id})`} />
          <polyline
            points={line}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </>
      )}
    </svg>
  )
}
