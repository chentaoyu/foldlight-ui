import { catalog } from './catalog-data.js'
import { getTokens, themeId } from './index.js'
import type { ThemeOptions } from './types.js'
export { catalog }

export function searchVisuals(query: string) {
  const term = query.trim().toLowerCase()
  return Object.entries(catalog.visuals)
    .filter(([id, item]) =>
      [id, item.group, item.name, ...item.details].join(' ').toLowerCase().includes(term),
    )
    .map(([id, item]) => ({ id, ...item }))
}

export function getBrief(
  name: string,
  options: ThemeOptions & { visuals?: string[]; extra?: string[] } = {},
) {
  if (!Object.hasOwn(catalog.cases, name)) throw new RangeError('未知场景 ' + name)
  const scenario = structuredClone(catalog.cases[name])
  const theme = themeId(options.theme ?? scenario.themes[0])
  const { mode = 'light', density = 'regular', visuals = [], extra = [] } = options
  const checks = Object.fromEntries(
    [...new Set([...scenario.checks, ...extra])].sort().map((id) => {
      if (!Object.hasOwn(catalog.elements, id)) throw new RangeError('未知元素 ' + id)
      return [id, [...catalog.elements[id]]]
    }),
  )
  const references = Object.fromEntries(
    visuals.map((id) => {
      if (!Object.hasOwn(catalog.visuals, id)) throw new RangeError('未知视觉参考 ' + id)
      return [id, catalog.visuals[id].name]
    }),
  )
  return {
    version: catalog.version,
    name,
    ...scenario,
    checks,
    references,
    theme,
    variant: `${mode}-${density}`,
    tokens: getTokens({ theme, mode, density }),
  }
}
