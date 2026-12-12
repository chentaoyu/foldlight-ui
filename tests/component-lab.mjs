import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { chromium, webkit } from 'playwright'
import { createServer } from 'vite'

const engine = process.env.ENGINE || 'chromium'
const launcher = { chromium, webkit }[engine]
assert(launcher, 'Use ENGINE=chromium or ENGINE=webkit')
const server = await createServer({
  root: fileURLToPath(new URL('../component-lab/', import.meta.url)),
  configFile: false,
  logLevel: 'error',
  server: { host: '127.0.0.1', port: 0, hmr: false, open: false },
})
let browser
try {
  await server.listen()
  const url = server.resolvedUrls.local[0]
  browser = await launcher.launch()
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: 'no-preference',
    })
    const errors = []
    page.on('pageerror', (err) => errors.push(err.message))
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text())
    })
    page.setDefaultTimeout(4000)
    await page.goto(url)
    const find = (selector) => page.locator(selector)
    const click = (selector) => find(selector).click()
    await find('aside a.on').waitFor()
    assert.equal(await page.title(), '基础组件 · Foldlight')
    assert.equal(await find('.grid .panel:visible').count(), 5)
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))

    await click('#star')
    assert.equal(await find('#star').getAttribute('aria-pressed'), 'true')
    await find('#name').fill('1234567890123')
    await find('#error').waitFor()
    await click('#clear')
    assert.equal(await find('#name').inputValue(), '')
    await click('#pick')
    await page.keyboard.press('ArrowDown')
    await page.keyboard.press('Enter')
    assert.equal(await find('#value').innerText(), '海洋蓝')
    await click('#update')
    await find('td .jump').waitFor()
    await click('#sort')
    assert.equal(await find('tbody td').first().innerText(), '霞光')

    await click('#launch')
    await find('dialog[open]').waitFor()
    await page.keyboard.press('Escape')
    await find('dialog').waitFor({ state: 'hidden' })
    assert.equal(await page.evaluate(() => document.activeElement.id), 'launch')
    await click('#fx')
    await click('#launch')
    assert.equal(await find('#dust').isVisible(), false)
    await click('#yes')
    assert.equal(await find('#value').innerText(), '松石绿')
    await click('#s .go')
    await click('#options button:nth-child(2)')
    await click('#pick')
    await click('#opt2')
    await page.keyboard.press('Escape')
    await click('#top')
    await find('#b').waitFor()
    assert.match(await find('#value').innerText(), /松石绿、霞光粉/)
    assert.deepEqual(errors, [])
    await page.close()
    console.log(engine, width, 'px — five components OK')
  }
} finally {
  await browser?.close()
  await server.close()
}
