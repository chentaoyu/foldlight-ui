// Independent snapshot of Foldlight-routes.csv and the 3.0.2 category assignments.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { catalog } from '../dist/catalog.js'
import * as motion from '../dist/animation.js'
import * as effects from '../dist/effects.js'
import * as particles from '../dist/particles.js'

export const roots = { components: '组件', scenes: '场景', studio: 'Studio' }
export const menus = {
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

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const rows = read('./fixtures/ia-routes.tsv')
  .trim()
  .split(/\r?\n/)
  .slice(1)
  .map((line) => {
    const [title, hash, legacy, cat] = line.split('\t')
    const [root, id] = hash.slice(1).split('/')
    return { title, hash, legacy, cat, root, id }
  })
export const recipes = rows.filter((r) => r.cat === 'recipe')
export const details = rows.filter((r) => r.cat !== 'recipe')
export const routes = new Map(details.map((r) => [r.hash, r]))

export function checkFixture() {
  assert.equal(details.length, 302)
  assert.equal(routes.size, 302)
  assert.equal(recipes.length, 16)
  assert.equal(new Set(recipes.map((r) => r.hash)).size, 16)
  for (const { title, hash, legacy, cat, root, id } of rows) {
    assert.match(hash, /^#(components|scenes|studio)\/[\w.-]+$/)
    assert(title && legacy && routes.has(hash), hash)
    if (cat === 'recipe') {
      assert.equal(root, 'scenes')
      assert.match(legacy, /^#gallery\/components\/\w+$/)
    } else {
      assert(menus[root][cat], hash)
      if (root === 'scenes') {
        assert.equal(catalog.cases[title]?.project, menus.scenes[cat], hash)
        assert.equal(legacy, '#scenes/guide')
      } else if (root === 'components') assert.equal(legacy, '#gallery/all/' + id)
      else if (cat === 'pages') assert.equal(legacy, '#gallery/templates/' + id.slice(5))
      else assert.equal(legacy, '#scenes/' + id.slice(8))
    }
  }
  const same = (a, b) => assert.deepEqual(a.sort(), b.sort())
  const hashes = (root) => details.filter((r) => r.root === root).map((r) => r.hash)
  const components = JSON.parse(read('../dist/components.json'))
  assert.equal(components.length, 78)
  const expected = components.map((id) => '#components/' + id)
  for (const [cat, group, size] of [
    ['motion', motion, 52],
    ['effects', effects, 45],
    ['particles', particles, 14],
  ]) {
    const ids = Object.values(group).map((item) => '#components/' + item.motionId)
    assert.equal(ids.length, size)
    same(
      details.filter((r) => r.cat === cat).map((r) => r.hash),
      ids,
    )
    expected.push(...ids)
  }
  same(hashes('components'), expected)
  same(
    details.filter((r) => r.root === 'scenes').map((r) => r.title),
    Object.keys(catalog.cases),
  )
  for (const cat of Object.keys(menus.scenes))
    assert.equal(details.filter((r) => r.root === 'scenes' && r.cat === cat).length, 4, cat)
  const projects = JSON.parse(read('../projects/catalog.json'))
  const pages = Object.entries(JSON.parse(read('../starters/templates.json')))
  assert.equal(projects.length, 6)
  assert.equal(pages.length, 59)
  const studio = [
    ...projects.map((p) => ['#studio/project-' + p.id, p.name]),
    ...pages.map(([id, [title]]) => ['#studio/page-' + id, title]),
  ]
  same(
    details.filter((r) => r.root === 'studio').map((r) => [r.hash, r.title]),
    studio,
  )
  same(
    recipes.map((r) => r.legacy.split('/').at(-1) + '.tsx'),
    readdirSync(new URL('../site/recipes', import.meta.url)).filter((name) =>
      name.endsWith('.tsx'),
    ),
  )
}
