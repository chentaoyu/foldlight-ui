import type { Entry } from './entries'

// A combination has no component detail of its own.
export const recipeScenes: Record<string, string> = {
  Area: 'experiment',
  Views: 'research',
  Overview: 'dashboard',
  Actions: 'approval',
  Saving: 'tickets',
  Flags: 'settings',
  Regions: 'booking',
  Checks: 'onboarding',
  Calendar: 'calendar',
  Swatch: 'image',
  Invite: 'permissions',
  Archive: 'docs',
  Batch: 'inventory',
  Filter: 'customers',
  Volume: 'digest',
  Plan: 'pricing',
}

export function entryHref(item: Entry) {
  if (item.kind === 'templates') return '#studio/page-' + item.id
  if (item.note === '组合用法') return '#scenes/' + recipeScenes[item.id]
  return '#components/' + item.id
}

// Carry catalog filters across panels and siblings, never a pairing credential.
export function withContext(path: string, view?: string) {
  const params = new URLSearchParams(location.hash.split('?')[1])
  params.delete('pair')
  params.delete('panel')
  params.delete('view')
  if (path === '#studio') params.set('cat', 'pages')
  if (view) params.set('view', view)
  return path + (params.size ? '?' + params : '')
}
