import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  DataTable,
  PageHeader,
  Pagination,
  Row,
  SearchField,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [q, find] = useState(''),
    [page, set] = useState(1),
    [desc, sort] = useState(true)
  const rows = ['设计款', '物流', '办公', '餐费', '回款', '咨询费', '订阅费', '打样']
    .map((name, i) => ({
      name,
      date: '11/' + (12 + i),
      amount: [6200, -200, -150, -70, 8100, -420, -670, -290][i],
    }))
    .filter((r) => r.name.includes(q.trim()))
  if (desc) rows.reverse()
  return (
    <main>
      <Stack>
        <PageHeader title="交易流水" description="模拟数据" />
        <Card>
          <Stack>
            <Row className="spread">
              <SearchField
                label="查找交易"
                value={q}
                onChange={(v) => {
                  find(v)
                  set(1)
                }}
              />
              <Button variant="outline" onClick={() => sort(!desc)}>
                {desc ? '最新优先' : '最早优先'}
              </Button>
            </Row>
            <DataTable
              label="交易清单"
              rows={rows.slice(4 * (page - 1), 4 * page)}
              rowKey={(r) => r.name}
              columns={[
                { id: 'date', header: '日期', cell: (r) => r.date },
                { id: 'name', header: '摘要', cell: (r) => r.name },
                {
                  id: 'amount',
                  header: '变动（元）',
                  align: 'right',
                  cell: (r) => (
                    <Badge tone={r.amount > 0 ? 'positive' : 'neutral'}>
                      {r.amount > 0 ? '+' : ''}
                      {r.amount}
                    </Badge>
                  ),
                },
              ]}
              empty="没有匹配交易"
            />
            <Pagination page={page} total={Math.ceil(rows.length / 4)} onChange={set} />
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
