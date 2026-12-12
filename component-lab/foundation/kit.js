import { icon } from '../icons.js'
export const T = (title, value, help) => ({
  title,
  value,
  help: help || '设置' + title + '的显示内容。',
})
export const C = (title, value, options, help) => ({
  ...T(title, value, help || '选择' + title + '。'),
  options: Array.isArray(options) ? Object.fromEntries(options.map((v) => [v, v])) : options,
})
export const B = (title, value = true, help) =>
  C(title, value, { true: '是', false: '否' }, help || '开启或关闭「' + title + '」。')
export const disabled = B('禁用', false)
export const tone = C('语义', 'success', {
  success: '成功',
  info: '提示',
  warning: '警告',
  danger: '错误',
})
export const def = (props, samples, render, effect = 'fade') => ({
  props,
  samples: Object.entries(samples),
  render,
  effect,
})
export const number = (v, min, max, fallback = min) =>
  Number.isFinite(Number(v)) && String(v).trim() !== ''
    ? Math.min(max, Math.max(min, +v))
    : fallback
export const parts = (v) =>
  v
    .split(/[,，]/)
    .map((t) => t.trim())
    .filter(Boolean)
export const options = (items) => T('选项', items, '用逗号分隔多个选项。')
export function n(tag, attrs = {}, ...children) {
  const e = document.createElement(tag)
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null) continue
    if (k === 'class') e.className = v
    else if (k === 'style') Object.assign(e.style, v)
    else if (k.startsWith('on')) e[k] = v
    else if (
      k === 'disabled' ||
      k === 'checked' ||
      k === 'hidden' ||
      k === 'readOnly' ||
      k === 'value' ||
      k === 'indeterminate'
    )
      e[k] = v
    else e.setAttribute(k, String(v))
  }
  e.append(...children.flat().filter((c) => c != null && c !== false))
  return e
}
export const box = (cls, ...kids) => n('div', { class: cls }, ...kids)
export const row = (...kids) => box('fl-row', ...kids)
export const col = (...kids) => box('fl-col', ...kids)
export const note = (text) => n('small', { class: 'fl-note' }, text)
export function g(name, opts) {
  const el = n('span', { class: 'fl-g', 'aria-hidden': true })
  const mirror = { 'chevron-left': 'chevron-right', 'chevron-up': 'chevron-down' }[name]
  el.innerHTML = icon(mirror || name, opts)
  if (mirror) el.style.transform = 'rotate(180deg)'
  return el
}
export const btn = (text, onclick, attrs = {}) =>
  n('button', { type: 'button', class: 'fl-button', onclick, ...attrs }, text)
export const ib = (name, title, fn, attrs = {}) =>
  btn(g(name), fn, { 'aria-label': title, title, ...attrs })
export const input = (label, value, oninput, attrs = {}) =>
  n('input', { class: 'fl-control', 'aria-label': label, value, oninput, ...attrs })
export const space = C('间距', '12', ['4', '8', '12', '20'], '相邻内容之间的像素间距。')
export const axis = C('方向', 'row', { row: '横向', column: '纵向' })
export const value = (v) => T('当前值', v, '编辑或操作左侧控件，数值同步更新。')
export function keys(container, selector, activate = true) {
  container.addEventListener('keydown', (e) => {
    const items = Array.from(container.querySelectorAll(selector)).filter(
      (b) => !b.disabled && !b.hidden,
    )
    const index = items.indexOf(e.target)
    if (index < 0) return
    const next = {
      Home: 0,
      End: items.length - 1,
      ArrowRight: index + 1,
      ArrowDown: index + 1,
      ArrowLeft: index - 1,
      ArrowUp: index - 1,
    }[e.key]
    if (next == null) return
    e.preventDefault()
    const focus = items[(next + items.length) % items.length]
    focus.focus()
    if (activate) focus.click()
  })
  return container
}
export function message(tone) {
  return g(
    { success: 'circle-check', info: 'info', warning: 'triangle-alert', danger: 'circle-x' }[tone],
  )
}
const effects = {
  fade: '柔和淡入',
  lift: '上移显现',
  pop: '轻盈缩放',
  flash: '局部高亮',
  pulse: '轻弹',
  spin: '旋转',
  sweep: '扫光',
  particles: '粒子迸发',
}
export function effectsFor({ effect }) {
  const names = new Set([effect, 'fade', 'lift', 'pop', 'flash'])
  return { default: effect, options: Object.fromEntries([...names].map((k) => [k, effects[k]])) }
}
export function animate(target, effect) {
  if (effect === 'none' || !target?.animate) return
  if (effect === 'particles') {
    for (let i = 0; i < 18; i++) {
      const dot = n('i', { class: 'fl-spark' }),
        a = (2 * Math.PI * i) / 18
      target.append(dot)
      dot.animate(
        [
          { opacity: 1, transform: 'translate(0,0)' },
          {
            opacity: 0,
            transform: 'translate(' + Math.cos(a) * 85 + 'px,' + Math.sin(a) * 58 + 'px)',
          },
        ],
        { duration: 600, easing: 'ease-out' },
      ).onfinish = () => dot.remove()
    }
    return
  }
  const frames = {
    fade: [{ opacity: 0.25 }, { opacity: 1 }],
    lift: [
      { transform: 'translateY(6px)', opacity: 0.35 },
      { transform: 'none', opacity: 1 },
    ],
    pop: [{ transform: 'scale(.95)' }, { transform: 'scale(1)' }],
    flash: [{ backgroundColor: '#bdf2df' }, {}],
    pulse: [{ transform: 'scale(.98)' }, { transform: 'scale(1.035)' }, { transform: 'none' }],
    spin: [{ transform: 'rotate(-15deg)' }, { transform: 'rotate(0)' }],
    sweep: [{ filter: 'brightness(1.14)' }, { filter: 'none' }],
  }
  if (frames[effect]) target.animate(frames[effect], { duration: 260, easing: 'ease-out' })
}
