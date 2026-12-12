import { choose, rail } from './choose.mjs'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { chromium, firefox, webkit } from 'playwright'
const engine = process.env.ENGINE || 'chromium'
const type = { chromium, firefox, webkit }[engine]
const browser = await type.launch(engine === 'chromium' ? { channel: 'chrome' } : {})
try {
  const keys = Object.keys(JSON.parse(readFileSync('starters/templates.json')))
  const live = process.env.FOLDLIGHT_URL
  for (const width of [1440, 320]) {
    const page = await browser.newPage({ viewport: { width, height: 940 }, offline: !live })
    page.setDefaultTimeout(6500)
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto((live || pathToFileURL('preview/foldlight-ui.html').href) + '#dashboard', {
      waitUntil: 'domcontentloaded',
      timeout: 45000,
    })
    const scope = page.locator('.starter')
    for (const key of keys) {
      try {
        await rail(page)
        await page.locator('.layouts button[title="' + key + '"]').click()
        await page.waitForFunction(
          (k) =>
            location.hash === (k==='builder'?'#preview/builder':'#'+k) && document.querySelector('.starter')?.childElementCount > 0,
          key,
        )
        assert(
          await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
          'horizontal overflow',
        )
        const click = (name) => scope.getByRole('button', { name, exact: true }).first().click()
        if (key === 'portfolio') {
          await click('加倍冲击')
          await scope.getByText('-21.00%', { exact: true }).waitFor()
        }
        if (key === 'icons') {
          await click('下一页图标')
          await scope.getByText(/第 2 . 8 页/).waitFor()
        }
        if (key === 'builder') {
          await click('添加进度')
          await click('撤销编辑')
          assert.equal(await scope.locator('.fl-tile').count(), 5)
        }
        if (key === 'tenant') {
          await choose(scope.getByLabel('订阅方案'), '企业')
          await scope.getByLabel('企业抬头').waitFor()
        }
        assert.deepEqual(errors, [])
      } catch (e) {
        throw Error(engine + ' ' + width + ' ' + key + ' ' + e.message)
      }
    }
    console.log('PASS', engine, browser.version(), width, keys.length)
    await page.close()
  }
} finally {
  await browser.close()
}
