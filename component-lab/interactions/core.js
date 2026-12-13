import { box, n, btn, g } from '../foundation/kit.js'
import { playPart } from '../motion.js'

export const clamp = (x, min, max) => Math.min(max, Math.max(min, x))
export const px = (v) => Math.round(v) + 'px'
export const offsets = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}
export function arrows(el, fn) {
  el.addEventListener('keydown', (e) => {
    if (!Object.hasOwn(offsets, e.key)) return
    e.preventDefault()
    fn(...offsets[e.key], e)
  })
}

export function interaction(name, title, glyph, hint, usage, props, render, alternate) {
  return {
    name,
    title,
    glyph,
    hint,
    usage,
    props,
    interaction: true,
    samples: [[title + '体验', {}], alternate],
    render(ctx) {
      const board = box('ix-board')
      const status = n('output', { class: 'ix-status', 'aria-live': 'off' })
      const report = (text) => {
        status.textContent = text
      }
      const pulse = (target) =>
        playPart(target.querySelector('.ix-part') || target, ctx.fx, 'selection')
      const tools = box('ix-tools')
      const root = box('ix-demo', board, box('ix-foot', status, tools))
      render({ ...ctx, board, report, pulse, tools })
      return root
    },
  }
}
export const action = (label, fn, attrs = {}) => btn(label, fn, { class: 'ix-action', ...attrs })
export const tile = (icon, label, cls = '') =>
  btn([g(icon), n('span', { class: 'ix-part' }, label)], null, { class: 'ix-tile ' + cls })
export function xy(el, x, y) {
  el.style.left = px(x)
  el.style.top = px(y)
}
export function point(board, e) {
  const b = board.getBoundingClientRect()
  return { x: e.clientX - b.left, y: e.clientY - b.top }
}
export function size(el, cleanup, paint) {
  const observer = new ResizeObserver(paint)
  observer.observe(el)
  cleanup(() => observer.disconnect())
  queueMicrotask(() => {
    if (el.isConnected) paint()
  })
}
// Keep pointer tracking local to the handle, even when the pointer leaves its bounds.
export function track(el, cleanup, { start, move, end, cancel }, touch = 'none') {
  let initial
  el.style.touchAction = touch
  const delta = (e) => [e.clientX - initial.clientX, e.clientY - initial.clientY, e]
  function stop(e, abort) {
    if (!initial || (e && e.pointerId !== initial.pointerId)) return
    const id = initial.pointerId
    const args = e ? delta(e) : []
    initial = null
    el.classList.remove('ix-active')
    document.removeEventListener('keydown', escape, true)
    if (el.hasPointerCapture(id)) el.releasePointerCapture(id)
    if (abort) cancel?.()
    else end?.(...args)
  }
  function escape(e) {
    if (e.key === 'Escape') {
      e.preventDefault()
      stop(null, true)
    }
  }
  el.onpointerdown = (e) => {
    if (initial || !e.isPrimary || e.button !== 0 || start?.(e) === false) return
    initial = e
    el.setPointerCapture(e.pointerId)
    el.classList.add('ix-active')
    document.addEventListener('keydown', escape, true)
  }
  el.onpointermove = (e) => {
    if (initial?.pointerId === e.pointerId) move?.(...delta(e))
  }
  el.onpointerup = (e) => stop(e, false)
  el.onlostpointercapture = el.onpointercancel = (e) => stop(e, true)
  cleanup(() => stop(null, true))
}
