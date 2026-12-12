import assert from 'node:assert/strict'

export async function navigationChecks(page, url, width) {
  const errors = []
  const record = (err) => errors.push(err.message)
  page.on('pageerror', record)
  await page.goto(url)
  await page.locator('aside a.on').waitFor()
  // Do not modify the test runner's clipboard.
  await page.evaluate(() =>
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text) => {
          window.copied = text
        },
      },
    }),
  )
  let current
  const stage = (selector = '') => current.locator('.stage ' + selector)
  const prop = async (k) => JSON.parse(await current.locator('pre').textContent()).props[k]
  const visit = async (name, index = 0) => {
    current = page.locator('#example-' + name + '-' + index)
    await page.goto(url + '#/' + name)
    await current.waitFor()
    await current.locator('.sample-head button').first().click()
  }
  const choose = async (name, value) => {
    await current.locator('[data-prop="' + name + '"]').click()
    await page.locator('#choices [data-value="' + value + '"]').click()
  }
  const hit = (name) => stage('button').filter({ hasText: name }).click()
  try {
    await visit('button-group', 1)
    await hit('测试')
    assert.equal(await prop('active'), '设计,开发,测试')
    await hit('开发')
    assert.equal(await stage('[aria-pressed=true]').count(), 2)
    await choose('multiple', 'false')
    assert.equal(await prop('active'), '设计')
    await visit('icons', 2)
    await choose('mirror', 'true')
    assert.match(
      await stage('.fl-symbol').evaluate((el) => el.style.transform),
      /rotate\(90deg\) scaleX\(-1\)/,
    )
    await visit('link')
    await stage('[aria-label=复制链接地址]').click()
    assert.equal(await page.evaluate(() => window.copied), url + '#/b')
    await visit('typography', 1)
    assert.equal(await stage('mark').innerText(), '留白')
    await hit('复制全文')
    assert.equal(await page.evaluate(() => window.copied), await prop('text'))
    await visit('container', 1)
    await choose('fluid', 'true')
    await choose('gutter', 'false')
    assert(
      await stage('.fl-box').evaluate(
        (el) =>
          el.offsetWidth === el.parentElement.offsetWidth &&
          getComputedStyle(el).paddingLeft === '0px',
      ),
    )
    await visit('app-shell', 2)
    await stage('button').click()
    assert.equal(await prop('collapsed'), true)
    assert(
      await stage('.fl-side').evaluate(
        (el) =>
          el.getBoundingClientRect().left > el.nextElementSibling.getBoundingClientRect().left,
      ),
    )
    await visit('stack')
    await choose('reverse', 'true')
    assert.equal(await stage('.fl-block').first().innerText(), '测试')
    await visit('grid', 1)
    assert(
      await stage('.fl-block')
        .first()
        .evaluate((el) => el.offsetWidth === el.parentElement.offsetWidth),
    )
    await visit('divider')
    assert.equal(await stage('[role=separator]').innerText(), '下一步')
    await choose('decorative', 'true')
    assert.equal(await stage('[role=separator]').count(), 0)
    await visit('split-pane')
    await stage('[role=separator]').press('Enter')
    assert.equal(await prop('ratio'), '50')
    await visit('scroll-area', 1)
    await hit('末项')
    assert.equal(await prop('active'), '8')
    assert(
      await stage('.fl-scroll').evaluate(
        (el) => el.scrollLeft > 0 && document.activeElement === el.lastElementChild,
      ),
    )
    await visit('menu')
    await stage('input').fill('表格')
    assert.equal(await stage('.fl-menu button:visible').count(), 1)
    await stage('input').press('Enter')
    assert.equal(await prop('active'), 't')
    await visit('dropdown')
    const archive = async () => {
      await stage('.choice-button').click()
      await page.locator('#choices [data-value="archive"]').click()
    }
    await archive()
    await hit('取消')
    assert.equal(await stage('small').innerText(), '请选择操作')
    await archive()
    await hit('确认归档')
    assert.equal(await stage('small').innerText(), '已执行「归档」')
    await visit('tabs', 1)
    await stage('[aria-selected=true]').press('Delete')
    assert.equal(await prop('active'), '介绍')
    assert.equal(await stage('[role=tab]').count(), 2)
    assert.equal(
      await stage('[aria-selected=true]').evaluate((el) => el === document.activeElement),
      true,
    )
    await visit('breadcrumb', 1)
    await stage('button').click()
    assert.equal(await stage('a').last().getAttribute('href'), '#/directory')
    await visit('pagination')
    await stage('input').fill('999')
    await stage('input').press('Enter')
    assert.equal(await prop('page'), '9')
    await stage('.choice-button').click()
    await page.locator('#choices [data-value="50"]').click()
    assert.equal(await prop('size'), '50')
    assert.equal(await prop('page'), '2')
    await visit('steps', 1)
    assert.equal(await stage('button').first().isDisabled(), true)
    await hit('重试')
    await stage('button').first().click()
    assert.equal(await stage('button').nth(2).isDisabled(), true)
    await visit('segmented')
    await choose('layout', 'column')
    await stage('[aria-checked=true]').press('ArrowDown')
    assert.equal(await prop('active'), '月')
    assert.equal(
      await stage('[role=radiogroup]').evaluate((el) => getComputedStyle(el).flexDirection),
      'column',
    )
    await visit('anchor')
    await stage('button').first().press('End')
    await page.waitForFunction(() => {
      const el = document.querySelector('#example-anchor-0 .fl-anchor')
      return el.scrollTop >= 2 * el.clientHeight - 1
    })
    assert.equal(await prop('active'), '示例')
    assert.deepEqual(errors, [])
    console.log(width, 'px — 19 general, layout and navigation upgrades OK')
  } finally {
    page.off('pageerror', record)
    await page.evaluate(() => {
      delete navigator.clipboard
      delete window.copied
    })
  }
}
