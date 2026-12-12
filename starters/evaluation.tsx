import { useState } from 'react'
import {
  Badge,
  BarChart,
  Card,
  DataTable,
  Gauge,
  Grid,
  PageHeader,
  RangeField,
  Select,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [agent, pick] = useState('抽取助手')
  const scores = agent === '抽取助手' ? [96, 89, 82, 93] : [91, 98, 96, 95]
  const tasks = ['完整性', '正确性', '一致性', '格式']
  const [threshold, set] = useState(90)
  return (
    <main>
      <Stack>
        <PageHeader
          title="智能体评测"
          description="模拟数据"
          actions={
            <Select label="被测对象" value={agent} onChange={(e) => pick(e.target.value)}>
              <option>抽取助手</option>
              <option>摘要助手</option>
            </Select>
          }
        />
        <Grid minWidth={240}>
          <Card>
            <Stack>
              <Gauge label="平均得分率" value={scores.reduce((a, b) => a + b) / scores.length} />
              <RangeField label="及格线" value={threshold} min={60} max={100} onChange={set} />
            </Stack>
          </Card>
          <Card>
            <h2>分项得分</h2>
            <BarChart
              label="单项"
              data={scores.map((value, i) => ({
                label: tasks[i],
                value,
                color: value < threshold ? 'var(--vc-danger)' : undefined,
              }))}
            />
          </Card>
        </Grid>
        <Card>
          <h2>待改进 · {scores.filter((n) => n < threshold).length} 项</h2>
          <DataTable
            label="评分卡"
            rows={tasks
              .map((name, i) => ({ name, value: scores[i] }))
              .filter((r) => r.value < threshold)}
            rowKey={(r) => r.name}
            columns={[
              { id: 'task', header: '评测项', cell: (r) => r.name },
              {
                id: 'gap',
                header: '差距',
                cell: (r) => <Badge tone="danger">{threshold - r.value} 分</Badge>,
              },
            ]}
            empty="全部达标"
          />
        </Card>
      </Stack>
    </main>
  )
}
