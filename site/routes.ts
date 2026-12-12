import { sections, type Entry } from './entries'
import api from './props.json'
import projects from '../projects/catalog.json'
import { templateRoute } from './studio/transfer'

export const liveExamples = ['sphere', 'P02', 'P09', 'P10', 'Dialog']
export const isMotion = (s: string) => ['lab', 'motion', 'particles', 'effects'].includes(s)
export const link = (s: string, id?: string) => '#gallery/' + s + (id ? '/' + id : '')
export function resolve(hash: string, items: Entry[], names: string[]) {
  if (!hash || hash === '#home' || hash === '#gallery') return hash
  const [base, section, id, panel, ...rest] = hash.split('/')
  if (['#studio', '#builder'].includes(hash.split('?')[0])) return hash
  if (base === '#gallery' && !rest.length && Object.hasOwn(sections, section)) {
    if (id === undefined) return hash
    const entry = items.find((e) => e.id === id)
    if (!entry) return null
    if (panel !== undefined && !['code', 'api', 'live'].includes(panel)) return null
    if (panel === 'api' && !Object.hasOwn(api, id) && !isMotion(entry.kind)) return null
    if (panel === 'live' && !liveExamples.includes(entry.id)) return null
    const valid =
      ['all', 'favorites', entry.section, entry.kind].includes(section) ||
      (section === 'lab' && isMotion(entry.kind))
    return link(valid ? section : entry.section, entry.id) + (panel ? '/' + panel : '')
  }
  if (
    base === '#scenes' &&
    id === undefined &&
    (section === undefined || ['guide', 'coverage', ...projects.map((p) => p.id)].includes(section))
  )
    return hash
  if (
    base === '#controls' &&
    id === undefined &&
    (section === undefined || names.includes(section))
  )
    return hash
  if (items.some((e) => e.kind === 'templates' && templateRoute(e.id) === hash)) return hash
  return null
}
export function sceneName(key: string) {
  return key === 'guide'
    ? '设计指南'
    : key === 'coverage'
      ? '组件覆盖'
      : projects.find((p) => p.id === key)?.name
}
