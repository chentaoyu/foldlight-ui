import { useState } from 'react'
import {
  Card,
  DonutChart,
  Grid,
  KeyValues,
  PageHeader,
  Progress,
  Ranking,
  Select,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [month, set] = useState('11 月')
  const items = (month === '11 月' ? [7200, 4800, 3100, 900] : [6000, 4200, 4600, 1200]).map(
    (value, i) => ({ label: ['差旅', '订阅', '物料', '其他'][i], value }),
  )
  const total = items.reduce((s, d) => s + d.value, 0)
  return (
    <main>
      <Stack>
        <PageHeader
          title="支出分析"
          description="模拟数据"
          actions={
            <Select label="账期" value={month} onChange={(e) => set(e.target.value)}>
              <option>11 月</option>
              <option>10 月</option>
            </Select>
          }
        />
        <Grid minWidth={250}>
          <Card>
            <h2>支出构成 · 元</h2>
            <DonutChart label="支出" data={items} />
          </Card>
          <Card>
            <h2>与预算对照</h2>
            <Stack>
              <Progress value={total} max={20000} label="本月预算 ¥20,000" />
              <KeyValues
                entries={items.map((d) => [d.label, ((100 * d.value) / total).toFixed(1) + '%'])}
              />
            </Stack>
          </Card>
        </Grid>
        <Card>
          <h2>本月支出排行</h2>
          <Ranking label="支出排行" data={items} format={(n) => '¥' + n.toLocaleString()} />
        </Card>
      </Stack>
    </main>
  )
}
