import { flatten, pageOf, type StudioState, type ToolOp, type Look } from '@foldlight/ui/canvas'

export function tokens(look?: Look): Look {
  const { theme = 'studio', mode = 'light', density = 'regular', accent, gap, radius } = look || {}
  return { theme, mode, density, accent, gap, radius }
}
export function designSystem(s: StudioState) {
  const source = tokens(pageOf(s).look)
  const pages = s.doc.pages.map((p) => {
    const current = tokens(p.look)
    const differences = (Object.keys(source) as (keyof Look)[]).filter(
      (k) => source[k] !== current[k],
    )
    return {
      id: p.id,
      name: p.name,
      differences,
      locked: flatten(p.children).some((n) => n.locked),
    }
  })
  return { source, pages }
}
export function syncStyles(s: StudioState) {
  const { source, pages } = designSystem(s)
  const ops: ToolOp[] = []
  for (const [i, p] of pages.entries()) {
    if (p.locked || !p.differences.length) continue
    const { background, transition } = s.doc.pages[i].look || {}
    ops.push(
      { action: 'page_open', id: p.id },
      { action: 'page_style', look: { ...source, background, transition } },
    )
  }
  if (ops.length) ops.push({ action: 'page_open', id: s.page })
  return ops
}
