import { directory } from './foundation/directory.js'
import { createParticles } from './particles.js'
import { icon as ico, library } from './icons.js'
import { catalog, themes, activeEffect, colors, motion } from './catalog.js'
import { details, resetExamples } from './details.js'
import { selectControl, dismiss } from './controls.js'
import { burst, count } from './examples.js'
import './details.css'
import './foundation/base.css'
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)]
const dlg = $('dialog'),
  inp = $('#name'),
  save = $('#save'),
  star = $('#star')
const themeKeys = Object.keys(themes)
let theme = themes[themeKeys[0]],
  page,
  dispose,
  noticeTimer,
  saveTimer,
  dialogFx = 'none'
const { drawArt, stopDust, particles } = createParticles({
  art: $('#art'),
  dust: $('#dust'),
  dlg,
  enabled: () => !motion.matches,
  mode: () => (activeEffect(theme, 'd') === 'particles' ? 0 : 1),
})
function tell(text) {
  clearTimeout(noticeTimer)
  $('#notice').textContent = text
  noticeTimer = setTimeout(() => ($('#notice').textContent = ''), 1900)
}
function setTheme(id) {
  theme = themes[id]
  for (const [name, value] of Object.entries(theme.tokens))
    document.documentElement.style.setProperty('--' + name, value)
  $('#swatches').innerHTML = [theme.tokens.teal, '#15202A', '#F2F6F5', theme.tokens.danger]
    .map((c) => '<div><b style="background:' + c + '"></b>' + c + '</div>')
    .join('')
  $('#textField').dataset.effect = activeEffect(theme, 'i')
  $('#current-theme').textContent = theme.label
}
if (themeKeys.length === 1) $('#theme').innerHTML = '<i class="dot"></i>' + theme.label
else
  $('#theme').append(
    selectControl(
      'theme',
      { title: '主题', options: Object.fromEntries(themeKeys.map((k) => [k, themes[k].label])) },
      () => themeKeys.find((k) => themes[k] === theme),
      (key) => {
        setTheme(key)
        route()
      },
    ).btn,
  )
$$('[data-glyph]').forEach((n) => (n.outerHTML = ico(n.dataset.glyph)))
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.btn:not(.sample-button)')
  if (btn && btn.ariaDisabled !== 'true') burst(btn, e, activeEffect(theme, 'b'))
})
const menu = catalog
const index = directory($('aside'), $('.grid'))
for (const key of ['b', 'i', 's', 't', 'd']) {
  const { title, name } = menu[key]
  $('#' + key).insertAdjacentHTML(
    'afterbegin',
    '<div class="row"><h2>' +
      title +
      '<small>' +
      name +
      '</small></h2>' +
      (key === 't'
        ? '<button class="btn soft" id="update">' + ico('refresh-cw') + '更新数据</button>'
        : '') +
      '<a class="go icon" href="#' +
      key +
      '" aria-label="单独预览' +
      title +
      '">' +
      ico('external-link') +
      '</a></div>',
  )
}
function route() {
  dismiss()
  dispose?.()
  dispose = null
  if (dlg.open) finish(false)
  stopDust()
  const key = location.hash.slice(1)
  page = Object.hasOwn(menu, key) || key === 'spec' ? key : 'all'
  const spec = page === 'spec',
    all = page === 'all',
    root = $('#detail')
  $('.grid').hidden = !all
  $('#guide').hidden = !spec
  root.hidden = spec || all
  root.replaceChildren()
  $('h1').innerHTML = all
    ? '基础组件'
    : spec
      ? '设计规范'
      : menu[page].title + '<small>' + menu[page].name + '</small>'
  document.title = (menu[page]?.title || $('h1').textContent) + ' · Foldlight'
  $$('aside a,header nav a').forEach((a) => {
    const on = a.hash === '#' + (a.closest('nav') && !spec ? 'all' : page)
    a.classList.toggle('on', on)
    if (on) a.setAttribute('aria-current', 'page')
    else a.removeAttribute('aria-current')
  })
  $('#title-links').innerHTML = all
    ? '<a href="#icons">' + ico('ui-icon') + '图标库 · ' + library.length + '</a>'
    : spec
      ? ''
      : '<a href="#all">' + ico('arrow-left') + '全部组件</a>'
  if (all) $('#title-links').prepend(index.action)
  index.show(all)
  if (!root.hidden) dispose = details({ root, key: page, theme, tell, openDialog: openBox })
  if (innerWidth < 986) {
    const active = $('aside .on')
    if (active) {
      const prev = active.previousElementSibling
      const first = prev?.tagName === 'A' ? prev : active
      $('aside').scrollLeft = all ? 0 : first.offsetLeft - 50
    }
  }
  if (key === 'directory') index.jump(false)
  else window.scrollTo(0, 0)
  drawArt()
}
function clearSave() {
  clearTimeout(saveTimer)
  save.innerHTML = ico('save') + '保存'
  save.removeAttribute('aria-disabled')
}
save.onclick = () => {
  if (save.hasAttribute('aria-disabled')) return
  save.setAttribute('aria-disabled', 'true')
  save.innerHTML = '<span class="inline rot">' + ico('loader') + '</span>保存中'
  saveTimer = setTimeout(() => {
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

star.onclick = () => {
  let on = star.getAttribute('aria-pressed') !== 'true'
  star.setAttribute('aria-pressed', on)
  tell(on ? '已收藏' : '已取消收藏')
}
let composing = false
function check() {
  if (composing) return
  let n = count(inp.value)
  $('#counter').textContent = n + '/12'
  $('#clear').hidden = !n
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
const seed = [1284, 982, 768],
  rows = [
    ['薄荷', '#A7F3D0', 'leaf', '#d7fbed', '#068367'],
    ['海洋', '#93C5FD', 'waves', '#ddecff', '#1988ff'],
    ['霞光', '#FECACA', 'sunset', '#ffe4e4', '#fa3d50'],
  ]
let counts = [...seed],
  sort = 0,
  step = 0,
  last = -1,
  delta = 0
function paintTable(changed = false) {
  $('#sortCol').setAttribute(
    'aria-sort',
    sort === 0 ? 'none' : sort > 0 ? 'ascending' : 'descending',
  )
  $('#order').textContent = sort ? (sort > 0 ? '↑' : '↓') : ''
  $('#t tbody').innerHTML = [0, 1, 2]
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
        (changed && i === last ? activeEffect(theme, 't') : '') +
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
let origin, removeDemo, demo
function openBox(del = false, opener = document.activeElement, props = null) {
  if (dlg.open) return
  dismiss()
  stopDust()
  origin = opener
  removeDemo = del
  demo = props
  dialogFx = activeEffect(theme, 'd', props?.effect)
  $('#dlgTitle').textContent = props
    ? props.title || '对话框'
    : del
      ? '删除示例项目？'
      : '恢复默认设置？'
  $('#dlgDesc').textContent = props
    ? props.description
    : del
      ? '这是一次模拟删除，不会移除任何文件或数据。'
      : '总览和各个示例的参数与数据将恢复初始值。仅影响当前预览。'
  $('#yes').className = 'btn ' + (del || props?.variant === 'danger' ? 'danger' : 'primary')
  $('#yes').textContent = props ? props.confirm || '确认' : del ? '确认删除' : '确认恢复'
  $('#no').hidden = props?.variant === 'info'
  dlg.style.width =
    'min(' + ({ sm: 20, md: 25, lg: 32 }[props?.width] || 25) + 'rem, calc(100% - 32px))'
  dlg.style.animation = 'none'
  dlg.showModal()
  $(props?.variant === 'info' ? '#yes' : '#no').focus()
  const rect = dlg.getBoundingClientRect()
  dlg.style.animation =
    {
      particles: 'fadeIn .21s ease-out',
      slide: 'appear .23s ease-out',
      zoom: 'enter .32s var(--ease)',
      fade: 'fadeIn .22s ease-out',
    }[dialogFx] || 'none'
  if (dialogFx === 'particles') particles(rect, true)
}
function finish(ok) {
  if (!dlg.open) return
  const rect = dlg.getBoundingClientRect()
  dlg.close()
  stopDust()
  origin?.focus?.({ preventScroll: true })
  if (dialogFx === 'particles') particles(rect, false)
  if (!ok) return
  if (demo) return tell('已确认演示操作')
  if (removeDemo) return tell('已模拟删除')
  resetExamples()
  selected = ['green']
  color.sync()
  counts = [...seed]
  step = sort = delta = 0
  last = -1
  star.setAttribute('aria-pressed', 'false')
  inp.value = ''
  composing = false
  check()
  clearSave()
  paintTable()
  if (Object.hasOwn(catalog, page)) route()
  tell('已恢复默认值')
}
for (const el of [$('#launch'), $('#reset'), $('#del')])
  el.onclick = () => openBox(el.id === 'del', el)
$('#no').onclick = $('#close').onclick = () => finish(false)
$('#yes').onclick = () => finish(true)
dlg.oncancel = (e) => {
  e.preventDefault()
  finish(false)
}
dlg.onclick = (e) => {
  if (e.target !== dlg || demo?.maskClose === false) return
  const b = dlg.getBoundingClientRect()
  if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
    finish(false)
}
let selected = ['green']
const color = selectControl(
  'value',
  { title: '标签颜色', options: colors },
  () => selected[0],
  (v) => (selected = [v]),
  { preview: true, search: true, effect: () => activeEffect(theme, 's') },
)
color.btn.id = 'pick'
$('#color-holder').append(color.btn)
function applyMotion() {
  document.body.classList.toggle('off', motion.matches)
  if (motion.matches) {
    stopDust()
    $$('.spark,.splash,.shine').forEach((n) => n.remove())
  }
  setTheme(themeKeys.find((k) => themes[k] === theme))
  route()
}
addEventListener('hashchange', route)
motion.addEventListener('change', applyMotion)
paintTable()
applyMotion()
