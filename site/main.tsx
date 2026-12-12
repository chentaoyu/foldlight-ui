import { useState, useLayoutEffect, useRef, type ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { Star } from 'lucide-react'
import { themeId } from '../dist/index.js'
import '../dist/style.css'
import '../starters/layout.css'
import './site.css'
import logo from '../brand/icon.svg'
import registry from '../starters/templates.json'
import staticSource from '../starters/static.html?raw'
import { entries } from './entries'
import { Editor } from './studio/Editor'
import { LicenseFooter } from './LicenseFooter'
import { SiteHeader, Trail } from './SiteHeader'
import { Detail } from './gallery'
import { ProjectDetail } from './Projects'
import { CasePage } from './Scenes'
import { canvas, isMotion, primary, resolve, url, type RootName } from './routes'
import { directory, filter, savedKey, loadSaved, storeSaved, type Destination } from './directory'
import { Home, Catalog, Finder, type SearchState } from './Catalog'
import './ia.css'

const apps = import.meta.glob<ComponentType>('../starters/*.tsx', {
  eager: true,
  import: 'default',
})
const sources = import.meta.glob<string>('../starters/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
})
const pages = Object.entries(registry).map(([key, [label, group]]) => {
  const path = '../starters/' + key + '.tsx'
  return {
    key,
    label,
    group,
    Component: key === 'html' ? StaticPage : apps[path],
    source: key === 'html' ? staticSource : sources[path],
  }
})
const demos = import.meta.glob<ComponentType>('./examples/*.tsx', {
  eager: true,
  import: 'default',
})
const snippets = import.meta.glob<string>('./examples/*.tsx', {
  eager: true,
  query: '?raw',
  import: 'default',
})
function StaticPage() {
  return (
    <div
      className="fl-stack"
      dangerouslySetInnerHTML={{
        __html: new DOMParser()
          .parseFromString(staticSource, 'text/html')
          .querySelector('main')!
          .innerHTML.replace('./icon.svg', logo),
      }}
    />
  )
}

const items = entries(pages, demos, snippets)

const index = directory(items)
type Place = { y: number; focus?: string }
const reduce = matchMedia('(prefers-reduced-motion: reduce)')

let editorMount = 0
function readLocation() {
  const original = location.hash
  const hash = resolve(original, items)
  const [path, query] = (hash ?? original).split(/\?(.*)/s)
  const [section, category] = path.split('/')
  const prefix = section.slice(1)
  const root = Object.hasOwn(primary, prefix)
    ? (prefix as RootName)
    : prefix === 'controls' || prefix === 'gallery'
      ? category === 'templates'
        ? 'studio'
        : 'components'
      : prefix === 'preview'
        ? 'studio'
        : undefined
  const pair = hash === canvas && new URLSearchParams(original.split('?')[1]).has('pair')
  // Editor reads the fragment in its state initializer. Only defer replacement
  // for that mount, never copy a pairing fragment into React or history state.
  if (!pair && hash && original && hash !== original) history.replaceState(history.state, '', hash)
  if (!hash && query) {
    const invalid = new URLSearchParams(query)
    if (invalid.has('pair')) {
      invalid.delete('pair')
      history.replaceState(null, '', path + (invalid.size ? '?' + invalid : ''))
    }
  }
  const p = new URLSearchParams(hash ? query : '')
  const detail = hash ? index.routes.get(path) : undefined
  const cat =
    p.get('cat') ||
    (root === 'studio' ? detail?.cat || (category === 'templates' ? 'pages' : 'projects') : '')
  const panel = p.get('panel') || ''
  const q = p.get('q') || ''
  const group = p.get('group') || ''
  // A second local pairing link can arrive while the editor is already open.
  const mount = pair ? ++editorMount : 0
  return {
    hash,
    path,
    root,
    detail,
    cat,
    panel,
    q,
    group,
    mount,
    legacy: original.split('?')[0] === '#builder',
    pair,
  }
}

const initialRoute = readLocation()
function Root() {
  const [route, setRoute] = useState(initialRoute)
  const { hash, path, root, cat, q, group, panel, detail, legacy, pair } = route
  const [finder, show] = useState<SearchState>()
  const [dark, toggle] = useState(false)
  // A shared look for page templates in this tab, independent of components and Studio drafts.
  const [templateLook, setTemplateLook] = useState({ theme: '11', compact: false })
  const [list, layout] = useState(false)
  const [saved, save] = useState(loadSaved)
  const [run, setRun] = useState(!reduce.matches)
  const places = useRef(new Map<string, Place>())
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  const filtering = useRef(false)
  const isCanvas = hash === canvas

  function update(href: string) {
    filtering.current = true
    history.replaceState(null, '', href)
    setRoute(readLocation())
  }
  function find(saved: boolean) {
    show({ saved, term: '', index: 0 })
  }
  useLayoutEffect(() => {
    history.scrollRestoration = 'manual'
    function sync() {
      const next = readLocation()
      setRoute(next)
      show(history.state?.finder)
      if (history.state?.finder) history.replaceState(null, '')
    }
    function changed() {
      setRun(!reduce.matches)
    }
    window.addEventListener('hashchange', sync)
    reduce.addEventListener('change', changed)
    return () => {
      window.removeEventListener('hashchange', sync)
      reduce.removeEventListener('change', changed)
    }
  }, [])

  useLayoutEffect(() => {
    if (pair) history.replaceState(null, '', canvas)
    if (panel === 'favorites') {
      update('#components')
      find(true)
    }
  }, [route])
  useLayoutEffect(() => {
    if (isCanvas) {
      // Older bridge and draft readers also clear their one-shot parameters
      // in a mount effect. Keep their clean URL on the canvas across refresh.
      if ((pair || legacy) && location.hash === '#studio') history.replaceState(null, '', canvas)
      return
    }
    function search(ev: KeyboardEvent) {
      if (ev.defaultPrevented || ev.isComposing || document.querySelector('dialog[open]')) return
      const target = ev.target as HTMLElement
      if (
        (ev.key === '/' &&
          !target.isContentEditable &&
          !target.closest('input,textarea,select,[role="textbox"]')) ||
        ((ev.ctrlKey || ev.metaKey) && ev.key.toLowerCase() === 'k')
      ) {
        ev.preventDefault()
        find(false)
      }
    }
    window.addEventListener('keydown', search)
    return () => window.removeEventListener('keydown', search)
  }, [isCanvas, route.mount, legacy])

  // Save each filtered list independently. Panel changes keep the mounted
  // detail and its controls, including focus and unfinished edits.
  const back = root ? url(root, cat, q, group, panel) : '#home'
  const pageKey = detail ? path : hash && root ? back : hash || path
  useLayoutEffect(() => {
    const el = main.current
    const place = places.current.get(pageKey)
    const target =
      place?.focus === 'search'
        ? el?.querySelector<HTMLInputElement>('.ia-tools input')
        : place?.focus
          ? Array.from(el?.querySelectorAll<HTMLAnchorElement>('a[href]') ?? []).find(
              (a) => a.hash === place.focus,
            )
          : undefined
    if (!filtering.current) {
      if (!first.current && !finder) (target ?? el)?.focus({ preventScroll: true })
      window.scrollTo(0, place?.y ?? 0)
    }
    first.current = false
    filtering.current = false
    if (!el || detail) return
    function remember(ev: Event) {
      const a =
        ev.target instanceof Element ? ev.target.closest<HTMLAnchorElement>('a[href]') : null
      if (places.current.size >= 64 && !places.current.has(pageKey))
        places.current.delete(places.current.keys().next().value!)
      const previous = places.current.get(pageKey)
      places.current.set(pageKey, {
        y: window.scrollY,
        focus:
          a && el?.contains(a)
            ? a.hash
            : ev.target instanceof HTMLInputElement && ev.target.closest('.ia-tools')
              ? 'search'
              : previous?.focus,
      })
    }
    window.addEventListener('scroll', remember)
    el.addEventListener('click', remember, true)
    el.addEventListener('focusin', remember)
    el.addEventListener('keydown', remember)
    return () => {
      window.removeEventListener('scroll', remember)
      el.removeEventListener('click', remember, true)
      el.removeEventListener('focusin', remember)
      el.removeEventListener('keydown', remember)
    }
  }, [pageKey])
  useLayoutEffect(() => {
    document.title =
      (!hash
        ? '找不到页面'
        : isCanvas
          ? 'Foldlight Studio'
          : detail?.title || (root ? primary[root] : '折光')) + ' · Foldlight UI'
  }, [route])

  if (isCanvas)
    return <Editor key={legacy && !pair ? 'legacy' : route.mount} items={items} legacy={legacy} />

  function star(d: Destination) {
    const key = savedKey(d)
    const active = saved.includes(key)
    const label = (active ? '取消收藏' : '收藏') + d.title
    return (
      <button
        type="button"
        className="gl-icon"
        title={label}
        aria-label={label}
        aria-pressed={active}
        onClick={() => {
          const value = active ? saved.filter((s) => s !== key) : [...saved, key]
          save(value)
          storeSaved(value)
        }}
      >
        <Star size={18} />
      </button>
    )
  }
  const base = index.all.filter(
    (d) => d.root === root && (!cat || d.cat === cat) && (panel !== 'lab' || isMotion(d.cat)),
  )
  const visible = filter(
    base.filter((d) => !group || d.group === group),
    q,
  )
  const steps: [string, string?][] = root ? [[primary[root], back]] : []
  if (!hash) steps.push(['找不到页面'])
  else if (detail) steps.push([detail.title])
  const others = visible.flatMap((d) => (d.entry ? [d.entry] : []))
  return (
    <div className="gallery ia" data-dark={dark} data-paused={!run}>
      <SiteHeader
        active={root || 'home'}
        group={detail?.cat || cat}
        dark={dark}
        toggle={toggle}
        find={find}
      />
      <main
        className="ia-wrap gl-main"
        id="display"
        tabIndex={-1}
        ref={main}
        onClick={(ev) => {
          // A template's in-page links must not replace the site's route.
          const a =
            ev.target instanceof Element
              ? ev.target.closest<HTMLAnchorElement>('.starter a[href^="#"]')
              : null
          const target = a?.hash && document.getElementById(a.hash.slice(1))
          if (target && a?.closest('.starter')?.contains(target)) {
            ev.preventDefault()
            target.scrollIntoView()
          }
        }}
      >
        {steps.length > 0 && <Trail steps={steps} />}
        {!hash ? (
          <div className="ia-none">
            <h1>这个地址没有对应的页面</h1>
            <a href={back}>{root ? '返回' + primary[root] : '返回首页'}</a>
          </div>
        ) : !root ? (
          <Home run={run} setRun={setRun} />
        ) : !detail ? (
          <Catalog
            openPlan={({ theme, density, mode }) => {
              setTemplateLook({ theme: themeId(theme), compact: density === 'compact' })
              toggle(mode === 'dark')
            }}
            {...{
              root,
              cat,
              q,
              group,
              panel,
              base,
              visible,
              items,
              dark,
              star,
              run,
              setRun,
              list,
              layout,
              update,
            }}
          />
        ) : detail.entry ? (
          <Detail
            key={path}
            item={detail.entry}
            templateLook={
              detail.entry.kind === 'templates' ? [templateLook, setTemplateLook] : undefined
            }
            section={detail.entry.section}
            others={others}
            all={items}
            run={run}
            setRun={setRun}
            star={star(detail)}
            dark={dark}
          />
        ) : (
          <div key={path} className="ia-resource">
            <div className="ia-save">{star(detail)}</div>
            {detail.project ? (
              <ProjectDetail id={detail.project.id} dark={dark} items={items} />
            ) : (
              <CasePage
                id={detail.id}
                title={detail.title}
                recipe={detail.recipe}
                live={detail.live}
                dark={dark}
              />
            )}
          </div>
        )}
      </main>
      <div className="ia-wrap ia-foot">
        <LicenseFooter />
        <nav aria-label="项目链接">
          <a href="https://github.com/chentaoyu/foldlight-ui">GitHub ↗</a>
        </nav>
      </div>
      {finder && (
        <Finder
          directory={index}
          initial={finder}
          saved={saved}
          remember={(state) => history.replaceState({ finder: state }, '')}
          close={() => show(undefined)}
        />
      )}
    </div>
  )
}
createRoot(document.getElementById('root')!).render(<Root />)
