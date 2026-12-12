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
const districts = {
  杭州: ['西湖区', '上城区'],
  宁波: ['海曙区', '鄞州区'],
  温州: ['鹿城区', '龙湾区'],
  南京: ['玄武区', '鼓楼区'],
  苏州: ['姑苏区', '吴中区'],
  无锡: ['锡山区', '滨湖区'],
  广州: ['越秀区', '天河区'],
  深圳: ['南山区', '福田区'],
  珠海: ['香洲区', '金湾区'],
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
      validateOn: C(
        '校验时机',
        'blur',
        { submit: '提交时', blur: '离开字段时', input: '输入时' },
        '始终在提交时检查全部字段，其他时机只检查当前输入，中文选字结束后再检查。',
      ),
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
      function validate(field) {
        const problem =
          field === user
            ? Array.from(user.value.trim()).length < +p.min
              ? p.label + '至少 ' + p.min + ' 个字'
              : ''
            : !mail.value || !mail.validity.valid
              ? '请填写有效邮箱'
              : ''
        field.setAttribute('aria-invalid', !!problem)
        return problem
      }
      for (const field of [user, mail]) {
        function changed(e) {
          if (e.isComposing) return
          if (p.validateOn === 'input' || field.getAttribute('aria-invalid') === 'true')
            msg.textContent = validate(field)
          else msg.textContent = ''
        }
        field.addEventListener('input', changed)
        field.oncompositionend = changed
        field.onblur = () => {
          if (p.validateOn === 'blur') msg.textContent = validate(field)
        }
      }
      form.onsubmit = (e) => {
        e.preventDefault()
        const first = validate(user),
          bad = p.email && validate(mail)
        if (first || bad) (first ? user : mail).focus()
        msg.textContent = first || bad || '校验通过'
        playPart(msg, form.closest('.stage')?.dataset.effect, 'status')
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
      autoSize: B('自动增高', true, '从设定行数开始，随输入增高至八行，之后在框内滚动。'),
      disabled,
    },
    {
      多行输入: {},
      超限提示: { value: '这段输入保留完整原文，并在超过上限后给出提示。', limit: '20' },
    },
    ({ p, update, cleanup }) => {
      const field = n('textarea', {
        class: 'fl-control',
        rows: p.rows,
        value: p.value,
        disabled: p.disabled,
        placeholder: '请输入内容',
      })
      const counter = note('')
      function fit() {
        if (!p.autoSize || !field.isConnected) return
        field.style.height = 'auto'
        field.style.height = Math.max(field.clientHeight, field.scrollHeight) + 'px'
      }
      if (p.autoSize) {
        Object.assign(field.style, {
          lineHeight: '1.5',
          maxHeight: 'calc(12em + 1.1rem)',
          resize: 'none',
        })
        let width, frame
        const observer = new ResizeObserver(() => {
          if (width === field.offsetWidth) return
          width = field.offsetWidth
          cancelAnimationFrame(frame)
          frame = requestAnimationFrame(fit)
        })
        observer.observe(field)
        cleanup(() => {
          observer.disconnect()
          cancelAnimationFrame(frame)
        })
      }
      function sync() {
        fit()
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
      digits: C(
        '小数位数',
        'auto',
        { auto: '自动', 1: '至少一位', 2: '至少两位', 3: '至少三位' },
        '确认后补足小数位，保留更高精度。Home、End 快速设置最小或最大值。',
      ),
      disabled,
    },
    { 整数步进: {}, 小数步进: { step: '0.1', value: '-1.2', digits: '2' } },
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
        field.value =
          p.digits === 'auto'
            ? String(v)
            : v.toLocaleString('en-US', {
                useGrouping: false,
                minimumFractionDigits: +p.digits,
                maximumFractionDigits: 8,
              })
        field.setAttribute('aria-valuenow', v)
        update('value', String(v))
      }
      field.onblur = () => commit()
      field.oninput = () => {
        if (field.value.trim() && Number.isFinite(+field.value))
          field.setAttribute('aria-valuenow', number(field.value, min, max))
      }
      field.onkeydown = (e) => {
        if (e.isComposing) return
        if (['Home', 'End'].includes(e.key)) {
          e.preventDefault()
          field.value = String(e.key === 'Home' ? min : max)
          commit()
        }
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
      match: C(
        '匹配方式',
        'includes',
        { includes: '包含关键词', startsWith: '开头匹配' },
        '忽略大小写和关键词两端空白，未匹配时也可输入自由文本。',
      ),
      limit: C('建议上限', '5', ['3', '5', '10'], '限制同时展示的去重建议数量。'),
      disabled,
    },
    { 自由输入: {}, 延迟建议: { slow: true, match: 'startsWith' } },
    ({ p, update, cleanup, host }) => {
      const list = n('div', {
        id: host.closest('section').id + '-matches',
        role: 'listbox',
        class: 'fl-col',
        hidden: true,
        'aria-label': '建议列表',
      })
      const message = note('')
      message.setAttribute('role', 'status')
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
        message.textContent = ''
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
            items = split(p.items)
              .filter((x) => x.toLowerCase()[p.match](val.trim().toLowerCase()))
              .slice(0, +p.limit)
            if (!items.length) {
              message.textContent = '无匹配建议，可保留当前输入'
              return
            }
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
          active =
            active < 0 && e.key === 'ArrowUp'
              ? items.length - 1
              : (active + (e.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length
          Array.from(list.children).forEach((item, i) =>
            item.setAttribute('aria-selected', i === active),
          )
          field.setAttribute('aria-activedescendant', list.children[active].id)
        }
      }
      cleanup(close)
      return col(field, list, message)
    },
  ),
  Cascader: def(
    {
      province: C('省份', '浙江', Object.keys(region)),
      city: T('城市', '杭州', '省份切换时清除不匹配的城市。'),
      thirdLevel: B('显示区县', true, '开启省市区三级联动，先选择城市再选区县。'),
      district: T('区县', '西湖区', '城市切换时清除不匹配的区县。'),
      search: B('允许搜索', false),
    },
    { 省市联动: {}, 搜索选择: { province: '江苏', city: '苏州', search: true, thirdLevel: false } },
    ({ p, set, update }) => {
      const cities = region[p.province]
      if (!cities.includes(p.city)) update('city', '')
      const areas = p.thirdLevel && p.city ? districts[p.city] : []
      if (!areas.includes(p.district)) update('district', '')
      const picker = (title, opts, key) =>
        selectControl(
          key,
          { title, options: Object.fromEntries(opts.map((v) => [v, v])) },
          () => p[key] || '请选择' + title,
          (v) => set(key, v),
          { search: p.search, disabled: !opts.length },
        ).btn
      return col(
        picker('省份', Object.keys(region), 'province'),
        picker('城市', cities, 'city'),
        p.thirdLevel && picker('区县', areas, 'district'),
        note(
          [
            p.province,
            p.city || '请选择城市',
            ...(p.thirdLevel && p.city ? [p.district || '请选择区县'] : []),
          ].join(' / '),
        ),
      )
    },
  ),
  TreeSelect: def(
    {
      strategy: C('选择策略', 'cascade', { cascade: '父子联动', independent: '独立选择' }),
      value: value('杭州'),
      search: B('允许搜索'),
      bulk: B('批量操作', true, '选中当前匹配的城市，保留其他选择。清空会移除全部选择。'),
    },
    { 父子联动: {}, 独立选择: { strategy: 'independent', value: '浙江,杭州' } },
    ({ p, extra, update }) => {
      const nodes = col(),
        summary = note('')
      const valid = Object.values(region).flat()
      if (p.strategy === 'independent') valid.push(...Object.keys(region))
      const selected = new Set(parts(p.value).filter((v) => valid.includes(v)))
      const save = () => update('value', [...selected].join(','))
      save()
      let matching = []
      const choose = btn('选择匹配城市', () => {
        for (const city of matching) selected.add(city)
        save()
        paint()
      })
      const clear = btn('清空', () => {
        selected.clear()
        save()
        paint()
      })
      extra.fold ??= {}
      const filter = input('搜索城市', '', () => paint(), { placeholder: '搜索省份或城市' })
      function paint() {
        nodes.replaceChildren()
        matching = []
        const query = filter.value.trim()
        const link = p.strategy === 'cascade'
        for (const [parent, items] of Object.entries(region)) {
          const subset = items.filter((v) => v.includes(query) || parent.includes(query))
          if (!subset.length) continue
          matching.push(...subset)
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
        choose.disabled = !matching.length || matching.every((v) => selected.has(v))
        clear.disabled = !selected.size
        if (!nodes.children.length) nodes.append(note('无匹配项'))
        summary.textContent = '已选 ' + ([...selected].join('、') || '无')
      }
      paint()
      return col(p.search && filter, p.bulk && row(choose, clear), nodes, summary)
    },
  ),
  Radio: def(
    {
      items: choices,
      value: value('设计'),
      axis,
      blocked: T('禁用选项', '测试', '以逗号分隔，当前选项失效时顺移至首个可用项。'),
      disabled,
    },
    { 横向单选: {}, 纵向单选: { axis: 'column', value: '开发' } },
    ({ p, host, update }) => {
      const labels = split(p.items)
      const blocked = split(p.blocked)
      const available = labels.filter((v) => !blocked.includes(v))
      if (!available.includes(p.value)) update('value', available[0] || '')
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
            disabled: p.disabled || blocked.includes(v),
            value: v,
          }),
        ),
      )
    },
  ),
  Checkbox: def(
    {
      items: choices,
      value: value('开发'),
      all: B('显示全选'),
      limit: C(
        '最多选择',
        '0',
        { 0: '不限', 1: '一项', 2: '两项', 3: '三项' },
        '达到上限后，只能取消已有选择。全选超过上限时禁用。',
      ),
      disabled,
    },
    { 独立多选: { all: false, limit: '2' }, 全选与半选: {} },
    ({ p, update }) => {
      const labels = split(p.items)
      const cap = +p.limit || labels.length
      const count = note('')
      const initial = split(p.value)
        .filter((v) => labels.includes(v))
        .slice(0, cap)
      const checks = labels.map((v) =>
        checked('checkbox', '', v, initial.includes(v), sync, { disabled: p.disabled }),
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
        all.firstChild.disabled = p.disabled || !labels.length || cap < labels.length
        count.textContent = +p.limit ? '已选 ' + selected.length + ' / ' + cap + ' 项' : ''
        for (const item of checks)
          item.firstChild.disabled =
            p.disabled || (!item.firstChild.checked && selected.length >= cap)
        all.firstChild.checked = !!labels.length && selected.length === labels.length
        all.firstChild.indeterminate = selected.length > 0 && selected.length < labels.length
        update('value', selected.join(','))
      }
      sync()
      return col(p.all && all, row(checks), count)
    },
  ),
  Switch: def(
    {
      label: T('标签', '自动保存'),
      checked: B('开启'),
      confirm: B('切换确认', false, '先确认再变更，取消时保留原状态。'),
      fail: B('模拟失败', false),
      disabled,
    },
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
      const actions = row()
      const trigger = btn(
        [box('fl-track', thumb), p.label],
        () => {
          if (trigger.hasAttribute('aria-busy')) return
          if (!p.confirm) return save()
          msg.textContent = '确认' + (p.checked ? '关闭' : '开启') + p.label + '？'
          actions.replaceChildren(
            btn('确认', () => {
              dismiss()
              save()
            }),
            btn('取消', dismiss),
          )
          actions.firstChild.focus({ preventScroll: true })
        },
        { class: 'fl-switch', role: 'switch', 'aria-checked': p.checked, disabled: p.disabled },
      )
      function dismiss() {
        actions.replaceChildren()
        msg.textContent = ''
        trigger.focus({ preventScroll: true })
      }
      function save() {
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
      }
      cleanup(() => {
        clearTimeout(timer)
        if (trigger.hasAttribute('aria-busy')) update('checked', !p.checked)
      })
      return col(trigger, msg, actions)
    },
  ),
  Slider: def(
    {
      value: value('65'),
      max: C('最大值', '100', ['10', '100', '200']),
      step: C('步长', '5', ['1', '5', '10']),
      unit: T('单位', '%'),
      range: B('区间选择', false, '启用上下限两条滑轨，低值不能越过高值。'),
      upper: T('区间上限', '80', '开启区间时设定第二个滑块，按步长吸附。'),
      disabled,
    },
    { 连续调整: { step: '1' }, 分段调整: { step: '10', unit: ' px', value: '40', range: true } },
    ({ p, update }) => {
      const label = note('')
      const make = (title, start) => {
        const field = input(title, '', () => sync(field), {
          type: 'range',
          min: 0,
          max: p.max,
          step: p.step,
          disabled: p.disabled,
          class: 'fl-slider',
        })
        field.value = number(start, 0, +p.max)
        return field
      }
      const slider = make(p.range ? '调整下限' : '调整数值', p.value)
      const upper = make('调整上限', p.upper)
      function sync(source) {
        if (p.range) {
          if (+upper.value < +slider.value) {
            if (source === slider) slider.value = upper.value
            else upper.value = slider.value
          }
          upper.setAttribute('aria-valuetext', upper.value + p.unit)
          update('upper', upper.value)
        }
        update('value', slider.value)
        slider.setAttribute('aria-valuetext', slider.value + p.unit)
        label.textContent =
          slider.value +
          p.unit +
          (p.range ? ' – ' + upper.value + p.unit : ' · 0 – ' + p.max + p.unit)
      }
      sync()
      return p.range ? col(line('下限', slider), line('上限', upper), label) : col(slider, label)
    },
  ),
  Rating: def(
    {
      value: value('3'),
      max: C('满分', '5', ['3', '5', '7']),
      allowClear: B('允许清零', true, '撤销评分后清空选中，按方向键可重新评分。'),
      disabled,
    },
    { 五星评分: {}, 只读评分: { disabled: true, value: '4' } },
    ({ p, update, set }) => {
      const score = Math.floor(number(p.value, p.allowClear ? 0 : 1, +p.max))
      if (String(score) !== p.value) update('value', String(score))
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
            tabindex: i === (score || 1) ? 0 : -1,
            disabled: p.disabled,
          }),
        )
      return col(
        keys(group, 'button'),
        row(
          note(score ? score + ' / ' + p.max : '未评分'),
          p.allowClear &&
            btn(
              '清除评分',
              () => {
                const root = group.closest('.stage')
                set('value', '0')
                root.querySelector('[role=radio]')?.focus({ preventScroll: true })
              },
              { disabled: p.disabled || !score },
            ),
        ),
      )
    },
  ),
  TagInput: def(
    {
      value: value('折光,极光'),
      placeholder: T('占位文字', '输入后按回车'),
      batch: B('批量粘贴', true, '粘贴多行、逗号或分号分隔的文本时直接拆分去重。'),
      disabled,
    },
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
        add(field.value)
      }
      field.onpaste = (e) => {
        const text = e.clipboardData?.getData('text/plain')
        if (!p.batch || !text || !/[\r\n,，;；]/.test(text)) return
        e.preventDefault()
        add(
          field.value.slice(0, field.selectionStart) +
            text.replace(/[\r\n;；]/g, ',') +
            field.value.slice(field.selectionEnd),
        )
      }
      function add(text) {
        const items = split(p.value + ',' + text)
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
