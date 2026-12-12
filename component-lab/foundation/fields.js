import { switchMotion, playPart } from '../motion.js'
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
  number,
  parts,
  options,
  value,
  disabled,
  axis,
  keys,
} from './kit.js'

import { selectControl } from '../controls.js'
const choices = options('设计,开发,测试')
const region = {
  浙江: ['杭州', '宁波', '温州'],
  江苏: ['南京', '苏州', '无锡'],
  广东: ['广州', '深圳', '珠海'],
}
const split = (v) => Array.from(new Set(parts(v)))
const line = (title, control) => n('label', { class: 'fl-col' }, title, control)
function checked(kind, name, label, selected, onchange, attrs = {}) {
  return n(
    'label',
    { class: 'fl-choice' },
    n('input', { type: kind, name, checked: selected, onchange, ...attrs }),
    n('span', { class: 'fl-mark' }, g(kind === 'radio' ? 'ui-radio' : 'check')),
    label,
  )
}
export const fields = {
  Form: def(
    {
      label: T('字段名称', '用户名'),
      min: C('最短长度', '2', ['2', '4', '6']),
      email: B('填写邮箱'),
    },
    { 基本表单: {}, 单字段表单: { email: false, min: '4' } },
    ({ p, extra }) => {
      const user = input(p.label, extra.user || '', (e) => (extra.user = e.target.value))
      const mail = input('邮箱', extra.mail || '', (e) => (extra.mail = e.target.value), {
        type: 'email',
      })
      const msg = n('div', { role: 'status' })
      const form = n(
        'form',
        { class: 'fl-col', novalidate: '' },
        line(p.label, user),
        p.email && line('邮箱', mail),
        row(btn('提交', null, { type: 'submit' }), btn('重置', null, { type: 'reset' })),
        msg,
      )
      form.onsubmit = (e) => {
        playPart(msg, form.closest('.stage')?.dataset.effect, 'status')
        e.preventDefault()
        const first = Array.from(user.value.trim()).length < +p.min,
          bad = p.email && (!mail.value || !mail.validity.valid)
        user.setAttribute('aria-invalid', first)
        mail.setAttribute('aria-invalid', bad)
        msg.textContent = first
          ? p.label + '至少 ' + p.min + ' 个字'
          : bad
            ? '请填写有效邮箱'
            : '校验通过'
        if (first || bad) (first ? user : mail).focus()
      }
      form.onreset = () => {
        extra.user = extra.mail = user.value = mail.value = ''
        msg.textContent = ''
        ;[user, mail].forEach((f) => f.removeAttribute('aria-invalid'))
        user.focus()
      }
      return form
    },
  ),
  Textarea: def(
    {
      label: T('标签', '说明'),
      value: value(''),
      limit: C('字数上限', '80', ['20', '80', '200']),
      rows: C('行数', '3', ['2', '3', '5']),
      disabled,
    },
    {
      多行输入: {},
      超限提示: { value: '这段输入保留完整原文，并在超过上限后给出提示。', limit: '20' },
    },
    ({ p, update }) => {
      const field = n('textarea', {
        class: 'fl-control',
        rows: p.rows,
        value: p.value,
        disabled: p.disabled,
        placeholder: '请输入内容',
      })
      const counter = note('')
      function sync() {
        let size = [...field.value].length
        field.setAttribute('aria-invalid', size > +p.limit)
        counter.textContent = size + '/' + p.limit + (size > +p.limit ? ' · 请缩短内容' : '')
        update('value', field.value)
      }
      field.oncompositionend = sync
      field.oninput = (e) => {
        if (!e.isComposing) sync()
      }
      sync()
      return col(line(p.label, field), counter)
    },
  ),
  NumberInput: def(
    {
      value: value('3'),
      min: T('最小值', '-10'),
      max: T('最大值', '10'),
      step: C('步长', '1', ['0.1', '0.5', '1', '5']),
      disabled,
    },
    { 整数步进: {}, 小数步进: { step: '0.1', value: '-1.2' } },
    ({ p, update }) => {
      const min = number(p.min, -1e8, 1e8),
        max = number(p.max, min, 1e8),
        step = +p.step
      const field = input('数值', p.value, () => {}, {
        role: 'spinbutton',
        inputmode: 'decimal',
        disabled: p.disabled,
        'aria-valuemin': min,
        'aria-valuemax': max,
      })
      function commit(dir = 0) {
        const v = number(
          Math.round((number(field.value, min, max, 0) + dir * step) * 1e8) / 1e8,
          min,
          max,
        )
        if (dir) playPart(field, field.closest('.stage')?.dataset.effect, 'value', 0, 0, dir * 9)
        field.value = String(v)
        field.setAttribute('aria-valuenow', v)
        update('value', String(v))
      }
      field.onblur = () => commit()
      field.oninput = () => {
        if (field.value.trim() && Number.isFinite(+field.value))
          field.setAttribute('aria-valuenow', number(field.value, min, max))
      }
      field.onkeydown = (e) => {
        if (['ArrowUp', 'ArrowDown', 'Enter'].includes(e.key)) {
          e.preventDefault()
          commit(e.key === 'Enter' ? 0 : e.key === 'ArrowUp' ? 1 : -1)
        }
      }
      commit()
      return col(
        box(
          'fl-number',
          ib('minus', '减少', () => commit(-1), { disabled: p.disabled }),
          field,
          ib('plus', '增加', () => commit(1), { disabled: p.disabled }),
        ),
        note(min + ' ~ ' + max + ' · 步长 ' + step),
      )
    },
  ),
  AutoComplete: def(
    {
      items: options('杭州,上海,深圳,广州,长沙,厦门'),
      value: value(''),
      slow: B('模拟延迟', false),
      disabled,
    },
    { 自由输入: {}, 延迟建议: { slow: true } },
    ({ p, update, cleanup, host }) => {
      const list = n('div', {
        id: host.closest('section').id + '-matches',
        role: 'listbox',
        class: 'fl-col',
        hidden: true,
        'aria-label': '建议列表',
      })
      let timer,
        active = -1,
        items = []
      const field = input('城市', p.value, () => {}, {
        role: 'combobox',
        'aria-autocomplete': 'list',
        'aria-expanded': false,
        'aria-controls': list.id,
        placeholder: '输入城市或自定义内容',
        disabled: p.disabled,
      })
      function close() {
        clearTimeout(timer)
        list.hidden = true
        items = []
        field.setAttribute('aria-expanded', false)
        field.removeAttribute('aria-activedescendant')
      }
      function choose(v) {
        field.value = v
        update('value', v)
        close()
      }
      function search() {
        close()
        active = -1
        const val = field.value
        update('value', val)
        timer = setTimeout(
          () => {
            items = parts(p.items).filter((x) => x.toLowerCase().includes(val.toLowerCase()))
            if (!items.length) return
            list.hidden = false
            field.setAttribute('aria-expanded', true)
            list.replaceChildren(
              ...items.map((v, i) =>
                btn(v, () => choose(v), {
                  role: 'option',
                  id: list.id + '-' + i,
                  tabindex: -1,
                  onmousedown: (e) => e.preventDefault(),
                }),
              ),
            )
            Array.from(list.children)
              .slice(0, 10)
              .forEach((node, i) =>
                playPart(node, field.closest('.stage')?.dataset.effect, 'option', i),
              )
          },
          p.slow ? 350 : 0,
        )
      }
      field.oncompositionstart = close
      field.oninput = (e) => {
        if (!e.isComposing) search()
      }
      field.oncompositionend = search
      field.onfocus = search
      field.onblur = close
      field.onkeydown = (e) => {
        if (e.isComposing) return
        if (e.key === 'Escape') close()
        if (!items.length) return
        if (e.key === 'Enter' && active >= 0) choose(items[active])
        if (e.key.startsWith('Arrow') && ['ArrowUp', 'ArrowDown'].includes(e.key)) {
          e.preventDefault()
          active = (active + (e.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length
          Array.from(list.children).forEach((item, i) =>
            item.setAttribute('aria-selected', i === active),
          )
          field.setAttribute('aria-activedescendant', list.children[active].id)
        }
      }
      cleanup(close)
      return col(field, list)
    },
  ),
  Cascader: def(
    {
      province: C('省份', '浙江', Object.keys(region)),
      city: value('杭州'),
      search: B('允许搜索', false),
    },
    { 省市联动: {}, 搜索选择: { province: '江苏', city: '苏州', search: true } },
    ({ p, set, update }) => {
      const cities = region[p.province]
      if (!cities.includes(p.city)) update('city', '')
      const picker = (title, opts, key) =>
        selectControl(
          key,
          { title, options: Object.fromEntries(opts.map((v) => [v, v])) },
          () => p[key] || '请选择' + title,
          (v) => set(key, v),
          { search: p.search },
        ).btn
      return col(
        picker('省份', Object.keys(region), 'province'),
        picker('城市', cities, 'city'),
        note(p.province + ' / ' + (p.city || '请选择城市')),
      )
    },
  ),
  TreeSelect: def(
    {
      strategy: C('选择策略', 'cascade', { cascade: '父子联动', independent: '独立选择' }),
      value: value('杭州'),
      search: B('允许搜索'),
    },
    { 父子联动: {}, 独立选择: { strategy: 'independent', value: '浙江,杭州' } },
    ({ p, extra, update }) => {
      const nodes = col(),
        summary = note('')
      let selected = new Set(parts(p.value))
      extra.fold ??= {}
      const filter = input('搜索城市', '', () => paint(), { placeholder: '搜索省份或城市' })
      function paint() {
        nodes.replaceChildren()
        const query = filter.value.trim()
        const link = p.strategy === 'cascade'
        for (const [parent, items] of Object.entries(region)) {
          const subset = items.filter((v) => v.includes(query) || parent.includes(query))
          if (!subset.length) continue
          const total = items.filter((v) => selected.has(v)).length
          const all = link ? total === items.length : selected.has(parent)
          const expanded = !!query || !(extra.fold[parent] ?? parent !== '浙江')
          const toggle = (key, values) => (e) => {
            for (const value of values)
              e.target.checked ? selected.add(value) : selected.delete(value)
            update('value', [...selected].join(','))
            paint()
            nodes.querySelector('[data-city="' + key + '"]')?.focus({ preventScroll: true })
          }
          nodes.append(
            row(
              ib(
                expanded ? 'chevron-down' : 'chevron-right',
                parent,
                () => {
                  extra.fold[parent] = expanded
                  paint()
                  nodes
                    .querySelector('[aria-label="' + parent + '"]')
                    .focus({ preventScroll: true })
                },
                { 'aria-expanded': expanded },
              ),
              checked('checkbox', '', parent, all, toggle(parent, link ? items : [parent]), {
                indeterminate: link && !!total && !all,
                'data-city': parent,
              }),
            ),
          )
          if (expanded)
            nodes.append(
              box(
                'fl-indent',
                subset.map((v) =>
                  checked('checkbox', '', v, selected.has(v), toggle(v, [v]), { 'data-city': v }),
                ),
              ),
            )
        }
        if (!nodes.children.length) nodes.append(note('无匹配项'))
        summary.textContent = '已选 ' + ([...selected].join('、') || '无')
      }
      paint()
      return col(p.search && filter, nodes, summary)
    },
  ),
  Radio: def(
    { items: choices, value: value('设计'), axis, disabled },
    { 横向单选: {}, 纵向单选: { axis: 'column', value: '开发' } },
    ({ p, host, update }) => {
      const labels = split(p.items)
      if (!labels.includes(p.value)) update('value', labels[0] || '')
      return n(
        'div',
        {
          role: 'radiogroup',
          'aria-label': '选择分组',
          class: 'fl-row',
          style: { flexDirection: p.axis },
        },
        labels.map((v) =>
          checked('radio', host.closest('section').id, v, v === p.value, () => update('value', v), {
            disabled: p.disabled,
            value: v,
          }),
        ),
      )
    },
  ),
  Checkbox: def(
    { items: choices, value: value('开发'), all: B('显示全选'), disabled },
    { 独立多选: { all: false }, 全选与半选: {} },
    ({ p, update }) => {
      const labels = split(p.items)
      const checks = labels.map((v) =>
        checked('checkbox', '', v, parts(p.value).includes(v), sync, { disabled: p.disabled }),
      )
      const all = checked(
        'checkbox',
        '',
        '全选',
        false,
        (e) => {
          for (const label of checks) label.firstChild.checked = e.target.checked
          sync()
        },
        { disabled: p.disabled },
      )
      function sync() {
        const selected = labels.filter((_, i) => checks[i].firstChild.checked)
        all.firstChild.checked = !!labels.length && selected.length === labels.length
        all.firstChild.indeterminate = selected.length > 0 && selected.length < labels.length
        update('value', selected.join(','))
      }
      sync()
      return col(p.all && all, row(checks))
    },
  ),
  Switch: def(
    { label: T('标签', '自动保存'), checked: B('开启'), fail: B('模拟失败', false), disabled },
    { 基础开关: {}, 失败回退: { fail: true, checked: false } },
    ({ p, update, cleanup, fx }) => {
      let timer
      const msg = note('')
      const thumb = n('span', { class: 'fl-thumb' })
      function toggle() {
        const from = {
          transform: getComputedStyle(thumb).transform,
          backgroundColor: getComputedStyle(thumb.parentElement).backgroundColor,
        }
        update('checked', !p.checked)
        trigger.setAttribute('aria-checked', p.checked)
        switchMotion(trigger, fx, false, from)
      }
      const trigger = btn(
        [box('fl-track', thumb), p.label],
        () => {
          if (trigger.hasAttribute('aria-busy')) return
          toggle()
          if (!p.fail) return
          trigger.setAttribute('aria-busy', true)
          msg.textContent = '正在保存…'
          timer = setTimeout(() => {
            toggle()
            msg.textContent = '保存失败，已恢复原状态'
            playPart(msg, fx, 'error')
            trigger.removeAttribute('aria-busy')
          }, 650)
        },
        { class: 'fl-switch', role: 'switch', 'aria-checked': p.checked, disabled: p.disabled },
      )
      cleanup(() => {
        clearTimeout(timer)
        if (trigger.hasAttribute('aria-busy')) update('checked', !p.checked)
      })
      return col(trigger, msg)
    },
  ),
  Slider: def(
    {
      value: value('65'),
      max: C('最大值', '100', ['10', '100', '200']),
      step: C('步长', '5', ['1', '5', '10']),
      unit: T('单位', '%'),
      disabled,
    },
    { 连续调整: { step: '1' }, 分段调整: { step: '10', unit: ' px', value: '40' } },
    ({ p, update }) => {
      const label = note('')
      const slider = input('调整数值', '', sync, {
        type: 'range',
        min: 0,
        max: p.max,
        step: p.step,
        disabled: p.disabled,
        class: 'fl-slider',
      })
      slider.value = number(p.value, 0, p.max)
      function sync() {
        update('value', slider.value)
        slider.setAttribute('aria-valuetext', slider.value + p.unit)
        label.textContent = slider.value + p.unit + ' · 0 – ' + p.max + p.unit
      }
      sync()
      return col(slider, label)
    },
  ),
  Rating: def(
    { value: value('3'), max: C('满分', '5', ['3', '5', '7']), disabled },
    { 五星评分: {}, 只读评分: { disabled: true, value: '4' } },
    ({ p, update, set }) => {
      const score = Math.floor(number(p.value, 1, +p.max))
      if (score !== Number(p.value)) update('value', String(score))
      const group = n('div', {
        class: 'fl-row fl-rating',
        role: 'radiogroup',
        'aria-label': '评分，满分 ' + p.max,
      })
      for (let i = 1; i <= +p.max; i++)
        group.append(
          btn(g('star'), () => set('value', String(i)), {
            class: i <= score ? 'lit' : '',
            role: 'radio',
            'aria-label': i + ' 分',
            'aria-checked': i === score,
            tabindex: i === score ? 0 : -1,
            disabled: p.disabled,
          }),
        )
      return col(keys(group, 'button'), note(score + ' / ' + p.max))
    },
  ),
  TagInput: def(
    { value: value('折光,极光'), placeholder: T('占位文字', '输入后按回车'), disabled },
    { 录入标签: {}, 空标签: { value: '' } },
    ({ p, update }) => {
      const tags = row(),
        msg = note('')
      const field = input('新标签', '', () => {}, {
        disabled: p.disabled,
        placeholder: p.placeholder,
      })
      function paint() {
        const items = split(p.value)
        tags.replaceChildren(
          ...items.map((v, i) =>
            btn(
              [v, g('x')],
              () => {
                items.splice(i, 1)
                update('value', items.join(','))
                paint()
                ;(tags.children[i] || field).focus()
                playPart(
                  tags.children[i] || tags.lastElementChild,
                  field.closest('.stage')?.dataset.effect,
                  'mark',
                )
              },
              { 'aria-label': '删除 ' + v, disabled: p.disabled },
            ),
          ),
        )
      }
      field.onkeydown = (e) => {
        if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229) return
        e.preventDefault()
        const items = split(p.value + ',' + field.value)
        if (items.length === split(p.value).length) {
          msg.textContent = '请输入不重复的标签'
          return
        }
        update('value', items.join(','))
        paint()
        playPart(tags.lastElementChild, field.closest('.stage')?.dataset.effect, 'mark')
        field.value = ''
        msg.textContent = ''
      }
      paint()
      return col(tags, field, msg)
    },
  ),
}
