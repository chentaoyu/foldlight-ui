import { C, B, box, n, btn, g } from '../foundation/kit.js'
import { interaction, clamp, arrows, action, xy, size, track, point } from './core.js'

const pathType = C('线型', 'curve', { straight: '直线', elbow: '折线', curve: '贝塞尔曲线' })
const flow = B('流动指示', true, '沿路径显示数据流向，系统减少动态效果时静止。')
const anchors = { left: [0, 0.5], right: [1, 0.5], top: [0.5, 0], bottom: [0.5, 1] }
function path(a, b, type, side) {
  const mid = (a.x + b.x) / 2
  const vertical = side === 'top' || side === 'bottom'
  const direction = side === 'top' || side === 'left' ? -1 : 1
  const reach = Math.max(26, Math.abs(b.x - a.x) * 0.48)
  const start = 'M ' + a.x + ' ' + a.y
  const end = b.x + ' ' + b.y
  if (type === 'straight') return start + ' L ' + end
  if (type === 'elbow') return start + ' H ' + mid + ' V ' + b.y + ' H ' + b.x
  return (
    start +
    ' C ' +
    (a.x + (vertical ? 0 : direction * reach)) +
    ' ' +
    (a.y + (vertical ? direction * 52 : 0)) +
    ', ' +
    (b.x - reach) +
    ' ' +
    b.y +
    ', ' +
    end
  )
}
function wire(svg) {
  const el = document.createElementNS(svg.namespaceURI, 'path')
  svg.append(el)
  return el
}
function network({ board, p, cleanup, extra, report, pulse, tools, update, connections }, kind) {
  const ports = kind === 'port',
    connect = kind === 'connect'
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('class', 'ix-wires')
  svg.setAttribute('aria-hidden', 'true')
  board.append(svg)
  const names = connect ? (p.nodes ?? ['采集', '清洗', '存储']) : ['输入', '输出']
  const coords = (extra.coords ??= connect
    ? [
        [0.06, 0.5],
        [0.94, 0.16],
        [0.94, 0.84],
      ]
    : [
        [0.08, 0.28],
        [0.92, 0.72],
      ])
  const edges = (extra.edges ??= new Set(connect ? [] : [1]))
  if (!p.multi && edges.size > 1) {
    const [id] = edges
    edges.clear()
    edges.add(id)
  }
  const out = btn('', null, { class: 'ix-port', 'aria-label': '输出端 · 开始连线' })
  let pending = false,
    ghost = null,
    hover = -1,
    dragged = false
  const dots = []
  let moved = false
  const nodes = names.map((label, i) => {
    const tile = btn(
      [g(['database', 'workflow', 'cloud'][i]), n('span', { class: 'ix-part' }, label)],
      null,
      { class: 'ix-entity', 'aria-label': '移动' + label + '节点' },
    )
    const node = box('ix-node', tile)
    if (!i && ports) {
      for (const [key, title] of Object.entries({
        top: '上',
        bottom: '下',
        left: '左',
        right: '右',
      })) {
        const dot = btn(
          '',
          () => {
            update('side', key)
            paint()
            report('出口 · ' + title)
          },
          { class: 'ix-port', 'data-side': key, 'aria-label': title + '侧出口' },
        )
        dots.push(dot)
        node.append(dot)
      }
    } else {
      const dot = i ? btn('', null, { class: 'ix-port', 'aria-label': '连接到' + label }) : out
      dot.dataset.side = i ? 'left' : 'right'
      if (!connect) {
        dot.disabled = true
        dot.removeAttribute('aria-label')
        dot.setAttribute('aria-hidden', true)
      } else if (i) dot.onclick = () => toggle(i)
      dots.push(dot)
      node.append(dot)
    }
    board.append(node)
    let start
    function offset(x, y) {
      const [w, h] = space(node)
      if (Math.hypot(x, y) > 3) moved = true
      coords[i] = [clamp(start[0] + x / w, 0, 1), clamp(start[1] + y / h, 0, 1)]
      paint()
    }
    track(tile, cleanup, {
      start: () => {
        moved = false
        start = coords[i]
      },
      move: offset,
      end: offset,
      cancel: () => {
        coords[i] = start
        paint()
      },
    })
    arrows(tile, (x, y) => {
      start = coords[i]
      offset(x * 8, y * 8)
    })
    return node
  })
  const wires = names.slice(1).map(() => wire(svg))
  const transient = wire(svg)
  transient.classList.add('draft')
  function space(el) {
    return [
      Math.max(1, board.clientWidth - el.offsetWidth - 32),
      Math.max(1, board.clientHeight - el.offsetHeight - 32),
    ]
  }
  function anchor(node, side) {
    const [x, y] = anchors[side]
    return { x: node.offsetLeft + node.offsetWidth * x, y: node.offsetTop + node.offsetHeight * y }
  }
  function paint() {
    const side = p.side || 'right'
    if (ports)
      for (const dot of dots.slice(0, 4))
        dot.setAttribute('aria-pressed', dot.dataset.side === side)
    nodes.forEach((node, i) => {
      const [w, h] = space(node)
      xy(node, 16 + coords[i][0] * w, 16 + coords[i][1] * h)
      node.classList.toggle('linked', edges.has(i))
      node.classList.toggle('pending', i === 0 ? pending : hover === i)
      if (connect) dots[i].setAttribute('aria-pressed', i === 0 ? pending : edges.has(i))
    })
    const from = anchor(nodes[0], side)
    wires.forEach((line, index) => {
      const i = index + 1
      const d = edges.has(i) ? path(from, anchor(nodes[i], 'left'), p.type, side) : ''
      line.setAttribute('d', d)
      line.classList.toggle('flow', p.flow && !!d)
    })
    transient.setAttribute('d', ghost ? path(from, ghost, p.type, side) : '')
  }
  function summary() {
    report(
      connect
        ? edges.size
          ? '已连接 ' + edges.size + ' 个节点'
          : '等待连线'
        : ports
          ? '点选出口 · 拖动节点'
          : '输入 → 输出',
    )
  }
  function toggle(i) {
    if (!i) return
    if (edges.has(i)) edges.delete(i)
    else {
      if (!p.multi) edges.clear()
      edges.add(i)
    }
    pending = false
    ghost = null
    hover = -1
    paint()
    summary()
    connections?.([...edges])
    pulse(nodes[i])
  }
  function cancel() {
    pending = false
    ghost = null
    hover = -1
    paint()
    summary()
  }
  if (connect) {
    const target = (e) =>
      nodes.findIndex((node, i) => {
        if (!i) return false
        const r = node.getBoundingClientRect()
        return (
          e.clientX >= r.left - 16 &&
          e.clientX <= r.right + 10 &&
          e.clientY >= r.top - 10 &&
          e.clientY <= r.bottom + 10
        )
      })
    function move(x, y, e) {
      if (Math.hypot(x, y) < 4 && !dragged) return
      dragged = true
      pending = true
      hover = target(e)
      ghost = hover > 0 ? anchor(nodes[hover], 'left') : point(board, e)
      paint()
    }
    track(out, cleanup, {
      start: () => {
        dragged = false
      },
      move,
      end: (x, y, e) => {
        move(x, y, e)
        if (dragged) {
          const i = target(e)
          if (i > 0) toggle(i)
          else {
            cancel()
            report('未命中输入端')
          }
        } else {
          pending = !pending
          paint()
          if (pending) report('请选择目标')
          else summary()
        }
      },
      cancel,
    })
    out.onclick = (e) => {
      if (e.detail) return
      pending = !pending
      paint()
      if (pending) {
        report('请选择目标')
        dots[1].focus({ preventScroll: true })
      } else summary()
    }
    board.onkeydown = (e) => {
      if (e.key === 'Escape') {
        cancel()
        out.focus({ preventScroll: true })
      }
    }
    nodes.slice(1).forEach((node, i) => {
      node.firstChild.onclick = () => {
        if (pending && !moved) toggle(i + 1)
      }
    })
    tools.append(
      action('断开全部', () => {
        edges.clear()
        connections?.([])
        cancel()
      }),
    )
  } else if (!ports) {
    tools.append(
      action('切换线型', () => {
        update('type', { curve: 'elbow', elbow: 'straight', straight: 'curve' }[p.type])
        paint()
      }),
    )
  }
  size(board, cleanup, paint)
  summary()
}
export const links = [
  interaction(
    'Port',
    '连接端口',
    'git-branch',
    '点选输入节点四周的小圆点',
    '调整出线方向。端口位置随节点移动，方向键可微调节点。',
    {
      side: C('出口位置', 'right', { left: '左', right: '右', top: '上', bottom: '下' }),
      flow,
    },
    (ctx) => network(ctx, 'port'),
    ['下侧出线', { side: 'bottom' }],
  ),
  interaction(
    'Connector',
    '连接线',
    'route',
    '拖动任一节点，看连线跟随',
    '移动节点会实时计算路径。试试不同线型和流动指示。',
    { type: pathType, flow },
    (ctx) => network(ctx, 'line'),
    ['直角折线', { type: 'elbow', flow: false }],
  ),
  interaction(
    'Connectable',
    '节点连接',
    'workflow',
    '从采集右侧圆点拖到清洗或存储',
    '拖至目标或依次点选两端。再次连接同一目标可断开，按 Esc 取消。支持键盘聚焦端口并回车。',
    { type: pathType, multi: B('允许多条连接'), flow },
    (ctx) => network(ctx, 'connect'),
    ['单一目标', { multi: false, type: 'straight' }],
  ),
]
