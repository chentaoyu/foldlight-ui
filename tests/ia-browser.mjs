import assert from 'node:assert/strict'
import { test, after } from 'node:test'
import { chromium } from 'playwright'
import { menus, roots, routes } from './ia-catalog.mjs'

export const base = new URL(
  process.env.FOLDLIGHT_URL || '../preview/foldlight-ui.html',
  import.meta.url,
)
base.hash = ''
let browser
after(async () => browser?.close())

export function check(name, run, width = 1360, start = '') {
  test(name + ' · ' + width, async (t) => {
    browser ??= await chromium.launch({ channel: 'chrome' })
    const page = await browser.newPage({
      viewport: { width, height: 850 },
      reducedMotion: 'reduce',
      offline: base.protocol === 'file:',
    })
    const errors = []
    const redact = (s) => s.replace(/pair=[^&\s]+|\b[a-f0-9]{64}\b/gi, '…')
    page.on('pageerror', (e) => errors.push(redact(e.message)))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(redact(m.text()).slice(0, 180))
    })
    page.setDefaultTimeout(5000)
    page.setDefaultNavigationTimeout(45000)
    try {
      const response = await page.goto(base.href + start)
      if (response) assert(response.ok(), 'HTTP ' + response.status())
      await run(page)
      assert.deepEqual(errors, [])
    } catch (error) {
      t.diagnostic('当前页面 ' + redact(new URL(page.url()).hash))
      for (const message of errors.slice(0, 3)) t.diagnostic(message)
      throw error
    } finally {
      await page.close()
    }
  })
}

export const banner = (p) => p.locator('header').first()
export const button = (scope, name) => scope.getByRole('button', { name, exact: true })
export const link = (scope, name) => scope.getByRole('link', { name, exact: true })
export const routeLink = (scope, hash) =>
  scope.locator('a[href="' + hash + '"],a[href^="' + hash + '?"]')
export const navigate = (p, hash) =>
  p.evaluate((h) => {
    location.hash = h
  }, hash)

export async function at(p, hash) {
  await p.waitForURL((url) => url.hash === hash, { timeout: 5000 })
}

export async function fits(p) {
  const extra = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth)
  assert(extra <= 1, '页面超宽 ' + extra + 'px')
}

// Scope to the site navigation, excluding menus inside live templates/projects.
export async function current(p, root, cat) {
  const label = cat ? menus[root][cat] : '全部'
  const active = banner(p).locator('a[aria-current]:not([aria-current=false])')
  await active.and(link(banner(p), label)).waitFor()
  assert.deepEqual(
    (await active.allTextContents()).map((s) => s.trim()),
    [roots[root], label],
  )
  const box = await active.last().boundingBox()
  assert(
    box && box.x >= -1 && box.x + box.width <= p.viewportSize().width + 1,
    '当前子菜单不可见 ' + label,
  )
}

export async function detail(p, hash) {
  const { title, root, cat } = routes.get(hash)
  await p.getByRole('heading', { name: title, level: 1, exact: true }).first().waitFor()
  assert.equal(new URL(p.url()).hash.split('?')[0], hash)
  await current(p, root, cat)
}

export async function canvas(p) {
  await at(p, '#studio/canvas')
  await button(banner(p), '导出项目').waitFor()
  await banner(p)
    .getByRole('link', { name: /返回.*Studio|Studio.*返回/ })
    .waitFor()
}
