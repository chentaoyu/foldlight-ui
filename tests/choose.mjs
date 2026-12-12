// Exercise the visible popover, including its scrolling and hit targets.
export async function choose(trigger, value) {
  trigger = trigger.first()
  await trigger.click()
  const list = trigger.locator('..').getByRole('listbox')
  const option =
    typeof value === 'object'
      ? list.getByRole('option', { name: value.label, exact: true })
      : list.locator('[role=option][data-value=' + JSON.stringify(value) + ']')
  await option.click()
  await list.waitFor({ state: 'hidden' })
}
