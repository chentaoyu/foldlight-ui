import { useState } from 'react'
import {
  Alert,
  Button,
  Card,
  DataTable,
  Dialog,
  Input,
  PageHeader,
  Row,
  Select,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

const initial = ['松野设计', '格物科技', '远山书局', '青川创意', '林间文化'].map((name, id) => ({
  id,
  name,
  owner: id % 2 ? '林夏' : '苏遥',
}))
export default function Customers() {
  const [rows, setRows] = useState(initial)
  const [before, setBefore] = useState<typeof initial>()
  const [query, setQuery] = useState('')
  const [selection, setSelection] = useState<number[]>([])
  const [open, setOpen] = useState(false)
  const [owner, setOwner] = useState('陈澄')
  function assign() {
    setBefore(rows)
    setRows(rows.map((row) => (selection.includes(row.id) ? { ...row, owner } : row)))
    setSelection([])
    setOpen(false)
  }
  return (
    <main>
      <Stack>
        <PageHeader
          title="客户管理"
          description="客户分派 · 模拟数据"
          actions={
            <Button disabled={!selection.length} onClick={() => setOpen(true)}>
              分派客户 ({selection.length})
            </Button>
          }
        />
        {before && (
          <Alert tone="positive">
            <Row>
              已更新负责人
              <Button
                variant="outline"
                onClick={() => {
                  setRows(before)
                  setBefore(undefined)
                  setSelection([])
                }}
              >
                撤销
              </Button>
            </Row>
          </Alert>
        )}
        <Card>
          <Stack>
            <Input
              label="搜索客户"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setSelection([])
              }}
            />
            <DataTable
              label="客户"
              empty="没有符合条件的客户"
              rows={rows.filter((r) => r.name.includes(query.trim()))}
              rowKey={(r) => r.id}
              columns={[
                {
                  id: 'name',
                  header: '客户名称',
                  cell: (r) => (
                    <label>
                      <input
                        type="checkbox"
                        checked={selection.includes(r.id)}
                        onChange={(e) =>
                          setSelection(
                            e.target.checked
                              ? [...selection, r.id]
                              : selection.filter((i) => i !== r.id),
                          )
                        }
                      />{' '}
                      {r.name}
                    </label>
                  ),
                },
                { id: 'owner', header: '负责人', align: 'right', cell: (r) => r.owner },
              ]}
            />
          </Stack>
        </Card>
        <Dialog title="分派客户" open={open} onClose={() => setOpen(false)}>
          <Stack>
            <p>
              {rows
                .filter((r) => selection.includes(r.id))
                .map((r) => r.name)
                .join('、')}
            </p>
            <Select label="新负责人" value={owner} onChange={(e) => setOwner(e.target.value)}>
              {['陈澄', '林夏', '苏遥'].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </Select>
            <Button onClick={assign}>确认分派</Button>
          </Stack>
        </Dialog>
      </Stack>
    </main>
  )
}
