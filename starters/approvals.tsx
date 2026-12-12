import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  Drawer,
  InvoiceSummary,
  PageHeader,
  Progress,
  Row,
  Stack,
  Textarea,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [rows, set] = useState(
    ['软硬件采购', '展会出差', '办公耗材'].map((name, i) => ({
      name,
      cost: [3200, 1920, 280][i],
      status: '待审批',
      note: '',
    })),
  )
  const [index, pick] = useState(-1),
    [note, edit] = useState('')
  function decide(status: string) {
    set(rows.map((r, i) => (i === index ? { ...r, status, note } : r)))
    pick(-1)
  }
  return (
    <main>
      <Stack>
        <PageHeader title="费用审批" description="模拟数据" />
        <Card>
          <Stack>
            <Progress
              label="审批进度"
              max={rows.length}
              value={rows.filter((r) => r.status !== '待审批').length}
            />
            {rows.map((r, i) => (
              <Row key={r.name} className="spread">
                <b>{r.name}</b>
                <span>¥{r.cost}</span>
                <Badge tone={r.status === '已退回' ? 'danger' : 'neutral'}>{r.status}</Badge>
                <Button
                  variant="outline"
                  onClick={() => {
                    pick(i)
                    edit(r.note)
                  }}
                >
                  查看申请
                </Button>
              </Row>
            ))}
          </Stack>
        </Card>
        <Drawer title={rows[index]?.name} open={index >= 0} onClose={() => pick(-1)}>
          <Stack>
            <InvoiceSummary
              items={rows.slice(index, index + 1).map((r) => ({ name: r.name, amount: r.cost }))}
            />
            <Textarea label="意见（退回必填）" value={note} onChange={(e) => edit(e.target.value)} />
            <Row>
              <Button onClick={() => decide('已通过')}>通过</Button>
              <Button variant="outline" disabled={!note.trim()} onClick={() => decide('已退回')}>
                退回
              </Button>
            </Row>
          </Stack>
        </Drawer>
      </Stack>
    </main>
  )
}
