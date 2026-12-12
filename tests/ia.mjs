// Run with node --test tests/ia.mjs. Use --test-name-pattern to isolate a group.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import { checkFixture, details, menus, recipes, roots } from './ia-catalog.mjs'
import {
  at,
  banner,
  base,
  button,
  canvas,
  check,
  current,
  detail,
  fits,
  link,
  navigate,
  routeLink,
} from './ia-browser.mjs'

test('fixture · 302 + 16', checkFixture)
test('AgentStart · 1360 / 390 / 320', async () => {
  await import('./agent-start.mjs')
})

// Compare actual list links with the independent inventory, including duplicates.
async function list(p, root, cat) {
  const expected = details
    .filter((r) => r.root === root && (!cat || cat === r.cat))
    .map((r) => r.hash)
  const main = p.locator('main').first()
  await routeLink(main, expected[0]).first().waitFor()
  await current(p, root, cat)
  const links = await main
    .locator('a[href^="#' + root + '/"]:visible')
    .evaluateAll((els) => els.map((a) => a.hash.split('?')[0]))
  assert.deepEqual(links.sort(), expected.sort())
}

async function documentJSON(p) {
  await button(banner(p), '导出项目').click()
  const download = p.waitForEvent('download')
  await button(p, '画布 JSON').click()
  return JSON.parse(readFileSync(await (await download).path(), 'utf8'))
}

check(
  'canvas · apply once, preserve draft, undo, reload and history',
  async (p) => {
    await canvas(p)
    let before = await documentJSON(p)
    for (const [hash, kind] of [
      ['#studio/page-dashboard', 'template:dashboard'],
      ['#studio/project-prism', 'project:prism'],
    ]) {
      await navigate(p, hash)
      await detail(p, hash)
      await p
        .getByRole('button', {
          name: /^(添加到 Studio|在 Studio 新建页面|复制到 Studio|应用到画布|应用模板)/,
        })
        .first()
        .click()
      await canvas(p)
      await p.locator('[data-kind="' + kind + '"]').waitFor()
      const after = await documentJSON(p)
      assert.deepEqual(after.pages.slice(0, -1), before.pages)
      assert.equal(after.pages.at(-1).children[0].kind, kind)
      await button(banner(p), '撤销').click()
      assert.deepEqual(await documentJSON(p), before)
      await button(banner(p), '重做').click()
      assert.deepEqual(await documentJSON(p), after)
      await p.goBack()
      await detail(p, hash)
      await p.goForward()
      await canvas(p)
      assert.deepEqual(await documentJSON(p), after)
      await p.reload()
      await canvas(p)
      assert.deepEqual(await documentJSON(p), after)
      before = after
    }
  },
  1360,
  '#studio/canvas',
)

check('pair · legacy link, consent and cleanup', async (p) => {
  // Simulate the CLI's loopback origin for a standalone HTML file. Never allow a connection.
  const token = randomBytes(32).toString('hex')
  let leaked = false,
    attempted = false
  p.on('console', (m) => {
    if (m.text().includes(token)) leaked = true
  })
  p.on('request', (r) => {
    if (r.url().split('#')[0].includes(token)) leaked = true
  })
  await p.routeWebSocket('**/canvas', (ws) => {
    attempted = true
    ws.close()
  })
  let url = base
  if (base.protocol === 'file:') {
    url = new URL('http://127.0.0.1:19873/')
    await p.route(url.href, (r) =>
      r.fulfill({ contentType: 'text/html', body: readFileSync(base) }),
    )
  }
  await p.goto(url.href + '#studio?pair=' + token)
  await p.waitForFunction(() => location.hash === '#studio/canvas')
  await canvas(p)
  const consent = button(p, '允许连接')
  if (url.protocol === 'http:' && url.hostname === '127.0.0.1') await consent.waitFor()
  else assert.equal(await consent.count(), 0)
  assert.equal(
    await p.evaluate(
      (value) =>
        [
          location.href,
          JSON.stringify(history.state),
          JSON.stringify(localStorage),
          JSON.stringify(sessionStorage),
          ...Array.from(document.links, (a) => a.href),
          ...(window.navigation?.entries() ?? []).map((e) => e.url),
        ].some((s) => s?.includes(value)),
      token,
    ),
    false,
    '配对值残留',
  )
  await p.reload()
  await canvas(p)
  await button(p, 'Agent').click()
  assert.equal(await consent.count(), 0)
  assert(!leaked && !attempted, '授权前发生连接或泄露')
})

check('favorites · migrate by resource ID', async (p) => {
  await p.evaluate(() => localStorage.setItem('foldlight.saved.v1', JSON.stringify(['Select'])))
  await p.reload()
  await navigate(p, '#components/Select')
  await detail(p, '#components/Select')
  await p.getByRole('button', { name: /取消收藏.*下拉选择/ }).waitFor()
})

check('appearance · dark theme across sections', async (p) => {
  await navigate(p, '#components/Select')
  await detail(p, '#components/Select')
  await banner(p)
    .getByRole('button', { name: /深色|暗色/ })
    .click()
  await p.locator('[data-mode="dark"]').first().waitFor()
  await navigate(p, '#scenes/booking')
  await detail(p, '#scenes/booking')
  await p.locator('[data-mode="dark"]').first().waitFor()
  await banner(p)
    .getByRole('button', { name: /浅色|亮色/ })
    .click()
  await p.locator('[data-mode="light"]').first().waitFor()
})

check('missing · recover within section', async (p) => {
  for (const root of Object.keys(roots)) {
    await navigate(p, '#' + root + '/missing-ia-item')
    const main = p.locator('main').first()
    await main
      .getByText(/未找到|找不到|没有对应|不存在|无效|404/)
      .first()
      .waitFor()
    await routeLink(main, '#' + root)
      .first()
      .click()
    await list(p, root, root === 'studio' ? 'projects' : undefined)
  }
})

check('catalog · all categories', async (p) => {
  for (const root of Object.keys(roots)) {
    if (root !== 'studio') {
      await navigate(p, '#' + root)
      await list(p, root)
    }
    for (const cat of Object.keys(menus[root])) {
      if (cat === 'canvas') continue
      await navigate(p, '#' + root + '?cat=' + cat)
      await list(p, root, cat)
    }
  }
})

for (const root of Object.keys(roots)) {
  const rows = details.filter((r) => r.root === root)
  check('details · ' + root + ' ' + rows.length, async (p) => {
    for (const { hash, title } of rows) {
      await navigate(p, hash)
      await detail(p, hash)
      await at(p, hash)
      await p.waitForFunction((expected) => document.title.includes(expected), title)
    }
  })
}

const finder = (p) => p.getByRole('dialog')
async function search(p, query, hash) {
  await banner(p).getByRole('button', { name: /搜索/ }).click()
  const dialog = finder(p)
  const input = dialog.locator('input')
  await input.fill(query)
  const result = routeLink(dialog, hash)
  await result.waitFor()
  assert(
    (await result.innerText()).includes(roots[hash.slice(1).split('/')[0]]),
    '搜索结果缺少栏目',
  )
  return result
}

check('recipes · 16 redirects and embedded examples', async (p) => {
  for (const { legacy, hash, title } of recipes) {
    await navigate(p, legacy)
    await at(p, hash)
    await detail(p, hash)
    await p.getByText(title, { exact: true }).first().waitFor()
    if (legacy.endsWith('/Regions')) {
      const region = p.getByRole('combobox', { name: '区域' })
      await region.click()
      await p.getByRole('option', { name: '华南' }).click()
      await p.getByRole('combobox', { name: '城市' }).click()
      await p.getByRole('option', { name: '深圳' }).click()
      await p
        .getByText(/组合.*代码|代码.*组合/)
        .first()
        .click()
      await p.locator('pre').filter({ hasText: '杭州' }).first().waitFor()
    }
  }
})

check('recipes · search all 16 by display name', async (p) => {
  for (const { title, hash } of recipes) {
    await (await search(p, title, hash)).click()
    await finder(p).waitFor({ state: 'hidden' })
    await detail(p, hash)
  }
})

check('aliases · CSV component and template entries', async (p) => {
  for (const { legacy, hash } of details) {
    if (!legacy.startsWith('#gallery/')) continue
    await navigate(p, legacy)
    await at(p, hash)
    await detail(p, hash)
  }
})

check('legacy · redirects and history', async (p) => {
  const aliases = [
    ['#gallery', '#components'],
    ['#gallery/all', '#components'],
    ['#controls/Select', '#components/Select'],
    ['#gallery/form/Select', '#components/Select'],
    ['#gallery/components/P02', '#components/P02'],
    ['#gallery/lab/sphere/live', '#components/sphere?view=live'],
    ['#gallery/form/Select/api', '#components/Select?view=api'],
    ['#gallery/all/Button/code', '#components/Button?view=code'],
    ['#scenes/guide', '#scenes'],
    ['#scenes/coverage', '#studio?cat=projects&panel=coverage'],
    ...details.filter((r) => r.cat === 'projects').map((r) => [r.legacy, r.hash]),
    ['#dashboard', '#studio/page-dashboard'],
    ['#gallery/templates/dashboard', '#studio/page-dashboard'],
    ['#preview/builder', '#studio/page-builder'],
    ['#builder', '#studio/canvas'],
  ]
  // Each old hash must replace itself. A single Back must return to the sentinel.
  for (const [legacy, target] of aliases) {
    await navigate(p, '#scenes/bookkeeping')
    await detail(p, '#scenes/bookkeeping')
    await navigate(p, legacy)
    await at(p, target)
    if (target === '#studio/canvas') await canvas(p)
    else if (target.includes('panel=coverage')) {
      await p
        .getByText(/组件覆盖|覆盖矩阵/)
        .first()
        .waitFor()
      await routeLink(p, '#components/Button').first().waitFor()
    } else if (target.includes('/')) {
      await detail(p, target.split('?')[0])
      if (target.endsWith('=live')) await p.getByLabel('搜索实体').waitFor()
      if (target.endsWith('=code'))
        await p.locator('pre').filter({ hasText: 'Button' }).first().waitFor()
      if (target.endsWith('=api'))
        await p.locator('table').filter({ hasText: 'multiple' }).first().waitFor()
    } else await list(p, target.slice(1))
    await p.goBack()
    await at(p, '#scenes/bookkeeping')
    await detail(p, '#scenes/bookkeeping')
    await p
      .waitForFunction(() => document.title.includes('记账工具'))
      .catch(async (error) => {
        throw new Error(legacy + ' 后退后文档标题未恢复，实际为 ' + (await p.title()), {
          cause: error,
        })
      })
  }
})

check(
  'panels · history and reload',
  async (p) => {
    const path = '#components/Select'
    await detail(p, path)
    await button(p, '代码').click()
    await at(p, path + '?view=code')
    await p.locator('pre').filter({ hasText: 'Select' }).first().waitFor()
    await p.getByRole('button', { name: /API/ }).click()
    await at(p, path + '?view=api')
    await p.reload()
    await p.locator('table').filter({ hasText: 'multiple' }).first().waitFor()
    await p.goBack()
    await at(p, path + '?view=code')
    await p.locator('pre').filter({ hasText: 'Select' }).first().waitFor()
    await button(p, '预览').click()
    await at(p, path)
    await p.getByRole('combobox').first().waitFor()
    await p.locator('main').first().getByRole('link', { name: '组件', exact: true }).first().click()
    await list(p, 'components')
  },
  1360,
  '#components/Select',
)

function menu(p) {
  return banner(p).locator('nav')
}

async function verifyMenu(p, root) {
  const expected = Object.entries(roots).map(([key, title]) => [title, '#' + key])
  if (root) {
    if (root !== 'studio') expected.push(['全部', '#' + root])
    for (const [cat, label] of Object.entries(menus[root]))
      expected.push([label, cat === 'canvas' ? '#studio/canvas' : '#' + root + '?cat=' + cat])
  }
  const actual = await menu(p)
    .locator('a')
    .evaluateAll((els) => els.map((a) => [a.textContent.trim(), a.hash]))
  assert.deepEqual(actual.sort(), expected.sort())
  assert.equal(await menu(p).locator('ul ul ul').count(), 0)
}

async function trail(p, root, title) {
  const crumbs = p
    .locator('a[href="#home"]')
    .filter({ hasText: '首页' })
    .locator('..')
    .filter({ has: link(p, roots[root]) })
  const labels = await crumbs
    .first()
    .evaluate((el) => [...el.children].map((child) => child.textContent.trim()).filter(Boolean))
  assert.deepEqual(labels, ['首页', roots[root], title])
}

async function navigation(p) {
  await verifyMenu(p)
  await fits(p)
  await link(menu(p), '组件').click()
  await list(p, 'components')
  await verifyMenu(p, 'components')
  await link(menu(p), '粒子').click()
  await at(p, '#components?cat=particles')
  await list(p, 'components', 'particles')
  await fits(p)
  await link(menu(p), '全部').click()
  await at(p, '#components')
  await list(p, 'components')
  await link(menu(p), '场景').click()
  await list(p, 'scenes')
  await verifyMenu(p, 'scenes')
  await link(menu(p), '企业工作台').click()
  await at(p, '#scenes?cat=work')
  await list(p, 'scenes', 'work')
  await routeLink(p, '#scenes/approval').click()
  await detail(p, '#scenes/approval')
  await trail(p, 'scenes', '审批流')
  await fits(p)
  await link(menu(p), 'Studio').click()
  await list(p, 'studio', 'projects')
  await verifyMenu(p, 'studio')
  await link(menu(p), '页面模板').click()
  await at(p, '#studio?cat=pages')
  await list(p, 'studio', 'pages')
  await link(menu(p), '当前画布').click()
  await canvas(p)
  await fits(p)
  await banner(p)
    .getByRole('link', { name: /返回.*Studio|Studio.*返回/ })
    .click()
  await list(p, 'studio', 'projects')
  await banner(p).locator('a[href="#home"]').click()
  await p.getByRole('region', { name: 'Agent 接入' }).waitFor()
  await verifyMenu(p)
}

async function filtering(p) {
  const input = p
    .locator('main')
    .first()
    .locator('input[placeholder*="搜索"],input[aria-label*="搜索"],input[type="search"]')
    .first()
  await input.fill('Button')
  await routeLink(p, '#components/Button').first().waitFor()
  await routeLink(p, '#components/Select').first().waitFor({ state: 'hidden' })
  await input.fill('')
  await list(p, 'components')
  await link(menu(p), '动画').click()
  await list(p, 'components', 'motion')
  await input.fill('A')
  const card = routeLink(p, '#components/A30').first()
  await card.waitFor()
  await card.evaluate((el) => el.scrollIntoView({ block: 'center' }))
  await card.focus()
  const y = await p.evaluate(() => scrollY)
  assert(y > 100, '需从非首屏进入详情')
  await p.keyboard.press('Enter')
  await detail(p, '#components/A30')
  await trail(p, 'components', '任务进度条')
  await fits(p)
  await p.goBack()
  await input.waitFor()
  await current(p, 'components', 'motion')
  assert.equal(new URLSearchParams(new URL(p.url()).hash.split('?')[1]).get('cat'), 'motion')
  assert.equal(await input.inputValue(), 'A')
  await p.waitForFunction((before) => Math.abs(scrollY - before) <= 4, y)
  await routeLink(p, '#components/A30').and(p.locator(':focus')).waitFor()
}

async function find(p) {
  await p.keyboard.press('Control+k')
  await finder(p).locator('input:focus').waitFor()
  await p.keyboard.press('Escape')
  await finder(p).waitFor({ state: 'hidden' })
  const dashboard = await search(p, '经营看板', '#studio/page-dashboard')
  const scene = routeLink(finder(p), '#scenes/dashboard')
  assert.match(await scene.innerText(), /场景/)
  assert.match(await dashboard.innerText(), /页面模板/)
  await fits(p)
  await dashboard.click()
  await detail(p, '#studio/page-dashboard')
  await trail(p, 'studio', '经营看板')
  await fits(p)
  await (await search(p, '棱镜研究', '#studio/project-prism')).click()
  await detail(p, '#studio/project-prism')
  await fits(p)
  await (await search(p, '下拉选择', '#components/Select')).click()
  await detail(p, '#components/Select')
  await fits(p)
}

for (const width of [1360, 390, 320]) {
  check('navigation · menu and breadcrumbs', navigation, width)
  check('filter · keyboard back, query and scroll', filtering, width, '#components')
  check('search · collision and ownership', find, width)
}
