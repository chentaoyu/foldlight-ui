import { catalog } from '../dist/catalog.js'
import projects from '../projects/catalog.json'
import motionInfo from '../dist/motions.json'
import type { Entry } from './entries'
import { cases, cats, primary, roots, routeFor, type RootName } from './routes'

type Description = {
  id: string
  root: RootName
  cat: string
  title: string
  group: string
  entry?: Entry
  project?: (typeof projects)[number]
  task?: (typeof catalog.cases)[string]
  recipe?: Entry
  live?: string
}
export type Destination = Description & { href: string; index: string }

export function directory(items: Entry[]) {
  const entries = new Map(items.map((e) => [e.id, e]))
  const routes = new Map<string, Destination>()
  const byResource = new Map<string, Destination>()
  function add(d: Description) {
    const href = '#' + d.root + '/' + d.id
    if (routes.has(href) || !Object.hasOwn(cats[d.root], d.cat) || !/^[-\w.]+$/.test(d.id))
      throw Error('Invalid or duplicate destination ' + href)
    const { entry, task, recipe, project } = d
    const index = [
      primary[d.root],
      cats[d.root][d.cat],
      d.title,
      d.id,
      d.group,
      entry?.subtitle,
      entry?.note,
      motionInfo.find((m) => m.id === entry?.id)?.name,
      project?.description,
      project?.hint,
      task?.guard,
      task?.recovery,
      ...(task?.steps ?? []),
      ...Object.keys(task?.motion ?? {}),
      recipe?.id,
      recipe?.title,
      recipe?.subtitle,
      recipe?.note,
      d.live,
    ]
      .join(' ')
      .toLowerCase()
    const detail = { ...d, href, index }
    routes.set(href, detail)
    const resource = entry ?? recipe
    if (resource) {
      if (byResource.has(resource.id) || routeFor(resource) !== href)
        throw Error('Conflicting alias ' + resource.id)
      byResource.set(resource.id, detail)
    }
  }
  for (const entry of items) {
    if (entry.kind === 'templates' || entry.note === '组合用法') continue
    add({
      id: entry.id,
      root: 'components',
      cat: entry.section,
      title: entry.title,
      group: entry.group,
      entry,
    })
  }
  for (const c of cases) {
    const task = catalog.cases[c.title]
    const cat = Object.keys(cats.scenes).find((k) => cats.scenes[k] === task?.project)
    const recipe = c.recipe ? entries.get(c.recipe) : undefined
    if (
      !cat ||
      (c.recipe && recipe?.note !== '组合用法') ||
      projects.some((p) => p.id === c.id) ||
      ['guide', 'coverage'].includes(c.id)
    )
      throw Error('Invalid scene ' + c.id)
    add({ ...c, task, cat, recipe, group: task.project, root: 'scenes' })
  }
  for (const project of projects)
    add({
      id: 'project-' + project.id,
      root: 'studio',
      cat: 'projects',
      title: project.name,
      group: project.category,
      project,
    })
  for (const entry of items)
    if (entry.kind === 'templates')
      add({
        id: 'page-' + entry.id,
        root: 'studio',
        cat: 'pages',
        title: entry.title,
        group: entry.group,
        entry,
      })
  const all = [...routes.values()]
  if (byResource.size !== items.length || cases.length !== Object.keys(catalog.cases).length)
    throw Error('Missing resource destination')
  for (const root of roots)
    for (const cat of Object.keys(cats[root]))
      if (cat !== 'canvas' && !all.some((d) => d.root === root && d.cat === cat))
        throw Error('Empty category ' + root + '/' + cat)
  return { all, routes, byResource }
}
export type Directory = ReturnType<typeof directory>

export function filter(list: Destination[], q: string) {
  const term = q.trim().toLowerCase()
  if (!term) return list
  const exact = (d: Destination) =>
    [d.id, d.title, d.recipe?.id, d.recipe?.title, d.entry?.id].some(
      (v) => v?.toLowerCase() === term,
    )
  return list
    .filter((d) => d.index.includes(term))
    .sort((a, b) => Number(exact(b)) - Number(exact(a)))
}

// v1 stored bare Entry IDs. Keep those keys for backwards compatibility and
// namespace the new scene/project stars so a page like "ledger" stays distinct.
const storage = 'foldlight.saved.v1'
export const savedKey = (d: Destination) => d.entry?.id ?? d.recipe?.id ?? d.href
export function loadSaved(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(storage) || '[]')
    return Array.isArray(value) ? value.filter((v) => typeof v === 'string') : []
  } catch {
    return []
  }
}
export function storeSaved(ids: string[]) {
  try {
    localStorage.setItem(storage, JSON.stringify(ids))
  } catch {
    /* Private mode: keep this session's stars. */
  }
}
