import { useState } from 'react'
import {
  BarChart,
  Card,
  KeyValues,
  PageHeader,
  Row,
  Segmented,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [period, set] = useState('月报')
  const rows =
    period === '月报'
      ? [
          { name: '11 月', value: 230 },
          { name: '10 月', value: 206 },
        ]
      : [
          { name: '第 3 季度', value: 680 },
          { name: '第 2 季度', value: 590 },
        ]
  const csv = '\ufeff周期,收入（万元）\n' + rows.map((r) => r.name + ',' + r.value).join('\n')
  return (
    <main>
      <Stack>
        <PageHeader
          title="报告中心"
          description="模拟数据"
          actions={
            <Segmented
              label="报告周期"
              value={period}
              onChange={set}
              options={['月报', '季报'].map((value) => ({ value, label: value }))}
            />
          }
        />
        <Card>
          <Stack>
            <Row className="spread">
              <h2>营收{period} · 万元</h2>
              <a
                className="fl-button"
                download={period + '.csv'}
                href={'data:text/csv;charset=utf-8,' + encodeURIComponent(csv)}
              >
                下载 CSV
              </a>
            </Row>
            <BarChart
              label="收入"
              data={[...rows].reverse().map((r) => ({ label: r.name, value: r.value }))}
            />
            <KeyValues entries={rows.map((r) => [r.name, r.value])} />
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
