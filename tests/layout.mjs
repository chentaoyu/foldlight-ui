import assert from 'node:assert/strict'
import { chromium, webkit, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { choose, rail } from './choose.mjs'

const engine = process.env.ENGINE || 'chromium'
const browser = await { chromium, webkit, firefox }[engine].launch(
  engine === 'chromium' ? { channel: 'chrome' } : {},
)
const url = process.env.FOLDLIGHT_URL || pathToFileURL('preview/foldlight-ui.html').href
try {
  for (const width of [1920, 1440, 1024, 901, 768, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: 'reduce',
    })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.setDefaultTimeout(6000)
    const nav = async (name) =>
      page.locator('.gl-header').getByRole('link', { name, exact: true }).click()
    const button = (name) => page.getByRole('button', { name, exact: true })
    await page.goto(url + '#gallery/components', { timeout: 65000 })
    const measure = async (selector) => {
      await page.locator(selector).first().waitFor()
      return page.evaluate(() => {
        const rect = (sel) => document.querySelector(sel).getBoundingClientRect()
        const { x, width, y } = rect('.gl-intro')
        const main = rect('.gl-main')
        return [
          x,
          width,
          y + scrollY,
          main.x,
          main.width,
          rect('.gl-intro h1').y + scrollY,
          rect('.gl-header').height,
          rect('.gl-header nav').x,
          rect('.gl-header nav').width,
          document.documentElement.scrollWidth,
        ].map(Math.round)
      })
    }
    const baseline = await measure('.gl-grid')
    const same = async (selector) => {
      const current = await measure(selector)
      assert.deepEqual(
        current,
        baseline,
        width + ' ' + selector + ' ' + JSON.stringify({ baseline, current }),
      )
      assert.equal(await page.evaluate(() => scrollY), 0)
    }
    assert.ok(baseline.at(-1) <= width)
    const tabY = () =>
      page
        .locator('.gl-tabs')
        .first()
        .evaluate((el) => Math.round(el.getBoundingClientRect().top + scrollY))
    const listY = await tabY()
    const select = page.locator('.gl-caption a[href$="/Select"]').first()
    await select.evaluate((el) => el.scrollIntoView({ block: 'center' }))
    const offset = await page.evaluate(() => scrollY)
    await select.click()
    await same('.gl-detail')
    assert.equal(await tabY(), listY)
    const preview = await page.locator('.gl-preview').boundingBox()
    assert.deepEqual([preview.x, preview.width].map(Math.round), baseline.slice(0, 2))
    await button('属性 API').click()
    await same('.gl-detail table')
    await button('代码').click()
    await same('.gl-detail pre')
    await page.locator('.gl-back').first().click()
    await page.locator('.gl-grid').waitFor()
    assert(Math.abs((await page.evaluate(() => scrollY)) - offset) <= 1, 'list offset ' + width)
    await page.locator('.gl-caption a[href$="/PermissionMatrix"]').first().click()
    await same('.gl-detail')
    assert.equal(await tabY(), listY)
    assert.equal(
      Math.round((await page.locator('.gl-preview').boundingBox()).y),
      Math.round(preview.y),
    )
    await nav('场景与视觉')
    await same('.project-grid')
    await page.locator('.project-grid a').first().click()
    await same('.project-live')
    await page.locator('.gl-intro a[href="#scenes"]').click()
    await page.locator('.gl-tabs a[href="#scenes/coverage"]').click()
    await same('.project-index')
    await page.getByLabel('查找组件').fill('PdfViewer')
    await page.locator('.project-index a[href="#scenes/ledger"]').click()
    await same('.project-live')
    await page.locator('.gl-intro a[href="#scenes"]').click()
    await page.locator('.gl-main a[href="#scenes/guide"]').click()
    await same('.case-brief')
    await choose(page.getByLabel('业务场景'), { label: '市场日报' })
    await page.locator('.case-brief summary').click()
    await page.locator('.case-brief dl').waitFor()
    await page.locator('.case-brief summary').click()
    await page.getByLabel('查找视觉参考').fill('V09')
    await page.getByText('石墨数据台', { exact: false }).first().waitFor()
    await button('切换深色').click()
    await nav('Studio')
    await page.locator('.fs-editor').waitFor()
    await page.goBack()
    await page.locator('.case-brief').waitFor()
    await page.evaluate(()=>{location.hash='#preview/builder'})
    await same('.fl-builder')
    assert.equal(await tabY(), listY)
    assert.equal(await page.locator('.starter').getAttribute('data-mode'), 'dark')
    await button('添加进度').click()
    const tiles = page.locator('.fl-page .fl-tile')
    assert.equal(await tiles.count(), 6)
    await button('源码').click()
    await page.locator('.code pre').waitFor()
    await button('预览').click()
    assert.equal(await tiles.count(), 6)
    await button('撤销编辑').click()
    assert.equal(await tiles.count(), 5)
    await rail(page)
    await page.locator('.layouts [title=dashboard]').click()
    await same('.starter')
    await nav('组件')
    await same('.gl-grid')
    assert.equal(await page.locator('.gallery').getAttribute('data-dark'), 'true')
    await page.locator('.gl-logo').click()
    await page.locator('.fl-welcome').waitFor()
    await page.locator('.fl-feature').click()
    await page.locator('.ml-demo').waitFor()
    const active=()=>page.locator('.gl-header nav [aria-current]').innerText()
    assert.equal(await active(),'动效')
    await page.evaluate(()=>{location.hash='#gallery/components/P02'})
    await page.waitForURL(url=>url.hash==='#gallery/particles/P02')
    assert.equal(await active(),'动效')
    await button('代码').click()
    await page.waitForURL(url=>url.hash==='#gallery/particles/P02/code')
    await page.reload()
    await page.locator('.gl-detail pre').waitFor()
    await page.locator('.fl-path [href="#gallery/particles"]').click()
    await page.locator('.gl-grid').waitFor()
    await page.goBack()
    await page.locator('.gl-detail pre').waitFor()
    await page.evaluate(()=>{location.hash='#not-a-template'})
    await page.locator('.fl-missing').waitFor()
    assert.equal(await page.locator('.starter').count(),0)
    await page.locator('.fl-missing [href="#gallery"]').click()
    await page.locator('.gl-grid').waitFor()
    assert.deepEqual(errors, [])
    console.log('PASS', engine, width, baseline.join(','))
    await page.close()
  }
} finally {
  await browser.close()
}
