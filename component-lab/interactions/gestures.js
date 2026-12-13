import { B, C, n, g, btn, box } from '../foundation/kit.js'
import { track, arrows, action, clamp, interaction, point, px } from './core.js'

function swipe({ board, tools, p, report, pulse, extra, cleanup }) {
  const card = btn([g('mail'), n('span', { class: 'ix-part' }, '项目邀请')], null, {
    class: 'ix-message',
  })
  const trackEl = box('ix-swipe', n('span', {}, '已读'), n('span', {}, '归档'), card)
  board.append(trackEl)
  function move(x) {
    const limit = trackEl.clientWidth * 0.65
    card.style.translate = px(clamp(x, -limit, limit)) + ' 0'
    trackEl.classList.toggle('left', x < 0)
    report(Math.abs(x) >= +p.distance ? (x < 0 ? '松开归档' : '松开标为已读') : '左右滑动')
  }
  function finish(x) {
    card.style.translate = '0 0'
    if (Math.abs(x) >= +p.distance) {
      extra.state = x < 0 ? '已归档' : '已读'
      pulse(card)
    }
    report(extra.state || '未读')
    card.querySelector('.ix-part').textContent = extra.state
      ? '项目邀请 · ' + extra.state
      : '项目邀请'
  }
  track(card, cleanup, { move, end: finish, cancel: () => finish(0) }, 'pan-y')
  arrows(card, (x) => finish(x * 100))
  tools.append(
    action('标为已读', () => finish(100)),
    action('归档', () => finish(-100)),
  )
  finish(0)
}
function hold({ board, p, extra, tools, cleanup, report, pulse }) {
  const face = n('span', { class: 'ix-part' }, '按住确认')
  const el = btn([g('timer'), face], null, { class: 'ix-hold' })
  const meter = box('ix-ring', el)
  board.append(meter)
  let timer,
    raf,
    started,
    holding = false,
    done = false
  extra.count ??= 0
  function idle() {
    holding = false
    clearTimeout(timer)
    cancelAnimationFrame(raf)
    face.textContent = '按住确认'
    meter.style.setProperty('--angle', '0deg')
    report('已确认 ' + extra.count + ' 次')
  }
  function start() {
    if (holding) return false
    holding = true
    done = false
    started = performance.now()
    report('保持按住')
    function tick() {
      const progress = Math.min((performance.now() - started) / +p.ms, 1)
      meter.style.setProperty('--angle', progress * 360 + 'deg')
      face.textContent = Math.round(progress * 100) + '%'
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    tick()
    timer = setTimeout(() => {
      done = true
      extra.count++
      cancelAnimationFrame(raf)
      meter.style.setProperty('--angle', '360deg')
      face.textContent = '确认成功'
      report('已确认 ' + extra.count + ' 次')
      pulse(el)
    }, +p.ms)
  }
  function stop() {
    if (!holding) return
    idle()
    if (!done) report('已取消')
  }
  track(el, cleanup, {
    start,
    move: (x, y) => {
      if (Math.hypot(x, y) > 18) stop()
    },
    end: stop,
    cancel: stop,
  })
  el.oncontextmenu = (e) => e.preventDefault()
  el.onkeydown = (e) => {
    if (e.key === 'Escape') stop()
    if ([' ', 'Enter'].includes(e.key)) {
      e.preventDefault()
      if (!e.repeat) start()
    }
  }
  el.onkeyup = (e) => {
    if ([' ', 'Enter'].includes(e.key)) stop()
  }
  el.onblur = stop
  const visibility = () => {
    if (document.hidden) stop()
  }
  document.addEventListener('visibilitychange', visibility)
  cleanup(() => {
    idle()
    document.removeEventListener('visibilitychange', visibility)
  })
  tools.append(
    action('清零', () => {
      extra.count = 0
      idle()
    }),
  )
  idle()
}
function hover({ board, p, report, cleanup }) {
  const face = box('ix-light', g('sparkles'), n('strong', { class: 'ix-part' }, '极光 / Aurora'))
  face.setAttribute('tabindex', '0')
  face.setAttribute('aria-label', '极光感应卡，使用方向键移动光源')
  board.append(face)
  let x = 50,
    y = 50
  function paint(a, b) {
    x = clamp(a, 0, 100)
    y = clamp(b, 0, 100)
    face.style.setProperty('--lx', x + '%')
    face.style.setProperty('--ly', y + '%')
    const k = p.tilt && board.closest('.stage')?.dataset.effect !== 'none' ? 0.18 : 0
    face.style.transform =
      'perspective(480px) rotateY(' + (x - 50) * k + 'deg) rotateX(' + (50 - y) * k + 'deg)'
    report('X ' + Math.round(x) + '%   Y ' + Math.round(y) + '%')
  }
  function move(e) {
    const pt = point(board, e)
    paint(
      50 + ((pt.x - board.clientWidth / 2) * 100) / face.offsetWidth,
      50 + ((pt.y - board.clientHeight / 2) * 100) / face.offsetHeight,
    )
  }
  face.addEventListener('pointermove', move)
  face.onpointerleave = face.onblur = () => paint(50, 50)
  track(face, cleanup, { start: move, end: () => paint(50, 50), cancel: () => paint(50, 50) })
  arrows(face, (a, b) => paint(x + a * 10, y + b * 10))
  face.style.setProperty('--glow', p.hue)
  paint(50, 50)
}
export const gestures = [
  interaction(
    'Swipeable',
    '滑动',
    'move-horizontal',
    '左滑归档，右滑标为已读',
    '拖动超过阈值再松开即可执行。方向键或下方操作也能完成。',
    { distance: C('滑动阈值', '60', ['32', '60', '96']) },
    swipe,
    ['短距离滑动', { distance: '32' }],
  ),
  interaction(
    'LongPress',
    '长按',
    'timer',
    '按住圆钮，等待进度走满',
    '按住鼠标、手指、空格或回车。提前松开或移开超过 18 像素取消，每次只触发一次。',
    { ms: C('长按毫秒', '700', ['400', '700', '1200', '1800']) },
    hold,
    ['长时间确认', { ms: '1800' }],
  ),
  interaction(
    'Hoverable',
    '悬浮感应',
    'sparkles',
    '移动指针或用手指划过卡面',
    '光源跟随鼠标、手指和方向键。减少动态效果时停用倾斜。',
    {
      tilt: B('透视倾斜'),
      hue: C('光晕颜色', '#58fbd7', { '#58fbd7': '薄荷', '#bba1ff': '紫藤', '#ffc774': '琥珀' }),
    },
    hover,
    ['平面光照', { tilt: false, hue: '#bba1ff' }],
  ),
]
