import type { Look, StudioState } from '@foldlight/ui/canvas'
import type { PageSpec } from '@foldlight/ui/studio'
export type Transfer =
  | { action: 'insert' | 'effect' | 'background'; kind: string }
  | { action: 'page'; kind: string; look: Look }
  | { action: 'theme'; look: Look }
  | { action: 'legacy'; page: PageSpec }

// In-memory handoff only. Refreshing or following a shared URL cannot repeat an edit.
export const session: { state?: StudioState; request?: Transfer } = {}
export function toStudio(request: Transfer) {
  session.request = request
  location.hash = 'studio'
}
export function takeRequest() {
  const request = session.request
  delete session.request
  return request
}
export function templateRoute(key: string) {
  return key === 'builder' ? '#preview/builder' : '#' + key
}
