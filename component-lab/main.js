import { createParticles } from './particles.js'
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)],
  icons = {
    reset: 'M20 8a9 9 0 1 0 1 7M20 3v5h-5',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    button: 'M4 6h16q2 0 2 2v8q0 2-2 2H4q-2 0-2-2V8q0-2 2-2z',
    input: 'M7 3h10M12 3v18M7 21h10',
    select: 'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2zM6 10h5M6 14h3M14 11l2 2 2-2',
    table: 'M4 3h16q2 0 2 2v14q0 2-2 2H4q-2 0-2-2V5q0-2 2-2zM2 9h20M2 15h20M11 3v18',
    dialog: 'M5 3h14q3 0 3 3v10q0 2-3 2H10l-5 4v-4q-3 0-3-2V6q0-3 3-3zM8 11h.1M12 11h.1M16 11h.1',
    magic: 'M3 19 14 8l2 2L5 21zM6 2v5M3.5 4.5h5M19 14v6M16 17h6M20 2v4M18 4h4M11 11l2 2',
    arrow: 'M5 19 19 5M7 5h12v12',
    plus: 'M12 3v18M3 12h18',
    save: 'M3 3h14l4 4v14H3zM8 3v7h8V3',
    trash: 'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
    star: 'M12 2l3.1 6.4L22 9.5l-5 5 .95 7L12 18l-6.1 3.5 1-7-5-5L9 8.4z',
    pen: 'M3 21l1-6L16 3q1-1 2 0l3 3q1 1 0 2L9 20zM14 5l5 5',
    x: 'M6 6l12 12M18 6 6 18',
    down: 'M5 9l7 7 7-7',
    refresh: 'M21 4v6h-6M3 20v-6h6M4 9a9 9 0 0 1 17 1M3 14a9 9 0 0 0 17 1',
    leaf: 'M2 22 14 10M6 18C2 5 13 6 21 3c0 14-7 18-15 15z',
    wave: 'M2 8q3 3 6 0t7 0 7 0M2 15q3 3 6 0t7 0 7 0',
    sun: 'M2 19h20M2 15h20M6 15a6 6 0 0 1 12 0M12 3v2M4 6l2 2M20 6l-2 2',
    search: 'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0M15 15l6 6',
    check: 'M4 12l5 5 11-11',
    spin: 'M21 12a9 9 0 1 1-9-9',
  },
  ico = (k) =>
    '<svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round" viewBox="0 0 24 24"><path d="' +
    icons[k] +
    '"/></svg>'
const items = {
  b: [
    '按钮',
    'Button',
    ['常规', '模拟保存失败'],
    '试试点击保存。加载期间不会重复提交，模拟失败后可重试。按钮操作仅演示状态变化。',
  ],
  i: [
    '输入框',
    'Input',
    ['可编辑', '只读', '禁用'],
    '输入超过 12 个字会保留原文并提示。中文选字期间暂停校验。',
  ],
  s: [
    '选择器',
    'Select',
    ['单选', '多选'],
    '输入关键字筛选。方向键移动，回车选择，Esc 收起。多选时再次点击选项可取消。',
  ],
  t: [
    '表格',
    'Table',
    ['常规', '空数据', '加载中', '加载失败'],
    '点击使用次数排序，更新数据只改变一个单元格。表格使用本地模拟数据。',
  ],
  d: [
    '对话框',
    'Dialog',
    ['粒子聚合', '轻盈缩放', '静态'],
    '试试打开和关闭。按 Esc 或点击背景退出，焦点会回到打开按钮。',
  ],
}
const modes = { b: 0, i: 0, s: 0, t: 0, d: 0 },
  motion = matchMedia('(prefers-reduced-motion: reduce)'),
  pop = $('#popup'),
  pick = $('#pick'),
  query = $('#query'),
  dlg = $('dialog'),
  inp = $('#name'),
  save = $('#save'),
  star = $('#star'),
  dust = $('#dust')
let enhanced = !motion.matches,
  page,
  noticeTimer,
  saveTimer,
  failed = false,
  dialogMode = 0
const { drawArt, stopDust, particles } = createParticles({
  art: $('#art'),
  dust,
  dlg,
  enabled: () => enhanced,
  mode: () => modes.d,
})
function tell(t) {
  clearTimeout(noticeTimer)
  $('#notice').textContent = t
  noticeTimer = setTimeout(() => ($('#notice').textContent = ''), 1900)
}
function effect(v) {
  enhanced = v && !motion.matches
  document.body.classList.toggle('off', !enhanced)
  $('#fx').setAttribute('aria-checked', enhanced)
  if (!enhanced) {
    stopDust()
    $$('.splash').forEach((x) => x.remove())
  }
  drawArt()
}
$('#fx').onclick = () => {
  if (motion.matches) return tell('系统已开启减少动态效果')
  effect(!enhanced)
}
motion.addEventListener('change', () => effect(false))
document.addEventListener('click', (e) => {
  let a = e.target.closest('.btn')
  if (!a || !enhanced || a.ariaDisabled === 'true') return
  let b = a.getBoundingClientRect(),
    el = document.createElement('i')
  el.className = 'splash'
  el.style.left = (e.detail ? e.clientX - b.x : b.width / 2) + 'px'
  el.style.top = (e.detail ? e.clientY - b.y : b.height / 2) + 'px'
  a.append(el)
  setTimeout(() => el.remove(), 580)
})
$('aside').insertAdjacentHTML('beforeend', '<a href="#all">' + ico('grid') + '全部组件</a>')
Object.entries(items).forEach(([key, [cn, en]]) => {
  $('aside').insertAdjacentHTML(
    'beforeend',
    '<a href="#' + key + '">' + ico(en.toLowerCase()) + cn + '<small>' + en + '</small></a>',
  )
  $('#' + key).insertAdjacentHTML(
    'afterbegin',
    '<div class="row"><h2>' +
      cn +
      '<small>' +
      en +
      '</small></h2>' +
      (key === 't'
        ? '<button class="btn soft" id="update">' + ico('refresh') + '更新数据</button>'
        : '<a class="go icon" href="#' +
          key +
          '" aria-label="单独预览' +
          cn +
          '">' +
          ico('arrow') +
          '</a>') +
      '</div>',
  )
})
$('#t .row').insertAdjacentHTML(
  'beforeend',
  '<a class="go icon" href="#t" aria-label="单独预览表格">' + ico('arrow') + '</a>',
)
$('#swatches').innerHTML = ['#08675E', '#15202A', '#F2F6F5', '#AD263F']
  .map((c) => '<div><b style="background:' + c + '"></b>' + c + '</div>')
  .join('')
function route() {
  hideList()
  if (dlg.open) finish(false)
  stopDust()
  let key = location.hash.slice(1)
  page = Object.hasOwn(items, key) || key === 'spec' ? key : 'all'
  let all = page === 'all',
    spec = page === 'spec',
    single = !all && !spec
  $('.grid').hidden = spec
  $('#guide').hidden = !spec
  $('.grid').classList.toggle('solo', single)
  for (let k of Object.keys(items)) $('#' + k).hidden = !all && k !== page
  $('h1').innerHTML = single
    ? items[page][0] + '<small>' + items[page][1] + '</small>'
    : spec
      ? '设计规范'
      : '基础组件'
  document.title = $('h1').textContent + ' · Foldlight'
  $$('aside a,header nav a').forEach((a) => {
    const on = a.hash === '#' + (a.closest('nav') && !spec ? 'all' : page)
    a.classList.toggle('on', on)
    if (on) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  })
  $('#options').hidden = !single
  if (single) {
    $('#options .actions').innerHTML = items[page][2]
      .map((v, i) => '<button aria-pressed="' + (modes[page] === i) + '">' + v + '</button>')
      .join('')
    $('#options p').textContent = items[page][3]
    $$('#options button').forEach(
      (a, i) =>
        (a.onclick = () => {
          modes[page] = i
          $$('#options button').forEach((b, j) => b.setAttribute('aria-pressed', j === i))
          applyMode(page)
        }),
    )
  }
  if (innerWidth < 986) $('aside .on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  window.scrollTo(0, 0)
  drawArt()
}
function applyMode(k) {
  if (k === 'b') clearSave()
  if (k === 'i') {
    inp.readOnly = modes.i === 1
    inp.disabled = modes.i === 2
    inp.placeholder = ['请输入项目名称', '只读', '已禁用'][modes.i]
    $('#textField').style.opacity = inp.disabled ? 0.56 : 1
    check()
  }
  if (k === 's') {
    if (!modes.s) selected = selected.slice(0, 1)
    showValue()
  }
  if (k === 't') paintTable()
  if (k === 'd') drawArt()
}
function clearSave() {
  clearTimeout(saveTimer)
  save.innerHTML = ico('save') + '保存'
  save.removeAttribute('aria-disabled')
  failed = false
}
save.onclick = () => {
  if (save.hasAttribute('aria-disabled')) return
  save.setAttribute('aria-disabled', 'true')
  save.innerHTML = '<span class="inline rot">' + ico('spin') + '</span>保存中'
  saveTimer = setTimeout(() => {
    if (modes.b && !failed) {
      failed = true
      save.innerHTML = ico('refresh') + '重试'
      save.removeAttribute('aria-disabled')
      tell('模拟保存失败，请重试')
      return
    }
    save.innerHTML = ico('check') + '已保存'
    tell('模拟保存成功')
    saveTimer = setTimeout(clearSave, 1050)
  }, 940)
}
$('#new').onclick = () => tell('已模拟新建')
$('#cancel').onclick = () => {
  clearSave()
  tell('已取消')
}
$('#del').onclick = () => openBox(true)
star.onclick = () => {
  let on = star.getAttribute('aria-pressed') !== 'true'
  star.setAttribute('aria-pressed', on)
  tell(on ? '已收藏' : '已取消收藏')
}
let composing = false
const chars =
  typeof Intl.Segmenter === 'function'
    ? new Intl.Segmenter('zh', { granularity: 'grapheme' })
    : null
function check() {
  if (composing) return
  let n = chars ? [...chars.segment(inp.value)].length : Array.from(inp.value).length
  $('#counter').textContent = n + '/12'
  $('#clear').hidden = !n || modes.i > 0
  $('#textField').classList.toggle('invalid', n > 12)
  inp.setAttribute('aria-invalid', n > 12)
  $('#error').hidden = n <= 12
  $('#error').textContent = n > 12 ? '请缩短至 12 个字以内' : ''
}
inp.oncompositionstart = () => (composing = true)
inp.oncompositionend = () => {
  composing = false
  check()
}
inp.oninput = check
$('#clear').onclick = () => {
  inp.value = ''
  check()
  inp.focus()
}
const palette = [
  ['松石绿', '#4bd5b5'],
  ['海洋蓝', '#63a9ff'],
  ['霞光粉', '#fca5a5'],
  ['紫藤色', '#ac99ef'],
  ['琥珀黄', '#f9c359'],
  ['雾灰色', '#b2bac4'],
]
let selected = [0],
  active = 0,
  shown = []
function showValue() {
  $('#value').textContent = selected.map((i) => palette[i][0]).join('、') || '请选择标签颜色'
  $('#pick .dot').style.background = palette[selected[0]]?.[1] || '#cdd7da'
}
function place() {
  if (pop.hidden) return
  let r = pick.getBoundingClientRect(),
    w = visualViewport?.width || innerWidth,
    h = visualViewport?.height || innerHeight
  pop.style.width = Math.min(r.width, w - 20) + 'px'
  pop.style.left = Math.max(10, Math.min(r.left, w - pop.offsetWidth - 10)) + 'px'
  let down = h - r.bottom - 16,
    up = r.top - 16,
    useUp = down < Math.min(pop.scrollHeight, 310) && up > down
  pop.style.maxHeight = Math.max(95, useUp ? up : down) + 'px'
  pop.style.top = (useUp ? r.top - 7 - pop.offsetHeight : r.bottom + 7) + 'px'
}
function highlight(i) {
  active = i
  $$('.option').forEach((o) => o.classList.toggle('current', +o.dataset.i === active))
  if (i >= 0) {
    query.setAttribute('aria-activedescendant', 'opt' + i)
    $('#opt' + i).scrollIntoView({ block: 'nearest' })
  } else query.removeAttribute('aria-activedescendant')
}
function filter() {
  let list = palette.map((v, i) => i).filter((i) => palette[i][0].includes(query.value.trim()))
  shown = list.filter((i) => i !== 5)
  $('#none').hidden = !!list.length
  $('#list').setAttribute('aria-multiselectable', !!modes.s)
  $('#list').innerHTML = list
    .map(
      (i) =>
        '<div class="option" role="option" aria-disabled="' +
        (i === 5) +
        '" aria-selected="' +
        selected.includes(i) +
        '" id="opt' +
        i +
        '" data-i="' +
        i +
        '"><i class="dot" style="background:' +
        palette[i][1] +
        '"></i>' +
        palette[i][0] +
        (i === 5 ? '<small>禁用</small>' : selected.includes(i) ? ico('check') : '') +
        '</div>',
    )
    .join('')
  place()
  highlight(shown.includes(active) ? active : (shown[0] ?? -1))
}
function hideList(focus = false) {
  pop.hidden = true
  pick.setAttribute('aria-expanded', 'false')
  query.removeAttribute('aria-activedescendant')
  if (focus) pick.focus({ preventScroll: true })
}
function showList() {
  query.value = ''
  active = selected[0] ?? 0
  pop.hidden = false
  pick.setAttribute('aria-expanded', 'true')
  filter()
  query.focus({ preventScroll: true })
}
function choose(i) {
  if (!shown.includes(i)) return
  selected = modes.s
    ? selected.includes(i)
      ? selected.filter((v) => v !== i)
      : [...selected, i]
    : [i]
  showValue()
  if (!modes.s) hideList(true)
  else {
    filter()
    query.focus({ preventScroll: true })
  }
}
pick.onclick = () => (pop.hidden ? showList() : hideList(true))
pick.onkeydown = (e) => {
  if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
    e.preventDefault()
    showList()
  }
}
query.oninput = filter
query.onkeydown = (e) => {
  if (e.isComposing) return
  if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
    e.preventDefault()
    if (shown.length)
      highlight(
        shown[
          (shown.indexOf(active) + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length
        ],
      )
  }
  if (e.key === 'Enter') {
    e.preventDefault()
    choose(active)
  }
  if (e.key === 'Escape') {
    e.preventDefault()
    hideList(true)
  }
  if (e.key === 'Tab') hideList(true)
}
$('#list').onpointermove = (e) => {
  let a = e.target.closest('.option')
  if (a && shown.includes(+a.dataset.i) && active !== +a.dataset.i) highlight(+a.dataset.i)
}
$('#list').onclick = (e) => {
  let o = e.target.closest('.option')
  if (o) choose(+o.dataset.i)
}
document.addEventListener('pointerdown', (e) => {
  if (!pop.hidden && !pop.contains(e.target) && !pick.contains(e.target)) hideList()
})
addEventListener('resize', place)
addEventListener('scroll', () => {
  if (!pop.hidden) {
    let r = pick.getBoundingClientRect()
    if (r.bottom < 65 || r.top > innerHeight) hideList()
    else place()
  }
})
window.visualViewport?.addEventListener('resize', place)
const seed = [1284, 982, 768],
  rows = [
    ['薄荷', '#A7F3D0', 'leaf', '#d7fbed', '#068367'],
    ['海洋', '#93C5FD', 'wave', '#ddecff', '#1988ff'],
    ['霞光', '#FECACA', 'sun', '#ffe4e4', '#fa3d50'],
  ]
let counts = [...seed],
  sort = 0,
  step = 0,
  last = -1,
  delta = 0
function paintTable(changed = false) {
  let state = modes.t
  $('#sort').disabled = state > 0
  $('#update').disabled = state > 0
  $('#sortCol').setAttribute(
    'aria-sort',
    sort === 0 ? 'none' : sort > 0 ? 'ascending' : 'descending',
  )
  $('#order').textContent = sort ? (sort > 0 ? '↑' : '↓') : ''
  if (state) {
    $('tbody').innerHTML =
      '<tr><td colspan="3" class="placeholder">' +
      ['', '暂无数据', '正在加载…', '加载失败'][state] +
      (state === 3 ? '<button id="retry">重试</button>' : '') +
      '</td></tr>'
    if (state === 3)
      $('#retry').onclick = () => {
        $('#options button').click()
        $('#update').focus()
      }
    return
  }
  $('tbody').innerHTML = [0, 1, 2]
    .sort((a, b) => sort * (counts[a] - counts[b]))
    .map((i) => {
      let [name, hex, icon, bg, ink] = rows[i]
      return (
        '<tr><td><span class="inline"><span class="tile" style="--bg:' +
        bg +
        ';--ink:' +
        ink +
        '">' +
        ico(icon) +
        '</span>' +
        name +
        '</span></td><td>' +
        hex +
        '</td><td class="' +
        (changed && i === last ? 'flash' : '') +
        '">' +
        counts[i].toLocaleString('en-US') +
        (i === last ? '<span class="jump">+' + delta + '</span>' : '') +
        '</td></tr>'
      )
    })
    .join('')
}
$('#sort').onclick = () => {
  sort = sort === 1 ? -1 : sort === -1 ? 0 : 1
  paintTable()
}
$('#update').onclick = () => {
  last = step % 3
  delta = [16, 8, 23, 11, 5][step++ % 5]
  counts[last] += delta
  paintTable(true)
  let a = $('#update')
  a.classList.remove('busy')
  void a.offsetWidth
  a.classList.add('busy')
  tell(rows[last][0] + '使用次数增加了 ' + delta)
}
let origin, removeDemo
function openBox(del = false, opener = document.activeElement) {
  if (dlg.open) return
  hideList()
  stopDust()
  origin = opener
  removeDemo = del
  dialogMode = modes.d
  $('#dlgTitle').textContent = del ? '删除示例项目？' : '恢复默认设置？'
  $('#dlgDesc').textContent = del
    ? '这是一次模拟删除，不会移除任何文件或数据。'
    : '输入内容、标签颜色和表格数据将恢复初始值。此操作仅影响当前预览。'
  $('#yes').className = 'btn ' + (del ? 'danger' : 'primary')
  $('#yes').textContent = del ? '确认删除' : '确认恢复'
  dlg.style.animation = 'none'
  dlg.showModal()
  $('#no').focus()
  let rect = dlg.getBoundingClientRect()
  if (enhanced && dialogMode === 1) dlg.style.animation = 'enter .32s var(--ease)'
  if (enhanced && dialogMode === 0) dlg.style.animation = 'fadeIn .21s ease-out'
  particles(rect, true)
}
function finish(ok) {
  if (!dlg.open) return
  let rect = dlg.getBoundingClientRect()
  dlg.close()
  stopDust()
  origin?.focus?.({ preventScroll: true })
  particles(rect, false)
  if (ok && removeDemo) tell('已模拟删除')
  if (ok && !removeDemo) {
    Object.keys(modes).forEach((k) => (modes[k] = 0))
    selected = [0]
    counts = [...seed]
    step = sort = delta = 0
    last = -1
    star.setAttribute('aria-pressed', 'false')
    inp.value = ''
    composing = false
    ;['b', 'i', 's', 't'].forEach(applyMode)
    $$('#options button').forEach((b, j) => b.setAttribute('aria-pressed', j === 0))
    drawArt()
    tell('已恢复默认值，保留增强开关')
  }
}
for (let el of [$('#launch'), $('#reset'), $('#del')])
  el.onclick = () => openBox(el.id === 'del', el)
$('#no').onclick = $('#close').onclick = () => finish(false)
$('#yes').onclick = () => finish(true)
dlg.oncancel = (e) => {
  e.preventDefault()
  finish(false)
}
dlg.onclick = (e) => {
  if (e.target !== dlg) return
  let b = dlg.getBoundingClientRect()
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    finish(false)
}
addEventListener('hashchange', route)
showValue()
paintTable()
effect(enhanced)
route()
