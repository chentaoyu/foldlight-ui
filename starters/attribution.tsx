import { useState } from 'react'
import {
  Badge,
  Card,
  PageHeader,
  Row,
  SankeyChart,
  Segmented,
  Stack,
  TreeMap,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [month, set] = useState('11 月')
  const data = (month === '11 月' ? [360, 190, 210, 120, 85, 35] : [230, 310, 115, 87, 53, 149]).map(
    (value, i) => ({
      value,
      from: ['搜索', '内容', '直达'][Math.floor(i / 2)],
      to: ['新客', '复购'][i % 2],
    }),
  )
  const total = data.reduce((s, d) => s + d.value, 0)
  return (
    <main>
      <Stack>
        <PageHeader
          title="渠道归因"
          description="模拟数据"
          actions={
            <Segmented
              label="统计月份"
              options={['11 月', '12 月'].map((value) => ({ label: value, value }))}
              value={month}
              onChange={set}
            />
          }
        />
        <Card>
          <Row className="spread">
            <h2>订单流向 · {total} 单</h2>
            <Badge>渠道 → 客群</Badge>
          </Row>
          <SankeyChart label="订单流向" data={data} />
        </Card>
        <Card>
          <h2>渠道订单占比</h2>
          <TreeMap
            label="订单占比"
            data={data.map((d) => ({ label: d.from + ' · ' + d.to, value: d.value }))}
          />
        </Card>
      </Stack>
    </main>
  )
}
