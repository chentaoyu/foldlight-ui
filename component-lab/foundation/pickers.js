import { fillMotion, playPart } from '../motion.js'
import {
  T,
  C,
  B,
  def,
  n,
  box,
  row,
  col,
  note,
  g,
  btn,
  ib,
  input,
  parts,
  value,
  disabled,
} from './kit.js'

import { selectControl } from '../controls.js'
const pad = (v) => String(v).padStart(2, '0')
const iso = (d) => d.toISOString().slice(0, 10)
const valid = (s) =>
  /^\d{4}-\d\d-\d\d$/.test(s) &&
  s >= '1000-01-01' &&
  Number.isFinite(Date.parse(s)) &&
  iso(new Date(s)) === s
const time = (v) => pad(Math.floor(v / 60) % 24) + ':' + pad(v % 60)
const minutes = (v) => +v.slice(0, 2) * 60 + Number(v.slice(3))
export const pickers = {
  DatePicker: def(
    {
      value: value('2026-12-13'),
      range: B('选择区间', false, '起止日期用逗号分隔。'),
      weekdays: B('禁选周末', false),
      shortcuts: B(
        '快捷日期',
        true,
        '按本地日期选择今天或近七天，禁选周末时向前取最近可选工作日。',
      ),
      disabled,
    },
    { 选择日期: {}, 跨月区间: { range: true, value: '2026-12-29,2027-01-05', weekdays: true } },
    ({ p, update, fx }) => {
      const grid = box('fl-calendar'),
        title = n('strong', { 'aria-live': 'polite' }),
        status = note('')
      const permitted = (s) =>
        valid(s) && (!p.weekdays || ![0, 6].includes(new Date(s).getUTCDay()))
      let selected = parts(p.value)
        .filter(permitted)
        .sort()
        .slice(0, p.range ? 2 : 1)
      let month = (selected[0] || iso(new Date())).slice(0, 7)
      grid.onkeydown = (e) => {
        const current = e.target.dataset.day
        const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key]
        if (!current || !delta) return
        e.preventDefault()
        const d = new Date(current)
        d.setUTCDate(d.getUTCDate() + delta)
        if (p.weekdays)
          while ([0, 6].includes(d.getUTCDay())) d.setUTCDate(d.getUTCDate() + Math.sign(delta))
        const day = iso(d)
        if (!permitted(day)) return
        month = day.slice(0, 7)
        paint(day)
      }
      const prev = ib('chevron-left', '上个月', () => move(-1)),
        next = ib('chevron-right', '下个月', () => move(1))
      function move(step) {
        const d = new Date(month + '-01')
        d.setUTCMonth(d.getUTCMonth() + step)
        month = iso(d).slice(0, 7)
        paint()
        playPart(title, fx, 'month')
        playPart(grid, fx, 'month', 0, step * 20, 0)
      }
      function paint(focus) {
        title.textContent = month.replace('-', ' 年 ') + ' 月'
        prev.disabled = p.disabled || month === '1000-01'
        next.disabled = p.disabled || month === '9999-12'
        grid.replaceChildren(...Array.from('一二三四五六日', note))
        const first = new Date(month + '-01')
        for (let i = 0; i < (first.getUTCDay() + 6) % 7; i++) grid.append(n('span'))
        for (let i = 1; i <= 31; i++) {
          const s = month + '-' + pad(i)
          if (!valid(s)) break
          const day = btn(
            i,
            () => {
              selected = p.range && selected.length === 1 ? [selected[0], s].sort() : [s]
              update('value', selected.join(','))
              paint(s)
            },
            {
              class: s > selected[0] && s < selected[1] ? 'between' : '',
              'data-day': s,
              'aria-label': i + ' 日，' + month,
              'aria-pressed': selected.includes(s),
              disabled: p.disabled || !permitted(s),
            },
          )
          grid.append(day)
          if (s === focus) {
            day.focus({ preventScroll: true })
            playPart(day, fx, 'mark')
          }
        }
        const available = Array.from(grid.querySelectorAll('button:not(:disabled)'))
        const cursor =
          available.find((b) => b.dataset.day === focus) ||
          available.find((b) => selected.includes(b.dataset.day)) ||
          available[0]
        for (const b of available) b.tabIndex = b === cursor ? 0 : -1
        status.textContent =
          p.value && selected.join(',') !== parts(p.value).join(',')
            ? '请输入有效可选日期 YYYY-MM-DD'
            : selected.join(' 至 ') +
                (selected.length === 1 && p.range ? ' · 请选择结束日期' : '') || '请选择日期'
      }
      paint()
      const quick = btn(
        p.range ? '近七天' : p.weekdays ? '最近工作日' : '今天',
        () => {
          const now = new Date()
          const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()))
          const days = []
          for (let i = 0; i < 7; i++) {
            if (permitted(iso(d))) days.push(iso(d))
            d.setUTCDate(d.getUTCDate() - 1)
          }
          selected = p.range ? [days.at(-1), days[0]] : [days[0]]
          update('value', selected.join(','))
          month = days[0].slice(0, 7)
          paint(days[0])
        },
        { disabled: p.disabled },
      )
      const clear = btn(
        '清空日期',
        () => {
          selected = []
          update('value', '')
          paint()
        },
        { disabled: p.disabled },
      )
      return col(
        box('fl-between', prev, title, next),
        grid,
        status,
        p.shortcuts && row(quick, clear),
      )
    },
  ),
  TimePicker: def(
    {
      start: T('开始时刻', '09:00', '24 小时制 HH:mm。'),
      end: T('结束时刻', '18:00', '早于起点时自动延伸到次日。'),
      step: C('间隔分钟', '30', ['5', '15', '30', '60']),
      value: value('10:00'),
      hour12: B('十二小时制', false, '显示上午和下午，保存值仍为 24 小时制，跨午夜显示次日。'),
      disabled,
    },
    {
      工作时间: { hour12: true },
      跨午夜: { start: '22:00', end: '02:00', value: '00:30', step: '15' },
    },
    ({ p, update, fx }) => {
      if (![p.start, p.end].every((v) => /^([01]\d|2[0-3]):[0-5]\d$/.test(v)))
        return note('请输入 00:00 至 23:59 的时刻')
      const start = minutes(p.start),
        end = minutes(p.end) + (p.end < p.start ? 1440 : 0)
      const display = (i) => {
        const hours = Math.floor(i / 60) % 24
        return p.hour12
          ? (hours < 12 ? '上午 ' : '下午 ') + (hours % 12 || 12) + ':' + pad(i % 60)
          : time(i)
      }
      const opts = {}
      for (let i = start; i <= end; i += +p.step)
        opts[time(i)] = (i >= 1440 ? '次日 ' : '') + display(i)
      const picker = selectControl(
        'time',
        { title: '选择时刻', options: opts },
        () => (Object.hasOwn(opts, p.value) ? p.value : '请选择有效时刻'),
        (v) => {
          update('value', v)
          picker.sync()
        },
        { disabled: p.disabled, effect: fx },
      )
      return col(
        picker.btn,
        note(
          display(start) +
            ' – ' +
            (end >= 1440 ? '次日 ' : '') +
            display(end) +
            ' · 每 ' +
            p.step +
            ' 分钟',
        ),
      )
    },
  ),
  ColorPicker: def(
    {
      value: value('#08675E'),
      opacity: C(
        '不透明度',
        '100',
        { 100: '100%', 75: '75%', 50: '50%', 25: '25%', 0: '透明' },
        '设置独立的透明度，预览展示对应的八位 HEX 值。',
      ),
      palette: C('色板', 'aurora', { aurora: '极光', ink: '墨色' }),
      disabled,
    },
    { 主题色: {}, 中性色: { palette: 'ink', opacity: '50', value: '#445465' } },
    ({ p, extra, update }) => {
      const accepts = (v) => /^#[0-9a-f]{6}$/i.test(v)
      const target = box('fl-color'),
        msg = note(''),
        swatches = row()
      const field = input('十六进制颜色', p.value, (e) => paint(e.target.value), {
        disabled: p.disabled,
      })
      field.onblur = () => {
        field.value = p.value
        paint(p.value)
      }
      const colors =
        p.palette === 'aurora'
          ? ['#08675E', '#0DAF9A', '#51C8C5', '#6278D6', '#A75AAC', '#D85067']
          : ['#15202A', '#263444', '#445465', '#667789', '#8A9AAA', '#B3C1CA']
      colors.forEach((color) =>
        swatches.append(
          btn(
            '',
            () => {
              field.value = color
              paint(color)
            },
            {
              class: 'fl-swatch',
              'aria-label': color,
              style: { background: color },
              disabled: p.disabled,
            },
          ),
        ),
      )
      function paint(v) {
        const ok = accepts(v)
        if (ok) {
          extra.last = v
          update('value', v)
        }
        const color = extra.last || colors[0]
        const hex =
          color +
          Math.round((+p.opacity * 255) / 100)
            .toString(16)
            .padStart(2, '0')
            .toUpperCase()
        target.style.background = hex
        Array.from(swatches.children).forEach((item, i) =>
          item.setAttribute('aria-pressed', color.toUpperCase() === colors[i]),
        )
        field.setAttribute('aria-invalid', !ok)
        msg.textContent = ok ? 'HEX · ' + hex : '请填写 # 和六位色值，已保留 ' + color
      }
      paint(p.value)
      if (!accepts(p.value)) update('value', extra.last || colors[0])
      return col(target, swatches, field, msg)
    },
  ),
  Upload: def(
    {
      label: T('操作文字', '选择文件'),
      accept: C(
        '文件类型',
        'all',
        { all: '不限', image: '图片', pdf: 'PDF 文档' },
        '根据文件后缀检查选择和拖放，图片接受 PNG、JPG、JPEG 和 WebP。',
      ),
      maxMB: C(
        '文件上限',
        '5',
        ['1', '5', '20'],
        '按 MiB 限制单文件大小，超过限制不开始模拟上传。',
      ),
      fail: B('首次模拟失败', false),
      disabled,
    },
    { 拖放或选择: {}, 失败重试: { fail: true } },
    ({ p, cleanup, fx }) => {
      const accept = { all: '', image: '.png,.jpg,.jpeg,.webp', pdf: '.pdf' }[p.accept]
      const field = n('input', { type: 'file', accept, hidden: true, disabled: p.disabled })
      const trigger = btn([g('upload'), p.label], () => field.click(), { disabled: p.disabled })
      const msg = n('div', { role: 'status' }, '也可拖放单个文件'),
        bar = box('fl-bar', n('span')),
        actions = row()
      const area = box(
        'fl-drop',
        field,
        trigger,
        msg,
        bar,
        actions,
        note((accept || '任意类型') + ' · ≤ ' + p.maxMB + ' MiB · 仅本机演示，不发送文件'),
      )
      let timer
      bar.hidden = true
      function run(file, retry = false) {
        if (!file || p.disabled) return
        clearInterval(timer)
        const invalid =
          accept && !accept.split(',').some((ext) => file.name.toLowerCase().endsWith(ext))
        if (invalid || file.size > +p.maxMB * 1024 * 1024) {
          actions.replaceChildren()
          bar.hidden = true
          msg.textContent = invalid
            ? '文件类型不支持，请选择 ' + accept
            : '文件超过 ' + p.maxMB + ' MiB 上限'
          playPart(msg, fx, 'error')
          return
        }
        let percent = 0
        const show = (text) => {
          msg.textContent = file.name + ' · ' + text
          const old = parseFloat(bar.firstChild.style.width) || 0
          bar.firstChild.style.width = percent + '%'
          if (!bar.hidden && percent > 0) fillMotion(bar.firstChild, fx, old, 140)
          if (!text.endsWith('%')) playPart(msg, fx, 'status')
        }
        bar.hidden = false
        show('0%')
        actions.replaceChildren(
          btn('取消', () => {
            clearInterval(timer)
            bar.hidden = true
            show('已取消')
            actions.replaceChildren()
          }),
        )
        timer = setInterval(() => {
          percent += 10
          show(percent + '%')
          if (p.fail && !retry && percent === 60) {
            clearInterval(timer)
            show('模拟失败')
            actions.replaceChildren(btn('重试', () => run(file, true)))
          } else if (percent === 100) {
            clearInterval(timer)
            show('模拟完成')
            actions.replaceChildren()
          }
        }, 140)
      }
      field.onchange = () => {
        run(field.files[0])
        field.value = ''
      }
      area.ondragover = (e) => {
        e.preventDefault()
        area.classList.add('over')
      }
      area.ondragleave = () => area.classList.remove('over')
      area.ondrop = (e) => {
        e.preventDefault()
        area.ondragleave()
        run(e.dataTransfer.files[0])
      }
      cleanup(() => clearInterval(timer))
      return area
    },
  ),
}
