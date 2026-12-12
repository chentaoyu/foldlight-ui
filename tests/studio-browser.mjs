import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import { motionIds } from '../dist/motion.js'
const browser = await chromium.launch({ channel: 'chrome' })
try {
  const p = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text().slice(0, 200))
  })
  p.setDefaultTimeout(5000)
  await p.goto(
    (process.env.FOLDLIGHT_URL || pathToFileURL('preview/foldlight-ui.html').href) + '#studio',
  )
  const btn = (name) => p.getByRole('button', { name, exact: true })
  await btn('检查').click()
  await p.getByText('8 个图层 · 0 项提醒').waitFor()
  await btn('属性').click()
  await btn('组件').click()
  const keys = await p
    .locator('[data-kind-key]')
    .evaluateAll((els) => els.map((e) => e.dataset.kindKey))
  const expected = [
    ...JSON.parse(readFileSync('dist/components.json')),
    ...motionIds.map((id) => 'fx:' + id),
  ]
  assert.deepEqual(
    expected.filter((k) => !keys.includes(k)),
    [],
  )
  assert.equal(keys.length, expected.length + 5)
  assert.equal(
    await p
      .locator('.fs-metric')
      .evaluateAll((nodes) => new Set(nodes.map((n) => n.offsetTop)).size),
    1,
  )
  for (const k of keys) {
    const el = p.locator('[data-kind-key="' + k + '"]')
    await el.evaluate((e) => e.click())
    await p.locator('[data-selected][data-kind="' + k + '"]').waitFor({ state: 'attached' })
    await btn('撤销').evaluate((e) => e.click())
    assert.equal(await p.locator('[data-selected]').getAttribute('data-layer'), 'feed', k)
  }
  for (const width of [390, 320]) {
    await p.setViewportSize({ width, height: 850 })
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
    await btn('编辑面板').click()
    await btn('锁定').click()
    assert(await btn('删除').isDisabled())
    await btn('撤销').click()
    await btn('编辑面板').click()
  }
  assert.deepEqual(errors, [])
  console.log('Studio rendered and undid', keys.length, 'entries, mobile lock verified')
} finally {
  await browser.close()
}
