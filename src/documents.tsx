import { useState, useEffect, useRef } from 'react'
import { Input, Row, Grid, Select, Button, Alert, Stack } from './core.js'
import { Icon } from './workspace.js'
import { upload } from './icons.js'

export function FileDropzone({
  onFile,
  accept = '.pdf',
  maxBytes = 20 * 1024 * 1024,
  label = '选择文件',
}: {
  onFile: (file: File) => void
  accept?: string
  maxBytes?: number
  label?: string
}) {
  const [error, setError] = useState('')
  const [over, setOver] = useState(false)
  const ref = useRef<HTMLInputElement>(null)
  function take(files: FileList | null) {
    if (!files?.length) return
    const f = files[0]
    const ok = accept
      .toLowerCase()
      .split(',')
      .some((raw) => {
        const a = raw.trim()
        return (
          !a ||
          a === '*/*' ||
          (a.startsWith('.')
            ? f.name.toLowerCase().endsWith(a)
            : a.endsWith('/*')
              ? f.type.startsWith(a.slice(0, -1))
              : a === f.type)
        )
      })
    if (files.length !== 1) return setError('请一次选择一个文件')
    if (!ok) return setError('格式不支持，请选择 ' + accept)
    if (!f.size || f.size > maxBytes) return setError('文件为空或超过 ' + maxBytes / 1048576 + ' MB')
    setError('')
    onFile(f)
  }
  return (
    <div
      className="fl-drop"
      data-over={over}
      onDragOver={(e) => {
        e.preventDefault()
        setOver(true)
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault()
        setOver(false)
        take(e.dataTransfer.files)
      }}
    >
      <input
        hidden
        type="file"
        accept={accept}
        ref={ref}
        aria-label={label}
        onChange={(e) => {
          take(e.target.files)
          e.target.value = ''
        }}
      />
      <Button onClick={() => ref.current?.click()}>
        <Icon glyph={upload} size={16} />
        {label}
      </Button>
      <span className="fl-muted">
        或拖到这里 · {accept || '任意格式'} · ≤ {maxBytes / 1048576} MB
      </span>
      {error && <Alert tone="danger">{error}</Alert>}
    </div>
  )
}

export function PdfViewer({
  file,
  title = 'PDF 预览',
  height = 500,
  page,
}: {
  file: Blob | null
  title?: string
  height?: number
  page?: number
}) {
  const [entry, set] = useState<{ file: Blob; url: string } | null>(null)
  useEffect(() => {
    set(null)
    if (!file) return
    const url = URL.createObjectURL(
      file.type === 'application/pdf' ? file : file.slice(0, file.size, 'application/pdf'),
    )
    set({ file, url })
    return () => URL.revokeObjectURL(url)
  }, [file])
  if (!file) return <Alert>请选择 PDF 文件</Alert>
  if (!entry || entry.file !== file) return <Alert>正在准备预览…</Alert>
  const src =
    page && Number.isSafeInteger(page) && page > 0
      ? entry.url + '#page=' + page + '&zoom=page-width&navpanes=0'
      : entry.url
  return (
    <Stack>
      <Row>
        <strong style={{ overflowWrap: 'anywhere' }}>{title}</strong>
        <a href={src} target="_blank" rel="noopener noreferrer">
          新窗口打开
        </a>
        <a href={entry.url} download={'name' in file ? String(file.name) : 'document.pdf'}>
          下载 PDF
        </a>
      </Row>
      <iframe key={src} className="fl-pdf" src={src} title={title} height={height} />
      <span className="fl-muted">浏览器无法显示时，可下载后阅读。</span>
    </Stack>
  )
}

export type DateInterval = { start: string; end: string }
export function DateRange({
  value,
  onChange,
}: {
  value: DateInterval
  onChange: (next: DateInterval) => void
}) {
  return (
    <Grid minWidth={160}>
      <Input
        type="date"
        label="开始日期"
        value={value.start}
        max={value.end || undefined}
        onChange={(e) => onChange({ ...value, start: e.target.value })}
      />
      <Input
        type="date"
        label="结束日期"
        value={value.end}
        min={value.start || undefined}
        error={
          value.start && value.end && value.start > value.end ? '结束日期不能早于开始日期' : undefined
        }
        onChange={(e) => onChange({ ...value, end: e.target.value })}
      />
    </Grid>
  )
}

export type FilterRule = { field: string; op: 'contains' | 'equals' | 'gte' | 'lte'; value: string }
export type FilterGroup = { mode: 'all' | 'any'; rules: FilterRule[] }
export function FilterBuilder({
  fields,
  value,
  onChange,
}: {
  fields: { id: string; label: string; numeric?: boolean }[]
  value: FilterGroup
  onChange: (next: FilterGroup) => void
}) {
  const update = (rules: FilterRule[]) => onChange({ ...value, rules })
  const fresh = (id: string): FilterRule => ({
    field: id,
    value: '',
    op: fields.find((f) => f.id === id)?.numeric ? 'gte' : 'contains',
  })
  return (
    <Stack>
      <Row>
        <Select
          label="匹配方式"
          value={value.mode}
          onChange={(e) => onChange({ ...value, mode: e.target.value as FilterGroup['mode'] })}
        >
          <option value="all">全部满足</option>
          <option value="any">任一满足</option>
        </Select>
        <Button
          disabled={!fields.length}
          variant="outline"
          onClick={() => update([...value.rules, fresh(fields[0].id)])}
        >
          添加条件
        </Button>
      </Row>
      {value.rules.map((r, i) => {
        const change = (patch: Partial<FilterRule>) =>
          update(value.rules.map((item, j) => (j === i ? { ...r, ...patch } : item)))
        const numeric = fields.find((f) => f.id === r.field)?.numeric
        return (
          <div key={i} className="fl-rule">
            <Select
              label={'字段 ' + (i + 1)}
              value={r.field}
              onChange={(e) => change(fresh(e.target.value))}
            >
              {fields.map((f) => (
                <option value={f.id} key={f.id}>
                  {f.label}
                </option>
              ))}
            </Select>
            <Select
              label={'运算 ' + (i + 1)}
              value={r.op}
              onChange={(e) => change({ op: e.target.value as FilterRule['op'] })}
            >
              {numeric ? (
                <>
                  <option value="gte">不小于</option>
                  <option value="lte">不大于</option>
                </>
              ) : (
                <option value="contains">包含</option>
              )}
              <option value="equals">等于</option>
            </Select>
            <Input
              label={'条件值 ' + (i + 1)}
              value={r.value}
              type={numeric ? 'number' : 'text'}
              onChange={(e) => change({ value: e.target.value })}
            />
            <Button
              variant="quiet"
              aria-label={'移除条件 ' + (i + 1)}
              onClick={() => update(value.rules.filter((_, j) => i !== j))}
            >
              移除
            </Button>
          </div>
        )
      })}
    </Stack>
  )
}
