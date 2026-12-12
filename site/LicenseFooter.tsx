import meta from '../package.json'

export function LicenseFooter() {
  const base = 'https://github.com/chentaoyu/foldlight-ui/blob/v' + meta.version + '/'
  return (
    <footer className="license-footer">
      <div>
        © 2026 chentaoyu · <span className="version">v{meta.version}</span>
      </div>
      <a href={base + 'LICENSE'} target="_blank" rel="noreferrer">
        Apache 2.0
      </a>
      {' · '}
      <a href={base + 'THIRD_PARTY_NOTICES.md'} target="_blank" rel="noreferrer">
        第三方声明
      </a>
    </footer>
  )
}
