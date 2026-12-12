import { useState, useRef } from 'react'
import {
  PageHeader,
  SplitPane,
  Card,
  Button,
  Stack,
  Row,
  Input,
  Progress,
  PdfViewer,
  Alert,
  Select,
} from '@chentaoyu/foldlight-ui/react'
type Field = { name: string; page: number; value: string; source: string; done: boolean }
const sample = [
  { page: 1, name: '营业收入', source: 'Revenue', value: '4250' },
  { page: 1, name: '营业成本', source: 'Cost of sales', value: '2780' },
  { page: 2, name: '净利润', source: 'Net income', value: '890' },
  { page: 2, name: '研发费用', source: 'Research', value: '470' },
].map((r) => ({ ...r, done: false }))

// Each PDF page uses one text stream, with offsets computed over ASCII bytes.
function demo() {
  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Count 2 /Kids [4 0 R 6 0 R] >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ]
  for (const page of [1, 2]) {
    const text = [
      'BT /F 21 Tf 24 408 Td (FOLDLIGHT / Q3) Tj',
      '0 -35 Td /F 12 Tf (EXHIBIT 0' + page + '     /     SAMPLE     /     CNY 10,000) Tj',
      ...sample
        .filter((f) => f.page === page)
        .map((f) => '0 -55 Td /F 15 Tf (' + f.source + ') Tj 200 0 Td (' + f.value + ') Tj -200 0 Td'),
      'ET',
    ].join('\n')
    objects.push(
      '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 320 450] /Resources << /Font << /F 3 0 R >> >> /Contents ' +
        (page * 2 + 3) +
        ' 0 R >>',
      '<< /Length ' + text.length + ' >>\nstream\n' + text + '\nendstream',
    )
  }
  let pdf = '%PDF-1.4\n'
  let xref = 'xref\n0 8\n0000000000 65535 f \n'
  objects.forEach((entry, i) => {
    xref += String(pdf.length).padStart(10, '0') + ' 00000 n \n'
    pdf += i + 1 + ' 0 obj\n' + entry + '\nendobj\n'
  })
  return new File(
    [pdf + xref + 'trailer\n<< /Root 1 0 R /Size 8 >>\nstartxref\n' + pdf.length + '\n%%EOF\n'],
    'quarterly.pdf',
    { type: 'application/pdf' },
  )
}
function decode(json: string): Field[] {
  const list: unknown = JSON.parse(json)
  if (!Array.isArray(list) || list.length < 1 || list.length > 500)
    throw Error('字段数组需含 1 至 500 条记录')
  return list.map((row, i) => {
    if (
      !row ||
      ![row.name, row.source, row.value].every(
        (v) => typeof v === 'string' && v.trim() && v.length <= 160,
      ) ||
      !Number.isInteger(row.page) ||
      row.page < 1 ||
      row.page > 100000
    )
      throw Error('第 ' + (i + 1) + ' 条记录缺少有效的名称、出处、值或页码')
    return {
      name: row.name,
      page: row.page,
      value: row.value,
      source: row.source,
      done: row.done === true,
    }
  })
}
export default function Evidence() {
  const [file, setFile] = useState(demo)
  const [fields, set] = useState(sample)
  const [index, pick] = useState(0)
  const [error, fail] = useState('')
  const [busy, loading] = useState(false)
  const pdf = useRef<HTMLInputElement>(null),
    json = useRef<HTMLInputElement>(null)
  const field = fields[index]
  const pages = Array.from(new Set(fields.map((f) => f.page))).sort((a, b) => a - b)
  const confirmed = fields.filter((f) => f.done).length
  function change(patch: Partial<Field>) {
    set(fields.map((f, i) => (i === index ? { ...f, ...patch } : f)))
  }
  async function load() {
    const doc = pdf.current?.files?.[0],
      sidecar = json.current?.files?.[0]
    if (!doc || !sidecar) return fail('请同时选择原始 PDF 和字段 JSON')
    loading(true)
    try {
      if (doc.size > 20 * 1024 * 1024 || sidecar.size > 2 * 1024 * 1024)
        throw Error('PDF 上限为 20 MB，JSON 上限为 2 MB')
      if (!(await doc.slice(0, 1024).text()).includes('%PDF-')) throw Error('找不到 PDF 文件头')
      const rows = decode(await sidecar.text())
      setFile(doc)
      set(rows)
      pick(0)
      fail('')
    } catch (e) {
      fail(e instanceof SyntaxError ? '字段 JSON 格式错误' : (e as Error).message)
    } finally {
      loading(false)
    }
  }
  function save() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(fields, null, 2)], { type: 'application/json' }),
    )
    const a = document.createElement('a')
    a.href = url
    a.download = 'fields.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <main>
      <Stack>
        <PageHeader
          title="原文与字段"
          description="选择字段定位原文，核对后逐项确认。示例数据单位为万元。"
          actions={
            <Button disabled={fields.some((f) => !f.value.trim())} onClick={save}>
              导出字段
            </Button>
          }
        />
        <details>
          <summary>替换文档与字段 JSON</summary>
          <Stack>
            <p>
              仅在本机处理。先导出当前进度，再替换两份文件。字段格式参照导出的 JSON，页码从 1
              开始。请自行核对页码和文件是否匹配。
            </p>
            <input aria-label="原始 PDF" type="file" accept=".pdf" ref={pdf} />
            <input aria-label="字段 JSON" type="file" accept=".json" ref={json} />
            <Button busy={busy} onClick={load}>
              载入文档与字段
            </Button>
            {error && <Alert tone="danger">{error}</Alert>}
          </Stack>
        </details>
        <SplitPane
          initial={56}
          left={
            <Stack>
              <Select
                label="原文定位"
                value={field.page}
                onChange={(e) => pick(fields.findIndex((f) => f.page === Number(e.target.value)))}
              >
                {pages.map((n) => (
                  <option key={n} value={n}>
                    第 {n} 页
                  </option>
                ))}
              </Select>
              <PdfViewer file={file} page={field.page} title={file.name} height={475} />
              <small>原生阅读器若未自动跳页，请手动定位到第 {field.page} 页。</small>
            </Stack>
          }
          right={
            <Card>
              <Stack>
                <Progress
                  label={'已确认 ' + confirmed + ' / ' + fields.length}
                  value={confirmed}
                  max={fields.length}
                />
                <Select label="全部字段" value={index} onChange={(e) => pick(Number(e.target.value))}>
                  {fields.map((f, i) => (
                    <option key={i} value={i}>
                      P{f.page} · {f.name}
                      {f.done ? ' ✓' : ''}
                    </option>
                  ))}
                </Select>
                <Row>
                  {fields.map(
                    (f, i) =>
                      f.page === field.page && (
                        <Button
                          key={i}
                          variant={index === i ? 'primary' : 'outline'}
                          onClick={() => pick(i)}
                        >
                          {f.name}
                        </Button>
                      ),
                  )}
                </Row>
                <strong>
                  第 {field.page} 页 · {field.source}
                </strong>
                <Input
                  label={'核对值 · ' + field.name}
                  maxLength={160}
                  error={!field.value.trim() ? '核对值不能为空' : undefined}
                  value={field.value}
                  onChange={(e) => change({ done: false, value: e.target.value })}
                />
                <Button
                  disabled={!field.value.trim() || field.done}
                  onClick={() => {
                    change({ done: true })
                    const next = fields.findIndex((f, i) => !f.done && i > index)
                    const other = fields.findIndex((f, i) => !f.done && i !== index)
                    if (next >= 0 || other >= 0) pick(next >= 0 ? next : other)
                  }}
                >
                  确认并继续
                </Button>
                {field.done && (
                  <Button variant="outline" onClick={() => change({ done: false })}>
                    撤回确认
                  </Button>
                )}
                {confirmed === fields.length && <Alert tone="positive">已全部确认，可导出字段。</Alert>}
              </Stack>
            </Card>
          }
        />
      </Stack>
    </main>
  )
}
