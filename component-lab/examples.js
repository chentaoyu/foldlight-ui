import { table } from './table.js'
import { box } from './foundation/kit.js'
import { stopEffect, replay, snapshot, playPart } from './motion.js'
import { icon, escape as esc } from './icons.js'
import { activeEffect, colors, catalog } from './catalog.js'
import { el, selectControl } from './controls.js'

const segmenter =
  typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh', { granularity: 'grapheme' })
    : null
export const count = (value) =>
  segmenter ? [...segmenter.segment(value)].length : Array.from(value).length
function button({ host, p, extra, tell, openDialog, action }) {
  const busy = p.state === 'loading',
    only = p.variant === 'icon'
  const btn = el('button', 'btn sample-button ' + p.variant + ' ' + p.shape)
  const label = p.label || '按钮'
  btn.setAttribute('aria-label', label)
  if (p.block) btn.style.width = '100%'
  const toggle = (only || p.toggle) && p.variant !== 'danger' && p.state !== 'retry'
  btn.disabled = p.state === 'disabled'
  btn.setAttribute('aria-busy', busy)
  btn.setAttribute('aria-disabled', busy || btn.disabled)
  btn.innerHTML =
    (busy
      ? '<span class="inline rot">' + icon('loader') + '</span>'
      : icon(only && p.icon === 'none' ? 'star' : p.icon)) +
    (only ? '' : '<span>' + esc(label) + '</span>')
  btn.onclick = () => {
    if (busy) return
    if (action) {
      if (toggle) btn.setAttribute('aria-pressed', (extra.selected = !extra.selected))
      return action()
    }
    if (p.state === 'retry') {
      extra.failed = !extra.failed
      return tell(extra.failed ? '模拟失败，再次点击重试' : '重试成功')
    }
    if (p.variant === 'danger') return openDialog(true, btn)
    if (toggle) {
      extra.selected = !extra.selected
      btn.setAttribute('aria-pressed', extra.selected)
      tell(extra.selected ? '已选中' : '已取消选中')
    } else tell('已触发「' + label + '」')
  }
  if (toggle) btn.setAttribute('aria-pressed', !!extra.selected)
  host.append(btn)
}
function input({ host, p, update, fx }) {
  const group = el('div', 'demo-field')
  const field = el('div', 'field', icon(p.icon))
  const label = el('label', 'demo-label', esc(p.label))
  const editor = el('input', '')
  editor.setAttribute('aria-label', p.label || '输入框')
  editor.value = p.value
  editor.placeholder = p.placeholder
  editor.inputMode = p.format
  editor.onblur = () => {
    if (p.trim && p.state === 'normal' && editor.value !== editor.value.trim()) {
      editor.value = editor.value.trim()
      editor.oninput({})
    }
  }
  editor.disabled = p.state === 'disabled'
  editor.readOnly = p.state === 'readonly'
  const clear = el('button', 'small-icon', icon('x'))
  clear.setAttribute('aria-label', '清空')
  const counter = el('span', 'count'),
    error = el('div', 'err')
  error.id = host.closest('section').id + '-error'
  error.setAttribute('role', 'status')
  editor.setAttribute('aria-describedby', error.id)
  function check(interactive = false) {
    const wasInvalid = field.classList.contains('invalid')
    const n = count(editor.value),
      over = p.limit !== '0' && n > Number(p.limit)
    const value = p.trim ? editor.value.trim() : editor.value
    const invalid =
      !!value &&
      (p.format === 'email'
        ? !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)
        : p.format === 'url' && (!/^https?:\/\//i.test(value) || !URL.canParse(value)))
    const bad = over || invalid
    editor.setAttribute('aria-invalid', bad)
    error.hidden = !bad
    error.textContent = over
      ? '请缩短至 ' + p.limit + ' 个字以内'
      : invalid
        ? p.format === 'email'
          ? '请输入有效邮箱'
          : '请输入完整的 HTTP(S) 网址'
        : ''
    field.classList.toggle('invalid', bad)
    counter.textContent = p.limit === '0' ? '' : n + '/' + p.limit
    if (interactive) {
      if (bad && !wasInvalid) playPart(error, fx, 'error')
      else if (!bad && counter.textContent) playPart(counter, fx, 'value')
    }
    clear.hidden = !p.clearable || !n || p.state !== 'normal'
  }
  editor.oninput = (e) => {
    if (!e.isComposing) {
      check(true)
      update('value', editor.value)
    }
  }
  editor.oncompositionend = () => {
    check(true)
    update('value', editor.value)
  }
  clear.onclick = () => {
    editor.value = ''
    editor.oninput({})
    editor.focus()
  }
  if (p.prefix) field.append(el('span', 'fl-affix', esc(p.prefix)))
  field.append(editor, clear)
  if (p.suffix) field.append(el('span', 'fl-affix', esc(p.suffix)))
  field.append(counter)
  label.htmlFor = editor.id = error.id + '-value'
  group.append(label, field, error)
  host.append(group)
  check()
}
function select({ host, p, update, fx }) {
  const group = el('div', 'demo-field')
  const label = el('label', 'demo-label', esc(p.label))
  const clear = el('button', 'inline-action', '清空')
  clear.setAttribute('aria-label', '清空选择')
  const sync = (v) => {
    update('value', v)
    clear.disabled = !v.length
  }
  clear.disabled = !p.value.length
  const picker = selectControl(
    'value',
    {
      title: p.label || '选择颜色',
      multi: p.multiple,
      options: p.options ?? colors,
      custom: !!p.options,
    },
    () => (p.multiple ? p.value : p.value[0] || ''),
    (v) => sync(p.multiple ? v : [v]),
    {
      preview: true,
      search: p.searchable,
      maxCount: p.multiple ? Number(p.maxCount) : 0,
      effect: fx,
      disabled: p.state === 'disabled',
      placeholder: p.placeholder,
    },
  )
  label.htmlFor = picker.btn.id = host.closest('section').id + '-pick'
  clear.onclick = () => {
    sync([])
    picker.sync()
    picker.btn.focus({ preventScroll: true })
  }
  group.append(label, picker.btn)
  if (p.multiple && Number(p.maxCount))
    group.append(el('small', 'select-limit', '最多选择 ' + p.maxCount + ' 项'))
  if (p.clearable && p.state !== 'disabled') group.append(clear)
  host.append(group)
}
function dialog({ host, p, openDialog }) {
  const mini = el(
    'div',
    'mini-dialog',
    '<b>' +
      esc(p.title || '对话框') +
      '</b><p>' +
      esc(p.description) +
      '</p><div>' +
      (p.variant === 'info' ? '' : '<span>取消</span>') +
      '<strong class="' +
      p.variant +
      '">' +
      esc(p.confirm || '确认') +
      '</strong></div>',
  )
  const btn = el('button', 'btn primary', '打开对话框')
  btn.onclick = () => openDialog(false, btn, p)
  host.append(mini, btn)
}
const examples = { b: button, i: input, s: select, t: table, d: dialog }

const cleanups = new WeakMap()
export function unmount(host) {
  stopEffect(host)
  cleanups.get(host)?.()
  cleanups.delete(host)
}
export function preview(ctx) {
  unmount(ctx.host)
  const { host, key, p, theme } = ctx
  host.replaceChildren()
  const fx = () => activeEffect(theme, key, p.effect)
  host.dataset.effect = fx()
  host.dataset.size = p.size || 'md'
  if (examples[key]) return examples[key]({ ...ctx, fx })
  const tasks = []
  cleanups.set(host, () => tasks.forEach((clean) => clean()))
  const focusable = () => Array.from(host.querySelectorAll('button,input,textarea,[tabindex],a'))
  function refresh() {
    const before = snapshot(host)
    const i = focusable().indexOf(document.activeElement)
    preview(ctx)
    if (i >= 0) focusable()[i]?.focus({ preventScroll: true })
    replay(host, false, before)
  }
  const set = (k, v) => {
    ctx.update(k, v)
    refresh()
  }
  const content = catalog[key].render({ ...ctx, fx, cleanup: (fn) => tasks.push(fn), set, refresh })
  const wrap = box('fl-demo', content)
  host.append(wrap)
}
