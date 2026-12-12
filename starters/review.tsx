import { useState } from 'react'
import {
  Button,
  Card,
  DataTable,
  Grid,
  Input,
  PageHeader,
  Progress,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [rows, set] = useState(
    [
      { name: '营业收入', value: '4250', page: 12 },
      { name: '净利润', value: '890', page: 13 },
      { name: '研发费用', value: '470', page: 13 },
    ].map((r) => ({ ...r, done: false })),
  )
  const [i, pick] = useState(0),
    r = rows[i]
  const [draft, edit] = useState(r.value)
  function choose(n: number) {
    pick(n)
    edit(rows[n].value)
  }
  return (
    <main>
      <Stack>
        <PageHeader title="字段复核" description="模拟数据" />
        <Progress label="已确认" value={rows.filter((r) => r.done).length} max={rows.length} />
        <Grid minWidth={275}>
          <Card>
            <h2>财报摘录 · 万元</h2>
            <DataTable
              label="表格摘录"
              rows={rows}
              rowKey={(t) => t.name}
              columns={[
                {
                  id: 'name',
                  header: '项目',
                  cell: (t) => (
                    <Button
                      variant={t === r ? 'primary' : 'quiet'}
                      onClick={() => choose(rows.indexOf(t))}
                    >
                      {t.name}
                    </Button>
                  ),
                },
                { id: 'v', header: '本期', cell: (t) => t.value },
                { id: 's', header: '状态', cell: (t) => (t.done ? '已确认' : '待核对') },
              ]}
            />
          </Card>
          <Card>
            <Stack>
              <h2>
                第 {r.page} 页 · {r.name}
              </h2>
              <Input
                label="本期数值"
                type="number"
                value={draft}
                onChange={(e) => edit(e.target.value)}
              />
              <Button
                disabled={!draft.trim() || !Number.isFinite(Number(draft))}
                onClick={() => {
                  set(rows.map((t) => (t === r ? { ...t, value: draft, done: true } : t)))
                  const next = rows.findIndex((t) => t !== r && !t.done)
                  if (next >= 0) choose(next)
                }}
              >
                确认字段
              </Button>
              <Button variant="outline" onClick={() => edit(r.value)}>
                放弃编辑
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Stack>
    </main>
  )
}
