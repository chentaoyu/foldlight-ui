import assert from 'node:assert/strict'

// A real touch viewport is important here: the mobile menu scrolls horizontally,
// while the page content must scroll independently below both navigation bars.
export async function mobileRoutes(browser, url) {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  p.setDefaultTimeout(5000)
  const errors = [],
    documents = []
  p.on('pageerror', (e) => errors.push(e.message))
  p.on('console', (e) => {
    if (e.type() === 'error') errors.push(e.text())
  })
  p.on('request', (r) => {
    if (r.resourceType() === 'document') documents.push(r.url())
  })
  const wait = (key) => p.locator('main[data-page="' + key + '"]').waitFor()
  const scroll = async (top) =>
    p.locator('main').evaluate((el, y) => {
      el.scrollTop = y
      return el.scrollTop
    }, top)
  const current = () => p.locator('main').evaluate((el) => el.scrollTop)
  const tap = async (selector, key) => {
    await p.locator(selector).tap()
    await wait(key)
    assert.equal(new URL(p.url()).hash, '#/' + key)
  }
  try {
    await p.goto(url)
    await wait('all')
    await p.evaluate(() => {
      const head = document.querySelector('header'),
        side = document.querySelector('aside'),
        main = document.querySelector('main')
      const y = () => [head, side, main].map((el) => el.getBoundingClientRect().top).join(',')
      const initial = y()
      const issues = (window.routeIssues = new Set())
      function sample() {
        if (
          !head.isConnected ||
          !side.isConnected ||
          !main.isConnected ||
          y() !== initial ||
          scrollY
        )
          issues.add('shell moved')
        if (
          !main.querySelector(
            '.grid:not([hidden]), #guide:not([hidden]), #detail:not([hidden]) .sample',
          )
        )
          issues.add('blank route')
        requestAnimationFrame(sample)
      }
      sample()
      main.addEventListener('scroll', () => {
        if (main.dataset.page === 'i' && main.scrollTop > 0) issues.add('overview anchor jump')
      })
    })
    await tap('aside a[href="#/b"]', 'b')
    await p.locator('#b-0-label').fill('移动端编辑')
    const old = await scroll(640)
    assert(old > 500)
    await tap('aside a[href="#/b"]', 'b')
    assert.equal(await current(), old)
    await tap('#spec', 'spec')
    await tap('#top', 'all')
    assert.equal(await current(), 0)
    const link = p.locator('aside a[href="#/i"]')
    await link.scrollIntoViewIfNeeded()
    await tap('aside a[href="#/i"]', 'i')
    assert.equal(await current(), 0)
    await p.goBack()
    await wait('all')
    await p.goBack()
    await wait('spec')
    await p.goBack()
    await wait('b')
    assert.equal(await current(), old)
    assert.equal(await p.locator('#b-0-label').inputValue(), '移动端编辑')
    await p.goForward()
    await wait('spec')
    await tap('.mobile-find', 'directory')
    assert(await p.locator('#directory input').evaluate((el) => el === document.activeElement))
    await p.locator('#directory input').fill('开关')
    await p.keyboard.press('Enter')
    await wait('switch')
    await p.goBack()
    await wait('directory')
    assert.equal(await p.locator('#directory input').inputValue(), '开关')
    assert.deepEqual(await p.evaluate(() => [...window.routeIssues]), [])
    assert.equal(documents.length, 1)
    assert.deepEqual(errors, [])
    console.log('390 px — touch navigation, stable shell, history, form and search OK')
  } finally {
    await p.close()
  }
}
