import { useState } from 'react'
import { Button, Card, Grid, InvoiceSummary, PageHeader, Stack } from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [rows, set] = useState(
    ['青松科技', '三月设计', '拾贝文化'].map((name, i) => ({
      name,
      paid: i === 0,
      items: [
        { name: '基础服务', amount: 1200 },
        { name: '增购席位', amount: (i + 1) * 300 },
      ],
    })),
  )
  const [index, pick] = useState(1),
    bill = rows[index]
  return (
    <main>
      <Stack>
        <PageHeader title="账单管理" description="模拟数据" />
        <Grid minWidth={270}>
          <Card>
            <Stack>
              <h2>11 月对账</h2>
              {rows.map((r, i) => (
                <Button
                  key={r.name}
                  variant={i === index ? 'primary' : 'outline'}
                  onClick={() => pick(i)}
                >
                  {r.name} · {r.paid ? '已收款' : '待收款'}
                </Button>
              ))}
            </Stack>
          </Card>
          <Card>
            <Stack>
              <h2>{bill.name}</h2>
              <small>INV-110{index + 1}</small>
              <InvoiceSummary items={bill.items} />
              <Button
                variant="outline"
                onClick={() => set(rows.map((r, i) => (i === index ? { ...r, paid: !r.paid } : r)))}
              >
                {bill.paid ? '撤销收款' : '标记收款'}
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Stack>
    </main>
  )
}
