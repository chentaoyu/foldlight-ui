import { useState } from 'react'
import {
  ActivityList,
  BarChart,
  Card,
  Grid,
  PageHeader,
  Segmented,
  Stack,
  Stat,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [account, set] = useState('运营户')
  const values = account === '运营户' ? [82000, 53000, 29000] : [43000, 12000, 8500]
  const [start, income, cost] = values
  const money = (n: number) => '¥' + n.toLocaleString('zh-CN')
  return (
    <main>
      <Stack>
        <PageHeader
          title="财务总览"
          description="模拟数据"
          actions={
            <Segmented
              label="账户"
              value={account}
              onChange={set}
              options={['运营户', '项目户'].map((value) => ({ label: value, value }))}
            />
          }
        />
        <Grid minWidth={185}>
          <Stat label="可用余额" value={money(start + income - cost)} />
          <Stat label="本月流入" value={money(income)} />
          <Stat label="本月流出" value={money(cost)} />
        </Grid>
        <Grid minWidth={275}>
          <Card>
            <h2>现金流 · 元</h2>
            <BarChart
              label="收支"
              data={[
                { label: '期初', value: start },
                { label: '收入', value: income },
                { label: '支出', value: cost, color: 'var(--vc-danger)' },
              ]}
              format={money}
            />
          </Card>
          <Card>
            <h2>账户流水</h2>
            <ActivityList
              items={[
                { title: '合同回款', time: '11.21', detail: '+' + money(income) },
                { title: '服务结算', time: '11.09', detail: '−' + money(cost) },
                { title: '期初余额', time: '11.01', detail: money(start) },
              ]}
            />
          </Card>
        </Grid>
      </Stack>
    </main>
  )
}
