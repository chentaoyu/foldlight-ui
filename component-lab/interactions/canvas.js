import { B, C, T, box, n, g } from '../foundation/kit.js'
import { interaction, clamp, action, arrows, track, px, point, size, tile } from './core.js'
import { movable } from './drag.js'

function plane({ board, report, extra, p, tools, cleanup }, zoom) {
  const world = box(
    'ix-world',
    ...[
      ['database', '数据源'],
      ['workflow', '处理'],
      ['cloud', '存储'],
    ].map(([icon, label]) => box('ix-tile', g(icon), n('span', { class: 'ix-part' }, label))),
  )
  board.append(world)
  board.classList.add('ix-viewport')
  board.tabIndex = 0
  board.setAttribute('aria-label', zoom ? '缩放画布' : '平移画布')
  const view = (extra.view ??= { x: 0, y: 0, k: 1 })
  function paint() {
    view.x = clamp(view.x, -280, 280)
    view.y = clamp(view.y, -140, 140)
    world.style.transform = 'translate(' + px(view.x) + ',' + px(view.y) + ') scale(' + view.k + ')'
    board.style.backgroundPosition = 'calc(50% + ' + px(view.x) + ') calc(50% + ' + px(view.y) + ')'
    board.style.backgroundSize = px(18 * view.k) + ' ' + px(18 * view.k)
    report(
      zoom
        ? Math.round(view.k * 100) + '%'
        : 'X ' + Math.round(view.x) + '   Y ' + Math.round(view.y),
    )
  }
  function scale(k, x = 0, y = 0) {
    const next = clamp(k, 0.5, +p.max)
    view.x = x - ((x - view.x) * next) / view.k
    view.y = y - ((y - view.y) * next) / view.k
    view.k = next
    paint()
  }
  const reset = action('复位', () => {
    Object.assign(view, { x: 0, y: 0, k: 1 })
    paint()
  })
  if (zoom) {
    const pointers = new Map()
    let base
    const distance = () => {
      const [a, b] = [...pointers.values()]
      return Math.hypot(a.x - b.x, a.y - b.y)
    }
    board.style.touchAction = 'none'
    board.onpointerdown = (e) => {
      if (e.button !== 0 || pointers.size >= 2) return
      board.setPointerCapture(e.pointerId)
      pointers.set(e.pointerId, point(board, e))
      if (pointers.size === 2) base = { dist: Math.max(1, distance()), scale: view.k }
    }
    board.onpointermove = (e) => {
      if (!pointers.has(e.pointerId)) return
      pointers.set(e.pointerId, point(board, e))
      if (pointers.size === 2) {
        const [a, b] = [...pointers.values()]
        scale(
          (base.scale * distance()) / base.dist,
          (a.x + b.x - board.clientWidth) / 2,
          (a.y + b.y - board.clientHeight) / 2,
        )
      }
    }
    board.onpointercancel =
      board.onpointerup =
      board.onlostpointercapture =
        (e) => pointers.delete(e.pointerId)
    board.addEventListener(
      'wheel',
      (e) => {
        const next = clamp(view.k * Math.exp(-e.deltaY * (e.deltaMode ? 0.08 : 0.002)), 0.5, +p.max)
        if (!p.wheel || next === view.k) return
        e.preventDefault()
        const pt = point(board, e)
        scale(next, pt.x - board.clientWidth / 2, pt.y - board.clientHeight / 2)
      },
      { passive: false },
    )
    tools.append(
      action('−', () => scale(view.k - 0.25), { 'aria-label': '缩小' }),
      reset,
      action('+', () => scale(view.k + 0.25), { 'aria-label': '放大' }),
    )
    arrows(board, (x, y) => scale(view.k + (x - y) * 0.25))
    scale(view.k)
  } else {
    let start
    const move = (x, y) => {
      view.x = start.x + x * +p.speed
      view.y = start.y + (p.horizontal ? 0 : y * +p.speed)
      paint()
    }
    track(board, cleanup, {
      start: () => {
        start = { ...view }
      },
      move,
      end: move,
      cancel: () => {
        Object.assign(view, start)
        paint()
      },
    })
    arrows(board, (x, y) => {
      start = { ...view }
      move(x * 16, y * 16)
    })
    tools.append(reset)
    paint()
  }
}
const pan = interaction(
  'Pannable',
  '平移',
  'map',
  '按住空白处移动整张画布',
  '画布中的节点一起平移。方向键移动，复位返回原点。',
  { speed: C('移动倍率', '1', ['0.5', '1', '1.5']), horizontal: B('仅横向', false) },
  (ctx) => plane(ctx, false),
  ['横向平移', { horizontal: true }],
)
const zoom = interaction(
  'Zoomable',
  '缩放',
  'search',
  '滚动滚轮、双指捏合或点加减',
  '缩放中心跟随指针或双指中点。方向键以画布中心缩放，最小比例为 50%。',
  { max: C('最大倍率', '3', ['2', '3', '4']), wheel: B('滚轮缩放') },
  (ctx) => plane(ctx, true),
  ['仅双指与按键', { wheel: false, max: '2' }],
)

function rotate({ board, p, cleanup, report, extra, tools }) {
  const turn = tile('rotate-cw', '旋转', 'ix-turn')
  const dial = box('ix-dial', turn)
  board.append(dial)
  function paint(deg) {
    extra.angle = (((Math.round(deg / +p.step) * +p.step) % 360) + 360) % 360
    dial.style.rotate = extra.angle + 'deg'
    report(extra.angle + '°')
  }
  let start, angle
  const polar = (e) => {
    const r = board.getBoundingClientRect()
    return (
      (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) /
      Math.PI
    )
  }
  const move = (x, y, e) => paint(start + polar(e) - angle)
  track(turn, cleanup, {
    start: (e) => {
      start = extra.angle
      angle = polar(e)
    },
    move,
    end: move,
    cancel: () => paint(start),
  })
  arrows(turn, (x, y) => paint(extra.angle + (x - y) * +p.step))
  turn.onclick = (e) => {
    if (!e.detail) paint(extra.angle + 90)
  }
  tools.append(
    action('−90°', () => paint(extra.angle - 90)),
    action('+90°', () => paint(extra.angle + 90)),
  )
  paint(extra.angle ?? 30)
}
const rotateItem = interaction(
  'Rotatable',
  '旋转',
  'rotate-cw',
  '拖动卡片边缘绕中心旋转',
  '按方向键逐步旋转，步长控制角度吸附。',
  { step: C('角度步长', '1', ['1', '15', '45', '90']) },
  rotate,
  ['角度吸附', { step: '45' }],
)
const snap = interaction(
  'Snap',
  '吸附',
  'layout-grid',
  '拖动卡片靠近网格或中心线',
  '卡片左上角接近网格交点时按轴吸附。对齐模式使用画布的水平和垂直中心线。',
  {
    label: T('卡片文字', '对齐'),
    mode: C('吸附方式', 'grid', { grid: '网格', center: '中心线' }),
    grid: C('网格间距', '32', ['24', '32', '48']),
    threshold: C('吸附距离', '10', ['4', '10', '16']),
  },
  (ctx) => movable(ctx, true),
  ['中心线对齐', { mode: 'center' }],
)
export const canvas = [pan, zoom, rotateItem, snap]
