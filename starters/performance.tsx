import { useState } from 'react'
import {
  Alert,
  BarChart,
  Card,
  Gauge,
  Grid,
  PageHeader,
  RangeField,
  Ranking,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [goal, set] = useState(100)
  const groups = [
    { label: '华东', value: 38 },
    { label: '华南', value: 26 },
    { label: '西部', value: 18 },
  ]
  return (
    <main>
      <Stack>
        <PageHeader title="团队业绩" description="模拟数据" />
        <Grid minWidth={260}>
          <Card>
            <Stack>
              <h2>季度目标</h2>
              <Gauge label="完成率" value={82} max={goal} />
              <RangeField
                label="目标"
                min={60}
                max={150}
                step={5}
                value={goal}
                onChange={set}
                unit=" 万元"
              />
            </Stack>
          </Card>
          <Card>
            <Stack>
              <h2>区域收入 · 万元</h2>
              <Ranking label="区域" data={groups} />
              <Alert tone="positive">
                {goal > 82 ? '距离目标还有 ' + (goal - 82) + ' 万元' : '季度目标已达成'}
              </Alert>
            </Stack>
          </Card>
        </Grid>
        <Card>
          <h2>累计收入 · 万元</h2>
          <BarChart
            label="季度进度"
            data={[12, 23, 31, 57, 68, 82].map((value, i) => ({
              value,
              label: '第 ' + (i + 1) + ' 周',
            }))}
          />
        </Card>
      </Stack>
    </main>
  )
}
