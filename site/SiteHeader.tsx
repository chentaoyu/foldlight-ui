import { useEffect, useRef } from 'react'
import { Github, Menu, Moon, Sun, X } from 'lucide-react'
import logo from '../brand/icon.svg'

export type Appearance = { dark: boolean; toggle: (next: boolean) => void }

const navigation = [
  ['gallery', '示例库', '#gallery'],
  ['templates', '页面模板', '#gallery/templates'],
  ['components', '组件', '#gallery/components'],
  ['lab', '动效', '#gallery/lab'],
  ['scenes', '场景与视觉', '#scenes'],
  ['studio', 'Studio', '#studio'],
]

export function SiteHeader({
  active,
  dark,
  toggle,
  drawer,
  open,
  clear,
}: Appearance & {
  active: string
  drawer: boolean
  open: (value: boolean) => void
  clear: () => void
}) {
  const trigger = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!drawer) return
    const wide = matchMedia('(min-width: 901px)')
    const close = () => open(false)
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && !e.defaultPrevented) {
        close()
        trigger.current?.focus({ preventScroll: true })
      }
    }
    wide.addEventListener('change', close)
    window.addEventListener('keydown', escape)
    return () => {
      wide.removeEventListener('change', close)
      window.removeEventListener('keydown', escape)
    }
  }, [drawer, open])
  const mode = dark ? '切换浅色' : '切换深色'
  return (
    <>
      <a
        className="fl-skip"
        href="#display"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('display')?.focus()
        }}
      >
        跳到预览
      </a>
      <header className="gl-header">
        <button
          className="gl-trigger gl-icon"
          ref={trigger}
          aria-label={drawer ? '关闭分类' : '打开分类'}
          aria-expanded={drawer}
          aria-controls="site-rail"
          onClick={() => open(!drawer)}
        >
          {drawer ? <X /> : <Menu />}
        </button>
        <a className="gl-logo" aria-label="Foldlight UI 首页" href="#home" onClick={clear}>
          <img width="36" height="36" src={logo} alt="" />
          Foldlight UI
        </a>
        <nav aria-label="站点导航">
          {navigation.map(([key, label, href]) => (
            <a
              href={href}
              key={key}
              aria-current={active === key ? 'page' : undefined}
              onClick={clear}
            >
              {label}
            </a>
          ))}
        </nav>
        <a href="https://github.com/chentaoyu/foldlight-ui" className="gl-git" aria-label="GitHub">
          <Github size={19} />
          <span>GitHub</span>
        </a>
        <button className="gl-icon" aria-label={mode} title={mode} onClick={() => toggle(!dark)}>
          {dark ? <Moon /> : <Sun />}
        </button>
      </header>
      {drawer && <div className="gl-shade" onClick={() => open(false)} />}
    </>
  )
}

export function Trail({ steps }: { steps: [string, string?][] }) {
  const list: [string, string?][] = [['首页', '#home'], ...steps]
  useEffect(() => {
    document.title =
      list
        .map(([title]) => title)
        .reverse()
        .join(' · ') + ' | Foldlight UI'
  })
  return (
    <nav aria-label="页面路径" className="fl-path">
      {list.map(([label, url], i) =>
        i === list.length - 1 ? (
          <strong aria-current="page" key={i}>
            {label}
          </strong>
        ) : (
          <a key={i} href={url}>
            {label}
          </a>
        ),
      )}
    </nav>
  )
}
