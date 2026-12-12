import assert from 'node:assert/strict'

// Select a real catalog card, not a link in the previous demo's related examples.
export async function openPreview(page, entry, hash = '#components/' + entry) {
  const root = hash.split('/')[0]
  const menu = page.getByRole('navigation', { name: '主菜单' })
  if (new URL(page.url()).hash !== root) {
    await menu
      .locator('a[href="' + root + '"]')
      .first()
      .click()
  }
  if (root === '#studio') await menu.getByRole('link', { name: '页面模板' }).click()
  const card = page
    .locator('main article')
    .locator('a[href="' + hash + '"], a[href^="' + hash + '?"]')
  await card.click()
  await page.locator('[data-entry="' + entry + '"] [data-preview-route]').waitFor()
  assert.equal(new URL(page.url()).hash.split('?')[0], hash)
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), hash)
}
