import { chromium } from 'playwright'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const b = await chromium.launch({ channel: 'chrome' })
try {
  const page = await b.newPage({ offline: true, reducedMotion: 'reduce' })
  await page.goto(pathToFileURL('preview/foldlight-ui.html').href + '#dashboard')
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.textContent), '跳到预览')
  await page.keyboard.press('Enter')
  assert.equal(await page.evaluate(() => document.activeElement.id), 'display')
  await page.addScriptTag({ path: 'node_modules/axe-core/axe.min.js' })
  const failures = []
  for (const key of ['dashboard', 'builder', 'workspace', 'controls', 'opened']) {
    if (key === 'controls')
      await page.getByRole('link', { name: '组件工作台', exact: true }).click()
    else if (key === 'opened') await page.getByRole('combobox', { name: '项目类型' }).click()
    else await page.locator('.layouts button[title="' + key + '"]').click()
    const route = key === 'opened' ? 'controls' : key
    await page.locator('.starter[data-preview-route="' + route + '"]').waitFor()
    assert.equal(
      await page
        .locator('.starter button')
        .first()
        .evaluate((el) => getComputedStyle(el).transitionDuration),
      '0s',
    )
    const issues = await page.evaluate(async () =>
      (
        await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
        })
      ).violations.map((v) => [v.id, v.nodes.length, v.nodes[0].target, v.nodes[0].failureSummary]),
    )
    console.log(key, issues)
    failures.push(...issues)
  }
  await page.getByRole('link', { name: 'Studio', exact: true }).click()
  await page.locator('.fs-frame').waitFor()
  const studio = await page.evaluate(async () =>
    (await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary]))
  console.log('studio',studio)
  failures.push(...studio)
  assert.equal(failures.length, 0)
} finally {
  await b.close()
}
