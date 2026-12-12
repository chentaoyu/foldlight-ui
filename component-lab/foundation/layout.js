import { playPart } from '../motion.js'
import {
  T,
  C,
  B,
  def,
  n,
  box,
  row,
  col,
  g,
  btn,
  ib,
  number,
  parts,
  options,
  value,
  disabled,
  axis,
  space,
  keys,
} from './kit.js'
import { library } from '../icons.js'
const tile = (text) => box('fl-block', text)
const items = options('设计,开发,测试')
const gap = space
export const layout = {
  ButtonGroup: def(
    { items: options('日,周,月'), active: value('周'), axis, disabled },
    {
      横排按钮组: {},
      纵排按钮组: { axis: 'column', items: '顶部对齐,垂直居中,底部对齐', active: '顶部对齐' },
    },
    ({ p, set }) => {
      const group = n(
        'div',
        {
          class: 'fl-group',
          role: 'group',
          'aria-label': '按钮组',
          style: { flexDirection: p.axis },
        },
        parts(p.items).map((v) =>
          btn(v, () => set('active', v), { 'aria-pressed': p.active === v, disabled: p.disabled }),
        ),
      )
      return keys(group, 'button')
    },
  ),
  Icon: def(
    {
      icon: C(
        '图标',
        'ui-icon',
        Object.fromEntries(library.map((i) => [i.name, i.label + ' · ' + i.name])),
        '从图标库中按中英文名称查找。',
      ),
      size: C('像素尺寸', '32', ['16', '24', '32', '48']),
      duo: B('双色'),
      label: T('可读名称', '折光', '留空表示装饰图标，不向读屏器播报。'),
    },
    {
      双色图标: {},
      单色图标: { icon: 'ui-grid', duo: false, label: '网格' },
      装饰图标: { icon: 'leaf', label: '', size: '24' },
    },
    ({ p }) => {
      const art = g(p.icon, { size: +p.size, accent: p.duo ? '#08967d' : 'currentColor' })
      art.classList.add('fl-symbol')
      if (p.label) {
        art.removeAttribute('aria-hidden')
        art.setAttribute('role', 'img')
        art.setAttribute('aria-label', p.label)
      }
      return art
    },
  ),
  Link: def(
    {
      label: T('文字', '查看按钮'),
      to: C('目标组件', 'b', { b: '按钮', i: '输入框', icons: '图标库', t: '表格' }),
      underline: B('下划线'),
    },
    { 下划线链接: {}, 文字链接: { label: '浏览图标', to: 'icons', underline: false } },
    ({ p }) =>
      n(
        'a',
        {
          class: 'fl-link',
          href: '#/' + p.to,
          target: '_blank',
          title: '在新标签页打开',
          rel: 'noopener',
          style: { textDecoration: p.underline ? 'underline' : 'none' },
        },
        p.label || '打开',
        g('external-link'),
      ),
  ),
  Typography: def(
    {
      text: T('内容', '细节决定体验'),
      kind: C('层级', 'heading', { heading: '标题', body: '正文', muted: '说明' }),
      ellipsis: B('单行截断', false),
    },
    {
      标题: {},
      正文: { kind: 'body', text: '用统一的留白和字重建立阅读层次。' },
      截断说明: {
        kind: 'muted',
        text: '说明文字过长时可以展开，阅读原始内容后再收起。',
        ellipsis: true,
      },
    },
    ({ p, extra, refresh }) => {
      const node = n(
        p.kind === 'heading' ? 'h3' : 'p',
        { class: 'fl-type ' + p.kind + (p.ellipsis && !extra.full ? ' clip' : ''), title: p.text },
        p.text,
      )
      return col(
        node,
        p.ellipsis &&
          btn(
            extra.full ? '收起' : '展开全文',
            () => {
              extra.full = !extra.full
              refresh()
            },
            { 'aria-expanded': !!extra.full },
          ),
      )
    },
  ),
  Container: def(
    {
      width: C('最大宽度', '240', ['140', '200', '240', '360']),
      gap,
      align: C('对齐', 'center', { start: '起始', center: '居中', end: '末端' }),
      label: T('内容', '主内容区'),
    },
    { 居中容器: {}, 左对齐容器: { width: '140', align: 'start' } },
    ({ p }) =>
      n(
        'div',
        {
          class: 'fl-box',
          style: {
            width: '100%',
            maxWidth: p.width + 'px',
            padding: p.gap + 'px',
            alignSelf: p.align,
          },
        },
        tile(p.label),
      ),
  ),
  AppShell: def(
    {
      layout: C('布局', 'both', { both: '顶栏与侧栏', top: '仅顶栏', side: '仅侧栏' }),
      collapsed: B('折叠侧栏', false),
      title: T('标题', '工作空间'),
    },
    { 组合框架: {}, 顶部框架: { layout: 'top' }, 侧栏框架: { layout: 'side' } },
    ({ p, set }) =>
      box(
        'fl-shell',
        p.layout !== 'side' && box('fl-bar', g('ui-app-shell'), p.title),
        box(
          'fl-flex',
          p.layout !== 'top' &&
            box(
              'fl-side',
              ib(
                'panel-left',
                p.collapsed ? '展开' : '折叠',
                () => set('collapsed', !p.collapsed),
                { 'aria-expanded': !p.collapsed },
              ),
              !p.collapsed && '目录',
            ),
          tile('内容区'),
        ),
      ),
  ),
  Stack: def(
    {
      items,
      axis,
      gap,
      align: C('排列', 'center', { start: '起始', center: '居中', end: '末端' }),
    },
    { 横向排列: {}, 纵向排列: { axis: 'column', align: 'start' } },
    ({ p }) =>
      n(
        'div',
        {
          class: 'fl-flex',
          style: {
            flexDirection: p.axis,
            gap: p.gap + 'px',
            justifyContent: p.align,
            alignItems: p.align,
            flexWrap: 'wrap',
          },
        },
        parts(p.items).map(tile),
      ),
  ),
  Grid: def(
    {
      items: options('01,02,03,04,05,06'),
      gap,
      min: C('最小列宽', '72', ['50', '72', '100', '140']),
    },
    { 自适应栅格: {}, 宽列栅格: { min: '100', gap: '8' } },
    ({ p }) =>
      n(
        'div',
        {
          style: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,' + p.min + 'px),1fr))',
            gap: p.gap + 'px',
            width: '100%',
          },
        },
        parts(p.items).map(tile),
      ),
  ),
  Divider: def(
    { axis, decorative: B('仅作装饰', false), dashed: B('虚线', false) },
    { 水平分割: {}, 垂直分割: { axis: 'column', dashed: true } },
    ({ p }) =>
      n(
        'div',
        {
          class: 'fl-flex',
          style: {
            flexDirection: p.axis === 'row' ? 'column' : 'row',
            alignItems: 'center',
            gap: '12px',
          },
        },
        '上一个',
        n('div', {
          class: 'fl-line ' + p.axis,
          role: p.decorative ? 'presentation' : 'separator',
          'aria-orientation': p.decorative ? null : p.axis === 'row' ? 'horizontal' : 'vertical',
          style: { borderStyle: p.dashed ? 'dashed' : 'solid' },
        }),
        '下一个',
      ),
  ),
  SplitPane: def(
    {
      ratio: T('左侧占比', '40', '百分比，限制在最小占比与其补数之间。'),
      min: C('最小占比', '20', ['15', '20', '30']),
      disabled,
    },
    { 左右拖动: {}, 等分锁定: { ratio: '50', disabled: true } },
    ({ p, update, fx }) => {
      const root = box('fl-split')
      const handle = n(
        'div',
        {
          class: 'fl-handle',
          role: 'separator',
          tabindex: p.disabled ? -1 : 0,
          'aria-label': '调整左右宽度',
          'aria-orientation': 'vertical',
          'aria-disabled': p.disabled,
          'aria-valuemin': p.min,
          'aria-valuemax': 100 - p.min,
        },
        g('grip-vertical'),
      )
      const left = tile(''),
        right = tile('')
      root.append(left, handle, right)
      function size(x) {
        const pos = Math.round(number(x, +p.min, 100 - p.min, 50))
        left.textContent = pos + '%'
        right.textContent = 100 - pos + '%'
        root.style.gridTemplateColumns = pos + 'fr 22px ' + (100 - pos) + 'fr'
        handle.setAttribute('aria-valuenow', pos)
        update('ratio', String(pos))
      }
      size(p.ratio)
      if (!p.disabled) {
        handle.onkeydown = (e) => {
          const next = {
            ArrowLeft: +p.ratio - 2,
            ArrowRight: +p.ratio + 2,
            Home: +p.min,
            End: 100 - p.min,
          }[e.key]
          if (next != null) {
            e.preventDefault()
            size(next)
          }
        }
        const settle = () => {
          playPart(handle.querySelector('svg'), fx, 'mark')
          playPart(left, fx, 'value')
          playPart(right, fx, 'value', 1)
        }
        handle.onlostpointercapture = settle
        handle.onkeyup = settle
        handle.onpointerdown = (e) => handle.setPointerCapture(e.pointerId)
        handle.onpointermove = (e) => {
          if (handle.hasPointerCapture(e.pointerId)) {
            const r = root.getBoundingClientRect()
            size(((e.clientX - r.left - 11) / (r.width - 22)) * 100)
          }
        }
      }
      return root
    },
  ),
  ScrollArea: def(
    {
      axis: C('滚动方向', 'column', { column: '纵向', row: '横向' }),
      count: C('项目数', '8', ['6', '8', '12']),
      active: value('1'),
    },
    { 纵向滚动: {}, 横向滚动: { axis: 'row' } },
    ({ p, update }) => {
      const sc = n('div', {
        class: 'fl-scroll ' + p.axis,
        tabindex: 0,
        role: 'region',
        'aria-label': '可滚动列表',
      })
      for (let i = 1; i <= +p.count; i++) {
        const button = btn(
          '条目 ' + i,
          () => {
            update('active', String(i))
            for (const b of sc.children) b.setAttribute('aria-pressed', b === button)
          },
          { 'aria-pressed': +p.active === i },
        )
        sc.append(button)
      }
      return keys(sc, 'button', false)
    },
  ),
}
