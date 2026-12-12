import assert from 'node:assert/strict'
import { chromium, webkit, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { details, recipes } from './ia-catalog.mjs'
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
const base = live || pathToFileURL('preview/foldlight-ui.html').href
const components = details.filter((r) => r.root === 'components')
const pages = details.filter((r) => r.cat === 'pages')
const scenes = details.filter((r) => r.root === 'scenes')
const examples = [...components, ...pages, ...recipes]
const entryId = (row) => row.legacy.split('/').at(-1)
assert.equal(examples.length, 264)
assert.equal(new Set(examples.map(entryId)).size, 264)
const engine = process.env.ENGINE || 'chromium'
const b = await { chromium, webkit, firefox }[engine].launch(
  engine === 'chromium' ? { channel: 'chrome' } : {},
)
try {
  for (const width of [1440, 390, 320]) {
    let id = 'home'
    const errors = []
    async function open() {
      const page = await b.newPage({
        viewport: { width, height: 900 },
        offline: !live,
        reducedMotion: 'reduce',
      })
      page.setDefaultTimeout(5000)
      page.on('pageerror', (e) => errors.push([id, e.message.slice(0, 130)]))
      page.on('console', (m) => {
        if (m.type() === 'error') errors.push([id, m.text().slice(0, 120)])
      })
      await page.goto(base, { timeout: 55000 })
      await page.locator('.ia-hero').waitFor()
      return page
    }
    let page = await open()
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
    const menu = (name) => page.locator('header.ia-top').getByRole('link', { name, exact: true })
    const grid = page.locator('.ia-grid[data-list]')
    const cards = grid.locator('article.ia-card')
    const links = cards.locator('.ia-pad > h2 > a')
    async function catalog(rows) {
      await grid.locator('.ia-pad > h2 > a[href^="' + rows[0].hash + '"]').waitFor()
      assert.deepEqual(
        await links.evaluateAll((els) => els.map((a) => a.hash.split('?')[0])),
        rows.map((r) => r.hash),
      )
      assert.deepEqual(
        await cards.locator('.gl-thumb').evaluateAll((els) => els.map((el) => el.dataset.id)),
        rows.filter((r) => r.root !== 'scenes').map(entryId),
      )
      await fit()
    }
    const fit = async () =>
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        width + ' overflow ' + id,
      )
    await fit()
    await menu('Studio').click()
    await menu('页面模板').click()
    await catalog(pages)
    await menu('场景').click()
    await catalog(scenes)
    await menu('组件').click()
    await catalog(components)
    await grid.locator('.gl-thumb[data-id=sphere] canvas').waitFor()
    assert.equal(await page.locator('.gallery').getAttribute('data-paused'), 'true')
    await button('列表视图').click()
    assert.equal(await grid.getAttribute('data-list'), 'true')
    assert.equal(await cards.count(), 189)
    assert.equal(await cards.locator('.gl-thumb').count(), 0)
    await button('收藏点云球体').click()
    await page.reload({ timeout: 55000 })
    await button('取消收藏点云球体').waitFor()
    await button('我的收藏').click()
    const favorites = page.locator('.ia-finder [role=option]')
    await favorites.first().waitFor()
    assert.equal(await favorites.count(), 1)
    assert.equal(await favorites.getAttribute('href'), '#components/sphere')
    await favorites.click()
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
      (previous) => document.querySelector('.gl-preview canvas')?.toDataURL() !== previous,
      paused,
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
    await menu('Foldlight UI 首页').click()
    await page.locator('.ia-hero').waitFor()
    assert.equal(new URL(page.url()).hash, '#home')
    await page.keyboard.press('/')
    await page.getByLabel('搜索组件、场景、模板').fill('联动下拉')
    await page.locator('.ia-finder [role=option][href="#scenes/booking"]').waitFor()
    await page.keyboard.press('Escape')
    await menu('场景').click()
    const search = page.getByLabel('在当前分类搜索')
    await search.fill('联动下拉')
    await search.press('Enter')
    await page.locator('.case-page [data-entry=Regions]').waitFor()
    await choose(page.getByRole('combobox', { name: '区域' }), { label: '华南' })
    assert.match(await page.getByRole('combobox', { name: '城市' }).innerText(), /广州/)
    await fit()
    await page.locator('.case-page .gl-intro .gl-back').click()
    await links.first().waitFor()
    assert.equal(await search.inputValue(), '联动下拉')
    assert.equal(await cards.count(), 1)
    await menu('组件').click()
    await menu('粒子').click()
    await grid.locator('a[href$="?cat=particles"]').first().waitFor()
    assert.equal(await cards.count(), 14)
    await links.last().evaluate((a) => a.scrollIntoView({ block: 'center' }))
    const scroll = await page.evaluate(() => scrollY)
    assert(scroll > 100)
    await links.last().click()
    await page.locator('.gl-preview').waitFor()
    await page.getByRole('link', { name: '下一个示例' }).click()
    await page.locator('.gl-detail h1').filter({ hasText: '点云球体' }).waitFor()
    assert.equal(new URL(page.url()).hash, '#components/sphere?cat=particles')
    await page.locator('.detail-nav .gl-back').click()
    await links.last().waitFor()
    assert(Math.abs((await page.evaluate(() => scrollY)) - scroll) <= 1, 'particle list scroll')
    await go('#components/Select')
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
      for (const [i, row] of examples.entries()) {
        const key = entryId(row)
        id = key
        // Split long sweeps across documents to stay below browser navigation throttles.
        if (i && i % 70 === 0) {
          const prev = page
          page = await open()
          await prev.close()
        }
        await go(row.hash)
        const panel = page.locator('.gl-detail[data-entry="' + key + '"]')
        await panel.waitFor()
        if (row.cat === 'recipe') {
          assert.equal(await panel.locator('h2').first().innerText(), row.title)
          assert.equal(
            await page.locator('.case-page h1').innerText(),
            scenes.find((s) => s.hash === row.hash).title,
          )
        } else {
          const list = row.cat === 'pages' ? pages : components
          assert.equal(await panel.locator('.gl-intro h1').innerText(), row.title)
          assert.equal(
            await panel.locator('.detail-nav small').textContent(),
            list.indexOf(row) + 1 + ' / ' + list.length,
          )
        }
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
        await panel
          .locator('.gl-tabs')
          .getByRole('button', {
            name: row.cat === 'recipe' ? '查看组合代码' : '代码',
            exact: true,
          })
          .click()
        const source = await panel.locator(':scope > pre code').innerText()
        assert.equal(new URL(page.url()).hash, row.hash + '?view=code')
        if (key === 'html') {
          assert.match(source, /<!doctype html>/i)
        } else {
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
      console.log(
        'PASS all',
        examples.length,
        'detail routes including',
        motionIds.length,
        'motions',
      )
    }
    for (const [hash, entry, kind] of [
      ['#components/Select', 'Select', 'Select'],
      ['#components/sphere', 'sphere', 'fx:sphere'],
      ['#scenes/booking', 'Regions', 'recipe:Regions'],
    ]) {
      id = entry
      await go(hash)
      await page.locator('.gl-detail[data-entry="' + entry + '"] button.gl-send').click()
      await page.locator('.fs-editor [data-selected][data-kind="' + kind + '"]').waitFor()
      assert.equal(new URL(page.url()).hash, '#studio/canvas')
      await fit()
    }
    assert.deepEqual(errors, [])
    console.log('PASS gallery', engine, width, live ? 'Pages' : 'offline')
    await page.close()
  }
} finally {
  await b.close()
}
