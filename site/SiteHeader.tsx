import { useLayoutEffect, useRef } from 'react'
import { Github, Moon, Sun, Search, Star } from 'lucide-react'
import logo from '../brand/icon.svg'
import { cats, primary, roots, url } from './routes'

export type Appearance = { dark: boolean; toggle: (next: boolean) => void }
type HeaderProps = Appearance & {
  active: string
  group?: string
  find?: (saved: boolean) => void
  // Keep the former Gallery call signature usable by standalone previews.
  drawer?: boolean
  open?: (value: boolean) => void
  clear?: () => void
}

export function SiteHeader({ active, group, dark, toggle, find }: HeaderProps) {
  const sub = useRef<HTMLUListElement>(null)
  useLayoutEffect(() => {
    const nav = sub.current
    const current = nav?.querySelector<HTMLElement>('[aria-current]')
    if (nav && current && nav.scrollWidth > nav.clientWidth)
      nav.scrollLeft = current.offsetLeft - (nav.clientWidth - current.offsetWidth) / 2
  }, [active, group])
  const mode = dark ? '切换浅色' : '切换深色'
  return (
    <>
      <a
        className="fl-skip"
        href="#display"
        onClick={(ev) => {
          ev.preventDefault()
          document.getElementById('display')?.focus()
        }}
      >
        跳到主要内容
      </a>
      <header className="ia-top" data-sub={Object.hasOwn(primary, active)}>
        <div className="ia-wrap">
          <a className="ia-brand" aria-label="Foldlight UI 首页" href="#home">
            <img src={logo} width="32" height="32" alt="" />
            <span>Foldlight</span>
          </a>
          <nav aria-label="主菜单">
            <ul>
              {roots.map((root) => {
                const current = root === active
                const id = 'ia-' + root
                return (
                  <li key={root}>
                    <a
                      href={url(root)}
                      aria-current={current ? 'page' : undefined}
                      aria-controls={current ? id : undefined}
                    >
                      {primary[root]}
                    </a>
                    {current && (
                      <ul
                        className="ia-sub"
                        id={id}
                        ref={sub}
                        aria-label={primary[root] + '子菜单'}
                      >
                        {root !== 'studio' && (
                          <li>
                            <a href={url(root)} aria-current={!group ? 'page' : undefined}>
                              全部
                            </a>
                          </li>
                        )}
                        {Object.entries(cats[root]).map(([key, name]) => (
                          <li key={key}>
                            <a
                              href={url(root, key)}
                              aria-current={group === key ? 'page' : undefined}
                            >
                              {name}
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="ia-actions">
            <button
              className="ia-find"
              aria-label="全站搜索 ⌘ K"
              aria-keyshortcuts="Control+k Meta+k /"
              aria-haspopup="dialog"
              onClick={() => find?.(false)}
            >
              <Search size={17} />
              <span>搜索</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="gl-icon"
              title="我的收藏"
              aria-label="我的收藏"
              aria-haspopup="dialog"
              onClick={() => find?.(true)}
            >
              <Star />
            </button>
            <a
              href="https://github.com/chentaoyu/foldlight-ui"
              className="gl-icon ia-git"
              aria-label="GitHub"
            >
              <Github />
            </a>
            <button
              className="gl-icon"
              aria-label={mode}
              title={mode}
              onClick={() => toggle(!dark)}
            >
              {dark ? <Moon /> : <Sun />}
            </button>
          </div>
        </div>
      </header>
    </>
  )
}

export function Trail({ steps }: { steps: [string, string?][] }) {
  const list: [string, string?][] = [['首页', '#home'], ...steps]
  return (
    <nav aria-label="页面路径" className="fl-path ia-bc">
      {list.map(([label, href], i) =>
        i === list.length - 1 ? (
          <strong key={i} aria-current="page">
            {label}
          </strong>
        ) : (
          <a key={i} href={href}>
            {label}
          </a>
        ),
      )}
    </nav>
  )
}
