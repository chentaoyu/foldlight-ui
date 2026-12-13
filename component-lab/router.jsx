import React, { useLayoutEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'
import { HashRouter, Link, Route, Routes, useNavigate, useParams } from 'react-router'
import { catalog } from './catalog.js'
import { switchMenu } from './interactions/index.js'
import { details, playground } from './details.js'
import { dismiss } from './controls.js'
import { icon, library } from './icons.js'

const tabs = document.querySelector('header nav')
const title = document.querySelector('.title')
const side = document.querySelector('aside')
const content = document.querySelector('main')
const grid = document.querySelector('.grid')
const guide = document.querySelector('#guide')

function Page({ lab, revision }) {
  const { slug } = useParams()
  const key =
    Object.hasOwn(catalog, slug) ||
    slug === 'interactions' ||
    slug === 'spec' ||
    slug === 'directory'
      ? slug
      : 'all'
  const spec = key === 'spec'
  const all = key === 'all' || key === 'directory'
  const entry = Object.hasOwn(catalog, key) ? catalog[key] : null
  const overview = key === 'interactions'
  const interactive = overview || !!entry?.interaction
  const heading = entry?.title || (spec ? '设计规范' : overview ? '基础交互' : '基础组件')
  const root = useRef(null)
  const positions = useRef(new Map())
  const focusSearch = useRef(false)
  const navigate = useNavigate()

  // The catalog, overview and live demos also contain native anchors. Route
  // plain internal clicks only, leaving new tabs and modifier clicks alone.
  useLayoutEffect(() => {
    const follow = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return
      const link = event.target.closest('a[href^="#/"]:not([target]):not([download])')
      if (!link) return
      event.preventDefault()
      const path = link.hash.slice(1)
      if (path === '/' + key) {
        if (key === 'directory') lab.index.jump(false)
        return
      }
      navigate(path)
    }
    const search = () => {
      if (key === 'directory') return lab.index.jump(true)
      focusSearch.current = true
      navigate('/directory')
    }
    document.addEventListener('click', follow)
    lab.index.open.addEventListener('click', search)
    return () => {
      document.removeEventListener('click', follow)
      lab.index.open.removeEventListener('click', search)
    }
  }, [key, navigate, lab])

  // Keep navigation and search mounted. Only swap the demo after its next
  // sections are ready, and restore its own scroll position before paint.
  useLayoutEffect(() => {
    dismiss()
    lab.closeDialog()
    document.title = heading + ' · Foldlight'
    lab.menu(interactive)
    root.current.hidden = !entry && !overview
    if (!entry && root.current.childElementCount) root.current.replaceChildren()
    grid.hidden = !all
    guide.hidden = !spec
    lab.index.show(all)
    for (const link of side.querySelectorAll('a')) {
      const active = link.hash === '#/' + (all ? 'all' : key)
      link.classList.toggle('on', active)
      if (active) link.setAttribute('aria-current', 'page')
      else link.removeAttribute('aria-current')
    }
    const scrollTop = positions.current.get(key) ?? 0
    const dispose = overview
      ? playground(root.current, lab.theme(), lab.tell)
      : entry &&
        details({
          root: root.current,
          key,
          theme: lab.theme(),
          tell: lab.tell,
          openDialog: lab.openDialog,
          content,
          scrollTop,
        })
    if (key === 'directory' && (focusSearch.current || !positions.current.has(key)))
      lab.index.jump(focusSearch.current)
    else if (!entry) content.scrollTo({ top: scrollTop, behavior: 'instant' })
    focusSearch.current = false
    lab.drawArt()
    content.dataset.page = key
    return () => {
      positions.current.set(key, content.scrollTop)
      dispose?.()
    }
  }, [key, revision, lab])

  return (
    <>
      {createPortal(
        <>
          <Link
            id="top"
            to="/all"
            className={!spec && !interactive ? 'on' : ''}
            aria-current={!spec && !interactive ? 'page' : undefined}
            onClick={(event) => {
              if (key === 'all') event.preventDefault()
            }}
          >
            基础组件
          </Link>
          <Link
            id="interaction-tab"
            to="/interactions"
            className={interactive ? 'on' : ''}
            aria-current={interactive ? 'page' : undefined}
            onClick={(e) => {
              if (overview) e.preventDefault()
            }}
          >
            基础交互
          </Link>
          <Link
            id="spec"
            to="/spec"
            className={spec ? 'on' : ''}
            aria-current={spec ? 'page' : undefined}
            onClick={(event) => {
              if (spec) event.preventDefault()
            }}
          >
            设计规范
          </Link>
        </>,
        tabs,
      )}
      {createPortal(
        <>
          <h1>
            {heading}
            {entry && <small>{entry.name}</small>}
          </h1>
          <div id="title-links">
            {overview && <span className="ix-count">5 类 · 16 项</span>}
            {all && (
              <>
                <Link
                  className="inline-action"
                  aria-label={'组件目录 · ' + lab.index.total + ' 项'}
                  to="/directory"
                  onClick={(event) => {
                    if (key === 'directory') {
                      event.preventDefault()
                      lab.index.jump(false)
                    }
                  }}
                >
                  <span className="fl-g" dangerouslySetInnerHTML={{ __html: icon('ui-grid') }} />
                  {lab.index.total} 项
                </Link>
                <Link to="/icons">
                  <span className="fl-g" dangerouslySetInnerHTML={{ __html: icon('ui-icon') }} />
                  图标库 · {library.length}
                </Link>
              </>
            )}
            {entry && (
              <Link to={interactive ? '/interactions' : '/all'}>
                <span className="fl-g" dangerouslySetInnerHTML={{ __html: icon('arrow-left') }} />
                {interactive ? '全部交互' : '全部组件'}
              </Link>
            )}
          </div>
        </>,
        title,
      )}
      <div id="detail" ref={root} />
    </>
  )
}

export function mountLab(lab) {
  lab.menu = switchMenu(side)
  const app = createRoot(document.querySelector('#outlet'))
  let revision = 0
  return () => {
    const page = <Page lab={lab} revision={++revision} />
    app.render(
      <HashRouter>
        <Routes>
          <Route path="/" element={page} />
          <Route path="/:slug" element={page} />
          <Route path="*" element={page} />
        </Routes>
      </HashRouter>,
    )
  }
}
