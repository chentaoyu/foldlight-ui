import { gestureChecks } from './lab-interactions.mjs'
import { coreChecks } from './lab-core.mjs'
import { inputChecks } from './lab-inputs.mjs'
import { displayChecks } from './lab-display.mjs'
import { navigationChecks } from './lab-nav.mjs'
import { mobileRoutes } from './component-routing.mjs'
import { interactionChecks } from './component-effects.mjs'
import { foundation } from './component-foundation.mjs'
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
  browser = await launcher.launch(
    process.env.LAB_CHANNEL ? { channel: process.env.LAB_CHANNEL } : {},
  )
  await mobileRoutes(browser, url)
  await gestureChecks(browser, url, engine)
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
    assert.equal(await find('#pick span').innerText(), '海洋蓝')
    await click('#update')
    await find('td .jump').waitFor()
    await click('#sort')
    assert.equal(await find('tbody td').first().innerText(), '霞光')

    await click('#launch')
    await find('dialog[open]').waitFor()
    await page.keyboard.press('Escape')
    await find('dialog').waitFor({ state: 'hidden' })
    assert.equal(await page.evaluate(() => document.activeElement.id), 'launch')
    const choose = async (selector, value) => {
      await click(selector)
      await click('#choices [data-value="' + value + '"]')
    }
    assert.equal(await find('#fx').count(), 0)
    await click('#launch')
    await click('#yes')
    await find('dialog').waitFor({ state: 'hidden' })
    assert.equal(await find('#pick span').innerText(), '松石绿')
    const visit = async (key, total) => {
      await click('aside a[href="#/' + key + '"]')
      await find('#example-' + key + '-0').waitFor()
      assert.equal(await find('.sample').count(), total)
      assert.equal(await find('.sample [data-prop=effect]').count(), total)
      assert(
        await page.evaluate(() => {
          const props = Array.from(
            document.querySelectorAll('.api tbody th code'),
            (el) => el.textContent,
          )
          return (
            document.body.scrollWidth <= innerWidth &&
            Array.from(document.querySelectorAll('.sample')).every((section) => {
              const fields = Array.from(
                section.querySelectorAll('[data-prop]'),
                (el) => el.dataset.prop,
              )
              return fields.join('|') === props.join('|')
            })
          )
        }),
      )
    }
    await visit('b', 9)
    await find('#b-0-label').fill('添加任务')
    assert.equal(await find('#example-b-0 .sample-button').innerText(), '添加任务')
    assert.equal(await find('#example-b-1 .sample-button').innerText(), '保存')
    await choose('#b-0-size', 'lg')
    await choose('#b-0-effect', 'particles')
    await click('#b-0-icon')
    await find('.choice-search').fill('ui-grid')
    await page.keyboard.press('Enter')
    await click('#example-b-0 .sample-button')
    assert.equal(await find('#example-b-0 .stage').getAttribute('data-effect'), 'particles')
    assert.equal(await find('#example-b-1 .stage').getAttribute('data-effect'), 'ripple')
    await click('#example-b-0 .sample-head button:last-child')
    const config = JSON.parse(await find('#example-b-0 pre').textContent())
    assert.deepEqual(
      [config.props.icon, config.props.effect, config.props.size],
      ['ui-grid', 'particles', 'lg'],
    )
    await page.evaluate(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: { writeText: async (text) => (window.copied = text) },
        configurable: true,
      })
    })
    await click('#example-b-0 .code-box button')
    assert.deepEqual(await page.evaluate(() => JSON.parse(window.copied)), config)
    await visit('i', 6)
    await find('#example-i-0 .stage input').fill('正在编辑')
    assert.equal(await find('#i-0-value').inputValue(), '正在编辑')
    await find('#i-0-value').fill('01234567890123456')
    await find('#example-i-0 .err').waitFor()
    await choose('#i-0-limit', '24')
    assert.equal(await find('#example-i-0 .err').isVisible(), false)
    await visit('s', 5)
    await click('#example-s-1-pick')
    await click('#choices [data-value=rose]')
    await page.keyboard.press('Escape')
    assert.match(await find('#s-1-value').innerText(), /松石绿、海洋蓝、霞光粉/)
    await choose('#s-1-multiple', 'false')
    assert.equal(await find('#example-s-1-pick span').innerText(), '松石绿')
    await choose('#example-s-1-pick', 'blue')
    assert.equal(await find('#s-1-value span').innerText(), '海洋蓝')
    await visit('t', 6)
    await click('#example-t-0 .compact-btn')
    await find('#example-t-0 .jump').waitFor()
    await click('#example-t-5 tbody button')
    assert.equal(await find('#t-5-state').innerText(), '有数据')
    await visit('d', 3)
    await find('#d-0-title').fill('测试窗口')
    await click('#example-d-0 .effect-tools button:last-child')
    await click('#example-d-0 .stage button')
    assert.equal(await find('#dlgTitle').innerText(), '测试窗口')
    assert.equal(
      await find('dialog').evaluate((el) =>
        el.getAnimations({ subtree: true }).some((a) => a.id.startsWith('foldlight:')),
      ),
      false,
    )
    await page.keyboard.press('Escape')
    await find('dialog').waitFor({ state: 'hidden' })
    await click('#example-d-1 .stage button')
    assert(
      await find('dialog').evaluate((el) =>
        el.getAnimations({ subtree: true }).some((a) => a.id.endsWith(':enter')),
      ),
    )
    await click('#yes')
    await find('dialog').waitFor({ state: 'hidden' })
    await visit('b', 9)
    assert.equal(await find('#b-0-label').inputValue(), '添加任务')
    await click('#example-b-0 .sample-head button:first-of-type')
    assert.equal(await find('#b-0-label').inputValue(), '新建')
    await click('aside a[href="#/icons"]')
    await find('.glyph').first().waitFor()
    assert.equal(await find('.glyph').count(), 316)
    assert.equal(
      await page.evaluate(
        () =>
          new Set(Array.from(document.querySelectorAll('.glyph small'), (el) => el.textContent))
            .size,
      ),
      316,
    )
    await find('.icon-search input').fill('ui-button')
    assert.equal(await find('.glyph').count(), 2)
    await click('.glyph-grid .glyph:first-child')
    assert(await page.evaluate(() => window.copied.startsWith('<svg')))
    await find('.icon-search input').fill('search')
    await find('.glyph').first().click()
    assert(await page.evaluate(() => window.copied.includes('ISC License')))
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await visit('b', 9)
    assert.equal(await find('#example-b-0 .stage').getAttribute('data-effect'), 'none')
    await click('#top')
    await find('#launch').waitFor()
    await click('#launch')
    assert.equal(
      await find('dialog').evaluate((el) =>
        el.getAnimations({ subtree: true }).some((a) => a.id.startsWith('foldlight:')),
      ),
      false,
    )
    assert.deepEqual(errors, [])
    await page.close()
    const full = await browser.newPage({
      viewport: { width, height: 900 },
      reducedMotion: 'reduce',
    })
    await foundation(full, url, width)
    await full.close()
    if (width !== 390) {
      for (const check of [coreChecks, navigationChecks, inputChecks, displayChecks]) {
        const tab = await browser.newPage({
          viewport: { width, height: 900 },
          reducedMotion: 'reduce',
        })
        await check(tab, url, width)
        await tab.close()
      }
      const effects = await browser.newPage({
        viewport: { width, height: 900 },
        reducedMotion: 'no-preference',
      })
      await interactionChecks(effects, url, width)
      await effects.close()
    }
    console.log(engine, width, 'px — five components OK')
  }
} finally {
  await browser?.close()
  await server.close()
}
