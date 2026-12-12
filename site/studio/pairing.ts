import { useSyncExternalStore } from 'react'
import { canvasRoute } from './transfer'

// Read the fragment before the router records a location or builds a share link.
// Each visit creates a distinct request, even when reusing the same CLI link.
let request: { connect: () => WebSocket } | null = null
const listeners = new Set<() => void>()
function update(next: typeof request) {
  if (request === next) return
  request = next
  for (const listener of listeners) listener()
}
function readLocation() {
  const [path, ...query] = location.hash.split('?')
  const params = new URLSearchParams(query.join('?'))
  const pairs = params.getAll('pair')
  if (!pairs.length) {
    if (path !== canvasRoute) update(null)
    return
  }
  if (path !== '#studio' && path !== canvasRoute) {
    if (path.startsWith('#studio/')) {
      params.delete('pair')
      history.replaceState(null, '', path + (params.size ? '?' + params : ''))
    }
    update(null)
    return
  }
  history.replaceState(null, '', canvasRoute)
  const [token] = pairs
  if (
    location.protocol !== 'http:' ||
    location.hostname !== '127.0.0.1' ||
    pairs.length !== 1 ||
    !/^[a-f0-9]{64}$/.test(token)
  )
    return update(null)
  update({ connect: () => new WebSocket('ws://' + location.host + '/canvas', token) })
}
if (typeof window !== 'undefined') {
  readLocation()
  window.addEventListener('popstate', readLocation, true)
  window.addEventListener('hashchange', readLocation, true)
  window.addEventListener('pagehide', () => update(null))
}
function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
export function usePairing() {
  return useSyncExternalStore(subscribe, () => request)
}
