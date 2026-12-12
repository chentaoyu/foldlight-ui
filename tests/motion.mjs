import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { motionIds } from '@foldlight/ui/motion'
import * as animation from '@foldlight/ui/animation'
import * as effects from '@foldlight/ui/effects'
import * as particles from '@foldlight/ui/particles'
import * as ui from '@foldlight/ui/react'
import { choose } from './choose.mjs'

const registry = new Map()
for (const [pkg, exports] of Object.entries({ animation, effects, particles })) {
  for (const [name, Component] of Object.entries(exports)) {
    const id = Component.motionId
    assert.ok(!registry.has(id), id)
    assert.equal(Component.displayName, name)
    assert.ok(renderToString(createElement(Component)).includes('data-fl-motion="' + id + '"'))
    registry.set(id, { name, pkg })
  }
}
assert.deepEqual([...registry.keys()].sort(), [...motionIds].sort())
assert.equal(registry.size, 111)
const mapping = JSON.parse(readFileSync('projects/motions.json'))
const actual = new Set()
for (const steps of Object.values(mapping)) {
  const groups = new Set()
  for (const id of Object.values(steps).flat()) {
    actual.add(id)
    groups.add(registry.get(id).pkg)
  }
  assert.deepEqual(groups, new Set(['animation', 'effects', 'particles']))
}
assert.equal(Object.keys(mapping).length, 6)
const browser = await chromium.launch({
  channel: 'chrome',
  ...(process.env.LIVE && process.env.HTTPS_PROXY
    ? { proxy: { server: new URL(process.env.HTTPS_PROXY).origin } }
    : {}),
})
const url = process.env.FOLDLIGHT_URL || pathToFileURL('preview/foldlight-ui.html').href
const errors = []
try {
  const mounted = new Set()
  for (const width of [1440, 390, 320]) {
    const page = await browser.newPage({
      viewport: { width, height: 910 },
      reducedMotion: 'reduce',
      offline: !process.env.FOLDLIGHT_URL,
    })
    page.setDefaultTimeout(7000)
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      // Chromium on hosted Linux runners reports a synchronous readback when
      // inspecting WebGL frames. Keep this driver diagnostic in the build log.
      if (
        m.type() === 'warning' &&
        /^\[\.WebGL-0x[0-9a-f]+\]GL Driver Message \(OpenGL, Performance, [^)]+\): GPU stall due to ReadPixels/i.test(
          m.text(),
        )
      ) {
        console.warn(m.text())
        return
      }
      if (['warning', 'error'].includes(m.type())) errors.push(m.text().slice(0, 150))
    })
    const button = (name) => page.getByRole('button', { name, exact: true })
    const fit = async () =>
      assert.ok(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        page.url() + ' overflow',
      )
    const go = async (id) => page.goto(url + '#components/' + id, { timeout: 60000 })
    await page.goto(url + '#components', { timeout: 60000 })
    const ids = () =>
      page.locator('.ia-grid .gl-thumb').evaluateAll((els) => els.map((el) => el.dataset.id))
    const union = []
    for (const [cat, pkg, count] of [
      ['motion', 'animation', 52],
      ['effects', 'effects', 45],
      ['particles', 'particles', 14],
    ]) {
      const href = '#components?cat=' + cat
      await page.locator('header a[href="' + href + '"]').click()
      await page
        .locator('.ia-grid a[href$="?cat=' + cat + '"]')
        .first()
        .waitFor()
      assert.equal(new URL(page.url()).hash, href)
      const cards = await ids()
      assert.equal(cards.length, count, cat)
      assert.deepEqual(
        cards.sort(),
        Array.from(registry.keys())
          .filter((id) => registry.get(id).pkg === pkg)
          .sort(),
      )
      union.push(...cards)
      await fit()
    }
    assert.deepEqual(union.sort(), [...motionIds].sort())
    await page.locator('.ia-filters a[href="#components?panel=lab"]').click()
    await page.locator('.lab-stage canvas').waitFor()
    assert.match(await page.title(), /Foldlight/)
    assert.equal(await page.locator('vite-error-overlay').count(), 0)
    assert.deepEqual((await ids()).sort(), union)
    await fit()
    await button('极光帷幕').first().click()
    await page.locator('.lab-stage [data-fl-motion="aurora"] canvas').waitFor()
    await page.locator('.lab-stage a').click()
    await page.locator('.gl-detail h1').filter({ hasText: '极光帷幕' }).waitFor()
    assert.equal(new URL(page.url()).hash, '#components/aurora')
    await go('sphere')
    const canvas = page.locator('.gl-preview canvas')
    await canvas.waitFor()
    const snapshot = () => canvas.evaluate((c) => c.toDataURL())
    const still = await snapshot()
    await page.waitForTimeout(110)
    assert.equal((await snapshot()) === still, true, 'reduced motion')
    const density = page.getByRole('slider', { name: /粒子密度/ })
    await density.press('Home')
    await page.waitForFunction(
      (old) => document.querySelector('.gl-preview canvas')?.toDataURL() !== old,
      still,
    )
    await button('靛蓝').click()
    await page.getByRole('switch', { name: '反向' }).click()
    await choose(page.getByRole('combobox', { name: '触发' }), 'click')
    await canvas.waitFor()
    const frozen = await snapshot()
    await canvas.click()
    await page.waitForFunction(
      (old) => document.querySelector('.gl-preview canvas')?.toDataURL() !== old,
      frozen,
    )
    await fit()
    await button('代码').click()
    const source = await page.locator('.gl-detail pre code').innerText()
    for (const fragment of [
      'ParticleSphere',
      '@foldlight/ui/particles',
      'direction="reverse"',
      'density={10}',
      'trigger="click"',
      'color="#5371ef"',
    ])
      assert.ok(source.includes(fragment), fragment)
    await button('属性 API').click()
    assert.match(await page.locator('.gl-detail table').innerText(), /density/)
    await fit()
    if (width === 1440) {
      // Avoid the browser navigation rate limit on a long sweep.
      for (const [id, { name, pkg }] of registry) {
        if (mounted.size && mounted.size % 30 === 0) await page.reload()
        await go(id)
        const root = page.locator('.gl-preview [data-fl-motion="' + id + '"]')
        await root.locator('svg,canvas,#art').first().waitFor({ state: 'attached' })
        const art = await root.evaluate((host) => {
          const pane = host.firstElementChild.firstElementChild
          if (pane.shadowRoot) return !!pane.shadowRoot.querySelector('#art')?.childElementCount
          const c = pane.querySelector('canvas')
          if (c) return c.getContext('2d').getImageData(2, 2, 1, 1).data[3] > 0
          return !!pane.querySelector('svg')?.childElementCount && !pane.innerHTML.includes('NaN')
        })
        assert.ok(art, id + ' empty')
        mounted.add(id)
        const progress = page.getByRole('slider', { name: /进度/ })
        await progress.press('Home')
        assert.equal(await progress.inputValue(), '0', id)
        await button('代码').click()
        const code = await page.locator('.gl-detail > pre code').innerText()
        assert.equal(new URL(page.url()).hash, '#components/' + id + '?view=code')
        assert.ok(code.includes('progress={0}'), id)
        assert.ok(code.includes('import { ' + name + " } from '@foldlight/ui/" + pkg + "'"), id)
        await button('属性 API').click()
        await page.locator('.gl-detail > table caption').waitFor()
        assert.equal(new URL(page.url()).hash, '#components/' + id + '?view=api')
        assert.match(await page.locator('.gl-detail > table').innerText(), /speed \/ duration/)
      }
    }
    assert.deepEqual(mounted, new Set(motionIds))
    await page.goto(url + '#studio?cat=projects')
    await page.locator('.ia-filters a[href="#studio?cat=projects&panel=coverage"]').click()
    await page.locator('.project-index').waitFor()
    assert.equal(
      await page.locator('.project-index article').count(),
      Object.keys(ui).length + mounted.size,
    )
    // The lab implements every motion. Business projects only link the effects they use.
    const status = await page.locator('.project-filters [role=status]').innerText()
    assert.equal(
      status.replace(/\s+/g, ' '),
      '业务项目 · ' +
        Object.keys(ui).length +
        ' UI · ' +
        actual.size +
        ' 动效 动效实验室 · ' +
        registry.size +
        ' 动效',
    )
    const rows = await page
      .locator('.project-index article')
      .evaluateAll((articles) =>
        articles.map((article) => [
          article.querySelector('a.project-key').hash,
          Array.from(article.querySelectorAll('.project-links a'), (a) => a.hash),
        ]),
      )
    const matrix = new Map(rows)
    assert.equal(matrix.size, rows.length)
    for (const id of motionIds) {
      const key = '#components/' + id
      const projects = Object.entries(mapping)
        .filter(([, steps]) => Object.values(steps).flat().includes(id))
        .map(([project]) => '#studio/project-' + project)
      assert.deepEqual(matrix.get(key)?.sort(), [key, ...projects].sort(), key)
    }
    await page.getByLabel('查找组件').fill('ParticleSphere')
    await page.locator('.project-index a[href="#studio/project-stage"]').click()
    await page.locator('.project-live [data-fl-motion="aurora"] canvas').waitFor()
    assert.equal(new URL(page.url()).hash, '#studio/project-stage')
    await fit()
    console.log(width, 'PASS lab, settings, code, docs and project link')
    await page.close()
  }
  assert.deepEqual(errors, [])
  console.log(
    'Business',
    Object.keys(ui).length,
    'UI +',
    actual.size,
    'motion. Lab',
    mounted.size,
    '/',
    registry.size,
  )
} finally {
  await browser.close()
}
