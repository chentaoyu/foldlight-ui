import { useState } from 'react'
import { Copy } from 'lucide-react'

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState<boolean>()
  async function copy() {
    setCopied(undefined)
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return (
    <>
      <button type="button" className="gl-small" onClick={copy}>
        <Copy size={15} /> {label}
      </button>
      <span role="status">
        {copied === undefined ? null : copied ? '已复制' : '请手动复制已选中的内容'}
      </span>
      {copied === false && (
        <textarea
          className="gl-manual"
          aria-label={label + ' · 手动复制'}
          readOnly
          autoFocus
          value={text}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </>
  )
}
