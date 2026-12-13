import { icon, escape as esc } from './icons.js'
import { animate, stopEffect, motion, playPart } from './motion.js'
export const el = (tag, cls, content = '') => {
  const n = document.createElement(tag)
  n.className = cls
  n.innerHTML = content
  return n
}
export async function copyText(text, tell) {
  try {
    await navigator.clipboard.writeText(text)
    tell('已复制到剪贴板')
  } catch {
    const input = el('textarea', '')
    input.value = text
    document.body.append(input)
    input.select()
    const copied = document.execCommand('copy')
    input.remove()
    if (copied) tell('已复制到剪贴板')
    else window.prompt('请手动复制', text)
  }
}
let close = () => {},
  owner,
  sitePopup
export const dismiss = (host) => {
  if (!host?.contains || (owner && host.contains(owner))) close()
}
function labelFor(key, spec, value) {
  if (key === 'effect' && value === 'none') return '无效果'
  const item = (v) => (Object.hasOwn(spec.options, v) ? spec.options[v] : String(v))
  if (spec.multi) return value.length ? value.map(item).join('、') : '未选择'
  return item(value)
}
export function selectControl(
  key,
  spec,
  read,
  change,
  {
    preview = false,
    maxCount = 0,
    search = key === 'icon',
    effect,
    disabled = false,
    placeholder = '选择颜色',
  } = {},
) {
  const btn = el('button', 'choice-button')
  btn.setAttribute('aria-label', spec.title)
  btn.setAttribute('aria-haspopup', 'listbox')
  btn.setAttribute('aria-expanded', 'false')
  btn.disabled = disabled
  const itemIcon = (k) =>
    key === 'icon'
      ? icon(k)
      : spec.custom
        ? ''
        : spec.multi || preview
          ? '<i class="chip ' + esc(k) + '"></i>'
          : ''
  function sync() {
    const v = read()
    const label = preview && !v.length ? placeholder : labelFor(key, spec, v)
    btn.innerHTML =
      itemIcon(spec.multi ? v[0] : v) +
      '<span>' +
      esc(key === 'icon' ? label.split(' · ')[0] : label) +
      '</span>' +
      icon('chevron-down')
    btn.title = label
    btn.setAttribute('aria-label', spec.title + '，' + label)
  }
  sync()
  function open() {
    if (btn.getAttribute('aria-expanded') === 'true') {
      close(true)
      return
    }
    close()
    owner = btn
    const layer = btn.closest('.fl-ui') ? el('div', 'fl-ui') : null
    const popup = layer ? el('div', 'choices') : (sitePopup ??= el('div', 'choices'))
    popup.id = 'choices'
    layer?.append(popup)
    document.body.append(layer ?? popup)
    const relocate = () => {
      if (owner === btn) place()
    }
    window.addEventListener('scroll', relocate, true)
    window.addEventListener('resize', relocate)
    window.visualViewport?.addEventListener('resize', relocate)
    const values = Object.keys(spec.options)
    let active = String(spec.multi ? read()[0] : read()),
      shown = []
    const list = el('div', 'choice-list')
    list.setAttribute('role', 'listbox')
    list.id = 'choice-list'
    list.setAttribute('aria-label', spec.title)
    list.tabIndex = -1
    if (spec.multi) list.setAttribute('aria-multiselectable', 'true')
    const input = el('input', 'choice-search')
    input.placeholder = key === 'icon' ? '搜索图标或英文标识' : '搜索选项'
    input.setAttribute('aria-label', input.placeholder)
    input.setAttribute('role', 'combobox')
    input.setAttribute('aria-expanded', 'true')
    input.setAttribute('aria-controls', list.id)
    const target = search ? input : list
    popup.replaceChildren(...(search ? [input, list] : [list]))
    btn.setAttribute('aria-expanded', 'true')
    btn.setAttribute('aria-controls', list.id)
    popup.hidden = false
    popup.dataset.effect = motion.matches
      ? 'none'
      : typeof effect === 'function'
        ? effect()
        : (effect ?? btn.closest('.stage')?.dataset.effect ?? 'none')
    function outside(e) {
      if (!popup.contains(e.target) && !btn.contains(e.target)) close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    close = (focus = false) => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      stopEffect(popup)
      popup.hidden = true
      btn.setAttribute('aria-expanded', 'false')
      btn.removeAttribute('aria-controls')
      layer?.remove()
      owner = null
      window.removeEventListener('scroll', relocate, true)
      window.removeEventListener('resize', relocate)
      window.visualViewport?.removeEventListener('resize', relocate)
      close = () => {}
      if (focus) btn.focus({ preventScroll: true })
    }
    const place = () => {
      if (!btn.isConnected) return close()
      let r = btn.getBoundingClientRect(),
        v = window.visualViewport,
        h = v?.height || innerHeight,
        w = v?.width || innerWidth,
        offset = v?.offsetTop || 0
      let above = r.top - offset - 12,
        below = h + offset - r.bottom - 12
      if (r.bottom < offset || r.top > h + offset) return close()
      const up = below < Math.min(list.scrollHeight + 60, 290) && above > below
      popup.style.width = Math.min(Math.max(r.width, key === 'icon' ? 250 : 175), w - 20) + 'px'
      popup.style.maxHeight = Math.max(80, Math.min(330, up ? above : below)) + 'px'
      popup.style.left = Math.max(10, Math.min(r.left, w - popup.offsetWidth - 10)) + 'px'
      popup.style.top = (up ? r.top - popup.offsetHeight - 6 : r.bottom + 6) + 'px'
    }
    function highlight(value) {
      list.querySelector('.over')?.classList.remove('over')
      active = value
      let row = list.querySelector('[data-value="' + CSS.escape(String(value)) + '"]')
      if (!row) {
        target.removeAttribute('aria-activedescendant')
        return
      }
      row.classList.add('over')
      target.setAttribute('aria-activedescendant', row.id)
      let y = row.offsetTop
      if (y < list.scrollTop) list.scrollTop = y
      if (y + row.offsetHeight > list.clientHeight + list.scrollTop)
        list.scrollTop = y + row.offsetHeight - list.clientHeight
    }
    function render() {
      const filtered = values.filter((v) =>
        (v + ' ' + spec.options[v]).toLowerCase().includes(input.value.trim().toLowerCase()),
      )
      const limit = typeof maxCount === 'function' ? maxCount() : maxCount
      const locked = (v) =>
        (!spec.custom && v === 'gray') ||
        (spec.multi && limit > 0 && read().length >= limit && !read().includes(v))
      shown = filtered.filter((v) => !locked(v))
      list.innerHTML =
        filtered
          .map((v, i) => {
            let yes = spec.multi ? read().includes(v) : String(read()) === v
            return (
              '<div id="choice-' +
              i +
              '" role="option" data-value="' +
              esc(v) +
              '" aria-disabled="' +
              locked(v) +
              '" aria-selected="' +
              yes +
              '">' +
              itemIcon(v) +
              '<span>' +
              esc(spec.options[v]) +
              '</span>' +
              (yes
                ? icon('check')
                : v === 'gray'
                  ? '<small>禁用</small>'
                  : locked(v)
                    ? '<small>已达上限</small>'
                    : '') +
              '</div>'
            )
          })
          .join('') || '<p role="status">没有匹配项</p>'
      place()
      highlight(shown.includes(active) ? active : shown[0])
    }
    function choose(v) {
      if (!shown.includes(v)) return
      if (spec.multi) {
        const value = read(),
          next = value.includes(v) ? value.filter((k) => k !== v) : [...value, v]
        change(next)
        sync()
        if (btn.isConnected) {
          active = v
          render()
          target.focus({ preventScroll: true })
        } else close()
      } else {
        close(true)
        change(typeof read() === 'boolean' ? v === 'true' : v)
        sync()
      }
      if (btn.isConnected && (preview || btn.closest('.stage'))) {
        playPart(btn.querySelector('span'), popup.dataset.effect, 'selection')
        playPart(btn.querySelector('.chip'), popup.dataset.effect, 'mark')
      }
    }
    input.oninput = render
    list.onpointerdown = (e) => {
      if (e.pointerType === 'mouse') e.preventDefault()
    }
    list.onclick = (e) => choose(e.target.closest('[role=option]')?.dataset.value)
    target.onkeydown = (e) => {
      if (e.isComposing) return
      if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
        e.preventDefault()
        if (shown.length)
          highlight(
            shown[
              (shown.indexOf(active) + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) %
                shown.length
            ],
          )
      }
      if (e.key === 'Enter' || (!search && e.key === ' ')) {
        e.preventDefault()
        choose(active)
      }
      if (e.key === 'Escape') {
        e.preventDefault()
        close(true)
      }
      if (e.key === 'Tab') close(true)
    }
    render()
    if (key !== 'effect') animate(popup, popup.dataset.effect)
    target.focus({ preventScroll: true })
  }
  btn.onclick = open
  btn.onkeydown = (e) => {
    if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
      e.preventDefault()
      open()
    }
  }
  return { btn, sync }
}
