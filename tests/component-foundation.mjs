import assert from 'node:assert/strict'
import { groups, routeFor } from '../component-lab/foundation/plan.js'

export async function foundation(page, url, width) {
  const errors = []
  page.on('pageerror', (err) => errors.push(String(err)))
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.setDefaultTimeout(4500)
  await page.goto(url)
  await page.locator('#directory a').first().waitFor()
  const keys = groups.flatMap(([, rows]) => rows.map(([name]) => routeFor(name)))
  assert.equal(new Set(keys).size, 60)
  assert.equal(groups.length, 7)
  const links = await page
    .locator('#directory a')
    .evaluateAll((nodes) => nodes.map((el) => el.hash.slice(2)))
  assert.deepEqual(links, keys)
  const filter = page.locator('#directory input')
  await filter.fill('datepicker')
  assert.equal(await page.locator('#directory a:visible').count(), 1)
  await filter.fill('分割面板')
  assert.equal(
    await page.locator('#directory a:visible').first().getAttribute('href'),
    '#/split-pane',
  )
  await filter.press('Escape')
  const audit = await page.evaluate(async (routes) => {
    const q = (s, root = document) => [...root.querySelectorAll(s)]
    const issues = []
    let samples = 0
    for (const key of routes) {
      // Exercise all pre-router bookmarks as well as the canonical links.
      location.hash = key
      for (
        let frame = 0;
        document.querySelector('main').dataset.page !== key && frame < 30;
        frame++
      )
        await new Promise(requestAnimationFrame)
      if (document.querySelector('main').dataset.page !== key)
        throw Error('Legacy link failed: ' + key)
      const sections = q('.sample')
      const props = q('.api tbody th code').map((el) => el.textContent)
      if (
        sections.length < 2 ||
        !props.includes('effect') ||
        q('aside a.on')[0]?.hash !== '#/' + key
      )
        issues.push(key + ' navigation')
      if (
        document.querySelector('main').scrollWidth >
          document.querySelector('main').clientWidth + 1 ||
        document.body.scrollWidth > innerWidth ||
        document.documentElement.scrollWidth > innerWidth
      )
        issues.push(key + ' overflow')
      if (q('.fl-g').some((item) => !item.firstChild)) issues.push(key + ' missing icon')
      for (const section of sections) {
        const host = section.querySelector('.stage')
        const config = () => JSON.parse(section.querySelector('pre').textContent)
        const inputs = q('[data-prop]', section).map((el) => el.dataset.prop)
        if (
          !host.children.length ||
          inputs.join() !== props.join() ||
          Object.keys(config().props).join() !== props.join() ||
          config().props.effect !== 'theme' ||
          host.dataset.effect !== 'none'
        )
          issues.push(section.id + ' schema')
        if (host.scrollWidth > host.clientWidth + 2) issues.push(section.id + ' stage overflow')
        section.querySelector('.effect-tools button:last-child').click()
        if (config().props.effect !== 'none') issues.push(section.id + ' effect')
        section.querySelector('.sample-head button').click()
        if (config().props.effect !== 'theme') issues.push(section.id + ' reset')
        samples++
      }
    }
    return { issues, samples }
  }, keys)
  assert.deepEqual(errors, [])
  assert.deepEqual(audit.issues, [])
  assert(audit.samples >= 145)
  console.log(width, 'px — 60 components,', audit.samples, 'editable examples')
  if (width === 390) return
  let id
  const demo = (selector = '') => page.locator(id + ' .stage ' + selector)
  const prop = (key) => page.locator(id + ' [data-prop="' + key + '"]')
  const current = async () => JSON.parse(await page.locator(id + ' pre').textContent()).props
  const visit = async (key, i = 0) => {
    id = '#example-' + key + '-' + i
    await page.goto(url + '#' + key)
    await page.locator(id).waitFor()
  }
  await visit('split-pane')
  await demo('[role=separator]').press('ArrowRight')
  assert.equal((await current()).ratio, '42')
  await demo('[role=separator]').press('End')
  assert.equal((await current()).ratio, '80')
  await visit('tabs', 1)
  await demo('[aria-selected=true]').press('ArrowRight')
  assert.equal((await current()).active, '介绍')
  assert.equal(await demo('[role=tabpanel]:visible').count(), 1)
  await visit('pagination')
  await prop('total').fill('1')
  assert.equal((await current()).page, '1')
  await visit('dropdown')
  await demo('button').click()
  await page.keyboard.press('Escape')
  assert(await demo('button').evaluate((el) => el === document.activeElement))
  await demo('button').click()
  await page.locator('#choices [data-value=duplicate]').click()
  assert.match(await demo('small').innerText(), /创建副本/)
  await visit('form')
  await demo('[type=submit]').click()
  assert(
    await demo('input')
      .first()
      .evaluate((el) => el === document.activeElement),
  )
  await demo('input').first().fill('小明')
  await demo('[type=email]').fill('demo@example.org')
  await demo('[type=submit]').click()
  assert.equal(await demo('[role=status]').innerText(), '校验通过')
  await visit('textarea', 1)
  assert.equal(await demo('textarea').getAttribute('aria-invalid'), 'true')
  await visit('number-input', 1)
  await demo('[aria-label=增加]').click()
  assert.equal((await current()).value, '-1.1')
  await visit('auto-complete', 1)
  await demo('input').fill('杭')
  await demo('input').fill('上')
  await demo('[role=option]').waitFor()
  assert.equal(await demo('[role=option]').innerText(), '上海')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  assert.equal((await current()).value, '上海')
  await visit('cascader')
  await demo('button').first().click()
  await page.locator('#choices [data-value=广东]').click()
  assert.equal((await current()).city, '')
  await visit('tree-select')
  const root = demo('[data-city=浙江]')
  assert(await root.evaluate((el) => el.indeterminate))
  await root.click()
  assert.equal((await current()).value, '杭州,宁波,温州')
  await visit('switch', 1)
  await demo('[role=switch]').click()
  await demo('small').filter({ hasText: '已恢复' }).waitFor()
  assert.equal((await current()).checked, false)
  await visit('date-picker')
  await demo('[data-day="2026-12-31"]').press('ArrowRight')
  assert.equal(await page.evaluate(() => document.activeElement.dataset.day), '2027-01-01')
  await visit('date-picker', 1)
  await demo('[data-day="2026-12-31"]').click()
  await demo('[aria-label=下个月]').click()
  assert(await demo('[data-day="2027-01-02"]').isDisabled())
  await demo('[data-day="2027-01-04"]').click()
  assert.equal((await current()).value, '2026-12-31,2027-01-04')
  await visit('time-picker', 1)
  await demo('button').click()
  assert.equal(await page.locator('#choices [data-value="00:15"]').innerText(), '次日 00:15')
  await page.keyboard.press('Escape')
  await visit('color-picker')
  await demo('input').fill('invalid')
  assert.equal((await current()).value, '#08675E')
  await demo('input').fill('#331055')
  assert.equal((await current()).value, '#331055')
  await visit('tag-input')
  await demo('input').fill('折光')
  await demo('input').press('Enter')
  assert.equal((await current()).value, '折光,极光')
  await visit('rating')
  await demo('[aria-checked=true]').press('ArrowRight')
  assert.equal((await current()).value, '4')
  await visit('upload')
  await demo('input').setInputFiles({
    name: 'cancel.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('local'),
  })
  await demo('button').filter({ hasText: '取消' }).click()
  assert.match(await demo('[role=status]').innerText(), /已取消/)
  await visit('upload', 1)
  await demo('input').setInputFiles({
    name: 'test.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('local'),
  })
  await demo('button').filter({ hasText: '重试' }).click()
  await demo('[role=status]').filter({ hasText: '模拟完成' }).waitFor()
  await visit('tag', 1)
  await demo('button').first().click()
  assert.equal(await page.evaluate(() => document.activeElement.ariaLabel), '移除 开发')
  await visit('tree')
  await demo('button').first().press('ArrowRight')
  assert.equal(await page.evaluate(() => document.activeElement.textContent), '设计规范')
  await visit('accordion', 1)
  await demo('button[aria-expanded=false]').click()
  assert.equal(await demo('[aria-expanded=true]').count(), 3)
  await visit('drawer')
  await demo('button').click()
  await page.locator('dialog.fl-drawer[open]').waitFor()
  await page.keyboard.press('Escape')
  await page.locator('dialog.fl-drawer[open]').waitFor({ state: 'hidden' })
  await visit('popover')
  await demo('button').click()
  await page.locator('.fl-float:visible').waitFor()
  await page.keyboard.press('Escape')
  assert(await demo('button').evaluate((el) => el === document.activeElement))
  await visit('toast')
  await demo('button').click()
  await demo('button').click()
  assert.equal(await page.locator('.fl-toast:visible').count(), 1)
  await visit('progress', 1)
  assert.match(await demo('small').innerText(), /等待确认/)
  await demo('button').click()
  assert.equal((await current()).done, true)
  await visit('result', 1)
  await demo('button').click()
  assert.equal((await current()).tone, 'success')
  assert.equal(await page.locator('.fl-toast,.fl-float,.fl-drawer').count(), 0)
  assert.deepEqual(errors, [])
  console.log(width, 'px — foundation interactions OK')
}
