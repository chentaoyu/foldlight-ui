import { createElement as h, useEffect, useLayoutEffect, useRef, useId } from 'react'
import { catalog, properties, themes, activeEffect } from '../component-lab/catalog.js'
import { preview, unmount } from '../component-lab/examples.js'
import { bindInteraction, animate, exit, cancelExit } from '../component-lab/motion.js'
import { dismiss } from '../component-lab/controls.js'
import { library } from '../component-lab/icons.js'
import { n, btn } from '../component-lab/foundation/kit.js'
import '../component-lab/style.css'
import '../component-lab/details.css'
import '../component-lab/foundation/base.css'
import '../component-lab/interactions/style.css'

export const icons = library
const theme = themes.aurora
export const entries = Object.entries(catalog).map(
  ([key, { name, title, usage, samples, interaction }]) => ({
    key,
    name,
    title,
    usage,
    kind: interaction ? 'interaction' : 'component',
    props: properties(key, theme),
    samples,
    defaultEffect: theme.effects[key].default,
    url: 'https://chentaoyu.github.io/foldlight-ui/#/' + key,
  }),
)
const useMount = typeof document === 'undefined' ? useEffect : useLayoutEffect
const same = (a, b) =>
  Object.is(a, b) ||
  (Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => v === b[i]))
function dialog(host, p, ref) {
  const finish = (ok) =>
    exit(el, host.dataset.effect, () => {
      el.close()
      ref.current.onOpenChange?.(false)
      if (ok) ref.current.onConfirm?.()
    })
  const ok = btn(p.confirm || '确认', () => finish(true), {
    class: 'btn ' + (p.variant === 'danger' ? 'danger' : 'primary'),
  })
  const field = n('input', { 'aria-label': '输入确认文字', placeholder: p.confirmText })
  if (p.confirmText) {
    ok.disabled = true
    field.oninput = () => {
      ok.disabled = field.value !== p.confirmText
    }
  }
  const el = n(
    'dialog',
    {
      'aria-label': p.title,
      style: { width: 'min(95vw,' + ({ sm: 20, md: 25, lg: 32 }[p.width] || 25) + 'rem)' },
    },
    n('h2', {}, p.title),
    n('p', {}, p.description),
    p.confirmText && n('label', { class: 'field' }, field),
    n(
      'div',
      { class: 'row' },
      p.variant !== 'info' && btn('取消', () => finish(false), { class: 'btn neutral' }),
      ok,
    ),
  )
  el.oncancel = (e) => {
    e.preventDefault()
    finish(false)
  }
  el.onclick = (e) => {
    const b = el.getBoundingClientRect()
    if (
      e.target === el &&
      p.maskClose &&
      (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    )
      finish(false)
  }
  const show = () => {
    if (!el.open) {
      el.showModal()
      animate(el, host.dataset.effect)
      ref.current.onOpenChange?.(true)
    }
  }
  if (p.open === undefined)
    host.append(btn(p.trigger || '打开对话框', show, { class: 'btn primary' }))
  host.append(el)
  if (p.open) show()
  return () => {
    cancelExit(el)
    el.close()
  }
}
const extras = {
  Menu: ['targets'],
  Breadcrumb: ['crumbs'],
  Image: ['src'],
  Avatar: ['src'],
  Table: ['columns', 'rows', 'label'],
  Select: ['options'],
  Link: ['href'],
  Dialog: ['open', 'trigger'],
  Connectable: ['nodes'],
}
const wrappers = ['Card', 'Stack', 'Grid', 'Container', 'ScrollArea']
function layout(name, p) {
  if (name === 'Stack')
    return {
      display: 'flex',
      flexDirection: p.axis + (p.reverse ? '-reverse' : ''),
      gap: p.gap + 'px',
      flexWrap: 'wrap',
      alignItems: p.align,
      justifyContent: p.align,
    }
  if (name === 'Grid')
    return {
      display: 'grid',
      gap: p.gap + 'px',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,' + p.min + 'px),1fr))',
    }
  if (name === 'ScrollArea') return { overflow: 'auto', maxHeight: '20rem' }
  if (name === 'Container')
    return {
      maxWidth: p.fluid ? '100%' : p.width + 'px',
      marginInlineStart: p.align === 'start' ? 0 : 'auto',
      marginInlineEnd: p.align === 'end' ? 0 : 'auto',
      padding: p.gap + 'px ' + (p.gutter ? p.gap + 'px' : '0'),
    }
  return { background: 'white', borderRadius: 16, padding: 20 }
}
export function component(key) {
  const { name } = catalog[key]
  const schema = properties(key, theme)
  const defaults = Object.fromEntries(Object.entries(schema).map(([k, s]) => [k, s.value]))
  const keys = [...Object.keys(defaults), ...(extras[name] ?? [])]
  function Widget(props) {
    const id = useId(),
      host = useRef(null),
      state = useRef(null),
      ref = useRef(props)
    const composed = props.children != null && wrappers.includes(name)
    const values = Object.fromEntries(keys.map((k) => [k, props[k] ?? defaults[k]]))
    if (key === 'b' && props.children != null) values.label = String(props.children)
    if (key === 's' && values.options && !props.value) values.value = []
    if (
      key === 't' &&
      (values.rows || values.columns) &&
      (!Array.isArray(values.rows) || !Array.isArray(values.columns) || values.columns.length < 2)
    )
      throw Error('Table requires rows and at least two columns')
    if (key === 'menu' && values.targets && !Object.hasOwn(values.targets, values.active))
      values.active = Object.keys(values.targets)[0] ?? ''
    if (
      key === 'breadcrumb' &&
      values.crumbs?.some(
        (c) => c.href && !/^https?:$/.test(new URL(c.href, 'https://example.org').protocol),
      )
    )
      throw Error('Invalid breadcrumb href')
    if (
      key === 'link' &&
      values.href &&
      !/^https?:$/.test(new URL(values.href, 'https://example.org').protocol)
    )
      throw Error('Link expects an HTTP(S) URL or relative path')
    useMount(() => {
      if (composed) return
      const root = host.current
      const stage = document.createElement('div')
      stage.className = 'stage stage-' + key
      stage.dataset.component = name
      root.append(stage)
      bindInteraction(stage)
      state.current = { stage, extra: {} }
      return () => {
        dismiss(root)
        unmount(stage)
        state.current.dispose?.()
        stage.remove()
        state.current = null
      }
    }, [composed])
    useMount(() => {
      ref.current = props
      const record = state.current
      if (!record) return
      const { stage, previous } = record
      const changed = keys.filter((k) => !previous || !same(previous[k], values[k]))
      record.previous = values
      if (previous && !changed.some((k) => !same(values[k], record.p[k]))) return
      if (previous && changed.includes('rows')) record.extra = {}
      const p = (record.p = Object.assign(
        {},
        record.p || structuredClone(defaults),
        Object.fromEntries(changed.map((k) => [k, values[k]])),
      ))
      dismiss(stage)
      if (key === 'd') {
        record.dispose?.()
        stage.replaceChildren()
        stage.dataset.effect = activeEffect(theme, key, p.effect)
        record.dispose = dialog(stage, p, ref)
      } else
        preview({
          host: stage,
          key,
          p,
          extra: record.extra,
          theme,
          update(k, v) {
            p[k] = v
            ref.current.onChange?.(k, v)
            if (k === 'value') ref.current.onValueChange?.(v)
          },
          action: () => ref.current.onClick?.(),
          tell: (msg) => ref.current.onMessage?.(msg),
          selection: (rows) => ref.current.onSelectionChange?.(rows),
          connections: (ids) => ref.current.onConnectionsChange?.(ids),
        })
      for (const button of stage.querySelectorAll('button:not([type])')) button.type = 'button'
    })
    return h(
      'section',
      {
        id: 'fl-' + id,
        ref: host,
        'data-fl': name,
        className: (composed ? 'fl-composed ' : 'fl-ui ') + (props.className || ''),
        style: { ...(composed ? layout(name, values) : {}), ...props.style },
      },
      composed ? props.children : null,
    )
  }
  Widget.displayName = name
  return Widget
}
