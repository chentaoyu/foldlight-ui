import assert from 'node:assert/strict'
import { chromium, webkit, firefox } from 'playwright'

const engine = process.env.ENGINE || 'chromium'
const browser = await { chromium, webkit, firefox }[engine].launch(
  engine === 'chromium' ? { channel: 'chrome' } : {},
)
const base = new URL(process.env.FOLDLIGHT_URL || '../preview/foldlight-ui.html', import.meta.url)
base.hash = ''
try {
  for (const width of [1920, 1440, 1024, 901, 768, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: 'reduce',
      offline: base.protocol === 'file:',
    })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    page.setDefaultTimeout(6000)
    page.setDefaultNavigationTimeout(65000)
    const header = page.locator('.ia-top')
    const main = page.locator('#display')
    const nav = (name) => header.getByRole('link', { name, exact: true }).click()
    const button = (name) => page.getByRole('button', { name, exact: true })
    const at = (hash) => page.waitForURL((u) => u.hash === hash)
    const go = (hash) =>
      page.evaluate((h) => {
        location.hash = h
      }, hash)
    const card = (hash) => main.locator('article.ia-card a[href="' + hash + '"]')
    const scroll = () => page.evaluate(() => scrollY)
    const fits = async () =>
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        'page overflow ' + width + ' ' + new URL(page.url()).hash,
      )
    async function current(parent, child) {
      const selected = header.locator('nav>ul>li:has(>a[aria-current])')
      const sub = selected.locator('ul a[aria-current]')
      await sub.and(header.getByRole('link', { name: child, exact: true })).waitFor()
      assert.deepEqual(await header.locator('nav>ul>li>a').allTextContents(), [
        '组件',
        '场景',
        'Studio',
      ])
      assert.equal(await header.locator('nav ul ul').count(), 1)
      assert.deepEqual(await selected.locator('a[aria-current]').allTextContents(), [parent, child])
      const box = await sub.boundingBox()
      assert(box.x >= -1 && box.x + box.width <= width + 1, 'offscreen ' + child)
    }
    // The first heading belongs to the site, before embedded templates and coverage.
    async function measure(selector) {
      await main.locator(selector).first().waitFor()
      return main.evaluate((el) => {
        const heading = el.querySelector('h1')
        const row = heading.closest('.ia-head,.gl-intro').getBoundingClientRect()
        const title = heading.getBoundingClientRect()
        const main = el.getBoundingClientRect()
        const header = document.querySelector('.ia-top')
        const nav = header.querySelector('nav').getBoundingClientRect()
        return [
          row.x,
          row.width,
          row.y + scrollY,
          main.x,
          main.width,
          title.y + scrollY,
          title.height,
          header.getBoundingClientRect().height,
          nav.x,
          nav.width,
          document.documentElement.scrollWidth,
        ].map(Math.round)
      })
    }
    await page.goto(base.href + '#gallery/components')
    await at('#components')
    const baseline = await measure('.ia-grid')
    await current('组件', '全部')
    assert.ok(baseline.at(-1) <= width)
    assert.deepEqual(baseline.slice(0, 2), baseline.slice(3, 5))
    const available = await page.locator('.gallery.ia').evaluate((el) => el.clientWidth)
    assert.equal(baseline[4], Math.round(Math.min(1240, available * (width <= 730 ? 0.92 : 0.91))))
    async function same(selector, offset = 0) {
      const actual = await measure(selector)
      assert.deepEqual(actual, baseline, width + ' ' + selector + ' ' + new URL(page.url()).hash)
      if (offset === 0) assert.equal(await scroll(), 0, 'scroll origin ' + width + ' ' + selector)
      else
        assert(Math.abs((await scroll()) - offset) <= 1, 'scroll offset ' + width + ' ' + selector)
    }
    const tabs = main.locator(':scope > .gl-detail > .gl-tabs')
    const tabY = () => tabs.evaluate((el) => Math.round(el.getBoundingClientRect().top + scrollY))
    const panel = async (name, path, selector) => {
      await tabs.getByRole('button', { name, exact: true }).click()
      await at(path)
      await same(selector)
      assert.equal(
        await tabs.getByRole('button', { name, exact: true }).getAttribute('aria-pressed'),
        'true',
      )
      assert.equal(await tabY(), origin)
    }
    async function openCard(hash) {
      const anchor = card(hash)
      await anchor.evaluate((el) => el.scrollIntoView({ block: 'center' }))
      const offset = await scroll()
      await anchor.click()
      await at(hash)
      return offset
    }
    const offset = await openCard('#components/Select')
    await same('[data-entry="Select"] .gl-preview')
    await current('组件', '表单')
    const origin = await tabY()
    const preview = await main.locator('.gl-preview').boundingBox()
    assert.deepEqual([preview.x, preview.width].map(Math.round), baseline.slice(0, 2))
    await panel('属性 API', '#components/Select?view=api', '.gl-detail table')
    await panel('代码', '#components/Select?view=code', '.gl-detail > pre')
    await main.locator('.detail-nav .gl-back').click()
    await at('#components')
    await same('.ia-grid', offset)
    assert(await card('#components/Select').evaluate((el) => el === document.activeElement))
    const last = await openCard('#components/PermissionMatrix')
    await same('[data-entry="PermissionMatrix"] .gl-preview')
    await current('组件', '企业')
    assert.equal(await tabY(), origin)
    assert.equal(
      Math.round((await main.locator('.gl-preview').boundingBox()).y),
      Math.round(preview.y),
    )

    await nav('Studio')
    await at('#studio')
    await same('.ia-grid')
    await current('Studio', '项目模板')
    await openCard('#studio/project-harbor?cat=projects')
    await same('.project-live')
    await main.locator('.gl-intro .gl-back').click()
    await at('#studio?cat=projects')
    await main.locator('.ia-filters a[href$="panel=coverage"]').click()
    await at('#studio?cat=projects&panel=coverage')
    await same('.project-index')
    await page.getByLabel('查找组件').fill('PdfViewer')
    await main.locator('.project-index a[href="#studio/project-ledger"]').click()
    await at('#studio/project-ledger')
    await same('.project-live')
    await current('Studio', '项目模板')
    await main.locator('.gl-intro .gl-back').click()
    await at('#studio?cat=projects')
    await nav('场景')
    await at('#scenes')
    await same('article a[href^="#scenes/"]')
    await current('场景', '全部')
    await nav('阅读与研究')
    await at('#scenes?cat=read')
    await openCard('#scenes/digest?cat=read')
    await same('.case-brief')
    await current('场景', '阅读与研究')
    await main.locator('.case-brief summary').click()
    await main.locator('.case-brief dl').waitFor()
    await fits()
    await main.locator('.case-brief summary').click()
    await page.getByLabel('查找视觉参考').fill('V09')
    await page.getByText('石墨数据台', { exact: false }).first().waitFor()
    await fits()
    await button('切换深色').click()
    await nav('Studio')
    await at('#studio')
    await nav('当前画布')
    await at('#studio/canvas')
    await page.locator('.fs-editor').waitFor()
    await fits()
    await page.goBack()
    await at('#studio')
    await current('Studio', '项目模板')
    await page.goBack()
    await at('#scenes/digest?cat=read')
    await main.locator('.case-brief').waitFor()

    await go('#preview/builder')
    await at('#studio/page-builder')
    await same('.fl-builder')
    await current('Studio', '页面模板')
    assert.equal(await tabY(), origin)
    assert.equal(await main.locator('.starter').getAttribute('data-mode'), 'dark')
    await button('添加进度').click()
    const tiles = main.locator('.fl-page .fl-tile')
    assert.equal(await tiles.count(), 6)
    await panel('代码', '#studio/page-builder?view=code', '.gl-detail > pre')
    await panel('预览', '#studio/page-builder', '.fl-builder')
    assert.equal(await tiles.count(), 6)
    await button('撤销编辑').click()
    assert.equal(await tiles.count(), 5)
    await main.locator('.detail-nav .gl-back').click()
    await at('#studio?cat=pages')
    await same('.ia-grid')
    await openCard('#studio/page-dashboard?cat=pages')
    await same('.starter[data-preview-route=dashboard]')
    assert.equal(await tabY(), origin)
    assert.equal(await main.locator('.starter').getAttribute('data-mode'), 'dark')
    await nav('组件')
    await at('#components')
    await same('.ia-grid', last)
    assert.equal(await page.locator('.gallery').getAttribute('data-dark'), 'true')
    await nav('Foldlight UI 首页')
    await at('#home')
    await main.locator('.ag-start').waitFor()
    await fits()
    await main.locator('.ia-orb a').click()
    await at('#components/sphere?view=live')
    await same('.ml-demo')
    await current('组件', '粒子')
    await go('#gallery/components/P02')
    await at('#components/P02')
    await same('[data-entry="P02"] .gl-film')
    await current('组件', '粒子')
    await panel('代码', '#components/P02?view=code', '.gl-detail > pre')
    await page.reload()
    await at('#components/P02?view=code')
    await same('.gl-detail > pre')
    await current('组件', '粒子')
    await main.locator('.fl-path [href="#components"]').click()
    await at('#components')
    await same('.ia-grid')
    await page.goBack()
    await at('#components/P02?view=code')
    await same('.gl-detail > pre')
    await go('#not-a-template')
    await main.locator('.ia-none').waitFor()
    assert.equal(await main.locator('.starter').count(), 0)
    await main.locator('.ia-none [href="#home"]').click()
    await at('#home')
    await main.locator('.ia-hero').waitFor()
    await go('#components/missing')
    await main.locator('.ia-none [href="#components"]').click()
    await at('#components')
    await same('.ia-grid')
    assert.deepEqual(errors, [])
    console.log('PASS', engine, width, baseline.join(','))
    await page.close()
  }
} finally {
  await browser.close()
}
