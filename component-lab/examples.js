import { animate, box } from './foundation/kit.js'
import { catalog } from './catalog.js'
import { icon, escape as esc } from './icons.js'
import { activeEffect, colors } from './catalog.js'
import { el, selectControl } from './controls.js'

const segmenter =
  typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh', { granularity: 'grapheme' })
    : null
export const count = (value) =>
  segmenter ? [...segmenter.segment(value)].length : Array.from(value).length
export function burst(btn, e, fx) {
  if (fx === 'ripple') {
    const rect = btn.getBoundingClientRect()
    const circle = el('i', 'splash')
    circle.style.left = (e.detail ? e.clientX - rect.x : rect.width / 2) + 'px'
    circle.style.top = (e.detail ? e.clientY - rect.y : rect.height / 2) + 'px'
    btn.append(circle)
    setTimeout(() => circle.remove(), 580)
  }
  if (fx === 'particles') {
    const rect = btn.getBoundingClientRect()
    for (let i = 0; i < 22; i++) {
      const dot = el('i', 'spark')
      const a = (i * Math.PI) / 11,
        r = 1 + Math.random() * 0.55
      dot.style.left = rect.x + rect.width / 2 + 'px'
      dot.style.top = rect.y + rect.height / 2 + 'px'
      document.body.append(dot)
      dot.animate(
        [
          { opacity: 1, transform: 'scale(1)' },
          {
            opacity: 0,
            transform:
              'translate(' +
              Math.cos(a) * (rect.width * 0.6 + 14) * r +
              'px,' +
              Math.sin(a) * (rect.height * 0.5 + 16) * r +
              'px) scale(.35)',
          },
        ],
        { duration: 520, easing: 'ease-out' },
      ).onfinish = () => dot.remove()
    }
  }
  if (fx === 'press')
    btn.animate(
      [{ transform: 'scale(.91)' }, { transform: 'scale(1.04)' }, { transform: 'scale(1)' }],
      { duration: 260 },
    )
  if (fx === 'shine') {
    const stripe = el('i', 'shine')
    btn.append(stripe)
    setTimeout(() => stripe.remove(), 600)
  }
}
function button({ host, p, fx, extra, tell, openDialog }) {
  const busy = p.state === 'loading',
    only = p.variant === 'icon'
  const btn = el('button', 'btn sample-button ' + p.variant + ' ' + p.shape)
  const label = p.label || '按钮'
  btn.setAttribute('aria-label', label)
  btn.disabled = p.state === 'disabled'
  btn.setAttribute('aria-busy', busy)
  btn.setAttribute('aria-disabled', busy || btn.disabled)
  btn.innerHTML =
    (busy
      ? '<span class="inline rot">' + icon('loader') + '</span>'
      : icon(only && p.icon === 'none' ? 'star' : p.icon)) +
    (only ? '' : '<span>' + esc(label) + '</span>')
  btn.onclick = (e) => {
    if (busy) return
    burst(btn, e, fx)
    if (p.state === 'retry') {
      extra.failed = !extra.failed
      return tell(extra.failed ? '模拟失败，再次点击重试' : '重试成功')
    }
    if (p.variant === 'danger') return openDialog(true, btn)
    if (only) {
      extra.selected = !extra.selected
      btn.setAttribute('aria-pressed', extra.selected)
      tell(extra.selected ? '已选中' : '已取消选中')
    } else tell('已触发「' + label + '」')
  }
  if (only) btn.setAttribute('aria-pressed', !!extra.selected)
  host.append(btn)
}
function input({ host, p, update }) {
  const group = el('div', 'demo-field')
  const field = el('div', 'field', icon(p.icon))
  const label = el('label', 'demo-label', esc(p.label))
  const editor = el('input', '')
  editor.setAttribute('aria-label', p.label || '输入框')
  editor.value = p.value
  editor.placeholder = p.placeholder
  editor.disabled = p.state === 'disabled'
  editor.readOnly = p.state === 'readonly'
  const clear = el('button', 'small-icon', icon('x'))
  clear.setAttribute('aria-label', '清空')
  const counter = el('span', 'count'),
    error = el('div', 'err')
  error.id = host.closest('section').id + '-error'
  error.setAttribute('role', 'status')
  editor.setAttribute('aria-describedby', error.id)
  function check() {
    const n = count(editor.value),
      bad = p.limit !== '0' && n > Number(p.limit)
    editor.setAttribute('aria-invalid', bad)
    error.hidden = !bad
    error.textContent = bad ? '请缩短至 ' + p.limit + ' 个字以内' : ''
    field.classList.toggle('invalid', bad)
    counter.textContent = p.limit === '0' ? '' : n + '/' + p.limit
    clear.hidden = !p.clearable || !n || p.state !== 'normal'
  }
  editor.oninput = (e) => {
    if (!e.isComposing) {
      check()
      update('value', editor.value)
    }
  }
  editor.oncompositionend = () => {
    check()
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
  const picker = selectControl(
    'value',
    { title: p.label || '选择颜色', multi: p.multiple, options: colors },
    () => (p.multiple ? p.value : p.value[0] || ''),
    (v) => update('value', p.multiple ? v : [v]),
    {
      preview: true,
      search: p.searchable,
      effect: fx,
      disabled: p.state === 'disabled',
      placeholder: p.placeholder,
    },
  )
  label.htmlFor = picker.btn.id = host.closest('section').id + '-pick'
  group.append(label, picker.btn)
  host.append(group)
}
const rows = [
  ['薄荷', '#A7F3D0'],
  ['海洋', '#93C5FD'],
  ['霞光', '#FECACA'],
]
function table({ host, p, extra, update, fx, tell }) {
  const wrap = el('div', 'demo-table ' + p.density + (p.striped ? ' striped' : ''))
  const refresh = el('button', 'compact-btn', icon('refresh-cw') + '更新数据')
  const scroll = el('div', 'table-scroll')
  extra.values ??= [1284, 982, 768]
  extra.next ??= 0
  function paint(changed = -1) {
    const idx = [0, 1, 2].sort(
      (a, b) => (extra.values[a] - extra.values[b]) * { original: 0, asc: 1, desc: -1 }[p.order],
    )
    const ready = p.state === 'ready'
    refresh.disabled = !ready
    scroll.innerHTML =
      '<table><thead><tr><th>名称</th>' +
      (p.showHex ? '<th>HEX 颜色</th>' : '') +
      '<th aria-sort="' +
      { asc: 'ascending', desc: 'descending', original: 'none' }[p.order] +
      '"><button>使用次数 ' +
      { asc: '↑', desc: '↓', original: '↕' }[p.order] +
      '</button></th></tr></thead><tbody>' +
      (ready
        ? idx
            .map(
              (i) =>
                '<tr class="' +
                (changed === i && fx === 'sweep' ? 'sweep' : '') +
                '"><td>' +
                rows[i][0] +
                '</td>' +
                (p.showHex ? '<td>' + rows[i][1] + '</td>' : '') +
                '<td class="' +
                (changed === i ? fx : '') +
                '"><span>' +
                extra.values[i].toLocaleString('en-US') +
                '</span>' +
                (changed === i ? '<small class="jump">+16</small>' : '') +
                '</td></tr>',
            )
            .join('')
        : '<tr><td colspan="' +
          (p.showHex ? 3 : 2) +
          '" class="placeholder">' +
          { loading: '正在加载…', empty: '暂无数据', error: '加载失败 <button>重试</button>' }[
            p.state
          ] +
          '</td></tr>') +
      '</tbody></table>'
    const sort = scroll.querySelector('th button')
    sort.disabled = !ready
    sort.onclick = () => {
      update('order', { original: 'asc', asc: 'desc', desc: 'original' }[p.order])
      paint()
      scroll.querySelector('th button').focus({ preventScroll: true })
    }
    if (p.state === 'error')
      scroll.querySelector('td button').onclick = () => {
        update('state', 'ready')
        paint()
        refresh.focus({ preventScroll: true })
      }
  }
  refresh.onclick = () => {
    let i = extra.next++ % 3
    extra.values[i] += 16
    paint(i)
    tell(rows[i][0] + '使用次数增加了 16')
  }
  wrap.append(refresh, scroll)
  host.append(wrap)
  paint()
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
  cleanups.get(host)?.()
  cleanups.delete(host)
}
export function preview(ctx) {
  unmount(ctx.host)
  const { host, key, p, theme } = ctx
  host.replaceChildren()
  const fx = activeEffect(theme, key, p.effect)
  host.dataset.effect = fx
  host.dataset.size = p.size || 'md'
  if (examples[key]) return examples[key]({ ...ctx, fx })
  const tasks = []
  cleanups.set(host, () => tasks.forEach((clean) => clean()))
  const focusable = () => Array.from(host.querySelectorAll('button,input,textarea,[tabindex],a'))
  function refresh() {
    const i = focusable().indexOf(document.activeElement)
    preview(ctx)
    if (i >= 0) focusable()[i]?.focus({ preventScroll: true })
  }
  const set = (k, v) => {
    ctx.update(k, v)
    refresh()
  }
  const content = catalog[key].render({ ...ctx, fx, cleanup: (fn) => tasks.push(fn), set, refresh })
  const wrap = box('fl-demo', content)
  host.append(wrap)
  animate(wrap, fx)
  wrap.addEventListener('change', () => {
    if (wrap.isConnected) animate(wrap, fx)
  })
  wrap.addEventListener('click', (e) => {
    if (e.target.closest('button') && wrap.isConnected) animate(wrap, fx)
  })
}
