import { chromium } from 'playwright'
import assert from 'node:assert/strict'

const base = new URL(process.env.FOLDLIGHT_URL || '../preview/foldlight-ui.html', import.meta.url)
base.hash = ''
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const page = await browser.newPage({
    offline: base.protocol === 'file:',
    reducedMotion: 'reduce',
  })
  page.setDefaultTimeout(6000)
  page.setDefaultNavigationTimeout(65000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  const press = (key) => page.keyboard.press(key)
  const at = (hash) => page.waitForURL((u) => u.hash === hash)
  const focused = async (locator) => {
    await locator.and(page.locator(':focus')).waitFor()
    assert(
      await locator.evaluate((el) => document.activeElement === el),
      'Expected focus on ' + locator,
    )
  }
  const enter = async (locator) => {
    await locator.focus()
    await focused(locator)
    await press('Enter')
  }
  async function tabTo(locator) {
    // The skip link and route changes put focus on main. Reach the live
    // preview in document order, including the detail controls above it.
    for (let i = 0; i < 32; i++) {
      await press('Tab')
      if (await locator.evaluate((el) => document.activeElement === el)) return
    }
    assert.fail('Preview control not reachable by Tab: ' + locator)
  }
  const main = page.locator('#display')
  const header = page.locator('.ia-top')
  const menu = (name) => header.getByRole('link', { name, exact: true })
  const failures = []
  async function scan(label) {
    const issues = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
        })
      ).violations.map((v) => [v.id, v.nodes.length, v.nodes[0].target, v.nodes[0].failureSummary]),
    )
    console.log(label, issues)
    failures.push(...issues)
  }
  async function preview(id, label = id) {
    const route = id === 'Select' ? 'controls' : id
    const sample = main.locator(
      '.gl-detail[data-entry="' +
        id +
        '"] .gl-preview .starter[data-preview-route="' +
        route +
        '"]',
    )
    await sample.waitFor()
    assert.equal(
      await sample
        .locator('button')
        .first()
        .evaluate((el) => getComputedStyle(el).transitionDuration),
      '0s',
      label + ' reduced motion',
    )
    await scan(label)
  }

  await page.goto(base.href + '#dashboard')
  await at('#studio/page-dashboard')
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
  await press('Tab')
  await focused(page.getByRole('link', { name: '跳到主要内容' }))
  await press('Enter')
  await focused(main)
  await at('#studio/page-dashboard')
  await preview('dashboard')
  for (const id of ['builder', 'workspace']) {
    await enter(main.getByRole('link', { name: '返回页面模板' }))
    await at('#studio?cat=pages')
    await enter(main.locator('article a[href^="#studio/page-' + id + '?"]'))
    await at('#studio/page-' + id + '?cat=pages')
    await focused(main)
    await preview(id)
  }

  await enter(menu('组件'))
  await at('#components')
  await main.locator('article a[href="#components/Select"]').waitFor()
  await focused(main)
  await scan('components')
  await enter(menu('表单'))
  await at('#components?cat=form')
  const card = main.locator('article a[href="#components/Select?cat=form"]')
  await enter(card)
  await at('#components/Select?cat=form')
  await focused(main)
  await preview('Select')
  const select = main.locator('.gl-preview').getByRole('combobox', { name: '区域', exact: true })
  await tabTo(select)
  await press('Enter')
  const options = page.getByRole('listbox', { name: '区域', exact: true })
  await options.waitFor()
  assert.equal(await select.getAttribute('aria-expanded'), 'true')
  await preview('Select', 'opened')
  await press('Escape')
  await options.waitFor({ state: 'hidden' })
  await focused(select)
  assert.equal(await select.getAttribute('aria-expanded'), 'false')
  await page.goBack()
  await at('#components?cat=form')
  await focused(card)

  const search = header.getByRole('button', { name: '全站搜索' })
  await enter(search)
  const finder = page.getByRole('dialog', { name: '全站搜索' })
  const field = finder.getByRole('combobox')
  await focused(field)
  await scan('finder')
  await press('Escape')
  await finder.waitFor({ state: 'hidden' })
  await focused(search)
  await enter(menu('场景'))
  await at('#scenes')
  await main.locator('article a[href="#scenes/digest"]').waitFor()
  await scan('scenes')
  await enter(menu('Studio'))
  await at('#studio')
  await main.locator('article a[href^="#studio/project-prism"]').waitFor()
  await scan('projects')
  await enter(menu('当前画布'))
  await at('#studio/canvas')
  await page.locator('.fs-frame').waitFor()
  await scan('canvas')
  assert.deepEqual(errors, [])
  assert.deepEqual(failures, [])
} finally {
  await browser.close()
}
