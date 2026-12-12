import { sections, type Entry } from './entries'
import api from './props.json'
import projects from '../projects/catalog.json'
import templates from '../starters/templates.json'

export const primary = { components: '组件', scenes: '场景', studio: 'Studio' }
export type RootName = keyof typeof primary
export const roots = Object.keys(primary) as RootName[]
export const cats: Record<RootName, Record<string, string>> = {
  components: {
    base: '基础',
    form: '表单',
    feedback: '反馈',
    navigation: '导航',
    data: '数据',
    charts: '图表',
    enterprise: '企业',
    motion: '动画',
    effects: '特效',
    particles: '粒子',
  },
  scenes: {
    read: '阅读与研究',
    data: '数据与监控',
    work: '企业工作台',
    trade: '交易与预约',
    collab: '协作与规划',
    art: '创作与素材',
    ai: 'AI 与开发工具',
    life: '移动生活服务',
    learn: '学习与训练',
    media: '社区与媒体',
    biz: '品牌与转化',
    account: '表单与账户',
  },
  studio: { projects: '项目模板', pages: '页面模板', canvas: '当前画布' },
}

// Stable task IDs are independent of the iteration order of catalog.cases.
export const cases: { id: string; title: string; recipe?: string; live?: string }[] = [
  { id: 'docs', title: '文档知识库', recipe: 'Archive' },
  { id: 'news', title: '新闻订阅' },
  { id: 'research', title: '研究报告', recipe: 'Views', live: 'sphere' },
  { id: 'digest', title: '市场日报', recipe: 'Volume' },
  { id: 'dashboard', title: '经营看板', recipe: 'Overview' },
  { id: 'alerts', title: '监控告警', live: 'P02' },
  { id: 'reconciliation', title: '财务对账' },
  { id: 'experiment', title: '实验分析', recipe: 'Area' },
  { id: 'customers', title: '客户管理', recipe: 'Filter' },
  { id: 'tickets', title: '工单台', recipe: 'Saving' },
  { id: 'approval', title: '审批流', recipe: 'Actions', live: 'Dialog' },
  { id: 'inventory', title: '库存管理', recipe: 'Batch' },
  { id: 'shop', title: '商品选购' },
  { id: 'checkout', title: '结账支付', live: 'P09' },
  { id: 'booking', title: '服务预约', recipe: 'Regions' },
  { id: 'tickets-travel', title: '票务出行' },
  { id: 'tasks', title: '任务看板' },
  { id: 'calendar', title: '团队日历', recipe: 'Calendar' },
  { id: 'editing', title: '共享编辑' },
  { id: 'schedule', title: '资源排期' },
  { id: 'image', title: '图片编辑', recipe: 'Swatch' },
  { id: 'video', title: '视频时间线' },
  { id: 'assets', title: '素材库' },
  { id: 'portfolio', title: '作品集' },
  { id: 'chat', title: '对话助手' },
  { id: 'agents', title: '智能体任务' },
  { id: 'code', title: '代码编辑' },
  { id: 'qa', title: '检索问答' },
  { id: 'location', title: '位置服务' },
  { id: 'habits', title: '习惯打卡' },
  { id: 'bookkeeping', title: '记账工具' },
  { id: 'lists', title: '家庭清单' },
  { id: 'courses', title: '课程平台' },
  { id: 'tests', title: '测验练习' },
  { id: 'science', title: '科普演示' },
  { id: 'training', title: '技能训练' },
  { id: 'feed', title: '信息流' },
  { id: 'messages', title: '聊天消息' },
  { id: 'podcasts', title: '音频播客' },
  { id: 'streams', title: '直播活动' },
  { id: 'launch', title: '产品发布' },
  { id: 'pricing', title: '报价方案', recipe: 'Plan' },
  { id: 'registration', title: '活动报名' },
  { id: 'story', title: '互动叙事' },
  { id: 'onboarding', title: '注册引导', recipe: 'Checks' },
  { id: 'settings', title: '偏好设置', recipe: 'Flags' },
  { id: 'survey', title: '问卷调查' },
  { id: 'permissions', title: '权限管理', recipe: 'Invite' },
]
const recipeTargets = new Map(
  cases.flatMap((c) => (c.recipe ? [[c.recipe, '#scenes/' + c.id] as const] : [])),
)
export const liveExamples = ['sphere', 'P02', 'P09', 'P10', 'Dialog']
export const isMotion = (s: string) => ['lab', 'motion', 'particles', 'effects'].includes(s)
export const canvas = '#studio/canvas'
export const coverage = '#studio?cat=projects&panel=coverage'
export const lab = '#components?panel=lab'
export const favorites = '#components?panel=favorites'

export function url(root: RootName, cat = '', q = '', group = '', panel = '') {
  if (root === 'studio' && cat === 'canvas') return canvas
  const p = new URLSearchParams()
  if (cat) p.set('cat', cat)
  if (q) p.set('q', q)
  if (group) p.set('group', group)
  if (panel) p.set('panel', panel)
  return '#' + root + (p.size ? '?' + p : '')
}

// Original Entry IDs are unique across components, recipes and page templates.
export function link(section: string, id?: string) {
  if (id) {
    const scene = recipeTargets.get(id)
    if (scene) return scene
    return Object.hasOwn(templates, id) ? '#studio/page-' + id : '#components/' + id
  }
  if (section === 'templates') return url('studio', 'pages')
  if (section === 'favorites') return favorites
  if (section === 'lab') return lab
  return url('components', Object.hasOwn(cats.components, section) ? section : '')
}
export const routeFor = (item: Entry) => link(item.section, item.id)

export function sceneName(key: string) {
  return key === 'guide'
    ? '设计指南'
    : key === 'coverage'
      ? '组件覆盖'
      : (projects.find((p) => p.id === key)?.name ?? cases.find((c) => c.id === key)?.title)
}

export function supportsView(item: Entry, view: string) {
  return (
    view === 'code' ||
    (view === 'live' && liveExamples.includes(item.id)) ||
    (view === 'api' && (Object.hasOwn(api, item.id) || isMotion(item.kind)))
  )
}

// Normalize old addresses directly to terminal targets, never via redirect chains.
// Pairing is read once from location by Editor. It must never be in the returned URL.
export function resolve(hash: string, items: Entry[], names?: string[]): string | null {
  const [path, query] = hash.split(/\?(.*)/s)
  const p = new URLSearchParams(query)
  if (path === '#builder' || path === canvas || (path === '#studio' && p.has('pair'))) return canvas
  if (!path || path === '#home') return '#home'
  const [base, section, id, view, ...rest] = path.split('/')
  if (rest.length) return null
  let target = path
  if (base === '#gallery') {
    if (section === undefined) target = '#components'
    else if (!Object.hasOwn(sections, section)) return null
    else if (id === undefined) target = link(section)
    else {
      const item = items.find((e) => e.id === id)
      if (!item || (view !== undefined && !supportsView(item, view))) return null
      target = routeFor(item)
      if (view) p.set('view', view)
    }
  } else if (base === '#controls') {
    if (
      id !== undefined ||
      (section !== undefined &&
        !(
          names?.includes(section) ??
          items.some((e) => e.kind === 'components' && e.note !== '组合用法' && e.id === section)
        ))
    )
      return null
    target = section ? '#components/' + section : '#components'
  } else if (path === '#scenes/guide') target = '#scenes'
  else if (path === '#scenes/coverage') target = coverage
  else if (
    base === '#scenes' &&
    id === undefined &&
    projects.some((project) => project.id === section)
  )
    target = '#studio/project-' + section
  else if (path === '#preview/builder') target = '#studio/page-builder'
  else if (path.startsWith('#') && Object.hasOwn(templates, path.slice(1)))
    target = '#studio/page-' + path.slice(1)

  const [destination, defaults] = target.split('?')
  const [prefix, key, extra] = destination.split('/')
  const root = prefix.slice(1) as RootName
  if (!prefix.startsWith('#') || !Object.hasOwn(primary, root) || extra !== undefined || key === '')
    return null
  new URLSearchParams(defaults).forEach((v, k) => p.set(k, v))
  const cat = p.get('cat') || '',
    panel = p.get('panel') || '',
    tab = p.get('view') || ''
  if (cat && !Object.hasOwn(cats[root], cat)) return null
  if (cat === 'canvas') return key ? null : canvas
  if (panel === 'favorites' && key) return null
  if (
    panel &&
    !(root === 'studio' && panel === 'coverage' && (!cat || cat === 'projects')) &&
    !(root === 'components' && ['favorites', 'lab'].includes(panel) && !cat)
  )
    return null
  if (key) {
    const resource = root === 'studio' && key.startsWith('page-') ? key.slice(5) : key
    const recipe = root === 'scenes' ? cases.find((c) => c.id === key)?.recipe : undefined
    const item = items.find((e) => e.id === (recipe ?? resource) && routeFor(e) === destination)
    if (
      !item &&
      !(root === 'scenes' && cases.some((c) => c.id === key)) &&
      !(root === 'studio' && projects.some((project) => 'project-' + project.id === key))
    )
      return null
    if (tab && (!item || !supportsView(item, tab))) return null
  } else if (tab) return null
  const list = url(root, cat, p.get('q') || '', p.get('group') || '', panel)
  return key
    ? destination +
        list.slice(prefix.length) +
        (tab ? (list.includes('?') ? '&' : '?') + 'view=' + tab : '')
    : list
}
