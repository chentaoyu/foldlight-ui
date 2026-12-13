import { B, C, T, box, n, btn, g, number } from '../foundation/kit.js'
import { interaction, track, arrows, clamp, xy, px, size, action, tile } from './core.js'

export function movable({ board, p, extra, cleanup, pulse, report, tools }, snap = false) {
  const node = tile(snap ? 'layout-grid' : 'move', p.label || '移动', 'ix-floating')
  const pos = (extra.pos ??= [0.28, 0.36])
  let start, dx, dy
  const step = Number(p.grid)
  const guide = box('ix-guides')
  if (snap) {
    board.classList.toggle('ix-snap-grid', p.mode === 'grid')
    board.style.setProperty('--snap', px(step))
    if (p.mode === 'center') board.append(guide)
  }
  board.append(node)
  function paint() {
    dx = Math.max(0, board.clientWidth - node.offsetWidth)
    dy = Math.max(0, board.clientHeight - node.offsetHeight)
    xy(node, pos[0] * dx, pos[1] * dy)
    report('X ' + Math.round(pos[0] * dx) + '   Y ' + Math.round(pos[1] * dy))
  }
  function offset(x, y) {
    function axis(v, max) {
      let next = v
      if (snap) {
        const goal = p.mode === 'center' ? max / 2 : Math.round(v / step) * step
        if (Math.abs(v - goal) <= +p.threshold) next = goal
      }
      return clamp(next, 0, max) / Math.max(max, 1)
    }
    pos[0] = p.axis === 'y' ? start[0] : axis(start[0] * dx + x, dx)
    pos[1] = p.axis === 'x' ? start[1] : axis(start[1] * dy + y, dy)
    paint()
    if (snap) guide.classList.toggle('hot', pos.includes(0.5))
  }
  size(board, cleanup, paint)
  const begin = () => {
    start = pos.slice()
  }
  track(node, cleanup, {
    start: begin,
    move: offset,
    end: (x, y) => {
      offset(x, y)
      pulse(node)
    },
    cancel: () => {
      pos.splice(0, 2, ...start)
      paint()
    },
  })
  arrows(node, (x, y, e) => {
    begin()
    const unit = snap && p.mode === 'grid' ? step : e.shiftKey ? 1 : 10
    offset(x * unit, y * unit)
  })
  tools.append(
    action('居中', () => {
      pos[0] = pos[1] = 0.5
      paint()
      pulse(node)
    }),
  )
}
const drag = interaction(
  'Draggable',
  '拖动',
  'move',
  '拖动卡片或用方向键移动',
  '限制移动方向。方向键移动 10 像素，按住 Shift 微调，拖动时按 Esc 还原。',
  {
    label: T('卡片文字', '移动我'),
    axis: C('拖动方向', 'both', { both: '自由', x: '仅横向', y: '仅纵向' }),
  },
  (ctx) => movable(ctx),
  ['横向滑轨', { axis: 'x', label: '左右移动' }],
)

function drop({ board, p, extra, cleanup, report, pulse, tools }) {
  const node = tile('file-text', '周报', 'ix-floating')
  const zones = ['待处理', '已归档'].map((label) => box('ix-zone', n('span', {}, label)))
  board.append(box('ix-zones', zones), node)
  let start
  extra.sent ??= false
  const home = () => {
    const zone = zones[+extra.sent]
    xy(
      node,
      zone.offsetLeft + (zone.offsetWidth - node.offsetWidth) / 2,
      zone.offsetTop + (zone.offsetHeight - node.offsetHeight) / 2 + 10,
    )
    zones.forEach((z) => z.classList.remove('over', 'blocked'))
    report(extra.sent ? '归档完成' : '等待归档')
  }
  function commit(sent) {
    const rejected = sent && !p.accept
    if (!rejected) extra.sent = sent
    home()
    if (rejected) report('已拒绝 · 无权限')
    pulse(node)
  }
  size(board, cleanup, home)
  function move(x, y) {
    xy(
      node,
      clamp(start[0] + x, 0, board.clientWidth - node.offsetWidth),
      clamp(start[1] + y, 0, board.clientHeight - node.offsetHeight),
    )
    const center = node.offsetLeft + node.offsetWidth / 2
    const middle = node.offsetTop + node.offsetHeight / 2
    zones.forEach((z, i) => {
      const inside =
        center >= z.offsetLeft &&
        center <= z.offsetLeft + z.offsetWidth &&
        middle >= z.offsetTop &&
        middle <= z.offsetTop + z.offsetHeight
      z.classList.toggle('over', inside)
      z.classList.toggle('blocked', inside && i === 1 && !p.accept)
    })
  }
  track(node, cleanup, {
    start: () => {
      start = [node.offsetLeft, node.offsetTop]
    },
    move,
    end: (x, y) => {
      move(x, y)
      const target = zones.findIndex((z) => z.classList.contains('over'))
      if (target < 0) home()
      else commit(!!target)
    },
    cancel: home,
  })
  arrows(node, (x) => {
    if (x) commit(x > 0)
  })
  node.onclick = (e) => {
    if (!e.detail) commit(!extra.sent)
  }
  tools.append(
    action('移回', () => commit(false)),
    action('归档', () => commit(true)),
  )
}
const droppable = interaction(
  'Droppable',
  '放置',
  'inbox',
  '把周报从待处理拖到已归档',
  '松开时按卡片中心判断目标。拒收会回到起点。可按左右键或回车移动。',
  { accept: B('允许归档') },
  drop,
  ['拒绝接收', { accept: false }],
)

function sort({ board, p, cleanup, report, update, pulse, fx }) {
  const list = box('ix-sort')
  const labels = ['设计', '开发', '测试', '发布']
  let order = [
    ...new Set(
      p.order
        .split(/[,，]/)
        .map((x) => x.trim())
        .filter(Boolean),
    ),
  ].slice(0, 6)
  if (order.length < 2) order = labels
  const items = order.map((name, i) =>
    btn(
      [g('grip-vertical'), n('span', { class: 'ix-part' }, name), n('small', {}, '0' + (i + 1))],
      null,
      { class: 'ix-item' },
    ),
  )
  list.append(...items)
  board.append(list)
  const show = () => report(order.join(' → '))
  show()
  // Measure the visible positions before changing slots, including in-flight motion.
  // Only run this on slot changes. The grabbed row follows the pointer directly.
  const slides = new Map()
  let held
  const top = (row) => row.getBoundingClientRect().top
  function stop(row) {
    slides.get(row)?.cancel()
    slides.delete(row)
  }
  function shiftRows(change, raised) {
    const rows = items.filter((row) => row !== held)
    const animate = fx() !== 'none' && list.isConnected
    const before = animate && rows.map(top)
    rows.forEach(stop)
    change()
    if (!animate) return
    const after = rows.map(top)
    rows.forEach((row, i) => {
      const dy = before[i] - after[i]
      if (Math.abs(dy) < 0.5) return
      const slide = row.animate(
        {
          transform: ['translateY(' + dy + 'px)', 'translateY(0)'],
          zIndex: row === raised ? ['1', '1'] : ['0', '0'],
        },
        { duration: 220, easing: 'cubic-bezier(.22,.75,.25,1)' },
      )
      slides.set(row, slide)
      slide.onfinish = () => {
        if (slides.get(row) === slide) slides.delete(row)
      }
    })
  }
  function place(from, to) {
    const node = items[from]
    held = null
    shiftRows(() => {
      items.forEach((item) => item.style.removeProperty('translate'))
      if (from === to) return
      order.splice(to, 0, ...order.splice(from, 1))
      items.splice(to, 0, ...items.splice(from, 1))
      list.insertBefore(node, items[to + 1] ?? null)
      items.forEach((el, i) => (el.lastChild.textContent = '0' + (i + 1)))
      update('order', order.join(','))
    }, node)
    if (from !== to) {
      node.focus({ preventScroll: true })
      pulse(node)
    }
    show()
  }
  for (const node of items) {
    let from, to, step, offset
    const distance = (y) =>
      clamp(y + offset, (+p.lockFirst - from) * step, (items.length - 1 - from) * step)
    function move(x, y) {
      const dy = distance(y)
      node.style.translate = '0 ' + px(dy)
      const next = from + Math.round(dy / step)
      if (to === next) return
      to = next
      shiftRows(() => {
        items.forEach((item, i) => {
          if (item === node) return
          const shift = i > from && i <= to ? -step : i < from && i >= to ? step : 0
          item.style.translate = '0 ' + px(shift)
        })
      })
      report('第 ' + (from + 1) + ' 位 → 第 ' + (to + 1) + ' 位')
    }
    node.disabled = p.lockFirst && node === items[0]
    track(node, cleanup, {
      start: () => {
        if (node.disabled || held) return false
        held = node
        from = to = items.indexOf(node)
        step = items[1].offsetTop - items[0].offsetTop
        const y = top(node)
        stop(node)
        offset = y - top(node)
        node.style.translate = '0 ' + px(offset)
      },
      move,
      end: (_, y) => place(from, y ? from + Math.round(distance(y) / step) : from),
      cancel: () => place(from, from),
    })
    arrows(node, (_, y) => {
      if (held) return
      const i = items.indexOf(node)
      place(i, clamp(i + y, +p.lockFirst, items.length - 1))
    })
  }
  cleanup(() => items.forEach(stop))
}
const sortable = interaction(
  'Sortable',
  '拖拽排序',
  'list-ordered',
  '拖动任意一行，或按 ↑ ↓ 换位',
  '拖动时相邻行自动让位，松手落位，按 Esc 恢复。排序结果同步到 order。使用逗号分隔 2 至 6 个不同名称，少于两项时回退到默认列表。',
  {
    order: T('排列顺序', '设计,开发,测试,发布'),
    lockFirst: B('固定首项', false),
  },
  sort,
  ['锁定首项', { order: '收件箱,待办,跟进,归档', lockFirst: true }],
)

function resize({ board, p, extra, cleanup, report, tools }) {
  const handle = btn(g('maximize'), null, { class: 'ix-corner', 'aria-label': '调整尺寸' })
  const panel = box('ix-resize', n('strong', { class: 'ix-part' }, '画板'), handle)
  board.append(panel)
  let start
  const dims = (extra.dims ??= [148, 94])
  function paint(w, h) {
    const maxW = Math.max(90, board.clientWidth - 32),
      maxH = Math.max(66, board.clientHeight - 32)
    const width = clamp(
      w,
      number(p.minWidth, 90, Math.min(180, maxW)),
      p.ratio ? Math.min(maxW, maxH * 1.5) : maxW,
    )
    const height = p.ratio ? width / 1.5 : clamp(h, 66, maxH)
    panel.style.width = px(width)
    panel.style.height = px(height)
    dims.splice(0, 2, width, height)
    report(Math.round(width) + ' × ' + Math.round(height) + ' px')
  }
  size(board, cleanup, () => paint(...dims))
  const move = (x, y) =>
    paint(start[0] + (p.ratio && Math.abs(y) > Math.abs(x) ? y * 1.5 : x), start[1] + y)
  track(handle, cleanup, {
    start: () => {
      start = dims.slice()
    },
    move,
    end: move,
    cancel: () => paint(...start),
  })
  arrows(handle, (x, y) => {
    start = dims.slice()
    move(x * 8, y * 8)
  })
  tools.append(action('最大化', () => paint(1000, 1000)))
}
const resizable = interaction(
  'Resizable',
  '调整尺寸',
  'maximize',
  '拖动右下角调整画板大小',
  '支持方向键调节。锁定比例时宽高为 3 比 2，最大尺寸受预览容器约束。',
  { minWidth: C('最小宽度', '96', ['96', '120', '150']), ratio: B('锁定比例', false) },
  resize,
  ['等比调整', { ratio: true }],
)

export const dragging = [drag, droppable, sortable, resizable]
