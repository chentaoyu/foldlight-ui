export { routeFor as entryHref } from './routes'

// Carry catalog filters across panels and siblings, never a pairing credential.
export function withContext(path: string, view?: string) {
  const params = new URLSearchParams(location.hash.split('?')[1])
  params.delete('pair')
  if (params.get('panel') !== 'lab' || !path.startsWith('#components')) params.delete('panel')
  params.delete('view')
  if (path === '#studio') params.set('cat', 'pages')
  if (view) params.set('view', view)
  return path + (params.size ? '?' + params : '')
}
