import { usePopup, useLayout } from './popup.js'
import { useId, useRef, useState, useCallback } from 'react'
import type { ComponentPropsWithoutRef as Props, ReactNode } from 'react'
import { Button, Dialog, Row, Stack, Input } from './core.js'

type Label = { label: string }
export function Checkbox({ label, ...props }: Label & Omit<Props<'input'>, 'type'>) {
  return (
    <label className="fl-check">
      <input {...props} type="checkbox" />
      {label}
    </label>
  )
}
export function Textarea({
  label,
  id,
  error,
  ...props
}: Label & Props<'textarea'> & { error?: string }) {
  const auto = useId(),
    key = id ?? auto
  return (
    <div className="fl-field">
      <label htmlFor={key}>{label}</label>
      <textarea
        rows={4}
        {...props}
        className={'fl-control ' + (props.className ?? '')}
        id={key}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={error ? key + '-err' : props['aria-describedby']}
      />
      {error && (
        <span id={key + '-err'} role="alert">
          {error}
        </span>
      )}
    </div>
  )
}
export function PasswordInput({ label, ...props }: Omit<Props<typeof Input>, 'type'>) {
  const [show, set] = useState(false)
  return (
    <div className="fl-pair">
      <Input {...props} label={label} type={show ? 'text' : 'password'} />
      <Button
        variant="outline"
        aria-pressed={show}
        disabled={props.disabled}
        onClick={() => set(!show)}
      >
        {show ? '隐藏' : '显示'}
      </Button>
    </div>
  )
}
type Choice = { label: string; value: string }
type Picker = Label & { options: readonly Choice[]; value: string; onChange: (v: string) => void }
export function RadioGroup({ label, options, value, onChange }: Picker) {
  const id = useId()
  return (
    <fieldset className="fl-radios">
      <legend>{label}</legend>
      <Row>
        {options.map((o) => (
          <label className="fl-check" key={o.value}>
            <input
              type="radio"
              name={id}
              value={o.value}
              checked={value === o.value}
              onChange={() => onChange(o.value)}
            />
            {o.label}
          </label>
        ))}
      </Row>
    </fieldset>
  )
}
export function SearchField({
  label,
  value,
  onChange,
  placeholder,
}: Label & { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <Input
      label={label}
      type="search"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.currentTarget.value)}
    />
  )
}
export function RangeField({
  label,
  min = 0,
  max = 100,
  value,
  onChange,
  step = 1,
  unit = '',
}: Label & {
  min?: number
  max?: number
  value: number
  onChange: (n: number) => void
  step?: number
  unit?: string
}) {
  const id = useId()
  return (
    <div className="fl-field">
      <label htmlFor={id}>
        {label} · {value}
        {unit}
      </label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={value + unit}
        onChange={(e) => onChange(e.target.valueAsNumber)}
        id={id}
      />
    </div>
  )
}
export function TagEditor({
  label,
  value,
  onChange,
}: Label & { value: readonly string[]; onChange: (tags: string[]) => void }) {
  const [draft, set] = useState('')
  const add = () => {
    const next = draft.trim()
    if (next && !value.includes(next)) onChange([...value, next])
    set('')
  }
  return (
    <Stack>
      <div className="fl-pair">
        <Input
          label={label}
          value={draft}
          onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.nativeEvent.isComposing) {
              e.preventDefault()
              add()
            }
          }}
        />
        <Button
          variant="outline"
          disabled={!draft.trim() || value.includes(draft.trim())}
          onClick={add}
        >
          添加
        </Button>
      </div>
      <Row>
        {value.map((tag) => (
          <Button
            key={tag}
            variant="outline"
            aria-label={'移除 ' + tag}
            onClick={() => onChange(value.filter((t) => t !== tag))}
          >
            {tag} ×
          </Button>
        ))}
      </Row>
    </Stack>
  )
}
export function Drawer(props: Omit<Props<typeof Dialog>, 'placement'>) {
  return <Dialog {...props} placement="end" />
}
export function ConfirmDialog({
  open,
  title,
  children,
  onClose,
  onConfirm,
  closeLabel,
  confirm = '确认',
  danger = false,
}: Omit<Props<typeof Dialog>, 'placement'> & {
  onConfirm: () => void
  confirm?: string
  danger?: boolean
}) {
  return (
    <Dialog open={open} title={title} onClose={onClose} closeLabel={closeLabel}>
      <Stack>
        {children}
        <Row>
          <Button variant="outline" onClick={onClose}>
            取消
          </Button>
          <Button variant={danger ? 'danger' : 'primary'} onClick={onConfirm}>
            {confirm}
          </Button>
        </Row>
      </Stack>
    </Dialog>
  )
}
export function Popover({
  label,
  children,
}: Label & { children: ReactNode | ((close: () => void) => ReactNode) }) {
  const [open, set] = useState(false),
    root = useRef<HTMLDivElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    id = useId()
  function close() {
    set(false)
    trigger.current?.focus()
  }
  const panel = useRef<HTMLDivElement>(null)
  const dismiss = useCallback(() => set(false), [])
  usePopup(open, trigger, panel, dismiss, 210)
  useLayout(() => {
    if (open)
      panel.current
        ?.querySelector<HTMLButtonElement>('.fl-menu button:enabled')
        ?.focus({ preventScroll: true })
  }, [open])
  return (
    <div
      ref={root}
      className="fl-pop"

      onKeyDown={(e) => {
        if (open && ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
          const choices = Array.from(
            panel.current?.querySelectorAll<HTMLButtonElement>('.fl-menu button:enabled') ?? [],
          )
          if (choices.length) {
            e.preventDefault()
            const index = choices.indexOf(document.activeElement as HTMLButtonElement)
            const i =
              e.key === 'Home'
                ? 0
                : e.key === 'End'
                  ? choices.length - 1
                  : (index + (e.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length
            choices[i].focus()
          }
        }
        if (open && e.key === 'Escape') {
          e.stopPropagation()
          e.preventDefault()
          close()
        }
      }}
    >
      <Button
        ref={trigger}
        variant="outline"
        aria-controls={open ? id : undefined}
        aria-expanded={open}
        onClick={() => set(!open)}
      >
        {label}
        <svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="m4 6 4 4 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      </Button>
      {open && (
        <div className="fl-layer fl-pop-panel" id={id} ref={panel}>
          {typeof children === 'function' ? children(close) : children}
        </div>
      )}
    </div>
  )
}
export function ActionMenu({
  label,
  items,
}: Label & { items: readonly { label: string; action: () => void; disabled?: boolean }[] }) {
  return (
    <Popover label={label}>
      {(close) => (
        <div className="fl-menu" role="group" aria-label={label}>
          {items.map((i) => (
            <Button
              key={i.label}
              variant="quiet"
              disabled={i.disabled}
              onClick={() => {
                close()
                i.action()
              }}
            >
              {i.label}
            </Button>
          ))}
        </div>
      )}
    </Popover>
  )
}
export function Breadcrumbs({
  items,
  label = '位置',
}: {
  items: readonly { label: string; href?: string }[]
  label?: string
}) {
  return (
    <nav aria-label={label} className="fl-crumbs">
      {items.map(({ label, href }, i) => (
        <span key={i} aria-current={i === items.length - 1 ? 'page' : undefined}>
          {i > 0 && <span aria-hidden="true"> / </span>}
          {href ? <a href={href}>{label}</a> : label}
        </span>
      ))}
    </nav>
  )
}
export function Pagination({
  page,
  total,
  onChange,
  label = '分页',
}: {
  page: number
  total: number
  onChange: (page: number) => void
  label?: string
}) {
  const count = Math.max(1, Math.floor(total)),
    n = Math.min(count, Math.max(1, Math.floor(page)))
  return (
    <nav aria-label={label}>
      <Row>
        <Button variant="outline" disabled={n <= 1} onClick={() => onChange(n - 1)}>
          上页
        </Button>
        <span aria-live="polite">
          {n} / {count}
        </span>
        <Button variant="outline" disabled={n >= count} onClick={() => onChange(n + 1)}>
          下页
        </Button>
      </Row>
    </nav>
  )
}
export function Tabs({
  label,
  items,
}: Label & { items: readonly { label: string; content: ReactNode }[] }) {
  const id = useId(),
    [active, set] = useState(0),
    selected = items[active] ? active : 0
  if (!items.length) return null
  return (
    <Stack>
      <div className="fl-tabs" role="tablist" aria-label={label}>
        {items.map(({ label }, i) => (
          <button
            type="button"
            role="tab"
            id={id + 't' + i}
            key={i}
            aria-selected={selected === i}
            aria-controls={id + 'p' + i}
            tabIndex={selected === i ? 0 : -1}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              const next = (
                { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: items.length - 1 } as Record<
                  string,
                  number
                >
              )[e.key]
              if (typeof next === 'number') {
                e.preventDefault()
                const n = (next + items.length) % items.length
                set(n)
                document.getElementById(id + 't' + n)?.focus()
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {items.map(({ content }, i) => (
        <div
          key={i}
          role="tabpanel"
          hidden={selected !== i}
          id={id + 'p' + i}
          aria-labelledby={id + 't' + i}
          tabIndex={0}
        >
          {content}
        </div>
      ))}
    </Stack>
  )
}
export function Accordion({ items }: { items: readonly { label: string; content: ReactNode }[] }) {
  return (
    <div className="fl-accordion">
      {items.map((i) => (
        <details key={i.label}>
          <summary>{i.label}</summary>
          {i.content}
        </details>
      ))}
    </div>
  )
}
export function Steps({ steps, current }: { steps: readonly string[]; current: number }) {
  return (
    <ol className="fl-steps">
      {steps.map((s, i) => (
        <li key={i} aria-current={i === current ? 'step' : undefined} data-done={i < current}>
          <b>{i < current ? '✓' : i + 1}</b>
          {s}
        </li>
      ))}
    </ol>
  )
}
export function Toast({ children, onDismiss }: { children: ReactNode; onDismiss: () => void }) {
  return (
    <div className="fl-toast">
      <div role="status">{children}</div>
      <Button variant="quiet" aria-label="关闭提示" onClick={onDismiss}>
        ×
      </Button>
    </div>
  )
}
export function Skeleton({ label = '加载中', lines = 3 }: { label?: string; lines?: number }) {
  return (
    <div className="fl-skeleton" role="status" aria-label={label}>
      {Array.from({ length: lines }, (_, i) => (
        <i key={i} />
      ))}
    </div>
  )
}
