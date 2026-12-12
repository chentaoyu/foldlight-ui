import { icon, escape as esc, originals, library, notice } from './icons.js'
import { catalog, properties, motion, resolved, activeEffect } from './catalog.js'
import { el, selectControl, copyText, dismiss } from './controls.js'
import { replay } from './motion.js'
import { preview, unmount } from './examples.js'

const records = new Map()
export function resetExamples() {
  records.clear()
}
function buildSection(key, theme, schema, index, tell, openDialog) {
  const [heading, preset] = catalog[key].samples[index]
  const id = key + '-' + index
  const make = () => ({
    p: {
      ...Object.fromEntries(Object.entries(schema).map(([k, s]) => [k, structuredClone(s.value)])),
      ...structuredClone(preset),
    },
    extra: {},
  })
  if (!records.has(id)) records.set(id, make())
  const record = records.get(id)
  const section = el('section', 'sample panel')
  section.id = 'example-' + id
  section.setAttribute('aria-label', heading)
  const head = el('div', 'sample-head', '<h2>' + heading + '</h2>')
  const reset = el('button', 'inline-action', icon('rotate-ccw') + '重置')
  const source = el('button', 'inline-action', icon('code') + '配置')
  source.setAttribute('aria-expanded', 'false')
  const split = el('div', 'pair')
  const host = el('div', 'stage stage-' + key)
  const controls = el('div', 'controls')
  const code = el('div', 'code-box')
  const pre = el('pre', '')
  const copy = el('button', 'inline-action', icon('copy') + '复制 JSON')
  code.append(pre, copy)
  code.hidden = true
  copy.onclick = () => copyText(pre.textContent, tell)
  source.onclick = () => {
    code.hidden = !code.hidden
    source.setAttribute('aria-expanded', !code.hidden)
  }
  head.append(reset, source)
  split.append(host, controls)
  section.append(head, split, code)
  const fields = new Map()
  function config() {
    pre.textContent = JSON.stringify(
      { component: catalog[key].name, theme: theme.label, props: record.p },
      null,
      2,
    )
  }
  function draw() {
    preview({
      host,
      key,
      theme,
      ...record,
      tell,
      openDialog,
      update: (k, v) => {
        record.p[k] = v
        fields.get(k).sync()
        config()
      },
    })
    config()
  }
  // Playback is independent from render. Switching effects must not reset forms or uploads.
  for (const type of ['click', 'change', 'focusin', 'drop', 'keydown']) {
    host.addEventListener(type, (e) => {
      if (type === 'focusin' && !e.target.matches('input,textarea')) return
      if (type === 'keydown' && e.target.matches('input:not([type="range"]),textarea')) return
      if (
        type === 'keydown' &&
        !['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft', 'Enter', 'Home', 'End'].includes(e.key)
      )
        return
      if (e.target.closest(':disabled,[aria-disabled="true"]')) return
      replay(host)
    })
  }
  function change(k, v) {
    if (k === 'effect') {
      record.p.effect = v === theme.effects[key].default ? 'theme' : v
      host.dataset.effect = activeEffect(theme, key, record.p.effect)
      fields.get(k).sync()
      config()
      if (motion.matches && v !== 'none') tell('系统已开启减少动态效果')
      replay(host, true)
      return
    }
    unmount(host)
    record.p[k] = v
    if (key === 's' && k === 'multiple' && !v) {
      record.p.value = record.p.value.slice(0, 1)
      fields.get('value').sync()
    }
    if (k === 'variant' || k === 'state') record.extra = {}
    if (k === 'value' && key === 's' && !record.p.multiple) record.p.value = v.slice(-1)
    draw()
  }
  function mount() {
    controls.replaceChildren()
    for (const [k, spec] of Object.entries(schema)) {
      const field = el('div', 'prop prop-' + k)
      const caption = el('label', '', '<span>' + spec.title + '</span><code>' + k + '</code>')
      const read = () => (k === 'effect' ? resolved(theme, key, record.p[k]) : record.p[k])
      let input, sync
      if (spec.options) {
        const picker = selectControl(k, spec, read, (v) => change(k, v))
        input = picker.btn
        sync = picker.sync
      } else {
        input = el('input', 'editor')
        input.type = 'text'
        input.autocomplete = 'off'
        input.placeholder = '空'
        sync = () => {
          if (document.activeElement !== input) input.value = read()
        }
        sync()
        input.oninput = (e) => {
          if (!e.isComposing) change(k, input.value)
        }
        input.oncompositionend = () => change(k, input.value)
        input.onblur = () => {
          input.value = read()
        }
      }
      input.dataset.prop = k
      caption.htmlFor = input.id = id + '-' + k
      if (k === 'effect') {
        const tools = el('div', 'effect-tools')
        const replayButton = el('button', 'inline-action', '重播')
        replayButton.type = 'button'
        replayButton.onclick = () => {
          if (motion.matches) tell('系统已开启减少动态效果')
          else replay(host, true)
        }
        const clear = el('button', 'inline-action', '关闭')
        clear.type = 'button'
        clear.onclick = () => {
          change('effect', 'none')
          input.focus({ preventScroll: true })
        }
        const syncPicker = sync
        sync = () => {
          syncPicker()
          replayButton.hidden = clear.hidden = read() === 'none'
        }
        sync()
        tools.append(replayButton, clear)
        field.append(el('div', 'effect-label'), input)
        field.firstChild.append(caption, tools)
      } else field.append(caption, input)
      controls.append(field)
      fields.set(k, { sync })
    }
    draw()
  }
  reset.onclick = () => {
    dismiss()
    unmount(host)
    Object.assign(record, make())
    mount()
    tell('已重置「' + heading + '」')
  }
  mount()
  return section
}
function docs(key, theme, schema) {
  const section = el('section', 'panel api')
  section.id = 'properties'
  const rows = Object.entries(schema)
    .map(([key, s]) => {
      const values =
        key === 'icon'
          ? (Object.hasOwn(s.options, 'none') ? 'none 或' : '') +
            '<a class=icon-ref href=#icons>图标库</a>中的标识'
          : s.options
            ? Object.entries(s.options)
                .map(([v, label]) => '<span><code>' + v + '</code> ' + esc(label) + '</span>')
                .join(' ')
            : '字符串'
      const initial = Array.isArray(s.value) ? JSON.stringify(s.value) : String(s.value)
      return (
        '<tr><th scope="row"><code>' +
        key +
        '</code><small>' +
        s.title +
        '</small></th><td>' +
        values +
        '</td><td>' +
        esc(initial || '空字符串') +
        '</td><td>' +
        esc(s.help) +
        '</td></tr>'
      )
    })
    .join('')
  section.innerHTML =
    '<h2>属性文档 <small>' +
    catalog[key].name +
    '</small></h2><p>' +
    catalog[key].usage +
    '</p><p>以下为本地预览属性。各示例有独立初始值，点击「配置」可复制当前参数。</p><div class="table-scroll"><table><thead><tr><th>属性</th><th>可选值</th><th>默认值</th><th>用法</th></tr></thead><tbody>' +
    rows +
    '</tbody></table></div>'
  return section
}
export function details({ root, key, theme, tell, openDialog }) {
  const schema = properties(key, theme)
  const nav = el('nav', 'jumps')
  nav.setAttribute('aria-label', '页内目录')
  const sections = catalog[key].samples.map((_, i) =>
    buildSection(key, theme, schema, i, tell, openDialog),
  )
  if (key === 'icons') {
    const gallery = el('section', 'fl-gallery')
    gallery.setAttribute('aria-label', '图标库')
    iconPage(gallery, tell)
    sections.unshift(gallery)
  }
  sections.push(docs(key, theme, schema))
  for (const section of sections) {
    const link = el('button', '', section.getAttribute('aria-label') || '属性文档')
    link.onclick = () => {
      section.scrollIntoView({ block: 'start', behavior: motion.matches ? 'instant' : 'smooth' })
      section.tabIndex = -1
      section.focus({ preventScroll: true })
    }
    nav.append(link)
  }
  root.replaceChildren(nav, ...sections)
  let previous = -1
  const update = () => {
    let current = sections.findLastIndex(
      (s) => s.getBoundingClientRect().top <= nav.getBoundingClientRect().bottom + 36,
    )
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2)
      current = sections.length - 1
    current = Math.max(current, 0)
    if (current === previous) return
    previous = current
    Array.from(nav.children).forEach((n, i) => {
      n.classList.toggle('current', i === current)
      if (i === current) n.setAttribute('aria-current', 'location')
      else n.removeAttribute('aria-current')
    })
    const active = nav.children[current]
    if (
      active !== nav.lastElementChild &&
      (active.offsetLeft < nav.scrollLeft ||
        active.offsetLeft + active.offsetWidth >
          nav.scrollLeft + nav.clientWidth - nav.lastElementChild.offsetWidth)
    )
      nav.scrollLeft = active.offsetLeft - 10
  }
  update()
  window.addEventListener('scroll', update)
  return () => {
    window.removeEventListener('scroll', update)
    root.querySelectorAll('.stage').forEach(unmount)
  }
}

export function iconPage(root, tell) {
  const tools = el('section', 'panel icon-tools')
  const search = el('input', 'editor')
  search.placeholder = '搜索中文或英文名称'
  search.setAttribute('aria-label', '搜索图标')
  const searchbar = el('div', 'icon-search', icon('search'))
  searchbar.append(search)
  const area = el('div', 'icon-area')
  const total = el('span', 'result-total')
  const state = { group: 'all', size: '24', tone: 'duo' }
  tools.append(searchbar)
  const groups = [...new Set(library.map((g) => g.category))]
  for (const [key, title, options] of [
    ['group', '分类', { all: '全部分类', ...Object.fromEntries(groups.map((g) => [g, g])) }],
    ['size', '尺寸', { 16: '16 px', 20: '20 px', 24: '24 px', 32: '32 px' }],
    ['tone', '风格', { duo: '极光双色', mono: '单色线性' }],
  ]) {
    const ctrl = selectControl(
      key,
      { title, options },
      () => state[key],
      (v) => {
        state[key] = v
        paint()
      },
    )
    tools.append(ctrl.btn)
  }
  const note = el(
    'div',
    'icon-meta',
    '<span>点击图标复制 SVG · ' +
      originals.length +
      ' 个折光组件图标，' +
      (library.length - originals.length) +
      ' 个 Lucide 通用图标</span>',
  )
  note.append(total)
  const license = el(
    'details',
    'license',
    '<summary>Lucide 图标许可</summary><pre>' + esc(notice) + '</pre>',
  )
  root.replaceChildren(tools, note, area, license)
  function paint() {
    const query = search.value.trim().toLowerCase()
    const matches = library.filter(
      (g) =>
        (state.group === 'all' || g.category === state.group) &&
        (g.label + g.category + g.name).toLowerCase().includes(query),
    )
    total.textContent = matches.length + ' 个结果'
    area.replaceChildren()
    const style = {
      size: Number(state.size),
      accent: state.tone === 'duo' ? '#0a9983' : 'currentColor',
    }
    if (!matches.length) area.append(el('p', 'panel', '没有匹配图标，请更换关键词或分类。'))
    for (const group of groups) {
      const list = matches.filter((g) => g.category === group)
      if (!list.length) continue
      const section = el(
        'section',
        'panel',
        '<h2>' + group + '<small>' + list.length + '</small></h2>',
      )
      const grid = el('div', 'glyph-grid')
      for (const g of list) {
        const btn = el(
          'button',
          'glyph',
          icon(g.name, style) + '<span>' + esc(g.label) + '</span><small>' + g.name + '</small>',
        )
        btn.title = '复制 ' + g.name + ' SVG'
        btn.onclick = () => copyText(icon(g.name, { ...style, exported: true }), tell)
        grid.append(btn)
      }
      section.append(grid)
      area.append(section)
    }
  }
  search.oninput = paint
  paint()
}
