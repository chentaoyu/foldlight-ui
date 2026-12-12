import assert from 'node:assert/strict'

export async function coreChecks(page, url, width) {
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(4500)
  const find = (s) => page.locator(s)
  const visit = async (key, index) => {
    await page.goto(url + '#/' + key)
    const section = find('#example-' + key + '-' + index)
    await section.waitFor()
    return section.locator('.stage')
  }
  const choose = async (selector, v) => {
    await find(selector).click()
    await find('#choices [data-value="' + v + '"]').click()
  }
  const btn = (await visit('b', 7)).locator('.sample-button')
  for (const state of [true, false]) {
    await btn.click()
    assert.equal(await btn.getAttribute('aria-pressed'), String(state))
  }
  const field = (await visit('i', 4)).locator('input')
  await field.fill('broken@')
  assert.equal(await field.getAttribute('aria-invalid'), 'true')
  await field.fill('  test@example.com ')
  await field.blur()
  assert.equal(await find('#i-4-value').inputValue(), 'test@example.com')
  assert.equal(await field.getAttribute('aria-invalid'), 'false')
  await choose('#i-4-format', 'url')
  await field.fill('https://example.com')
  assert.equal(await field.getAttribute('aria-invalid'), 'false')
  const select = await visit('s', 3)
  await choose('#example-s-3-pick', 'green')
  assert.equal(await find('#choices [data-value=blue]').getAttribute('aria-disabled'), 'true')
  await page.keyboard.press('Escape')
  await select.getByRole('button', { name: '清空选择' }).click()
  assert.equal(await find('#s-3-value span').innerText(), '未选择')
  const dialog = await visit('d', 2)
  await dialog.getByRole('button').click()
  assert(await find('#yes').isDisabled())
  await find('#dlgChallenge input').fill('删除')
  assert(await find('#yes').isEnabled())
  await find('#yes').click()
  await find('dialog').waitFor({ state: 'hidden' })
  const stage = await visit('t', 1)
  const scroll = stage.locator('.table-scroll')
  const jump = stage.getByLabel('跳到第几行')
  const position = async (n) => {
    await jump.fill(String(n))
    await jump.press('Enter')
  }
  const mounted = async () => stage.locator('tbody tr[data-id]').count()
  assert.equal(await stage.locator('table').getAttribute('aria-rowcount'), '10001')
  await scroll.evaluate((el) => {
    el.scrollTop = 36000
    el.scrollLeft = 80
  })
  await stage.locator('[data-id="1000"]').waitFor({ state: 'attached' })
  await page.evaluate(
    () =>
      new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  )
  assert.deepEqual(await scroll.evaluate((el) => [el.scrollTop, el.scrollLeft]), [36000, 80])
  await position(5001)
  await stage.locator('[data-id="5000"] button').click()
  assert((await mounted()) <= 15)
  await scroll.evaluate((el) => {
    el.scrollLeft = 158
  })
  await page.evaluate(() => new Promise(requestAnimationFrame))
  const coords = await scroll.evaluate((el) => {
    const bounds = el.getBoundingClientRect()
    const head = el.querySelector('th')
    const row = el.querySelector('[data-id="5000"]')
    const left = row.firstChild.getBoundingClientRect()
    const right = row.lastChild.getBoundingClientRect()
    const top = head.getBoundingClientRect().top
    return [
      el.scrollLeft,
      top - bounds.top,
      left.left - bounds.left,
      right.right - bounds.left - el.clientWidth,
      left.top - top - head.offsetHeight,
      document.elementFromPoint(right.right - 23, top + 18)?.closest('th') ===
        el.querySelector('th:last-child'),
    ]
  })
  assert(coords[0] > 0)
  assert(
    coords.slice(1, 5).every((offset) => Math.abs(offset) < 2),
    JSON.stringify(coords),
  )
  assert(coords[5], 'Pinned header must be above scrolling header cells')
  await position(10000)
  assert(
    await stage.locator('[data-id="9999"]').evaluate((el) => {
      const r = el.getBoundingClientRect(),
        parent = el.closest('.table-scroll').getBoundingClientRect()
      return r.bottom <= parent.bottom + 1 && r.top >= parent.top
    }),
  )
  await stage.locator('.ledger-sort').click()
  const values = await stage.locator('tbody [data-id] td:last-child').allInnerTexts()
  assert.deepEqual(
    values.map((x) => +x.replaceAll(',', '')),
    values.map((x) => +x.replaceAll(',', '')).sort((a, b) => a - b),
  )
  const search = stage.getByLabel('筛选色名或编号')
  await search.fill('05001')
  assert.equal(await mounted(), 1)
  assert.equal(await stage.locator('[data-id="5000"] button').getAttribute('aria-pressed'), 'true')
  await search.fill('无匹配')
  assert(await stage.locator('.placeholder').isVisible())
  await search.fill('')
  await choose('#t-1-order', 'original')
  await choose('#t-1-rowCount', '50000')
  await position(50000)
  assert.equal(await stage.locator('tr[data-id="49999"]').getAttribute('aria-rowindex'), '50001')
  assert((await mounted()) <= 15)
  assert.deepEqual(errors, [])
  console.log(width, 'px — core enhancements, sticky columns and 50,000 rows OK')
}
