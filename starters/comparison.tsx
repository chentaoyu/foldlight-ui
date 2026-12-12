import { useState } from 'react'
import {
  Badge,
  BarChart,
  Card,
  Grid,
  PageHeader,
  Segmented,
  Stack,
  Stat,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [metric, set] = useState('准确率')
  const data = metric === '准确率' ? [95, 92, 89] : [780, 420, 320]
  const models = ['松柏', '雪松', '红杉']
  const best = data.indexOf(metric === '准确率' ? Math.max(...data) : Math.min(...data))
  return (
    <main>
      <Stack>
        <PageHeader
          title="模型对比"
          description="模拟数据"
          actions={
            <Segmented
              label="评测维度"
              value={metric}
              onChange={set}
              options={['准确率', '耗时'].map((value) => ({ label: value, value }))}
            />
          }
        />
        <Grid minWidth={205}>
          {models.map((name, i) => (
            <Stat
              key={name}
              label={name}
              value={data[i] + (metric === '准确率' ? '%' : ' ms')}
              note={best === i ? <Badge tone="positive">最优</Badge> : null}
            />
          ))}
        </Grid>
        <Card>
          <h2>
            {metric} · {metric === '准确率' ? '越高越好' : '越低越好'}
          </h2>
          <BarChart
            label={metric}
            data={models.map((label, i) => ({
              label,
              value: data[i],
              color: i === best ? undefined : 'var(--vc-muted)',
            }))}
          />
        </Card>
      </Stack>
    </main>
  )
}
