import assert from 'node:assert/strict'

export const preview = (page) => page.locator('.gl-detail .gl-preview > .starter')
export const cards = (page) => page.locator('.ia-grid .ia-card h2 a')

export async function menu(page, name) {
  await page
    .getByRole('navigation', { name: '主菜单' })
    .getByRole('link', { name, exact: true })
    .click()
}

export async function catalog(page, components = false) {
  const hash = components ? '#components' : '#studio?cat=pages'
  if (new URL(page.url()).hash !== hash) {
    await menu(page, components ? '组件' : '页面模板')
  }
  const prefix = components ? '#components/' : '#studio/page-'
  await cards(page)
    .and(page.locator('[href^="' + prefix + '"]'))
    .first()
    .waitFor()
  assert.equal(new URL(page.url()).hash, hash)
}

export async function openExample(page, id, components = false) {
  await catalog(page, components)
  const path = (components ? '#components/' : '#studio/page-') + id
  const link = page.locator(
    '.ia-card h2 a[href="' + path + '"], .ia-card h2 a[href^="' + path + '?"]',
  )
  const title = await link.innerText()
  await link.click()
  const entry = page.locator('.gl-detail[data-entry="' + id + '"]')
  await entry.locator('.gl-preview > .starter > :first-child').waitFor({ state: 'attached' })
  assert.equal(new URL(page.url()).hash.split('?')[0], path)
  assert.equal(await entry.locator('.gl-intro h1').innerText(), title.trim())
  assert.equal(await preview(page).getAttribute('data-preview-route'), components ? 'controls' : id)
}

export async function panel(page, name) {
  const tab = page.locator('.gl-detail > .gl-tabs').getByRole('button', { name, exact: true })
  await tab.click()
  await tab.and(page.locator('[aria-pressed="true"]')).waitFor()
  const params = new URLSearchParams(new URL(page.url()).hash.split('?')[1])
  assert.equal(params.get('view'), name === '代码' ? 'code' : null)
}
