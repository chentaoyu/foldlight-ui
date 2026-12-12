import { Input, PdfViewer } from '@chentaoyu/foldlight-ui/react'
import { useState } from 'react'

export default function Example() {
  const [file, set] = useState<File | null>(null)
  return (
    <>
      <Input
        label="选择本机 PDF"
        type="file"
        accept=".pdf"
        onChange={(e) => set(e.target.files?.[0] ?? null)}
      />
      <PdfViewer file={file} />
    </>
  )
}
