import type { Look, StudioState } from '@foldlight/ui/canvas'
import type { PageSpec } from '@foldlight/ui/studio'
export type Transfer =
  | {
      action: 'live'
      kind: 'fx:sphere' | 'fx:P02' | 'Dialog'
      effect?: 'particles' | 'wave' | 'fold'
    }
  | { action: 'transition'; effect: 'particles' | 'wave' | 'fold' }
  | { action: 'insert' | 'effect' | 'background'; kind: string }
  | { action: 'page'; kind: string; look: Look }
  | { action: 'theme'; look: Look }
  | { action: 'legacy'; page: PageSpec }

// In-memory handoff only. Refreshing or following a shared URL cannot repeat an edit.
export const session: { state?: StudioState; request?: Transfer } = {}
export const canvasRoute = '#studio/canvas'
export function toStudio(request: Transfer) {
  session.request = request
  location.hash = canvasRoute
}
export function takeRequest() {
  const request = session.request
  delete session.request
  return request
}
export function templateRoute(key: string) {
  return '#studio/page-' + key
}
