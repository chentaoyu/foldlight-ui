import { playPart } from '../motion.js'
import { copyText } from '../controls.js'
import './nav-extra.css'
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
    {
      items: options('日,周,月'),
      active: value('周'),
      multiple: B('允许多选', false, '再次点击取消，多个选中值以逗号分隔。单选时只保留首项。'),
      axis,
      disabled,
    },
    {
      横排按钮组: {},
      纵排按钮组: { axis: 'column', items: '设计,开发,测试', multiple: true, active: '设计,开发' },
    },
    ({ p, set, update }) => {
      const names = [...new Set(parts(p.items))]
      const active = new Set(
        parts(p.active)
          .filter((v) => names.includes(v))
          .slice(0, p.multiple ? undefined : 1),
      )
      if (p.active !== [...active].join(',')) update('active', [...active].join(','))
      function toggle(v) {
        if (!p.multiple) return set('active', v)
        if (active.has(v)) active.delete(v)
        else active.add(v)
        set('active', [...active].join(','))
      }
      const group = n(
        'div',
        {
          class: 'fl-group',
          role: 'group',
          'aria-label': '按钮组',
          style: { flexDirection: p.axis },
        },
        names.map((v) =>
          btn(v, () => toggle(v), { 'aria-pressed': active.has(v), disabled: p.disabled }),
        ),
      )
      return keys(group, 'button', !p.multiple)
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
      rotate: C('旋转角度', '0', ['0', '90', '180', '270'], '按顺时针旋转，尺寸不变。'),
      mirror: B('水平镜像', false, '先水平翻转再旋转，可复用同一个方向图标。'),
      label: T('可读名称', '折光', '留空表示装饰图标，不向读屏器播报。'),
    },
    {
      双色图标: {},
      单色图标: { icon: 'ui-grid', duo: false, label: '网格' },
      装饰图标: { icon: 'arrow-right', rotate: '90', label: '', size: '24' },
    },
    ({ p }) => {
      const art = g(p.icon, { size: +p.size, accent: p.duo ? '#08967d' : 'currentColor' })
      art.classList.add('fl-symbol')
      art.style.transform = 'rotate(' + p.rotate + 'deg) scaleX(' + (p.mirror ? -1 : 1) + ')'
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
      copyable: B('复制地址', true, '复制包含当前站点和目标路由的完整链接。'),
    },
    {
      下划线链接: {},
      文字链接: { label: '浏览图标', to: 'icons', underline: false, copyable: false },
    },
    ({ p, tell }) => {
      const link = n(
        'a',
        {
          class: 'fl-link',
          href: p.href ?? '#/' + p.to,
          target: '_blank',
          title: '在新标签页打开',
          rel: 'noopener',
          style: { textDecoration: p.underline ? 'underline' : 'none' },
        },
        p.label || '打开',
        g('external-link'),
      )
      return row(link, p.copyable && ib('copy', '复制链接地址', () => copyText(link.href, tell)))
    },
  ),
  Typography: def(
    {
      text: T('内容', '细节决定体验'),
      kind: C('层级', 'heading', { heading: '标题', body: '正文', muted: '说明' }),
      ellipsis: B('单行截断', false),
      keyword: T('高亮词', '', '区分大小写，标记所有匹配的原文，空值关闭。'),
      copyable: B('复制全文', false, '即使处于截断状态，复制的也是完整原文。'),
    },
    {
      标题: {},
      正文: {
        kind: 'body',
        text: '用统一的留白和字重建立阅读层次。',
        keyword: '留白',
        copyable: true,
      },
      截断说明: {
        kind: 'muted',
        text: '说明文字过长时可以展开，阅读原始内容后再收起。',
        ellipsis: true,
      },
    },
    ({ p, extra, refresh, tell }) => {
      const node = n(
        p.kind === 'heading' ? 'h3' : 'p',
        { class: 'fl-type ' + p.kind + (p.ellipsis && !extra.full ? ' clip' : ''), title: p.text },
        p.keyword
          ? p.text
              .split(p.keyword)
              .flatMap((part, i) => (i ? [n('mark', {}, p.keyword), part] : [part]))
          : p.text,
      )
      return col(
        node,
        row(
          p.copyable && btn('复制全文', () => copyText(p.text, tell)),
          p.ellipsis &&
            btn(
              extra.full ? '收起' : '展开全文',
              () => {
                extra.full = !extra.full
                refresh()
              },
              { 'aria-expanded': !!extra.full },
            ),
        ),
      )
    },
  ),
  Container: def(
    {
      width: C('最大宽度', '240', ['140', '200', '240', '360']),
      fluid: B('流式宽度', false, '忽略最大宽度，始终铺满预览区域。'),
      gutter: B('水平内边距', true, '关闭后内容贴近容器左右边缘，保留上下间距。'),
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
            maxWidth: p.fluid ? '100%' : p.width + 'px',
            padding: p.gap + 'px ' + (p.gutter ? p.gap + 'px' : '0'),
            marginInlineStart: p.align === 'start' ? '0' : 'auto',
            marginInlineEnd: p.align === 'end' ? '0' : 'auto',
          },
        },
        tile(p.label),
      ),
  ),
  AppShell: def(
    {
      layout: C('布局', 'both', { both: '顶栏与侧栏', top: '仅顶栏', side: '仅侧栏' }),
      collapsed: B('折叠侧栏', false),
      side: C(
        '侧栏位置',
        'left',
        { left: '左侧', right: '右侧' },
        '在带侧栏的布局中改变目录位置，折叠状态保持。',
      ),
      title: T('标题', '工作空间'),
    },
    { 组合框架: {}, 顶部框架: { layout: 'top' }, 侧栏框架: { layout: 'side', side: 'right' } },
    ({ p, set }) =>
      box(
        'fl-shell',
        p.layout !== 'side' && box('fl-bar', g('ui-app-shell'), p.title),
        box(
          'fl-flex fl-side-' + p.side,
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
      reverse: B('逆序排列', false, '保留原始项目内容，按相反的次序展示。'),
      grow: B('均分剩余空间', false, '横排项目自动分配剩余宽度，纵排拉伸到同一宽度。'),
      align: C('排列', 'center', { start: '起始', center: '居中', end: '末端' }),
    },
    { 横向排列: {}, 纵向排列: { axis: 'column', align: 'start', grow: true } },
    ({ p }) =>
      n(
        'div',
        {
          class: 'fl-flex' + (p.grow ? ' fl-grow' : ''),
          style: {
            flexDirection: p.axis,
            gap: p.gap + 'px',
            justifyContent: p.align,
            alignItems: p.align,
            flexWrap: 'wrap',
          },
        },
        (p.reverse ? parts(p.items).reverse() : parts(p.items)).map(tile),
      ),
  ),
  Grid: def(
    {
      items: options('01,02,03,04,05,06'),
      gap,
      min: C('最小列宽', '72', ['50', '72', '100', '140']),
      span: C(
        '首项跨列',
        '1',
        { 1: '单列', all: '整行' },
        '整行从第一条网格线延伸到最后一条，列数随宽度变化。',
      ),
    },
    { 自适应栅格: {}, 宽列栅格: { min: '100', gap: '8', span: 'all' } },
    ({ p }) =>
      n(
        'div',
        {
          class: p.span === 'all' ? 'fl-grid-lead' : '',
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
    {
      axis,
      decorative: B('仅作装饰', false),
      dashed: B('虚线', false),
      label: T('分隔文字', '', '水平分割线可插入文字。仅作装饰时隐藏。'),
      position: C(
        '文字位置',
        'center',
        { start: '起始', center: '居中', end: '末端' },
        '控制两侧线条的相对长度。',
      ),
    },
    { 水平分割: { label: '下一步' }, 垂直分割: { axis: 'column', dashed: true } },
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
        p.label && !p.decorative && p.axis === 'row'
          ? n(
              'div',
              { class: 'fl-labeled-line', role: 'separator', 'aria-label': p.label },
              n('div', {
                class: 'fl-line row',
                style: {
                  flexGrow: p.position === 'start' ? 1 : 4,
                  borderStyle: p.dashed ? 'dashed' : 'solid',
                },
              }),
              n('span', {}, p.label),
              n('div', {
                class: 'fl-line row',
                style: {
                  flexGrow: p.position === 'end' ? 1 : 4,
                  borderStyle: p.dashed ? 'dashed' : 'solid',
                },
              }),
            )
          : n('div', {
              class: 'fl-line ' + p.axis,
              role: p.decorative ? 'presentation' : 'separator',
              'aria-orientation': p.decorative
                ? null
                : p.axis === 'row'
                  ? 'horizontal'
                  : 'vertical',
              style: { borderStyle: p.dashed ? 'dashed' : 'solid' },
            }),
        '下一个',
      ),
  ),
  SplitPane: def(
    {
      ratio: T('左侧占比', '40', '百分比，限制在最小占比与其补数之间。'),
      min: C('最小占比', '20', ['15', '20', '30']),
      snap: C(
        '中线吸附',
        '3',
        ['0', '3', '5', '10'],
        '拖动时在指定百分比内自动吸附至等分。0 关闭。双击或按回车可直接等分。',
      ),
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
        handle.title = '双击或按回车等分'
        handle.ondblclick = () => size(50)
        handle.onkeydown = (e) => {
          const next = {
            Enter: 50,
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
            const raw = ((e.clientX - r.left - 11) / (r.width - 22)) * 100
            size(Math.abs(raw - 50) <= +p.snap ? 50 : raw)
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
      shortcuts: B(
        '首尾定位',
        true,
        '点击首项或末项，在滚动区内定位、选中并聚焦，不影响页面位置。',
      ),
      active: value('1'),
    },
    { 纵向滚动: {}, 横向滚动: { axis: 'row' } },
    ({ p, update }) => {
      const active = String(Math.floor(number(p.active, 1, +p.count)))
      if (active !== p.active) update('active', active)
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
      const reveal = (index, select = false) => {
        const item = sc.children[index]
        if (!item || !sc.isConnected) return
        if (select) {
          item.click()
          item.focus({ preventScroll: true })
        }
        sc.scrollTo({
          top: item.offsetTop - (sc.clientHeight - item.offsetHeight) / 2,
          left: item.offsetLeft - (sc.clientWidth - item.offsetWidth) / 2,
          behavior: 'instant',
        })
      }
      requestAnimationFrame(() => reveal(+p.active - 1))
      return col(
        keys(sc, 'button', false),
        p.shortcuts &&
          row(
            btn('首项', () => reveal(0, true)),
            btn('末项', () => reveal(+p.count - 1, true)),
          ),
      )
    },
  ),
}
