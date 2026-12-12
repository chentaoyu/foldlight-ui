import { useState } from 'react'
import {
  Badge,
  Button,
  Card,
  DataTable,
  Dialog,
  Grid,
  PageHeader,
  Row,
  Segmented,
  Stack,
  Stat,
  Trend,
} from '@chentaoyu/foldlight-ui/react'

const daily = [
  7, 6, 10, 8, 14, 10, 16, 21, 13, 18, 17, 12, 19, 20, 17, 23, 19, 15, 22, 18, 24, 20, 26, 18, 24, 21, 25,
  33, 29, 37,
]
const money = (n: number) => '¥' + n.toLocaleString('zh-CN')
export default function Dashboard() {
  const [days, setDays] = useState('7')
  const [open, setOpen] = useState(false)
  const rows = daily
    .slice(-Number(days))
    .map((value, i) => ({ day: 31 - Number(days) + i, sales: value * 1000 }))
  const total = rows.reduce((sum, row) => sum + row.sales, 0)
  return (
    <main>
      <Stack>
        <PageHeader
          title="销售概览"
          description="11 月 · 模拟数据"
          actions={
            <Segmented
              label="统计时段"
              value={days}
              onChange={setDays}
              options={[
                { value: '7', label: '近 7 天' },
                { value: '30', label: '近 30 天' },
              ]}
            />
          }
        />
        <Grid className="totals">
          <Stat label="销售总额" value={money(total)} note={<Badge tone="positive">含税</Badge>} />
          <Stat label="日均销售额" value={money(Math.round(total / rows.length))} />
          <Stat label="单日最高" value={money(Math.max(...rows.map((r) => r.sales)))} />
        </Grid>
        <Card>
          <Stack>
            <Row className="spread">
              <h2>销售趋势</h2>
              <Button variant="outline" onClick={() => setOpen(true)}>
                每日明细
              </Button>
            </Row>
            <Trend
              values={rows.map((r) => r.sales)}
              label={`近 ${days} 天销售额，最低 ${money(Math.min(...rows.map((r) => r.sales)))}`}
            />
            <Row className="spread">
              <span>11 月 {rows[0].day} 日</span>
              <span>11 月 30 日</span>
            </Row>
          </Stack>
        </Card>
        <Dialog title="每日明细" open={open} onClose={() => setOpen(false)}>
          <DataTable
            label="每日销售"
            rows={rows}
            rowKey={(r) => r.day}
            columns={[
              { id: 'date', header: '日期', cell: (r) => '11 月 ' + r.day + ' 日' },
              { id: 'sales', header: '销售额（元）', align: 'right', cell: (r) => money(r.sales) },
            ]}
          />
        </Dialog>
      </Stack>
    </main>
  )
}
