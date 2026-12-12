import { forwardRef, useCallback, useEffect, useId, useImperativeHandle, useRef, useState } from 'react'
import type { ComponentPropsWithoutRef, ReactNode, KeyboardEvent } from 'react'
import { useLayout, usePopup } from './popup.js'

type Props = ComponentPropsWithoutRef<'select'> & { label: ReactNode; error?: string }
export const Select = forwardRef<HTMLSelectElement, Props>(function Select(
  {
    label,
    id,
    className = '',
    error,
    autoFocus,
    tabIndex,
    'aria-label': aria,
    'aria-labelledby': by,
    ...props
  },
  ref,
) {
  const generated = useId(),
    key = id ?? generated,
    list = key + '-list'
  const native = useRef<HTMLSelectElement>(null),
    trigger = useRef<HTMLButtonElement>(null),
    panel = useRef<HTMLDivElement>(null)
  useImperativeHandle(ref, () => native.current!, [])
  const [caption, setCaption] = useState(''),
    [open, setOpen] = useState(false),
    [active, highlight] = useState(-1)
  const typing = useRef({ query: '', at: 0 })
  const close = useCallback(() => {
    setOpen(false)
    typing.current.query = ''
  }, [])
  usePopup(open, trigger, panel, close)
  const sync = useCallback(() => {
    const el = native.current
    if (el) setCaption(Array.from(el.selectedOptions, (o) => o.label).join('、'))
  }, [])
  useLayout(() => {
    sync()
    if (props.disabled) close()
  }, [sync, close, props.value, props.disabled, props.children, props.multiple])
  useEffect(() => {
    const el = native.current!,
      form = el.form
    const reset = () => {
      queueMicrotask(sync)
      close()
    }
    form?.addEventListener('reset', reset)
    return () => form?.removeEventListener('reset', reset)
  }, [sync, close, props.form])
  const items = () => Array.from(native.current?.options ?? [])
  const available = (o: HTMLOptionElement) =>
    !o.hidden && !o.disabled && !o.closest('optgroup[disabled],optgroup[hidden]')
  const enabled = () => items().filter(available)
  function reveal() {
    const first = enabled()
    highlight((first.find((o) => o.selected) ?? first[0])?.index ?? -1)
    setOpen(true)
  }
  useLayout(() => {
    if (!open) return
    const node = panel.current?.querySelector<HTMLElement>('[data-current=true]')
    const area = panel.current
    if (!node || !area) return
    const edge = area.getBoundingClientRect(),
      rect = node.getBoundingClientRect()
    if (rect.top < edge.top + 5) area.scrollTop += rect.top - edge.top - 5
    else if (rect.bottom > edge.bottom - 5) area.scrollTop += rect.bottom - edge.bottom + 5
  }, [open, active])
  function pick(i: number) {
    const el = native.current!,
      opt = el.options[i]
    if (!opt || !available(opt) || el.matches(':disabled')) return
    if (!el.multiple) close()
    trigger.current?.focus({ preventScroll: true })
    if (el.multiple) opt.selected = !opt.selected
    else if (el.selectedIndex !== i) el.selectedIndex = i
    else return
    el.dispatchEvent(new Event('input', { bubbles: true }))
    el.dispatchEvent(new Event('change', { bubbles: true }))
    sync()
  }
  function keys(e: KeyboardEvent<HTMLButtonElement>) {
    if (e.key === 'Tab') {
      close()
      return
    }
    if (e.key === 'Escape' && open) {
      e.preventDefault()
      e.stopPropagation()
      close()
      return
    }
    if (e.metaKey || e.ctrlKey) return
    const choices = enabled(),
      idx = choices.findIndex((o) => o.index === active)
    if (['Enter', ' '].includes(e.key)) {
      e.preventDefault()
      if (open) pick(active)
      else reveal()
      return
    }
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
      e.preventDefault()
      if (!open && e.key.startsWith('Arrow')) {
        reveal()
        return
      }
      const next =
        e.key === 'Home'
          ? 0
          : e.key === 'End'
            ? choices.length - 1
            : idx + (e.key === 'ArrowDown' ? 1 : -1)
      highlight(choices[Math.max(0, Math.min(choices.length - 1, next))]?.index ?? -1)
      setOpen(true)
    } else if (e.key.length === 1 && !e.altKey) {
      e.preventDefault()
      const time = Date.now(),
        t = typing.current
      t.query = (time - t.at < 700 ? t.query : '') + e.key.toLowerCase()
      t.at = time
      const match = choices.find((o) => o.label.toLowerCase().startsWith(t.query))
      if (match) {
        highlight(match.index)
        setOpen(true)
      }
    }
  }
  const described =
    [props['aria-describedby'], error ? key + '-error' : ''].filter(Boolean).join(' ') || undefined
  return (
    <div className="fl-field fl-select">
      {label != null && (
        <label id={key + '-label'} htmlFor={key + '-trigger'}>
          {label}
        </label>
      )}
      <select
        {...props}
        ref={native}
        className={'fl-proxy ' + className}
        id={key}
        tabIndex={-1}
        aria-hidden="true"
        onFocus={(e) => {
          props.onFocus?.(e)
          trigger.current?.focus()
        }}
        onChange={(e) => {
          props.onChange?.(e)
          sync()
        }}
      />
      <button
        type="button"
        role="combobox"
        ref={trigger}
        className={'fl-control fl-select-trigger ' + className}
        id={key + '-trigger'}
        disabled={props.disabled}
        autoFocus={autoFocus}
        tabIndex={tabIndex}
        aria-label={aria}
        aria-labelledby={by ?? (!aria && label != null ? key + '-label' : undefined)}
        aria-describedby={described}
        aria-expanded={open}
        aria-controls={open ? list : undefined}
        aria-required={props.required}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-haspopup="listbox"
        aria-activedescendant={open && active >= 0 ? list + '-' + active : undefined}
        onKeyDown={keys}
        onClick={() => {
          if (open) close()
          else reveal()
        }}
      >
        <span>{caption || '请选择'}</span>
        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16">
          <path
            d="m4 6 4 4 4-4"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      {open && (
        <div
          ref={panel}
          className="fl-layer fl-options"
          role="listbox"
          id={list}
          aria-multiselectable={props.multiple || undefined}
          aria-label={aria}
          aria-labelledby={by ?? (!aria && label != null ? key + '-label' : undefined)}
          onMouseDown={(e) => e.preventDefault()}
        >
          {items()
            .filter((o) => !o.hidden && !o.closest('optgroup[hidden]'))
            .map((o) => {
              const group = o.closest('optgroup')
              return (
                <div key={o.index} role="presentation">
                  {group && group.querySelector('option') === o && (
                    <div className="fl-option-group">{group.label}</div>
                  )}
                  <div
                    id={list + '-' + o.index}
                    role="option"
                    aria-disabled={!available(o)}
                    aria-selected={o.selected}
                    data-current={active === o.index}
                    data-value={o.value}
                    onPointerMove={(e) => {
                      if (e.pointerType === 'mouse' && available(o)) highlight(o.index)
                    }}
                    onClick={() => pick(o.index)}
                  >
                    <span>{o.label}</span>
                    {o.selected && (
                      <svg width="16" height="16" aria-hidden="true" viewBox="0 0 16 16">
                        <path
                          d="m3 8 3.4 3.4L13 4.8"
                          stroke="currentColor"
                          fill="none"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    )}
                  </div>
                </div>
              )
            })}
          {!items().length && <div className="fl-option-group">暂无选项</div>}
        </div>
      )}
      {error && (
        <span role="alert" id={key + '-error'}>
          {error}
        </span>
      )}
    </div>
  )
})
