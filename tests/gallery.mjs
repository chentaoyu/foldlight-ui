import assert from 'node:assert/strict'
import { chromium, webkit, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { choose } from './choose.mjs'
import { motionIds } from '../dist/motion.js'
import * as animations from '../dist/animation.js'
import * as effects from '../dist/effects.js'
import * as particles from '../dist/particles.js'
const motionEntries = new Map(
  Object.entries({ animation: animations, effects, particles }).flatMap(([pkg, group]) =>
    Object.values(group).map((component) => [component.motionId, pkg]),
  ),
)
const live = process.env.FOLDLIGHT_URL
const engine = process.env.ENGINE || 'chromium'
const b = await { chromium, webkit, firefox }[engine].launch(
  engine === 'chromium' ? { channel: 'chrome' } : {},
)
try {
  for (const width of [1440, 390, 320]) {
    let page = await b.newPage({
      viewport: { width, height: 900 },
      offline: !live,
      reducedMotion: 'reduce',
    })
    page.setDefaultTimeout(5000)
    let id = 'gallery'
    const errors = []
    page.on('pageerror', (e) => errors.push([id, e.message.slice(0, 130)]))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push([id, m.text().slice(0, 120)])
    })
    await page.goto(live || pathToFileURL('preview/foldlight-ui.html').href, { timeout: 55000 })
    const button = (name) => page.getByRole('button', { name, exact: true })
    const go = async (hash) => {
      await page.evaluate((h) => (location.hash = h), hash)
      await page
        .waitForFunction((h) => location.hash === h, hash)
        .catch(async (err) => {
          console.log('route failure', hash, page.url(), errors.slice(-2))
          throw err
        })
    }
    const tiles = page.locator('.gl-tile')
    await tiles.first().waitFor()
    const ids = await page.locator('.gl-thumb').evaluateAll((els) => els.map((el) => el.dataset.id))
    assert.equal(new Set(ids).size, 264)
    assert.equal(await page.locator('.gallery').getAttribute('data-paused'), 'true')
    const fit = async () =>
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        width + ' overflow ' + id,
      )
    await fit()
    await button('列表视图').click()
    await button('收藏点云球体').click()
    await page.reload({ timeout: 55000 })
    await button('取消收藏点云球体').waitFor()
    if (width <= 900) await button('打开分类').click()
    await page.locator('.gl-rail a[href="#gallery/favorites"]').click()
    await page.waitForFunction(() => document.querySelectorAll('.gl-tile').length === 1)
    await page.locator('.gl-caption a').first().click()
    const canvas = page.locator('.gl-preview canvas')
    await canvas.waitFor()
    await fit()
    const data = () => canvas.evaluate((c) => c.toDataURL())
    const original = await data()
    await choose(page.getByRole('combobox', { name: '主题' }), '02')
    await page.waitForFunction(
      (previous) => document.querySelector('.gl-preview canvas')?.toDataURL() !== previous,
      original,
    )
    await button('切换深色').click()
    await page.locator('.gallery[data-dark=true]').waitFor()
    const paused = await data()
    await button('播放').click()
    await page.waitForFunction(
      () => document.querySelector('.gl-controls input[type=range]').value !== '42',
    )
    await button('暂停').click()
    assert.notEqual(await data(), paused)
    const still = await data()
    await page.waitForTimeout(90)
    assert.equal((await data()) === still, true)
    await choose(page.getByRole('combobox', { name: '速度' }), '2')
    await page.getByRole('slider', { name: /进度/ }).press('Home')
    assert.equal(await page.getByRole('slider', { name: /进度/ }).inputValue(), '0')
    await button('代码').click()
    assert.match(await page.locator('pre').innerText(), /ParticleSphere[\s\S]*speed=\{2\}/)
    assert.match(await page.locator('pre').innerText(), /theme="cinnabar"/)
    assert.match(await page.locator('pre').innerText(), /mode="dark"/)
    await button('切换浅色').click()
    await page.locator('.gl-logo').click()
    await tiles.first().waitFor()
    if (width <= 900) await button('打开分类').click()
    else await page.keyboard.press('/')
    await page.getByLabel('搜索示例').fill('联动下拉')
    await page.getByLabel('搜索示例').press('Enter')
    await choose(page.getByRole('combobox', { name: '区域' }), { label: '华南' })
    assert.match(await page.getByRole('combobox', { name: '城市' }).innerText(), /广州/)
    await fit()
    await page.locator('.gl-back').first().click()
    await tiles.first().waitFor()
    assert.equal(await tiles.count(), 1)
    await page.locator('.gl-logo').click()
    await page.locator('.gl-tabs [href="#gallery/particles"]').click()
    await page.waitForFunction(() => document.querySelectorAll('.gl-tile').length === 14)
    await page.locator('.gl-caption a').last().click()
    await page.locator('.gl-preview').waitFor()
    await page.getByRole('link', { name: '下一个示例' }).click()
    await page.locator('.gl-detail h1').filter({ hasText: '点云球体' }).waitFor()
    await page.locator('.gl-back').first().click()
    await tiles.first().waitFor()
    assert(await page.evaluate(() => scrollY > 100))
    await go('#gallery/form/Select')
    await button('属性 API').click()
    assert.match(await page.locator('.gl-detail table').innerText(), /multiple/)
    await button('预览').click()
    await button('手机宽度').click()
    await page.getByRole('switch', { name: '多选', exact: true }).click()
    await button('代码').click()
    assert.match(await page.locator('pre').innerText(), /区域" multiple defaultValue/)
    await button('预览').click()
    await choose(page.getByRole('combobox', { name: '主题' }), '01')
    await button('切换深色').click()
    assert.equal(await page.locator('.gl-preview>.starter').getAttribute('data-mode'), 'dark')
    await fit()
    if (width === 1440) {
      for (const key of ids) {
        id = key
        // Split long sweeps across documents to stay below browser navigation throttles.
        if (ids.indexOf(key) > 0 && ids.indexOf(key) % 70 === 0) {
          const prev = page
          page = await b.newPage({
            viewport: { width, height: 900 },
            offline: !live,
            reducedMotion: 'reduce',
          })
          page.setDefaultTimeout(5000)
          page.on('pageerror', (e) => errors.push([id, e.message.slice(0, 130)]))
          page.on('console', (m) => {
            if (m.type() === 'error') errors.push([id, m.text().slice(0, 120)])
          })
          await page.goto(live || pathToFileURL('preview/foldlight-ui.html').href, {
            timeout: 55000,
          })
          await page.locator('.gl-tile').first().waitFor()
          await prev.close()
        }
        await go('#gallery/all/' + key)
        await page
          .waitForFunction(
            (k) =>
              document.querySelector('.gl-detail h1') &&
              document.querySelector('.gl-detail .gl-row small').textContent.trim() ===
                k + ' / 264',
            ids.indexOf(key) + 1,
          )
          .catch(async (err) => {
            console.log(
              id,
              page.url(),
              await page.locator('.gl-row').allTextContents(),
              errors.slice(-2),
            )
            throw err
          })
        if (motionIds.includes(key)) {
          await page.locator('.gl-preview .gl-film>div').waitFor()
          await page.getByRole('slider').first().press('End')
        } else {
          const sample = page.locator('.gl-preview>.starter')
          await sample.waitFor()
          const framed = await sample
            .locator('input, textarea, button, [role=combobox], [role=tab], [contenteditable=true]')
            .evaluateAll((els) =>
              els
                .filter((el) => {
                  const css = getComputedStyle(el)
                  return (
                    el.getClientRects().length &&
                    css.visibility !== 'hidden' &&
                    css.opacity !== '0' &&
                    [
                      css.borderTopWidth,
                      css.borderRightWidth,
                      css.borderBottomWidth,
                      css.borderLeftWidth,
                    ].some((v) => parseFloat(v) > 0)
                  )
                })
                .map((el) => el.outerHTML.slice(0, 90)),
            )
          assert.deepEqual(framed, [], id + ' has framed controls ' + framed.join(', '))
        }
        await button('代码').click()
        const source = await page.locator('.gl-detail pre code').innerText()
        if (key !== 'html') {
          // Hand-drawn SVG recipes only use the stylesheet.
          const entry = motionEntries.get(key) ?? 'style.css'
          assert.ok(source.includes('@foldlight/ui/' + entry), key + ' import')
          for (const [, specifier] of source.matchAll(/(?:from|import)\s+['"](@[^'"]+)['"]/g)) {
            assert.ok(specifier.startsWith('@foldlight/ui/'), key + ' imports ' + specifier)
          }
          const url = await page.locator('.gl-install a').getAttribute('href')
          const version = (await page.locator('.version').textContent()).slice(1)
          assert.ok(url.endsWith('/foldlight-ui-' + version + '.tgz'))
        }
        await fit()
        if (errors.length) throw new Error(JSON.stringify(errors.slice(0, 4)))
      }
      console.log('PASS all', ids.length, 'detail routes including', motionIds.length, 'motions')
    }
    assert.deepEqual(errors, [])
    console.log('PASS gallery', engine, width, live ? 'Pages' : 'offline')
    await page.close()
  }
} finally {
  await b.close()
}
