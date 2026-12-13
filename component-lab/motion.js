export const motion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)') ?? {
  matches: false,
}
const styles = ['ripple', 'sweep', 'particles']
const current = (effect) =>
  motion.matches ? 'none' : typeof effect === 'function' ? effect() : effect
const isOurs = (a) => a.id?.startsWith('foldlight:')
export function stopEffect(root) {
  for (const a of root.getAnimations({ subtree: true })) if (isOurs(a)) a.cancel()
}
function run(el, fx, part, frames, duration = 400, delay = 0) {
  if (!el?.isConnected || !styles.includes(fx) || motion.matches) return
  for (const a of el.getAnimations()) if (isOurs(a)) a.cancel()
  const animation = el.animate(frames, {
    duration,
    delay,
    fill: 'backwards',
    easing: ['thumb', 'track', 'fill'].includes(part)
      ? 'ease-in-out'
      : fx === 'ripple'
        ? 'cubic-bezier(.17,.72,.3,1)'
        : 'cubic-bezier(.25,.76,.26,1)',
  })
  animation.id = 'foldlight:' + fx + ':' + part
  return animation
}

// The property names used by saved examples stay stable. Only existing DOM
// parts move. There is no canvas, copy of the component or overlaid surface.
export function playPart(el, effect, part = 'content', index = 0, dx = 0, dy = 0) {
  const fx = current(effect)
  if (!el || !styles.includes(fx)) return
  const horizontal = part === 'selection' || part === 'tab' || part === 'link'
  const fromX = dx || (horizontal ? -16 : 0)
  const fromY = dy || (horizontal ? 0 : part === 'value' ? 12 : 9)
  const offset = (x, y) => x + 'px ' + y + 'px'
  if (fx === 'ripple')
    return run(
      el,
      fx,
      part,
      [
        { scale: part === 'mark' ? '.32' : '.84', translate: offset(dx, dy) },
        { scale: '1.055', translate: offset(-dx * 0.05, -dy * 0.05), offset: 0.62 },
        { scale: '1', translate: '0px 0px' },
      ],
      380,
      Math.min(index, 6) * 18,
    )
  if (fx === 'sweep')
    return run(
      el,
      fx,
      part,
      [
        { translate: offset(fromX, fromY), opacity: 0.28 },
        { translate: '0px 0px', opacity: 1 },
      ],
      330,
      Math.min(index, 6) * 32,
    )
  return run(
    el,
    fx,
    part,
    [
      {
        scale: '.74',
        opacity: 0.08,
        filter: 'blur(3px)',
        translate: offset((index % 2 ? 1 : -1) * 10, 6),
      },
      { scale: '1', opacity: 1, filter: 'blur(0px)', translate: '0px 0px' },
    ],
    405,
    Math.min(index, 6) * 58,
  )
}
const visible = (el) => el && el.getClientRects().length > 0
function parts(root, selector, fx, role, max = 10) {
  const nodes = Array.from(root.querySelectorAll(selector)).filter(visible).slice(0, max)
  nodes.forEach((el, i) => playPart(el, fx, role, i))
  return nodes.length
}
export function press(button, effect) {
  const fx = current(effect)
  if (!button || !styles.includes(fx)) return
  const children = ':scope > svg, :scope > span, :scope > .fl-g'
  if (fx === 'ripple') {
    run(
      button,
      fx,
      'press',
      [{ scale: '.89 .87' }, { scale: '1.045 1.055', offset: 0.58 }, { scale: '1' }],
      380,
    )
    const icon = button.querySelector('svg')
    if (icon)
      run(icon, fx, 'icon', [{ rotate: '-22deg' }, { rotate: '9deg' }, { rotate: '0deg' }], 390)
  } else if (fx === 'sweep') {
    run(
      button,
      fx,
      'press',
      [{ translate: '0px 3px' }, { translate: '0px -3px' }, { translate: '0px 0px' }],
      340,
    )
    parts(button, children, fx, 'link')
  } else if (!parts(button, children, fx, 'label')) playPart(button, fx, 'press')
}
export function fieldMotion(field, effect) {
  const fx = current(effect)
  if (!field || !styles.includes(fx)) return
  const text = field.matches('input,textarea') ? field : field.querySelector('input,textarea')
  const anchor =
    field.closest('.demo-field')?.querySelector('.demo-label') ||
    field.closest('.panel')?.querySelector('label')
  if (anchor && field.closest('.demo-field,#i')) playPart(anchor, fx, 'label')
  const icon = field.querySelector(':scope > svg')
  if (icon)
    run(
      icon,
      fx,
      'prefix',
      fx === 'ripple'
        ? [{ scale: '.6' }, { scale: '1.22' }, { scale: '1' }]
        : fx === 'sweep'
          ? [
              { translate: '-9px 0px', opacity: 0.1 },
              { translate: '0px 0px', opacity: 1 },
            ]
          : [
              { rotate: '-55deg', scale: '.4' },
              { rotate: '0deg', scale: '1' },
            ],
      360,
    )
  parts(field, '.count,.fl-affix,.small-icon', fx, 'value')
  if (text) {
    const bg = getComputedStyle(text).backgroundColor
    const end = getComputedStyle(text).textIndent
    run(
      text,
      fx,
      'focus',
      fx === 'ripple'
        ? [{ textIndent: '0px' }, { textIndent: '7px' }, { textIndent: end }]
        : fx === 'sweep'
          ? [
              { textIndent: '14px', opacity: 0.5 },
              { textIndent: end, opacity: 1 },
            ]
          : [
              { backgroundColor: '#9decd8', letterSpacing: '1.8px' },
              { backgroundColor: bg, letterSpacing: '0px' },
            ],
      385,
    )
  }
}
export function switchMotion(trigger, effect, preview = false, from) {
  const fx = current(effect),
    thumb = trigger.querySelector('.fl-thumb')
  if (!thumb || !styles.includes(fx)) return
  const on = trigger.getAttribute('aria-checked') === 'true',
    at = on ? 1 : 0
  const position = (v, s = 1) => ({
    transform: 'translateX(' + 1.12 * v + 'rem) scaleX(' + s + ')',
  })
  const start = position(1 - at)
  const frames =
    fx === 'ripple'
      ? [position(at + (on ? 0.1 : -0.1), 0.86), position(at)]
      : fx === 'sweep'
        ? [position(0.5, 1.57), position(at)]
        : [position(0.42, 0.35), position(0.58, 0.45), position(at, 1.18), position(at)]
  run(
    thumb,
    fx,
    'thumb',
    [
      ...(preview ? [position(at)] : []),
      from && !preview ? { transform: from.transform } : start,
      ...frames,
    ],
    preview ? 740 : 360,
  )
  const track = trigger.querySelector('.fl-track')
  const color = on ? '#08675e' : '#a5b7b8',
    other = on ? '#a5b7b8' : '#08675e'
  run(
    track,
    fx,
    'track',
    preview
      ? [{ backgroundColor: color }, { backgroundColor: other }, { backgroundColor: color }]
      : [{ backgroundColor: from?.backgroundColor ?? other }, { backgroundColor: color }],
    preview ? 740 : 360,
  )
}
export function fillMotion(fill, effect, oldValue = 0, duration = 450) {
  if (!fill) return
  const fx = current(effect),
    v = parseFloat(fill.style.width) || 0
  const from = oldValue === v ? 0 : oldValue
  const step = (n) => ({ width: n + '%' })
  const mid = from + (v - from) * 0.55
  const frames =
    fx === 'particles'
      ? [step(from), step(mid), step(mid), step(v)]
      : fx === 'ripple'
        ? [step(from), step(Math.min(100, Math.max(0, v + (v - from) * 0.08))), step(v)]
        : [step(from), step(v)]
  run(fill, fx, 'fill', frames, duration)
}
export function animate(surface, effect) {
  const fx = current(effect)
  if (!styles.includes(fx) || !surface?.isConnected) return
  if (surface.matches('button')) return press(surface, fx)
  if (surface.matches('.field')) return fieldMotion(surface, fx)
  if (surface.matches('tr'))
    return parts(surface, 'td:last-child span,td:last-child small', fx, 'value')
  const drawer = surface.matches('.fl-drawer')
  const start = drawer
    ? surface.matches('.bottom')
      ? '0 100%'
      : surface.matches('.left')
        ? '-100% 0'
        : '100% 0'
    : '0 16px'
  const frames = drawer
    ? fx === 'ripple'
      ? [
          { translate: start },
          {
            translate: surface.matches('.bottom')
              ? '0 -7px'
              : surface.matches('.left')
                ? '7px 0'
                : '-7px 0',
            offset: 0.7,
          },
          { translate: '0 0' },
        ]
      : fx === 'sweep'
        ? [{ translate: start }, { translate: '0 0' }]
        : [
            { opacity: 0, scale: '.96' },
            { opacity: 1, scale: '1' },
          ]
    : fx === 'ripple'
      ? [{ scale: '.78', opacity: 0.2 }, { scale: '1.035', opacity: 1 }, { scale: '1' }]
      : fx === 'sweep'
        ? [
            { translate: start, opacity: 0 },
            { translate: '0 0', opacity: 1 },
          ]
        : [
            { opacity: 0.25, scale: '.94' },
            { opacity: 1, scale: '1' },
          ]
  run(surface, fx, 'enter', frames, drawer ? 360 : 295)
  const items = surface.matches('.choices')
    ? '[role=option]'
    : drawer
      ? ':scope > .fl-col > *'
      : ':scope > *'
  if (fx === 'particles' || surface.matches('.choices')) parts(surface, items, fx, 'item', 7)
}
const exits = new WeakMap()
export function cancelExit(surface) {
  exits.delete(surface)
  stopEffect(surface)
}
export function exit(surface, effect, done) {
  if (exits.has(surface)) return
  const fx = current(effect)
  if (!styles.includes(fx)) {
    done()
    return
  }
  stopEffect(surface)
  const to = surface.matches('.fl-drawer')
    ? surface.matches('.bottom')
      ? '0 100%'
      : surface.matches('.left')
        ? '-100% 0'
        : '100% 0'
    : '0 12px'
  const closing = run(
    surface,
    fx,
    'exit',
    [
      { opacity: 1, scale: '1', translate: '0 0' },
      {
        opacity: 0,
        scale: surface.matches('.fl-drawer') || fx === 'sweep' ? '1' : '.85',
        translate: to,
      },
    ],
    180,
  )
  if (!closing) return done()
  exits.set(surface, closing)
  const finish = () => {
    if (exits.get(surface) === closing) {
      exits.delete(surface)
      done()
    }
  }
  closing.finished.then(finish, finish)
}

// Use exact part selectors for static displays and for previewing without a
// state change. Interactions may narrow this further, e.g. to one changed cell.
const targets = {
  Icon: '.fl-symbol svg',
  Link: 'a svg',
  Typography: '.fl-type',
  Container: '.fl-block',
  AppShell: '.fl-side,.fl-block',
  Stack: '.fl-block',
  Grid: '.fl-block',
  Divider: '.fl-line',
  SplitPane: '.fl-handle svg,.fl-block',
  ScrollArea: '[aria-pressed=true]',
  Menu: '[aria-current=page],[aria-expanded] svg',
  Dropdown: '.choice-button > *',
  Breadcrumb: '.fl-link,[aria-current]',
  Pagination: '[aria-current],small',
  Steps: '[aria-current=step] svg,small',
  Anchor: '[aria-current=location],.fl-anchor .fl-block',
  Form: 'form label input',
  Textarea: 'textarea,small',
  NumberInput: '[role=spinbutton]',
  AutoComplete: '[role=option],input',
  Select: '.choice-button > *',
  Cascader: '.choice-button span,small',
  TreeSelect: '.fl-choice .fl-mark',
  Radio: 'input:checked + .fl-mark',
  Checkbox: 'input:checked + .fl-mark',
  Slider: 'small',
  DatePicker: '.fl-calendar [aria-pressed=true],.fl-between strong',
  TimePicker: '.choice-button span,small',
  ColorPicker: '.fl-color,[aria-pressed=true]',
  Upload: '.fl-drop > button svg,.fl-drop [role=status]',
  TagInput: '.fl-row button,input',
  Rating: '.lit svg',
  Avatar: '.fl-avatar',
  Badge: '.fl-badge',
  Tag: '.fl-tag',
  Card: '.fl-paper strong,.fl-paper small,.fl-paper button',
  Image: '.fl-image > *',
  List: 'li',
  Table: 'tbody .jump,tbody td:last-child span,tbody td.placeholder',
  Tree: '.fl-branch button,[role=treeitem] svg',
  Accordion: 'button[aria-expanded=true] + div,[aria-expanded] svg',
  Descriptions: '.fl-dl dd',
  Statistic: '.fl-figure',
  Empty: '.fl-center > *',
  Dialog: '.mini-dialog > *',
  Drawer: 'button,small',
  Popover: 'button svg',
  Tooltip: 'button svg',
  Alert: '.fl-alert > .fl-g,.fl-alert b',
  Toast: 'button,small',
  Spinner: '.fl-block',
  Skeleton: '.fl-loading span,.fl-loading .fl-block',
  Result: '.fl-center > *',
}
const selected = '.fl-group button:is([aria-checked=true],[aria-selected=true],[aria-pressed=true])'
export function snapshot(host) {
  const rect = host.querySelector(selected)?.getBoundingClientRect()
  return {
    rect,
    progress: host.querySelector('[role=progressbar]')?.getAttribute('aria-valuenow'),
    score: host.querySelectorAll('.fl-rating .lit').length,
    panels: [...host.querySelectorAll('[aria-expanded=true]')].map((e) =>
      e.getAttribute('aria-controls'),
    ),
  }
}
function selection(host, fx, before) {
  const active = host.querySelector(selected) || host.querySelector('.fl-group button')
  if (!active) return
  const rect = active.getBoundingClientRect()
  const dx = before?.rect ? before.rect.x - rect.x : -12,
    dy = before?.rect ? before.rect.y - rect.y : 0
  // Indicate the direction of travel without crossing sibling labels.
  playPart(
    active,
    fx,
    'selection',
    0,
    Math.sign(dx) * Math.min(14, Math.abs(dx)),
    Math.sign(dy) * Math.min(10, Math.abs(dy)),
  )
  const panel = host.querySelector('[role=tabpanel]:not([hidden])')
  if (panel) playPart(panel, fx, 'tab', 1, Math.sign(dx || 1) * 20, 0)
}
export function replay(host, explicit = false, before) {
  const fx = host.dataset.effect,
    name = host.dataset.component
  if (explicit) stopEffect(host)
  if (motion.matches || fx === 'none') return
  if (explicit) {
    const rect = host.getBoundingClientRect()
    const top = document.querySelector('.jumps')?.getBoundingClientRect().bottom || 0
    const center = rect.top + rect.height / 2
    if (center < top + 28 || center > innerHeight - 28)
      host.closest('main').scrollBy({ top: center - (top + innerHeight) / 2, behavior: 'instant' })
  }
  const get = (sel) => host.querySelector(sel)
  if (name === 'Switch') return switchMotion(get('[role=switch]'), fx, !before)
  if (name === 'Button') return press(get('.sample-button'), fx)
  if (name === 'Input') return fieldMotion(get('.field'), fx)
  if (['ButtonGroup', 'Segmented', 'Tabs'].includes(name) && get('.fl-group button'))
    return selection(host, fx, before)
  if (name === 'Progress') {
    const fill = get('.fl-bar span')
    if (!get('.waiting') && parseFloat(fill.style.width) > 0)
      fillMotion(fill, fx, Number(before?.progress || 0))
    else playPart(get('small'), fx, 'value')
    return
  }
  if (name === 'Rating' && before) {
    const stars = host.querySelectorAll('[role=radio] svg')
    const score = host.querySelectorAll('.lit').length
    const a = Math.min(score, before.score),
      b = Math.max(score, before.score)
    if (a !== b) {
      for (let i = a; i < b; i++) playPart(stars[i], fx, 'mark', i - a)
      return
    }
  }
  if (name === 'Accordion') {
    for (const btn of host.querySelectorAll('[aria-expanded]')) {
      const panel = btn.nextElementSibling
      if (before && before.panels.includes(panel.id) === !panel.hidden) continue
      playPart(btn.querySelector('svg'), fx, 'mark')
      if (!panel.hidden) {
        const height = panel.scrollHeight
        run(
          panel,
          fx,
          'expand',
          [
            { height: '0px', opacity: 0.2 },
            ...(fx === 'ripple' ? [{ height: height + 5 + 'px', opacity: 1, offset: 0.7 }] : []),
            { height: height + 'px', opacity: 1 },
          ],
          310,
        )
        if (fx === 'particles') parts(panel, 'span', fx, 'label')
      }
    }
    if (before) return
  }
  const role = ['Statistic', 'NumberInput', 'Slider', 'Badge', 'Table'].includes(name)
    ? 'value'
    : ['Radio', 'Checkbox', 'Rating', 'Icon', 'DatePicker', 'TreeSelect'].includes(name)
      ? 'mark'
      : name === 'Link'
        ? 'link'
        : 'content'
  if (get('.ix-demo')) return parts(host, '.ix-part', fx, 'selection')
  const selector = targets[name]
  if (selector && parts(host, selector, fx, role)) return
  const leaf = get(
    '.fl-demo button,.fl-demo input,.fl-demo small,.fl-demo li,.fl-demo > :first-child',
  )
  if (leaf) playPart(leaf, fx, role)
}

export function bindInteraction(host) {
  const name = host.dataset.component
  const fx = () => host.dataset.effect
  const passive = [
    'Icon',
    'Link',
    'Typography',
    'Container',
    'AppShell',
    'Stack',
    'Grid',
    'Divider',
    'Avatar',
    'Badge',
    'Tag',
    'Card',
    'Image',
    'Descriptions',
    'Empty',
    'Skeleton',
    'Breadcrumb',
    'Result',
    'Alert',
  ]
  if (passive.includes(name)) {
    host.addEventListener('pointerover', (e) => {
      const content = e.target.closest('.fl-demo > *')
      if (content && !content.contains(e.relatedTarget) && e.pointerType !== 'touch') replay(host)
    })
  }
  host.addEventListener('focusin', (e) => {
    const field = e.target
    if (!field.matches('input:not([type=checkbox],[type=radio],[type=range],[type=file]),textarea'))
      return
    fieldMotion(field.closest('.field') || field, fx)
  })
  host.addEventListener('input', (e) => {
    if (e.isComposing) return
    const control = e.target
    if (control.type === 'range' || name === 'Textarea')
      playPart(host.querySelector('small'), fx, 'value')
    if (name === 'ColorPicker') playPart(host.querySelector('.fl-color'), fx, 'value')
  })
  host.addEventListener('change', (e) => {
    const input = e.target
    if (input.matches('[type=checkbox],[type=radio]')) {
      const live = input.isConnected ? input : host.querySelector('input:focus')
      const marker = live?.nextElementSibling
      playPart(marker, fx, 'mark')
      if (live?.type === 'checkbox' && live.closest('.fl-choice')?.textContent === '全选')
        parts(host, '.fl-row .fl-mark', fx, 'mark')
    }
  })
  host.addEventListener('click', (e) => {
    if (e.target.closest('.ix-demo')) return
    // A set() already re-rendered and animated the new selection.
    if (!e.target.isConnected || e.target.closest(':disabled,[aria-disabled=true]')) return
    const action = e.target.closest('button,a')
    if (action) {
      if (name === 'Switch' || name === 'Table' || name === 'Dialog') return
      if (action.matches('.choice-button')) return
      if (name === 'ColorPicker') return playPart(host.querySelector('.fl-color'), fx, 'value')
      if (name === 'Link') return replay(host)
      return press(action, fx)
    }
    if (e.target.closest('input,textarea,label,.fl-handle')) return
    if (e.target.closest('.fl-demo > *, .mini-dialog')) replay(host)
  })
}
