import { forwardRef, useCallback, useEffect, useId, useImperativeHandle, useRef, useState } from 'react'
import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import { useLayout, usePopup } from './popup.js'

type InputProps = ComponentPropsWithoutRef<'input'> & { label: ReactNode; error?: string; id: string }
const pad = (n: number) => String(n).padStart(2, '0')
const iso = (d: Date) =>
  String(d.getFullYear()).padStart(4, '0') + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
const palette = [
  '#08675e',
  '#16634a',
  '#437b22',
  '#a56a08',
  '#ba4b18',
  '#b92f44',
  '#a22079',
  '#7944ac',
  '#504abe',
  '#235fcb',
  '#147e9d',
  '#18202e',
  '#83e2c2',
  '#e0be70',
  '#f38aa7',
  '#bec4ff',
  '#7fc3f7',
  '#ffffff',
]
function Calendar({
  value,
  min,
  max,
  choose,
}: {
  value: string
  min?: string
  max?: string
  choose: (v: string) => void
}) {
  const today = iso(new Date())
  const [month, setMonth] = useState(() => new Date((value || min || max || today) + 'T12:00:00'))
  const year = month.getFullYear(),
    m = month.getMonth()
  const start = new Date(year, m, 1),
    n = new Date(year, m + 1, 0).getDate()
  const blocked = (date: string) => !!((min && date < min) || (max && date > max))
  function move(delta: number) {
    setMonth(new Date(year, m + delta, 1))
  }
  return (
    <>
      <div className="fl-month">
        <button
          type="button"
          aria-label="上个月"
          disabled={!!min && min >= iso(start)}
          onClick={() => move(-1)}
        >
          ‹
        </button>
        <strong aria-live="polite">
          {year} 年 {m + 1} 月
        </strong>
        <button
          type="button"
          aria-label="下个月"
          disabled={!!max && max <= iso(new Date(year, m, n))}
          onClick={() => move(1)}
        >
          ›
        </button>
      </div>
      <div className="fl-days">
        {Array.from('一二三四五六日', (day) => (
          <span key={day}>{day}</span>
        ))}
        {Array.from({ length: n }, (_, i) => {
          const date = iso(new Date(year, m, i + 1))
          return (
            <button
              key={date}
              type="button"
              aria-label={date}
              style={{ gridColumn: i === 0 ? ((start.getDay() + 6) % 7) + 1 : undefined }}
              aria-current={date === today ? 'date' : undefined}
              disabled={blocked(date)}
              aria-pressed={date === value}
              onClick={() => choose(date)}
            >
              {i + 1}
            </button>
          )
        })}
      </div>
      <button type="button" disabled={blocked(today)} onClick={() => choose(today)}>
        今天
      </button>
    </>
  )
}
function Clock({
  value,
  choose,
  min,
  max,
  step,
}: {
  value: string
  choose: (v: string) => void
  min?: string
  max?: string
  step?: string | number
}) {
  const [time, setTime] = useState(value || min || '09:00')
  const parts = time.split(':')
  const seconds = Number(step) < 60 || parts.length > 2
  const invalid =
    min && max && min > max ? time > max && time < min : !!((min && time < min) || (max && time > max))
  return (
    <>
      <div className="fl-clock">
        {['时', '分', '秒'].slice(0, seconds ? 3 : 2).map((label, i) => (
          <div key={label}>
            <strong>{label}</strong>
            <div
              ref={(el) => {
                if (el) {
                  const active = el.querySelector<HTMLElement>('[aria-pressed=true]')
                  if (active) el.scrollTop = active.offsetTop - 52
                }
              }}
            >
              {Array.from({ length: i === 0 ? 24 : 60 }, (_, j) => (
                <button
                  type="button"
                  key={j}
                  aria-pressed={(parts[i] ?? '00') === pad(j)}
                  aria-label={j + label}
                  onClick={() => {
                    const next = [parts[0], parts[1], parts[2] ?? '00']
                    next[i] = pad(j)
                    setTime(next.slice(0, seconds ? 3 : 2).join(':'))
                  }}
                >
                  {pad(j)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button type="button" disabled={invalid} onClick={() => choose(time)}>
        确定时间
      </button>
    </>
  )
}

export const Picker = forwardRef<HTMLInputElement, InputProps>(function Picker(
  { id, label, error, type, autoFocus, tabIndex, className, ...props },
  ref,
) {
  const native = useRef<HTMLInputElement>(null),
    control = useRef<HTMLInputElement>(null)
  const anchor = useRef<HTMLDivElement>(null),
    panel = useRef<HTMLDivElement>(null),
    toggle = useRef<HTMLButtonElement>(null)
  const pid = useId(),
    textId = id + '-edit'
  useImperativeHandle(ref, () => native.current!, [])
  const [open, setOpen] = useState(false)
  const [value, display] = useState(String(props.value ?? props.defaultValue ?? ''))
  const close = useCallback(() => setOpen(false), [])
  usePopup(open, anchor, panel, close, type === 'date' ? 294 : 230)
  const sync = useCallback(() => {
    const el = native.current
    if (!el) return
    display(type === 'file' ? Array.from(el.files ?? [], (f) => f.name).join('、') : el.value)
    control.current?.setCustomValidity('')
  }, [type])
  useLayout(() => {
    sync()
    if (props.disabled || props.readOnly) close()
  }, [props.value, props.disabled, props.readOnly, sync, close])
  useEffect(() => {
    const form = native.current?.form
    const reset = () => {
      close()
      queueMicrotask(sync)
    }
    form?.addEventListener('reset', reset)
    return () => form?.removeEventListener('reset', reset)
  }, [sync, close, props.form])
  function commit(next: string) {
    const el = native.current!
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!
    setValue.call(el, next)
    el.dispatchEvent(new Event('input', { bubbles: true }))
    el.dispatchEvent(new Event('change', { bubbles: true }))
    sync()
  }
  function choose(next: string) {
    commit(next)
    close()
    toggle.current?.focus({ preventScroll: true })
  }
  const hint = type === 'date' ? 'YYYY-MM-DD' : type === 'time' ? 'HH:mm' : '#RRGGBB'
  const invalid = error ? true : props['aria-invalid']
  const described =
    [props['aria-describedby'], error ? id + '-error' : ''].filter(Boolean).join(' ') || undefined
  const min = props.min === undefined ? undefined : String(props.min),
    max = props.max === undefined ? undefined : String(props.max)
  const file = type === 'file'
  const paths =
    type === 'date'
      ? 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4'
      : type === 'time'
        ? 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2'
        : 'M12 16V4m-5 5 5-5 5 5M4 15v5h16v-5'
  return (
    <div
      className="fl-field"
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          e.stopPropagation()
          e.preventDefault()
          close()
          toggle.current?.focus()
        }
      }}
    >
      <label htmlFor={file ? id : textId}>{label}</label>
      <input
        {...props}
        aria-label={undefined}
        aria-labelledby={undefined}
        type={type}
        id={id}
        ref={native}
        className="fl-proxy"
        aria-hidden="true"
        tabIndex={-1}
        onFocus={(e) => {
          props.onFocus?.(e)
          if (file) toggle.current?.focus()
          else control.current?.focus()
        }}
        onChange={(e) => {
          props.onChange?.(e)
          sync()
        }}
      />
      <div className="fl-input-wrap" ref={anchor}>
        {!file && (
          <input
            type="text"
            ref={control}
            className={'fl-control ' + (className ?? '')}
            id={textId}
            placeholder={hint}
            value={value}
            form={props.form}
            autoFocus={autoFocus}
            tabIndex={tabIndex}
            aria-invalid={invalid}
            aria-label={props['aria-label']}
            aria-labelledby={props['aria-labelledby']}
            aria-describedby={described}
            required={props.required}
            disabled={props.disabled}
            readOnly={props.readOnly}
            onChange={(e) => {
              const s = e.target.value
              const test = document.createElement('input')
              test.type = type!
              test.value = s
              if ((type !== 'color' && s === '') || (s && test.value === s.toLowerCase())) commit(s)
              else {
                display(s)
                e.target.setCustomValidity('请按 ' + hint + ' 格式输入')
              }
            }}
            onBlur={() => {
              if (!control.current?.validity.customError) sync()
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' && !props.readOnly) {
                e.preventDefault()
                setOpen(true)
                toggle.current?.focus()
              }
            }}
          />
        )}
        <button
          ref={toggle}
          type="button"
          className={file ? 'fl-control fl-file' : 'fl-pick-trigger'}
          aria-label={
            file
              ? undefined
              : '打开' +
                (type === 'date' ? '日历' : type === 'time' ? '时钟' : '色板') +
                ' · ' +
                (typeof label === 'string' ? label : '选择')
          }
          aria-expanded={file ? undefined : open}
          aria-controls={open ? pid : undefined}
          aria-haspopup={file ? undefined : 'dialog'}
          aria-invalid={file ? invalid : undefined}
          aria-describedby={file ? described : undefined}
          disabled={props.disabled || props.readOnly}
          onClick={() => {
            if (file) native.current?.click()
            else setOpen(!open)
          }}
        >
          {type === 'color' ? (
            <span
              className="fl-swatch"
              style={{ backgroundColor: /^#[0-9a-f]{6}$/i.test(value) ? value : undefined }}
            />
          ) : (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              aria-hidden="true"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            >
              <path d={paths} />
            </svg>
          )}
          {file && (
            <>
              <strong>选择文件</strong>
              <span>{value || '未选择'}</span>
            </>
          )}
        </button>
      </div>
      {open && (
        <div
          ref={panel}
          id={pid}
          role="dialog"
          aria-label={type === 'date' ? '日期选择' : type === 'time' ? '时间选择' : '颜色选择'}
          className="fl-layer fl-picker"
        >
          {type === 'date' ? (
            <Calendar value={native.current?.value ?? ''} min={min} max={max} choose={choose} />
          ) : type === 'time' ? (
            <Clock
              step={props.step}
              min={min}
              max={max}
              value={native.current?.value ?? ''}
              choose={choose}
            />
          ) : (
            <>
              <div className="fl-colors">
                {palette.map((c) => (
                  <button
                    type="button"
                    key={c}
                    style={{ backgroundColor: c }}
                    aria-label={c}
                    aria-pressed={value.toLowerCase() === c}
                    onClick={() => choose(c)}
                  />
                ))}
              </div>
              <div className="fl-option-group">也可直接输入十六进制色值</div>
            </>
          )}
          {!props.required && type !== 'color' && (
            <button type="button" onClick={() => choose('')}>
              清空
            </button>
          )}
        </div>
      )}
      {error && (
        <span role="alert" id={id + '-error'}>
          {error}
        </span>
      )}
    </div>
  )
})
