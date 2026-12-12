import { useState, useRef } from 'react'
import {
  FileDropzone,
  PdfViewer,
  PageHeader,
  Button,
  Alert,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

// ASCII-only fixture. Offsets in the cross-reference table count bytes.
function sample() {
  const stream =
    'BT /F 26 Tf 54 560 Td (Foldlight / Weekly brief) Tj 0 -52 Td /F 14 Tf (Research desk     |     Sample PDF) Tj 0 -70 Td (New documents     128) Tj 0 -30 Td (Reviewed                106) Tj 0 -30 Td (Pending                    22) Tj ET'
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 460 640] /Resources << /Font << /F 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
    '<< /Length ' + stream.length + ' >>\nstream\n' + stream + '\nendstream',
  ]
  let text = '%PDF-1.4\n',
    xref = 'xref\n0 6\n0000000000 65535 f \n'
  objects.forEach((obj, i) => {
    xref += String(text.length).padStart(10, '0') + ' 00000 n \n'
    text += i + 1 + ' 0 obj\n' + obj + '\nendobj\n'
  })
  return new File(
    [text + xref + 'trailer\n<< /Root 1 0 R /Size 6 >>\nstartxref\n' + text.length + '\n%%EOF\n'],
    'weekly.pdf',
    { type: 'application/pdf' },
  )
}
export default function Documents() {
  const [file, set] = useState<File | null>(sample)
  const [error, fail] = useState('')
  const version = useRef(0)
  async function open(f: File) {
    const n = ++version.current
    try {
      const header = await f.slice(0, 1024).text()
      if (n !== version.current) return
      if (!header.includes('%PDF-')) return fail('找不到 PDF 文件头，请重新选择')
      fail('')
      set(f)
    } catch {
      if (n === version.current) fail('读取失败，请重试')
    }
  }
  return (
    <main>
      <Stack>
        <PageHeader
          title="文档阅读"
          description="文件只在本机浏览器中打开，切换文档会替换当前预览。"
          actions={
            <Button
              variant="outline"
              onClick={() => {
                version.current++
                set(file ? null : sample())
                fail('')
              }}
            >
              {file ? '关闭文档' : '打开示例'}
            </Button>
          }
        />
        <FileDropzone label="选择 PDF" onFile={open} />
        {error && <Alert tone="danger">{error}</Alert>}
        <PdfViewer file={file} title={file?.name} />
      </Stack>
    </main>
  )
}
