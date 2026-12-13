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

  await page.goto(base.href)
  const ready = (key) => page.locator('main[data-page="' + key + '"]').waitFor()
  await ready('all')
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
  const nav = page.locator('header nav a')
  assert.deepEqual(await nav.allTextContents(), ['基础组件', '基础交互', '设计规范'])
  assert.equal(await page.locator('#directory a').count(), 60)
  assert.equal(await page.locator('a[href^="#"]:not([href^="#/"])').count(), 0)
  await scan('home')
  async function enter(key) {
    const link = page.locator('a[href="#/' + key + '"]:visible').first()
    await link.focus()
    await page.keyboard.press('Enter')
    await ready(key)
  }
  await enter('interactions')
  assert.equal(await page.locator('.ix-card').count(), 16)
  await scan('interactions')
  await enter('sortable')
  const first = page.locator('#example-sortable-0 .ix-item').first()
  await first.press('ArrowDown')
  assert.equal(await page.locator('#sortable-0-order').inputValue(), '开发,设计,测试,发布')
  await scan('sortable')
  await enter('connectable')
  await scan('connectable')
  await enter('spec')
  await scan('spec')
  await enter('all')
  for (const key of ['b', 'i', 's', 'd', 't']) {
    await enter(key)
    await scan(key)
  }
  assert.deepEqual(errors, [])
  assert.deepEqual(failures, [])
} finally {
  await browser.close()
}
