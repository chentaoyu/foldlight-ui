import {
  T,
  C,
  B,
  def,
  n,
  box,
  col,
  note,
  g,
  btn,
  ib,
  input,
  number,
  value,
  tone,
  message,
} from './kit.js'

import { animate, cancelExit, exit } from '../motion.js'
const label = T('按钮文字', '查看说明')
const title = T('标题', '设置已保存')
const text = T('说明', '刷新后可查看最新内容。')
const side = C('优先位置', 'top', { top: '上方', bottom: '下方' })
const warn = { tone: 'danger', title: '保存失败', text: '请检查网络连接后重试。' }
function floating({ p, host, cleanup, fx }, tip) {
  const trigger = btn([g('info'), p.label], () =>
    tip ? open() : panel.hidden ? open() : close(true),
  )
  const id = host.closest('section').id + '-floating'
  const panel = n(
    'div',
    {
      id,
      class: 'fl-float ' + (tip ? 'fl-tip' : ''),
      hidden: true,
      role: tip ? 'tooltip' : 'dialog',
      'aria-label': tip ? null : p.label,
    },
    p.text,
    !tip && btn('知道了', () => close(true)),
  )
  ;(host.closest('.fl-ui') ?? document.body).append(panel)
  function place() {
    if (panel.hidden) return
    const r = trigger.getBoundingClientRect(),
      w = panel.offsetWidth,
      h = panel.offsetHeight
    const above =
      p.side === 'top' ? r.top > h + 10 : r.bottom + h + 10 > innerHeight && r.top > h + 10
    panel.style.left =
      Math.max(
        8,
        Math.min(
          innerWidth - w - 8,
          r.left + (r.width - w) * ({ start: 0, end: 1, center: 0.5 }[p.align] ?? 0.5),
        ),
      ) + 'px'
    panel.style.top =
      Math.max(8, Math.min(innerHeight - h - 8, above ? r.top - h - 8 : r.bottom + 8)) + 'px'
  }
  let timer
  function open() {
    clearTimeout(timer)
    if (!panel.hidden) {
      cancelExit(panel)
      return
    }
    panel.hidden = false
    place()
    animate(panel, fx)
    if (!tip) {
      trigger.setAttribute('aria-expanded', true)
      panel.querySelector('button').focus({ preventScroll: true })
    }
  }
  function close(restore = false) {
    clearTimeout(timer)
    if (panel.hidden) return
    exit(panel, fx, () => {
      panel.hidden = true
    })
    if (!tip) trigger.setAttribute('aria-expanded', false)
    if (restore) trigger.focus({ preventScroll: true })
  }
  function outside(e) {
    if (!panel.contains(e.target) && !trigger.contains(e.target)) close()
  }
  function key(e) {
    if (e.key === 'Escape') close(!tip)
  }
  if (tip) {
    trigger.onfocus = open
    trigger.onmouseenter = () => {
      clearTimeout(timer)
      timer = setTimeout(open, +p.delay)
    }
    trigger.onblur = trigger.onmouseleave = () => close()
    trigger.setAttribute('aria-describedby', id)
  } else {
    trigger.setAttribute('aria-controls', id)
    trigger.setAttribute('aria-expanded', false)
    trigger.setAttribute('aria-haspopup', 'dialog')
  }
  const listeners = [
    ['scroll', place],
    ['resize', place],
    ['pointerdown', outside],
    ['focusin', outside],
    ['keydown', key],
  ]
  for (const [name, fn] of listeners) window.addEventListener(name, fn, true)
  cleanup(() => {
    clearTimeout(timer)
    cancelExit(panel)
    panel.remove()
    for (const [name, fn] of listeners) window.removeEventListener(name, fn, true)
  })
  return trigger
}
export const overlay = {
  Drawer: def(
    {
      title: T('标题', '筛选条件'),
      preserve: B('保留草稿', true, '关闭后再次打开时保留关键词，关闭此项则清空。'),
      side: C('弹出方向', 'right', { right: '右侧', left: '左侧', bottom: '底部' }),
      width: C('宽度', '360', ['280', '360', '480'], '底部抽屉占满宽度。'),
      modal: B('锁定背景'),
    },
    { 侧边抽屉: {}, 非模态抽屉: { modal: false, side: 'left' }, 底部抽屉: { side: 'bottom' } },
    ({ p, host, cleanup, extra, tell, fx }) => {
      const trigger = btn('打开抽屉', () => {
        if (dialog.open) return
        if (!p.preserve) extra.value = field.value = ''
        p.modal ? dialog.showModal() : dialog.show()
        animate(dialog, fx)
      })
      const dismiss = () => exit(dialog, fx, () => dialog.close())
      const close = ib('x', '关闭抽屉', dismiss)
      const field = input('关键词', extra.value || '', (e) => (extra.value = e.target.value), {
        placeholder: '输入关键词',
      })
      const dialog = n(
        'dialog',
        {
          class: 'fl-drawer ' + p.side,
          'aria-label': p.title || '筛选',
          style: { width: p.side === 'bottom' ? '100%' : p.width + 'px' },
        },
        col(
          box('fl-between', n('strong', {}, p.title), close),
          field,
          btn('应用筛选', () => {
            tell('已模拟筛选 ' + field.value)
            dismiss()
          }),
        ),
      )
      dialog.oncancel = (e) => {
        e.preventDefault()
        dismiss()
      }
      dialog.onclose = () => {
        if (dialog.isConnected && !dialog.open) trigger.focus({ preventScroll: true })
      }
      dialog.onclick = (e) => {
        if (e.target === dialog && p.modal) {
          const r = dialog.getBoundingClientRect()
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top) dismiss()
        }
      }
      ;(host.closest('.fl-ui') ?? document.body).append(dialog)
      cleanup(() => {
        cancelExit(dialog)
        dialog.onclose = null
        dialog.close()
        dialog.remove()
      })
      return col(trigger, note(p.modal ? '打开后锁定背景' : '打开后可继续操作背景'))
    },
  ),
  Popover: def(
    {
      label,
      text,
      side,
      align: C(
        '水平对齐',
        'center',
        { start: '靠左', center: '居中', end: '靠右' },
        '与触发按钮边缘对齐，靠近屏幕边界时自动避让。',
      ),
    },
    { 上方气泡: {}, 下方气泡: { side: 'bottom' } },
    (ctx) => floating(ctx, false),
  ),
  Tooltip: def(
    {
      label,
      delay: C('悬停延迟', '200', ['0', '200', '500', '1000'], '单位为毫秒。键盘聚焦立即弹出。'),
      text: T('提示文字', '进入详情后可以调节参数。'),
      side,
    },
    { 悬停提示: {}, 键盘聚焦提示: { side: 'bottom', label: '按 Tab 聚焦' } },
    (ctx) => floating(ctx, true),
  ),
  Alert: def(
    {
      tone,
      title,
      text,
      retry: B('允许重试', true, '错误提示提供模拟重试，完成后切换到成功态。'),
      closable: B('可关闭'),
    },
    { 成功提醒: {}, 风险提醒: { ...warn, closable: false } },
    ({ p, extra, refresh, update, set }) => {
      const toggle = () => {
        extra.closed = !extra.closed
        refresh()
      }
      return extra.closed
        ? btn('恢复提醒', toggle)
        : n(
            'div',
            { role: p.tone === 'danger' ? 'alert' : 'status', class: 'fl-alert ' + p.tone },
            message(p.tone),
            col(
              n('b', {}, p.title),
              p.text,
              p.retry &&
                p.tone === 'danger' &&
                btn('重试', () => {
                  update('title', '保存成功')
                  update('text', '模拟重试成功。')
                  set('tone', 'success')
                }),
            ),
            p.closable && ib('x', '关闭提醒', toggle),
          )
    },
  ),
  Toast: def(
    {
      title,
      tone,
      seconds: C('停留秒数', '3', ['0', '2', '3', '5', '8'], '设为 0 时保持显示，直到手动关闭。'),
    },
    { 短消息: {}, 错误消息: { tone: 'danger', title: '未能保存' } },
    ({ p, host, cleanup, fx }) => {
      const toast = n(
        'div',
        { role: 'status', class: 'fl-toast fl-alert ' + p.tone, hidden: true },
        message(p.tone),
        p.title,
        ib('x', '关闭消息', hide),
      )
      let start, timer, left
      const trigger = btn('显示消息', () => {
        if (!toast.hidden) return
        document.querySelectorAll('.fl-toast:not([hidden])').forEach((t) => (t.hidden = true))
        toast.hidden = false
        left = p.seconds * 1000
        animate(toast, fx)
        resume()
      })
      function hide() {
        clearTimeout(timer)
        if (toast.contains(document.activeElement)) trigger.focus()
        exit(toast, fx, () => {
          toast.hidden = true
        })
      }
      function pause() {
        if (timer) {
          clearTimeout(timer)
          timer = null
          left -= performance.now() - start
        }
      }
      function resume() {
        if (p.seconds === '0' || toast.hidden || toast.matches(':hover,:focus-within')) return
        clearTimeout(timer)
        start = performance.now()
        timer = setTimeout(hide, left)
      }
      toast.onmouseenter = toast.onfocusin = pause
      toast.onmouseleave = toast.onfocusout = () => queueMicrotask(resume)
      ;(host.closest('.fl-ui') ?? document.body).append(toast)
      cleanup(() => {
        clearTimeout(timer)
        cancelExit(toast)
        toast.remove()
      })
      return col(
        trigger,
        note(p.seconds === '0' ? '手动关闭消息。' : '悬停可暂停，重复触发只显示一次。'),
      )
    },
  ),
  Spinner: def(
    {
      busy: B('正在加载'),
      delay: C(
        '显示延迟',
        '0',
        ['0', '200', '500', '1000'],
        '单位为毫秒，短任务提前结束时不闪烁。',
      ),
      label: T('加载提示', '正在同步'),
      size: C('尺寸', '20', ['16', '20', '32']),
    },
    { 区域加载: {}, 加载结束: { busy: false } },
    ({ p, set, cleanup }) => {
      const indicator = n('span', {
        class: 'fl-spinner',
        style: { width: p.size + 'px', height: p.size + 'px' },
        hidden: +p.delay > 0,
      })
      if (p.busy && +p.delay) {
        const timer = setTimeout(() => (indicator.hidden = false), +p.delay)
        cleanup(() => clearTimeout(timer))
      }
      return col(
        n(
          'div',
          { class: 'fl-block', 'aria-busy': p.busy },
          p.busy && indicator,
          p.busy ? p.label : '同步完成',
        ),
        btn(p.busy ? '结束加载' : '开始加载', () => set('busy', !p.busy)),
      )
    },
  ),
  Progress: def(
    {
      step: C('步长', '10', ['1', '5', '10', '25'], '每次增加的百分点，达到 100% 后需确认完成。'),
      value: value('45'),
      unknown: B('未知进度', false),
      done: B('任务已完成', false),
    },
    { 已知进度: {}, 等待结果: { value: '100' }, 未知进度: { unknown: true } },
    ({ p, update, set }) => {
      const v = p.done ? 100 : Math.round(number(p.value, 0, 100)),
        wait = p.unknown && !p.done
      const track = n(
        'div',
        {
          class: 'fl-bar' + (wait ? ' waiting' : ''),
          role: 'progressbar',
          'aria-label': '处理进度',
          'aria-valuenow': wait ? null : v,
        },
        n('span', { style: { width: wait ? '35%' : v + '%' } }),
      )
      return col(
        track,
        note(p.done ? '任务成功' : wait ? '处理中…' : v + '%' + (v === 100 ? ' · 等待确认' : '')),
        btn(p.done ? '重新开始' : wait || v === 100 ? '确认完成' : '推进 ' + p.step + '%', () => {
          if (p.done) update('value', '0')
          if (p.done || wait || v === 100) set('done', !p.done)
          else set('value', String(Math.min(100, v + +p.step)))
        }),
      )
    },
  ),
  Skeleton: def(
    {
      rows: C('记录数量', '1', ['1', '2', '3'], '按实际列表条数预留空间，加载前后保持一致。'),
      busy: B('加载占位'),
      lines: C('文字行数', '2', ['1', '2', '3']),
      avatar: B('头像占位'),
    },
    { 图文骨架: {}, 文本骨架: { avatar: false, lines: '3' } },
    ({ p, set }) =>
      col(
        ...Array.from({ length: +p.rows }, (_, index) =>
          n(
            'div',
            { class: 'fl-loading' + (p.busy ? ' busy' : ''), 'aria-busy': p.busy },
            p.avatar && box('fl-block', g('ui-avatar')),
            col(
              [
                ['折光设计系统', '基础组件文档', '极光主题'][index],
                '12 月 13 日更新',
                '简洁、清晰、易用',
              ]
                .slice(0, +p.lines)
                .map((t) => n('span', { 'aria-hidden': p.busy }, t)),
            ),
          ),
        ),
        btn(p.busy ? '显示内容' : '模拟加载', () => set('busy', !p.busy)),
      ),
  ),
  Result: def(
    {
      tone,
      title,
      text,
      detail: T('展开详情', '本次操作仅在本地模拟，未向服务器提交数据。', '为空则隐藏详情入口。'),
      action: T('操作文字', '继续'),
    },
    { 成功结果: {}, 失败恢复: { ...warn, action: '重试' } },
    ({ p, update, set, tell }) =>
      box(
        'fl-center ' + p.tone,
        message(p.tone),
        n('strong', {}, p.title),
        note(p.text),
        p.detail && n('details', {}, n('summary', {}, '查看详情'), n('p', {}, p.detail)),
        btn(p.action, () => {
          if (p.tone !== 'danger') return tell('已确认')
          update('title', '保存成功')
          update('text', '重试已完成。')
          update('action', '继续')
          set('tone', 'success')
        }),
      ),
  ),
}
