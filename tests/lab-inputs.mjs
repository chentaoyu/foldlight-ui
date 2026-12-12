import assert from 'node:assert/strict'

export async function inputChecks(page, url) {
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.setDefaultTimeout(4000)
  let section, stage
  async function visit(key, index = 0) {
    await page.goto(url + '#/' + key)
    section = page.locator('#example-' + key + '-' + index)
    stage = section.locator('.stage')
    await stage.waitFor()
  }
  const config = async () => JSON.parse(await section.locator('pre').textContent()).props
  const choose = async (trigger, value) => {
    await trigger.click()
    await page.locator('#choices [data-value="' + value + '"]').click()
  }
  const set = (prop, value) => choose(section.locator('[data-prop=' + prop + ']'), value)
  const button = (name) => stage.getByRole('button', { name, exact: true })
  await visit('form')
  const name = stage.locator('input').first()
  await name.fill('余')
  await name.press('Tab')
  assert.match(await stage.innerText(), /至少 2 个字/)
  await name.fill('余光')
  assert.equal(await name.getAttribute('aria-invalid'), 'false')

  await visit('textarea')
  const area = stage.locator('textarea')
  const height = () => area.evaluate((e) => e.clientHeight)
  const min = await height()
  await area.fill('a\n'.repeat(20))
  assert((await height()) > min)
  assert(await area.evaluate((e) => e.clientHeight < e.scrollHeight))
  await area.fill('')
  assert.equal(await height(), min)

  await visit('number-input', 1)
  const spin = stage.getByRole('spinbutton')
  await spin.press('ArrowUp')
  assert.equal(await spin.inputValue(), '-1.10')
  await spin.press('End')
  assert.equal(await spin.inputValue(), '10.00')
  assert.equal((await config()).value, '10')

  await visit('auto-complete')
  await stage.locator('input').focus()
  await stage.getByRole('option').first().waitFor()
  assert.equal(await stage.getByRole('option').count(), 5)
  await stage.locator('input').press('ArrowUp')
  await stage.locator('input').press('Enter')
  assert.equal((await config()).value, '长沙')
  await visit('auto-complete', 1)
  await stage.locator('input').fill('州')
  await stage.getByText('无匹配建议', { exact: false }).waitFor()

  await visit('cascader')
  await choose(stage.getByRole('button', { name: /城市/ }), '宁波')
  assert.equal((await config()).district, '')
  await choose(stage.getByRole('button', { name: /区县/ }), '海曙区')
  assert.equal((await config()).district, '海曙区')
  await choose(stage.getByRole('button', { name: /省份/ }), '广东')
  assert(await stage.getByRole('button', { name: /区县/ }).isDisabled())

  await visit('tree-select')
  await stage.locator('input[type=text], .fl-control').first().fill('江苏')
  await button('选择匹配城市').click()
  assert.equal((await config()).value, '杭州,南京,苏州,无锡')
  await button('清空').click()
  assert.equal((await config()).value, '')

  await visit('radio')
  assert(await stage.getByRole('radio', { name: '测试' }).isDisabled())
  await section.locator('[data-prop=blocked]').fill('设计,开发')
  assert.equal((await config()).value, '测试')

  await visit('checkbox')
  await stage.getByRole('checkbox', { name: '设计' }).click()
  assert(await stage.getByRole('checkbox', { name: '测试' }).isDisabled())
  await stage.getByRole('checkbox', { name: '开发' }).click()
  assert(await stage.getByRole('checkbox', { name: '测试' }).isEnabled())

  await visit('switch')
  await set('confirm', 'true')
  await stage.getByRole('switch').click()
  await button('取消').click()
  assert.equal((await config()).checked, true)
  await stage.getByRole('switch').click()
  await button('确认').click()
  assert.equal((await config()).checked, false)

  await visit('slider', 1)
  const handles = stage.getByRole('slider')
  await handles.first().press('End')
  assert.equal((await config()).value, '80')
  await handles.last().press('Home')
  assert.equal((await config()).upper, '80')

  await visit('rating')
  await button('清除评分').click()
  assert.equal((await config()).value, '0')
  await stage.getByRole('radio').first().press('Space')
  assert.equal((await config()).value, '1')

  await visit('tag-input')
  await stage.locator('input').evaluate((field) => {
    const event = new Event('paste', { cancelable: true, bubbles: true })
    Object.defineProperty(event, 'clipboardData', {
      value: { getData: () => '折光;设计\n反馈；反馈' },
    })
    field.dispatchEvent(event)
  })
  assert.equal((await config()).value, '折光,极光,设计,反馈')

  await visit('date-picker', 1)
  await button('清空日期').click()
  assert.equal((await config()).value, '')
  await button('近七天').click()
  const dates = (await config()).value.split(',')
  assert.equal(dates.length, 2)
  assert(dates[1] > dates[0])
  assert(dates.every((s) => ![0, 6].includes(new Date(s).getUTCDay())))

  await visit('time-picker')
  await choose(stage.getByRole('button'), '12:00')
  assert.match(await stage.innerText(), /下午 12:00/)
  assert.equal((await config()).value, '12:00')

  await visit('color-picker')
  await set('opacity', '50')
  await stage.locator('input').fill('#112233')
  assert.match(await stage.innerText(), /#11223380/)

  await visit('upload')
  await set('accept', 'pdf')
  const upload = stage.locator('input')
  await upload.setInputFiles({
    name: 'wrong.jpg',
    mimeType: 'image/jpeg',
    buffer: Buffer.from('bad'),
  })
  assert.match(await stage.innerText(), /类型不支持/)
  await set('maxMB', '1')
  await upload.setInputFiles({
    name: 'big.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.alloc(1048577),
  })
  assert.match(await stage.innerText(), /超过 1 MiB/)
  assert.deepEqual(errors, [])
  console.log('16 data-entry enhancements OK')
}
