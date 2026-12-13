import assert from 'node:assert/strict'

export async function gestureChecks(browser, url, engine) {
  const page = await browser.newPage({ viewport: { width: 1360, height: 880 } })
  const errors = [],
    docs = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })
  page.on('request', (r) => {
    if (r.resourceType() === 'document') docs.push(r.url())
  })
  page.setDefaultTimeout(4500)
  const find = (s) => page.locator(s)
  const card = (name) => find('[data-ix="' + name + '"]')
  const item = (name, selector) => card(name).locator(selector)
  const out = (name) => item(name, 'output').textContent()
  const center = async (el) => {
    const b = await el.boundingBox()
    return [b.x + b.width / 2, b.y + b.height / 2]
  }
  const stage = async (name) => {
    await card(name).evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
    await page.evaluate(() => new Promise(requestAnimationFrame))
  }
  async function drag(el, x, y, escape = false) {
    const [a, b] = await center(el)
    await page.mouse.move(a, b)
    await page.mouse.down()
    await page.mouse.move(a + x, b + y, { steps: 6 })
    if (escape) await page.keyboard.press('Escape')
    await page.mouse.up()
  }
  const enter = async (name) => {
    await card(name).locator('a').click()
    await find('#example-' + name + '-0').waitFor()
  }
  await page.goto(url)
  await find('#interaction-tab').click()
  await card('draggable').waitFor()
  assert.equal(await find('.ix-card').count(), 16)
  const keys = await find('.ix-card').evaluateAll((nodes) => nodes.map((el) => el.dataset.ix))
  assert.equal(new Set(keys).size, 16)
  await stage('draggable')
  const tile = item('draggable', '.ix-tile')
  const original = await out('draggable')
  await drag(tile, 64, 30, true)
  assert.equal(await out('draggable'), original)
  await drag(tile, 64, 30)
  assert.notEqual(await out('draggable'), original)
  await card('draggable').locator('.icon').click()
  await page.waitForFunction(
    (text) => document.querySelector('[data-ix=draggable] output').textContent === text,
    original,
  )
  await stage('droppable')
  const zones = item('droppable', '.ix-zone')
  await drag(
    item('droppable', '.ix-tile'),
    (await center(zones.last()))[0] - (await center(zones.first()))[0],
    0,
  )
  assert.equal(await out('droppable'), '归档完成')
  await stage('sortable')
  const rows = item('sortable', '.ix-item')
  // Sample an actual frame of the row, not the label's theme effect.
  const midway = (row) =>
    row.evaluate((el) => {
      const slide = el.getAnimations().find((a) => a.effect.getKeyframes()[0].transform)
      if (!slide) throw Error('Missing row movement')
      slide.pause()
      slide.currentTime = slide.effect.getTiming().duration * 0.35
      return el.getBoundingClientRect().top
    })
  const settle = () =>
    rows.evaluateAll((nodes) => {
      for (const el of nodes) for (const animation of el.getAnimations()) animation.finish()
    })
  const [sx, sy] = await center(rows.first())
  const home = (await rows.first().boundingBox()).y
  const pitch = (await rows.nth(1).boundingBox()).y - home
  await page.mouse.move(sx, sy)
  await page.mouse.down()
  await page.mouse.move(sx, sy + 35)
  const between = (y, lo, hi) => assert(y > lo && y < hi, lo + ' < ' + y + ' < ' + hi)
  between(await midway(rows.nth(1)), home, home + pitch)
  assert(Math.abs((await rows.first().boundingBox()).y - home - 35) < 1)
  await page.mouse.move(sx, sy + 8)
  await settle()
  assert(Math.abs((await rows.nth(1).boundingBox()).y - home - pitch) < 1)
  await page.mouse.move(sx, sy + 76)
  await page.keyboard.press('Escape')
  await page.mouse.up()
  between(await midway(rows.first()), home, home + 76)
  await settle()
  assert.equal(await out('sortable'), '设计 → 开发 → 测试 → 发布')
  await drag(rows.first(), 0, 85)
  between(await midway(rows.nth(2)), home + 85, home + pitch * 2)
  await settle()
  assert.equal(await out('sortable'), '开发 → 测试 → 设计 → 发布')
  await enter('sortable')
  assert.equal(await find('#sortable-0-order').inputValue(), '开发,测试,设计,发布')
  assert(await find('#example-sortable-1 .ix-item').first().isDisabled())
  const detailRows = find('#example-sortable-0 .ix-item')
  await detailRows.first().press('ArrowDown')
  await midway(detailRows.nth(1))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await detailRows.nth(1).press('ArrowUp')
  await detailRows.first().press('ArrowDown')
  assert.equal(
    await detailRows.evaluateAll((nodes) => nodes.flatMap((row) => row.getAnimations()).length),
    0,
  )
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goBack()
  await card('sortable').waitFor()
  assert.equal(await out('sortable'), '测试 → 开发 → 设计 → 发布')
  await stage('resizable')
  await drag(item('resizable', '.ix-corner'), 38, 26)
  assert.equal(await out('resizable'), '186 × 120 px')
  await stage('pannable')
  await drag(item('pannable', '.ix-board'), 50, 30)
  assert.match(await out('pannable'), /X 50 +Y 30/)
  await stage('zoomable')
  await item('zoomable', '.ix-board').hover()
  await page.mouse.wheel(0, -120)
  await page.waitForFunction(
    () => document.querySelector('[data-ix=zoomable] output').textContent !== '100%',
  )
  await stage('rotatable')
  const turn = item('rotatable', '.ix-turn')
  const [x, y] = await center(turn)
  await page.mouse.move(x + 25, y)
  await page.mouse.down()
  await page.mouse.move(x, y + 25, { steps: 6 })
  await page.mouse.up()
  assert(Math.abs(parseInt(await out('rotatable')) - 120) <= 4, await out('rotatable'))
  await stage('snap')
  const snap = item('snap', '.ix-tile')
  const pos = await snap.evaluate((el) => [el.offsetLeft, el.offsetTop])
  await drag(snap, 134 - pos[0], 90 - pos[1])
  assert.deepEqual(await snap.evaluate((el) => [el.offsetLeft, el.offsetTop]), [128, 96])
  await stage('selectable')
  const cells = item('selectable', '.ix-cell')
  await cells.nth(1).click()
  await cells.nth(4).click({ modifiers: ['Shift'] })
  assert.equal(await item('selectable', '[aria-pressed=true]').count(), 5)
  await stage('marquee')
  const area = await item('marquee', '.ix-board').boundingBox()
  await page.mouse.move(area.x + 4, area.y + 4)
  await page.mouse.down()
  await page.mouse.move(area.x + area.width - 5, area.y + area.height / 2, { steps: 6 })
  await page.mouse.up()
  assert.equal(await item('marquee', '[aria-pressed=true]').count(), 3)
  await stage('port')
  await item('port', '[data-side=bottom]').click()
  assert.equal(await item('port', '[data-side=bottom]').getAttribute('aria-pressed'), 'true')
  await stage('connector')
  const line = item('connector', '.ix-wires path.flow')
  const prev = await line.getAttribute('d')
  await drag(item('connector', '.ix-entity').first(), 30, 42)
  assert.notEqual(await line.getAttribute('d'), prev)
  await item('connector', '.ix-action').click()
  assert.match(await line.getAttribute('d'), / H /)
  await stage('connectable')
  const ports = item('connectable', '.ix-port')
  const source = await center(ports.first()),
    dest = await center(ports.nth(1))
  await drag(ports.first(), dest[0] - source[0], dest[1] - source[1])
  assert.equal(await item('connectable', '.ix-wires path.flow').count(), 1)
  await ports.first().click()
  await ports.last().click()
  assert.equal(await item('connectable', '.ix-wires path.flow').count(), 2)
  await enter('connectable')
  assert.equal(await find('#example-connectable-0 .ix-wires path.flow').count(), 2)
  await find('#connectable-0-multi').click()
  await find('#choices [data-value=false]').click()
  assert.equal(await find('#example-connectable-0 .ix-wires path.flow').count(), 1)
  await page.goBack()
  await stage('swipeable')
  await drag(item('swipeable', '.ix-message'), -100, 0)
  assert.equal(await out('swipeable'), '已归档')
  await stage('long-press')
  const hold = item('long-press', '.ix-hold')
  await hold.click()
  assert.equal(await out('long-press'), '已取消')
  await hold.click({ delay: 820 })
  assert.equal(await out('long-press'), '已确认 1 次')
  await stage('hoverable')
  const light = item('hoverable', '.ix-light')
  await light.hover({ position: { x: 30, y: 30 } })
  assert.notEqual(await out('hoverable'), 'X 50%   Y 50%')
  for (const width of [1360, 390, 320]) {
    await page.setViewportSize({ width, height: 820 })
    assert(
      await page.evaluate(
        () =>
          document.body.scrollWidth <= innerWidth &&
          document.querySelector('main').scrollWidth <=
            document.querySelector('main').clientWidth + 1,
      ),
    )
    for (const key of keys) {
      await page.goto(url + '#/' + key)
      await find('#example-' + key + '-0').waitFor()
      assert.equal(await find('.ix-detail').count(), 2)
      assert(await find('.api').isVisible())
      const issues = await page.evaluate(() => {
        const issues = []
        for (const section of document.querySelectorAll('.ix-detail')) {
          const host = section.querySelector('.stage')
          if (
            host.scrollWidth > host.clientWidth + 1 ||
            section.scrollWidth > section.clientWidth + 1
          )
            issues.push(section.id + ' overflow')
          if (innerWidth !== 1360) continue
          for (const fx of ['ripple', 'sweep', 'particles']) {
            section.querySelector('[data-prop=effect]').click()
            document.querySelector('#choices [data-value="' + fx + '"]').click()
            if (!host.querySelector('.ix-part').getAnimations().length)
              issues.push(section.id + ' ' + fx)
          }
        }
        return issues
      })
      assert.deepEqual(issues, [])
    }
  }
  await find('#top').click()
  await find('#directory').waitFor()
  assert.equal(await find('#directory a').count(), 60)
  assert.equal(docs.length, 1)
  assert.equal(await find('vite-error-overlay').count(), 0)
  assert.deepEqual(errors, [])
  await page.close()

  const touch = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  touch.setDefaultTimeout(5000)
  touch.on('pageerror', (e) => errors.push(e.message))
  await touch.goto(url + '#/connectable')
  const dots = touch.locator('#example-connectable-0 .ix-port')
  await dots.first().tap()
  await dots.last().tap()
  assert.equal(await touch.locator('#example-connectable-0 .ix-wires path.flow').count(), 1)
  if (engine === 'chromium') {
    const cdp = await touch.context().newCDPSession(touch)
    const fingers = async (type, points) =>
      cdp.send('Input.dispatchTouchEvent', {
        type,
        touchPoints: points.map(([x, y], id) => ({ x, y, id })),
      })
    await touch.goto(url + '#/zoomable')
    const zoom = touch.locator('#example-zoomable-0 .ix-board')
    await zoom.waitFor()
    const [x, y] = await center(zoom)
    await fingers('touchStart', [
      [x - 36, y],
      [x + 36, y],
    ])
    await fingers('touchMove', [
      [x - 65, y],
      [x + 65, y],
    ])
    await fingers('touchEnd', [])
    assert(parseInt(await touch.locator('#example-zoomable-0 output').innerText()) > 150)
    await touch.goto(url + '#/sortable')
    const first = touch.locator('#example-sortable-0 .ix-item').first()
    await first.waitFor()
    const [a, b] = await center(first)
    await fingers('touchStart', [[a, b]])
    await fingers('touchMove', [[a, b + 104]])
    await fingers('touchEnd', [])
    assert.equal(await touch.locator('#sortable-0-order').inputValue(), '开发,测试,设计,发布')
  }
  assert.deepEqual(errors, [])
  await touch.close()
  console.log(engine, '16 interactions / 32 demos / 96 effect checks / touch OK')
}
