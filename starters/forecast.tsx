import { useState } from 'react'
import {
  BarChart,
  Card,
  Grid,
  PageHeader,
  RangeField,
  Stack,
  Stat,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [income, set] = useState(48),
    [cost, edit] = useState(32)
  const data = Array.from({ length: 6 }, (_, i) => ({
    label: i + 1 + ' 月',
    value: 120 + (i + 1) * (income - cost),
  }))
  return (
    <main>
      <Stack>
        <PageHeader title="现金流预测" description="模拟数据" />
        <Grid minWidth={215}>
          <Card>
            <Stack>
              <RangeField label="月收入" unit=" 万元" min={20} max={80} value={income} onChange={set} />
              <RangeField label="月支出" unit=" 万元" min={10} max={40} value={cost} onChange={edit} />
            </Stack>
          </Card>
          <Stat
            label="第 6 月末余额"
            value={data[5].value + ' 万元'}
            note={'初始 120 万元，每月净变动 ' + (income - cost) + ' 万元'}
          />
        </Grid>
        <Card>
          <h2>月末余额 · 万元</h2>
          <BarChart data={data} label="余额估算" />
        </Card>
      </Stack>
    </main>
  )
}
