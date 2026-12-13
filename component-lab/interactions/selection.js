import { B, C, box, n, btn, g } from '../foundation/kit.js'
import { interaction, clamp, track, action, arrows, point, px } from './core.js'

function select({ board, p, report, extra, cleanup, pulse, tools }, marquee) {
  const chosen = (extra.chosen ??= new Set(marquee ? [] : [0]))
  let anchor = 0
  if (p.single && chosen.size > 1) {
    const [first] = chosen
    chosen.clear()
    chosen.add(first)
  }
  const items = ['file', 'image', 'book-open', 'folder', 'archive', 'files'].map((name, i) => {
    const item = btn(
      [g(name), n('span', { class: 'ix-part' }, '0' + (i + 1))],
      (e) => {
        if (e.detail && dragged) return
        if (p.single) chosen.clear()
        if (e.shiftKey && !p.single) {
          for (let j = Math.min(i, anchor); j <= Math.max(i, anchor); j++) chosen.add(j)
        } else {
          const remove = chosen.has(i)
          if (!p.multiple && !e.metaKey && !e.ctrlKey) chosen.clear()
          if (remove && !p.single) chosen.delete(i)
          else chosen.add(i)
          anchor = i
        }
        paint()
        pulse(item)
      },
      { class: 'ix-cell', 'aria-label': '选择项目 ' + (i + 1) },
    )
    arrows(item, (x, y) => items[clamp(i + x + 3 * y, 0, 5)].focus())
    return item
  })
  const grid = box('ix-cells', items)
  const rect = box('ix-marquee')
  rect.hidden = true
  board.append(grid, rect)
  let dragged = false,
    start,
    base
  function paint() {
    items.forEach((item, i) => item.setAttribute('aria-pressed', chosen.has(i)))
    report('已选 ' + chosen.size + ' / 6')
  }
  if (marquee) {
    const move = (_, __, e) => {
      const pt = point(board, e)
      if (!dragged && Math.hypot(pt.x - start.x, pt.y - start.y) < 4) return
      dragged = true
      const x = clamp(pt.x, 0, board.clientWidth),
        y = clamp(pt.y, 0, board.clientHeight)
      rect.hidden = false
      Object.assign(rect.style, {
        left: px(Math.min(start.x, x)),
        top: px(Math.min(start.y, y)),
        width: px(Math.abs(x - start.x)),
        height: px(Math.abs(y - start.y)),
      })
      const bounds = rect.getBoundingClientRect()
      items.forEach((item, i) => {
        const r = item.getBoundingClientRect()
        const hit =
          p.rule === 'touch'
            ? r.left < bounds.right &&
              r.right > bounds.left &&
              r.top < bounds.bottom &&
              r.bottom > bounds.top
            : r.left >= bounds.left &&
              r.right <= bounds.right &&
              r.top >= bounds.top &&
              r.bottom <= bounds.bottom
        if (hit || ((e.shiftKey || p.append) && base.has(i))) chosen.add(i)
        else chosen.delete(i)
      })
      paint()
    }
    track(board, cleanup, {
      start: (e) => {
        dragged = false
        start = point(board, e)
        base = new Set(chosen)
        // Preserve button activation on simple taps by capturing on the clicked cell.
        if (e.target.closest('button')) return false
      },
      move,
      end: (...args) => {
        move(...args)
        rect.hidden = true
        if (!dragged && !p.append) chosen.clear()
        paint()
      },
      cancel: restore,
    })
    function restore() {
      rect.hidden = true
      chosen.clear()
      base.forEach((i) => chosen.add(i))
      paint()
    }
    items.forEach((item) =>
      track(item, cleanup, {
        start: (e) => {
          dragged = false
          start = point(board, e)
          base = new Set(chosen)
        },
        move,
        end: (...args) => {
          move(...args)
          rect.hidden = true
        },
        cancel: restore,
      }),
    )
  }
  if (!p.single)
    tools.append(
      action('全选', () => {
        items.forEach((_, i) => chosen.add(i))
        paint()
      }),
    )
  tools.append(
    action('清空', () => {
      chosen.clear()
      paint()
    }),
  )
  paint()
}
export const selection = [
  interaction(
    'Selectable',
    '点选',
    'list-checks',
    '点选项目，按 Shift 连选一段',
    'Ctrl 或 ⌘ 点选可独立切换，Shift 扩展选区。方向键切换焦点，空格选择。',
    {
      single: B('单选模式', false),
      multiple: B('点击多选', true, '关闭后按 Ctrl 或 ⌘ 追加。单选优先。'),
    },
    (ctx) => select(ctx, false),
    ['单选模式', { single: true }],
  ),
  interaction(
    'Marquee',
    '框选',
    'crop',
    '按住并画框，划过多张卡片',
    '从任意方向开始拖动，按 Shift 追加，按 Esc 取消。触屏可直接拖动或点选。',
    {
      rule: C('命中条件', 'touch', { touch: '相交', contain: '完全包含' }),
      append: B('保留选择', false),
      multiple: B('点击多选'),
    },
    (ctx) => select(ctx, true),
    ['完整包围', { rule: 'contain' }],
  ),
]
