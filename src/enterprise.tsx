import { useRef, useState, useId } from 'react'
import { Alert, Button, Card, DataTable, Input, Row, Stack, Select } from './core.js'
import { Checkbox } from './controls.js'
import { DataGrid, type GridColumn } from './data-grid.js'
import type { Key } from 'react'

export type TreeEntry = { id: string; label: string; children?: readonly TreeEntry[] }
export function TreeView({
  items,
  label,
  value,
  onChange,
}: {
  items: readonly TreeEntry[]
  label: string
  value: string
  onChange: (id: string) => void
}) {
  const [open, set] = useState<string[]>([])
  const nodes = useRef(new Map<string, HTMLDivElement>())
  const visible: { item: TreeEntry; level: number; parent?: string }[] = []
  function collect(list: readonly TreeEntry[], level: number, parent?: string) {
    for (const item of list) {
      visible.push({ item, level, parent })
      if (item.children && open.includes(item.id)) collect(item.children, level + 1, item.id)
    }
  }
  collect(items, 1)
  function toggle(id: string) {
    set(open.includes(id) ? open.filter((k) => k !== id) : [...open, id])
  }
  const active = visible.some((v) => v.item.id === value) ? value : visible[0]?.item.id
  function focus(id?: string) {
    if (id !== undefined) {
      nodes.current.get(id)?.focus()
      onChange(id)
    }
  }
  return (
    <div role="tree" aria-label={label} className="fl-tree">
      {visible.map(({ item, level, parent }, i) => {
        const id = item.id,
          folder = !!item.children?.length,
          expanded = open.includes(id)
        return (
          <div
            key={id}
            role="treeitem"
            tabIndex={id === active ? 0 : -1}
            ref={(el) => {
              if (el) nodes.current.set(id, el)
              else nodes.current.delete(id)
            }}
            aria-level={level}
            aria-selected={id === value}
            aria-expanded={folder ? expanded : undefined}
            aria-label={item.label}
            style={{ paddingInlineStart: 12 + (level - 1) * 16 }}
            onClick={() => {
              focus(id)
              if (folder) toggle(id)
            }}
            onKeyDown={(e) => {
              if (
                ![
                  'ArrowUp',
                  'ArrowDown',
                  'ArrowRight',
                  'ArrowLeft',
                  'Home',
                  'End',
                  'Enter',
                  ' ',
                ].includes(e.key)
              )
                return
              e.preventDefault()
              switch (e.key) {
                case 'Home':
                  focus(visible[0].item.id)
                  break
                case 'End':
                  focus(visible.at(-1)?.item.id)
                  break
                case 'ArrowUp':
                  focus(visible[i - 1]?.item.id)
                  break
                case 'ArrowDown':
                  focus(visible[i + 1]?.item.id)
                  break
                case 'ArrowRight':
                  if (folder) {
                    if (!expanded) toggle(id)
                    else focus(visible[i + 1]?.item.id)
                  }
                  break
                case 'ArrowLeft':
                  if (expanded) toggle(id)
                  else focus(parent)
                  break
                default:
                  focus(id)
                  if (folder) toggle(id)
              }
            }}
          >
            <span aria-hidden="true">{folder ? (expanded ? '▾' : '▸') : '·'}</span> {item.label}
          </div>
        )
      })}
    </div>
  )
}

export type FormField = {
  id: string
  label: string
  type?: 'text' | 'email' | 'number'
  options?: readonly string[]
  required?: boolean
  when?: { field: string; equals: string }
  validate?: (value: string) => string | undefined
}
export function ConditionalForm({
  fields,
  onSubmit,
  submitLabel = '提交',
}: {
  fields: readonly FormField[]
  onSubmit: (values: Record<string, string>) => void
  submitLabel?: string
}) {
  const [values, set] = useState<Record<string, string>>({})
  const [show, check] = useState(false)
  const visible = new Set<string>()
  const active = fields.filter((f) => {
    if (f.when && (!visible.has(f.when.field) || values[f.when.field] !== f.when.equals)) return false
    visible.add(f.id)
    return true
  })
  const get = (id: string) => (Object.hasOwn(values, id) ? values[id] : '')
  const problems = new Map(
    active.map((f) => {
      const v = get(f.id).trim()
      return [
        f.id,
        f.required && !v
          ? '请填写' + f.label
          : v && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
            ? '请检查邮箱地址'
            : f.validate?.(v),
      ]
    }),
  )
  const uid = useId()
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault()
        check(true)
        const first = active.find((f) => problems.get(f.id))
        if (first) {
          document.getElementById(uid + first.id)?.focus()
          return
        }
        onSubmit(Object.fromEntries(active.map((f) => [f.id, get(f.id).trim()])))
      }}
    >
      <Stack>
        {active.map((f) => {
          const change = (v: string) => set({ ...values, [f.id]: v })
          const error = show ? problems.get(f.id) : undefined
          return f.options ? (
            <div key={f.id}>
              <Select
                id={uid + f.id}
                label={f.label}
                value={get(f.id)}
                required={f.required}
                aria-invalid={!!error}
                aria-describedby={error ? uid + f.id + 'error' : undefined}
                onChange={(e) => change(e.target.value)}
              >
                <option value="">请选择</option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </Select>
              {error && (
                <span role="alert" id={uid + f.id + 'error'}>
                  {error}
                </span>
              )}
            </div>
          ) : (
            <Input
              key={f.id}
              id={uid + f.id}
              label={f.label}
              value={get(f.id)}
              required={f.required}
              type={f.type}
              error={error}
              onChange={(e) => change(e.target.value)}
            />
          )
        })}
        <Button type="submit">{submitLabel}</Button>
      </Stack>
    </form>
  )
}

export function PermissionMatrix({
  roles,
  permissions,
  value,
  onChange,
  locked = [],
}: {
  roles: readonly string[]
  permissions: readonly string[]
  value: Record<string, string[]>
  onChange: (next: Record<string, string[]>) => void
  locked?: readonly string[]
}) {
  return (
    <DataTable
      label="角色权限"
      rows={permissions}
      rowKey={(p) => p}
      columns={[
        { id: 'permission', header: '权限', cell: (p) => p },
        ...roles.map((role, i) => ({
          id: String(i),
          header: role,
          cell: (p: string) => {
            const allowed = value[role] ?? []
            return (
              <input
                type="checkbox"
                aria-label={role + ' · ' + p}
                checked={allowed.includes(p)}
                disabled={locked.includes(role)}
                onChange={(e) =>
                  onChange({
                    ...value,
                    [role]: e.target.checked ? [...allowed, p] : allowed.filter((v) => v !== p),
                  })
                }
              />
            )
          },
        })),
      ]}
    />
  )
}

export function SmartTable<T>({
  label,
  rows,
  columns,
  rowKey,
}: {
  label: string
  rows: readonly T[]
  columns: readonly GridColumn<T>[]
  rowKey: (row: T) => Key
}) {
  const [query, search] = useState(''),
    [hidden, hide] = useState<string[]>([])
  const shown = columns.filter((c) => !hidden.includes(c.id))
  const filtered = query.trim()
    ? rows.filter((r) =>
        shown.some((c) => String(c.value(r)).toLowerCase().includes(query.trim().toLowerCase())),
      )
    : rows
  return (
    <Stack>
      <Input
        type="search"
        label={'搜索' + label}
        value={query}
        onChange={(e) => search(e.target.value)}
      />
      <details>
        <summary>
          显示列 · {shown.length} / {columns.length}
        </summary>
        <Row>
          {columns.map((c) => (
            <Checkbox
              key={c.id}
              label={c.title}
              checked={!hidden.includes(c.id)}
              disabled={shown.length === 1 && shown[0].id === c.id}
              onChange={(e) =>
                hide(e.target.checked ? hidden.filter((id) => id !== c.id) : [...hidden, c.id])
              }
            />
          ))}
        </Row>
      </details>
      <small role="status">共 {filtered.length} 条记录</small>
      <DataGrid
        key={JSON.stringify([query, hidden])}
        label={label}
        rows={filtered}
        columns={shown}
        rowKey={rowKey}
        height={310}
      />
    </Stack>
  )
}

export function RichTextEditor({
  value,
  onChange,
  label = '正文',
}: {
  value: string
  onChange: (next: string) => void
  label?: string
}) {
  const input = useRef<HTMLTextAreaElement>(null)
  function wrap(before: string, after = before) {
    const el = input.current!
    const a = el.selectionStart,
      b = el.selectionEnd
    const inner = value.slice(a, b) || '文字'
    onChange(value.slice(0, a) + before + inner + after + value.slice(b))
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(a + before.length, a + before.length + inner.length)
    })
  }
  return (
    <Stack>
      <Row>
        {[
          ['加粗', '**'],
          ['斜体', '_'],
          ['行内代码', '`'],
        ].map(([name, token]) => (
          <Button key={name} variant="outline" onClick={() => wrap(token)}>
            {name}
          </Button>
        ))}
        <Button variant="outline" onClick={() => wrap('\n## ', '\n')}>
          二级标题
        </Button>
      </Row>
      <label className="fl-field">
        {label}
        <textarea
          className="fl-control fl-write"
          aria-label={label}
          rows={6}
          value={value}
          ref={input}
          onChange={(e) => onChange(e.target.value)}
        />
      </label>
      <article aria-label="排版预览" className="fl-rich">
        {value.split('\n').map((line, i) => {
          const heading = line.startsWith('## ')
          const Tag = heading ? 'h2' : 'p'
          return (
            <Tag key={i}>
              {(heading ? line.slice(3) : line)
                .split(/(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`)/g)
                .map((s, j) =>
                  j % 2 === 0 ? (
                    s
                  ) : s.startsWith('**') ? (
                    <strong key={j}>{s.slice(2, -2)}</strong>
                  ) : s.startsWith('_') ? (
                    <em key={j}>{s.slice(1, -1)}</em>
                  ) : (
                    <code key={j}>{s.slice(1, -1)}</code>
                  ),
                )}
            </Tag>
          )
        })}
      </article>
    </Stack>
  )
}

export function FileManager({
  files,
  onChange,
  maxBytes = 20 * 1024 * 1024,
}: {
  files: readonly File[]
  onChange: (files: File[]) => void
  maxBytes?: number
}) {
  const [error, fail] = useState('')
  const [removed, undo] = useState<{ file: File; at: number }>()
  const [rename, set] = useState<{ file: File; name: string }>()
  function update(next: File[]) {
    if (next.some((f) => !f.name.trim() || /[\\/]/.test(f.name)))
      return fail('文件名不能为空或包含路径分隔符')
    if (new Set(next.map((f) => f.name)).size !== next.length) return fail('存在同名文件')
    if (next.reduce((n, f) => n + f.size, 0) > maxBytes) return fail('总大小超出限制')
    fail('')
    onChange(next)
    set(undefined)
    undo(undefined)
    return true
  }
  return (
    <Stack>
      <Input
        label="添加本地文件"
        type="file"
        multiple
        onChange={(e) => {
          if (e.target.files?.length) update([...files, ...Array.from(e.target.files)])
          e.target.value = ''
        }}
      />
      {error && <Alert tone="danger">{error}</Alert>}
      {removed && (
        <Button
          variant="outline"
          onClick={() => {
            const copy = files.slice()
            copy.splice(removed.at, 0, removed.file)
            update(copy)
          }}
        >
          撤销移除
        </Button>
      )}
      {files.map((f, i) => (
        <Card key={f.name}>
          <Stack>
            {rename?.file === f ? (
              <>
                <Input
                  label="新文件名"
                  value={rename.name}
                  onChange={(e) => set({ ...rename, name: e.target.value })}
                />
                <Row>
                  <Button
                    onClick={() =>
                      update(
                        files.map((t) =>
                          t === f
                            ? new File([t], rename.name.trim(), {
                                type: f.type,
                                lastModified: f.lastModified,
                              })
                            : t,
                        ),
                      )
                    }
                  >
                    保存文件名
                  </Button>
                  <Button
                    variant="quiet"
                    onClick={() => {
                      set(undefined)
                      fail('')
                    }}
                  >
                    取消
                  </Button>
                </Row>
              </>
            ) : (
              <>
                <strong style={{ overflowWrap: 'anywhere' }}>
                  {f.name} · {f.size} B
                </strong>
                <Row>
                  <Button variant="outline" onClick={() => set({ file: f, name: f.name })}>
                    重命名
                  </Button>
                  <Button
                    variant="quiet"
                    onClick={() => {
                      const url = URL.createObjectURL(f)
                      const a = document.createElement('a')
                      a.href = url
                      a.download = f.name
                      a.click()
                      setTimeout(() => URL.revokeObjectURL(url), 1000)
                    }}
                  >
                    下载
                  </Button>
                  <Button
                    variant="quiet"
                    onClick={() => {
                      if (update(files.filter((_, j) => j !== i))) undo({ file: f, at: i })
                    }}
                  >
                    移除文件
                  </Button>
                </Row>
              </>
            )}
          </Stack>
        </Card>
      ))}
    </Stack>
  )
}
