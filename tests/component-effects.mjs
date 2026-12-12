import assert from 'node:assert/strict'
import { groups, routeFor } from '../component-lab/foundation/plan.js'

export async function interactionChecks(page, url, width) {
  const errors = []
  page.on('pageerror', (err) => errors.push(err.message))
  page.setDefaultTimeout(5000)
  await page.goto(url)
  const aside = page.locator('aside')
  await aside.locator('a.on').waitFor()
  const pos = () => aside.evaluate((a) => [a.scrollTop, a.scrollLeft])
  const key = width > 985 ? 'date-picker' : 'tabs'
  await aside.evaluate((el, key) => {
    const a = el.querySelector('[href="#/' + key + '"]')
    if (innerWidth > 985) el.scrollTop = a.offsetTop - 126
    else el.scrollLeft = a.offsetLeft - 140
  }, key)
  const previous = await pos()
  await aside.locator('[href="#/' + key + '"]').click()
  await page.locator('#example-' + key + '-0').waitFor()
  assert.deepEqual(await pos(), previous, 'navigation must not recenter the menu')
  await page.goto(url + '#link')
  const links = page.locator('.sample .stage a')
  await links.first().waitFor()
  for (const [index, target] of ['b', 'icons'].entries()) {
    const [other] = await Promise.all([page.waitForEvent('popup'), links.nth(index).click()])
    await other.waitForURL(url + '#/' + target)
    assert.equal(await other.evaluate(() => window.opener === null), true)
    await other.close()
    assert.equal(page.url(), url + '#link')
  }
  await page.goto(url + '#i')
  const inputs = ['#example-i-0 .stage input', '#example-i-2 .stage input', '#i-0-label']
  for (const selector of inputs) {
    const field = page.locator(selector)
    await field.focus()
    assert(
      await field.evaluate((el) =>
        [el, el.closest('.field')].filter(Boolean).every((item) => {
          const style = getComputedStyle(item)
          return (
            style.outlineWidth === '0px' &&
            style.boxShadow === 'none' &&
            style.borderTopWidth === '0px' &&
            getComputedStyle(item, '::after').content === 'none'
          )
        }),
      ),
      selector + ' should be borderless on focus',
    )
  }
  const input = page.locator('#example-i-0 .stage input')
  await input.fill('保留输入内容')
  await page.locator('#i-0-effect').click()
  await page.locator('#choices [data-value=particles]').click()
  const targets = async (selector) =>
    page
      .locator(selector)
      .first()
      .evaluate((root) =>
        root
          .getAnimations({ subtree: true })
          .filter((a) => a.id.startsWith('foldlight:'))
          .map((a) => [
            a.id,
            a.effect.target.tagName,
            a.effect.target.className?.baseVal ?? a.effect.target.className,
          ]),
      )
  const expectPart = async (selector, id) => {
    const results = await targets(selector)
    assert(
      results.some(([key]) => key.endsWith(':' + id)),
      selector + ' ' + id + ' ' + JSON.stringify(results),
    )
  }
  await expectPart('#example-i-0 .stage input', 'focus')
  await page.locator('#example-i-0 .effect-tools button').first().click()
  assert.equal(await input.inputValue(), '保留输入内容')
  const visit = async (key) => {
    await page.goto(url + '#' + key)
    await page.locator('#example-' + key + '-0').waitFor()
  }
  await visit('switch')
  await page.locator('[role=switch]').first().click()
  await expectPart('.fl-thumb', 'thumb')
  const toggle = page.locator('[role=switch]').first()
  await toggle.evaluate((el) => {
    el.click()
    el.click()
  })
  assert.equal((await targets('.fl-thumb')).filter(([id]) => id.endsWith(':thumb')).length, 1)
  assert.equal(await toggle.getAttribute('aria-checked'), 'false')
  await toggle.press('Space')
  await expectPart('.fl-thumb', 'thumb')
  assert.equal(await toggle.getAttribute('aria-checked'), 'true')
  await page.locator('[role=switch]').nth(1).click()
  await page.locator('#example-switch-1 small').filter({ hasText: '已恢复' }).waitFor()
  await expectPart('#example-switch-1 .fl-thumb', 'thumb')
  if (width === 1440) {
    // Check the rendered thumb shape at mid-travel, not just animation names.
    const ratios = await page.locator('#example-switch-0').evaluate((section) => {
      const thumb = section.querySelector('.fl-thumb')
      return ['ripple', 'sweep', 'particles'].map((id) => {
        section.querySelector('[data-prop=effect]').click()
        document.querySelector('#choices [data-value=' + id + ']').click()
        thumb.getAnimations().forEach((a) => a.finish())
        section.querySelector('[role=switch]').click()
        const animation = thumb.getAnimations().find((a) => a.id.endsWith(':thumb'))
        animation.pause()
        animation.currentTime = animation.effect.getTiming().duration / 2
        const ratio =
          thumb.getBoundingClientRect().width / parseFloat(getComputedStyle(thumb).width)
        animation.finish()
        return ratio
      })
    })
    assert(
      ratios[0] > 0.75 && ratios[0] < 1 && ratios[1] > 1.4 && ratios[2] < 0.6,
      JSON.stringify(ratios),
    )
  }
  await visit('tabs')
  await page.locator('#example-tabs-0 [role=tab]').nth(1).click()
  await expectPart('#example-tabs-0 [aria-selected=true]', 'selection')
  await expectPart('#example-tabs-0 [role=tabpanel]:visible', 'tab')
  await visit('b')
  await page.locator('#example-b-0 .sample-button').click()
  await expectPart('#example-b-0 .sample-button', 'press')
  await visit('s')
  await page.locator('#example-s-0 .stage .choice-button').click()
  await expectPart('#choices [role=option]', 'item')
  await page.locator('#choices [data-value=blue]').click()
  await expectPart('#example-s-0 .stage .choice-button span', 'selection')
  await visit('progress')
  await page.locator('#example-progress-0 .stage button').click()
  await expectPart('[role=progressbar] span', 'fill')
  assert.equal(await page.locator('[role=progressbar]').first().getAttribute('aria-valuenow'), '55')
  await visit('t')
  await page.locator('#example-t-0 .compact-btn').click()
  await expectPart('#example-t-0 tr:has(.jump) td:last-child span', 'value')
  assert.equal((await targets('#example-t-0 tbody tr:not(:has(.jump))')).length, 0)
  await visit('list')
  await page.locator('#example-list-0 .stage li').nth(1).locator('button').first().click()
  await expectPart('#example-list-0 li:has([aria-pressed=true])', 'selection')
  await visit('auto-complete')
  await page.locator('#example-auto-complete-0 .stage input').fill('上')
  await page.locator('#example-auto-complete-0 [role=option]').waitFor()
  await expectPart('#example-auto-complete-0 [role=option]', 'option')
  await visit('accordion')
  await page.locator('#example-accordion-0 .stage button[aria-expanded=false]').first().click()
  await expectPart('#example-accordion-0 .fl-fold:visible', 'expand')
  await visit('drawer')
  await page.locator('#example-drawer-0 .stage button').click()
  await expectPart('dialog[open]', 'enter')
  await page.keyboard.press('Escape')
  await expectPart('dialog[open]', 'exit')
  await page.locator('dialog[open]').waitFor({ state: 'hidden' })
  if (width === 1440) {
    const result = await page.evaluate(
      async (keys) => {
        const issues = []
        let checked = 0
        for (const key of keys) {
          document.querySelector('aside a[href="#/' + key + '"]').click()
          for (
            let frame = 0;
            document.querySelector('main').dataset.page !== key && frame < 30;
            frame++
          )
            await new Promise(requestAnimationFrame)
          if (document.querySelector('main').dataset.page !== key)
            throw Error('Menu navigation failed: ' + key)
          for (const section of document.querySelectorAll('.sample')) {
            const stage = section.querySelector('.stage')
            const select = section.querySelector('[data-prop=effect]')
            const repeat = section.querySelector('.effect-tools button')
            const before = JSON.parse(section.querySelector('pre').textContent).props
            delete before.effect
            const effects = () =>
              stage.getAnimations({ subtree: true }).filter((a) => a.id.startsWith('foldlight:'))
            for (const name of ['ripple', 'sweep', 'particles']) {
              select.scrollIntoView({ block: 'center' })
              select.click()
              const options = document.querySelectorAll('#choices [role=option]')
              if (options.length !== 3) issues.push(section.id + ' effect count ' + options.length)
              document.querySelector('#choices [data-value="' + name + '"]')?.click()
              const active = effects()
              if (
                !active.length ||
                active.some(
                  (a) =>
                    !a.id.startsWith('foldlight:' + name + ':') ||
                    a.effect.target.matches('.stage,.fl-demo,.aurora-fx') ||
                    !a.effect.target.getClientRects().length,
                )
              )
                issues.push(section.id + ' missing actual part ' + name)
              if (stage.querySelector('.aurora-fx,.fx-mote,.fx-wave,.fx-beam'))
                issues.push(section.id + ' external overlay')
              repeat.click()
              if (!effects().length || effects().some((a) => active.includes(a)))
                issues.push(section.id + ' replay')
              const after = JSON.parse(section.querySelector('pre').textContent).props
              delete after.effect
              if (JSON.stringify(before) !== JSON.stringify(after))
                issues.push(section.id + ' replay changed props')
              checked++
            }
            section.querySelector('.effect-tools button:last-child').click()
            if (effects().length) issues.push(section.id + ' cleanup')
          }
        }
        return { issues, checked }
      },
      groups.flatMap(([, rows]) => rows.map(([name]) => routeFor(name))),
    )
    assert.deepEqual(result.issues.slice(0, 12), [], result.issues.length + ' interaction failures')
    assert(result.checked >= 447)
    console.log(result.checked, 'effect combinations and replays OK')
  }
  assert.deepEqual(errors, [])
}
