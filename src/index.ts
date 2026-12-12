import { themes } from './theme-data.js'
import type { ThemeOptions } from './types.js'
export type * from './types.js'
export { themes }

export function themeId(name = 'aurora') {
  const id = Object.keys(themes).find(
    (key) => key === name || themes[key].slug === name.toLowerCase() || themes[key].name === name,
  )
  if (!id) throw new RangeError('未知主题 ' + name)
  return id
}

export function getTokens({ theme, mode = 'light', density = 'regular' }: ThemeOptions = {}) {
  const values = themes[themeId(theme)].variants[`${mode}-${density}`]
  if (!values) throw new RangeError('未知明暗或密度组合')
  return { ...values }
}

export function themeCSS(options: ThemeOptions = {}) {
  return Object.entries(getTokens(options))
    .map(([key, value]) => `--vc-${key}: ${value};`)
    .join('\n')
}

export function applyTheme(element: HTMLElement, options: ThemeOptions = {}) {
  getTokens(options)
  element.classList.add('fl')
  element.dataset.theme = themeId(options.theme)
  element.dataset.mode = options.mode ?? 'light'
  element.dataset.density = options.density ?? 'regular'
}
