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
    const a = el.querySelector('[href="#' + key + '"]')
    if (innerWidth > 985) el.scrollTop = a.offsetTop - 126
    else el.scrollLeft = a.offsetLeft - 140
  }, key)
  const previous = await pos()
  await aside.locator('[href="#' + key + '"]').click()
  await page.locator('#example-' + key + '-0').waitFor()
  assert.deepEqual(await pos(), previous, 'navigation must not recenter the menu')
  await page.goto(url + '#link')
  const links = page.locator('.sample .stage a')
  await links.first().waitFor()
  for (const [index, target] of ['b', 'icons'].entries()) {
    const [other] = await Promise.all([page.waitForEvent('popup'), links.nth(index).click()])
    await other.waitForURL(url + '#' + target)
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
  const fx = page.locator('#example-i-0 .aurora-fx')
  await fx.waitFor()
  await page.locator('#example-i-0 .effect-tools button').first().click()
  assert.equal(await input.inputValue(), '保留输入内容')
  await fx.waitFor({ state: 'detached' })
  if (width === 1440) {
    const result = await page.evaluate(
      async (keys) => {
        const issues = []
        let checked = 0
        for (const key of keys) {
          await new Promise((resolve) => {
            window.addEventListener('hashchange', resolve, { once: true })
            location.hash = key
          })
          for (const section of document.querySelectorAll('.sample')) {
            const stage = section.querySelector('.stage')
            const select = section.querySelector('[data-prop=effect]')
            const repeat = section.querySelector('.effect-tools button')
            const before = JSON.parse(section.querySelector('pre').textContent).props
            delete before.effect
            for (const [name, cls, count] of [
              ['ripple', 'fx-wave', 2],
              ['sweep', 'fx-beam', 1],
              ['particles', 'fx-mote', 32],
            ]) {
              select.scrollIntoView({ block: 'center' })
              select.click()
              const options = document.querySelectorAll('#choices [role=option]')
              if (options.length !== 3) issues.push(section.id + ' effect count ' + options.length)
              document.querySelector('#choices [data-value="' + name + '"]')?.click()
              const layer = stage.querySelector('.aurora-fx')
              if (
                layer?.dataset.fx !== name ||
                !layer.offsetWidth ||
                !layer.offsetHeight ||
                layer.querySelectorAll('.' + cls).length !== count ||
                layer.getAnimations({ subtree: true }).length !== count + 1
              )
                issues.push(section.id + ' missing ' + name)
              repeat.click()
              if (!stage.querySelector('.aurora-fx') || layer?.isConnected)
                issues.push(section.id + ' replay')
              const after = JSON.parse(section.querySelector('pre').textContent).props
              delete after.effect
              if (JSON.stringify(before) !== JSON.stringify(after))
                issues.push(section.id + ' replay changed props')
              checked++
            }
            section.querySelector('.effect-tools button:last-child').click()
            if (stage.querySelector('.aurora-fx')) issues.push(section.id + ' cleanup')
          }
        }
        return { issues, checked }
      },
      groups.flatMap(([, rows]) => rows.map(([name]) => routeFor(name))),
    )
    assert.deepEqual(result.issues, [])
    assert(result.checked >= 435)
    console.log(result.checked, 'effect combinations and replays OK')
  }
  assert.deepEqual(errors, [])
}
