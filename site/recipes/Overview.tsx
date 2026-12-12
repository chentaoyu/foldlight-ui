import { useState } from 'react'
import { Stack, Grid, Stat, Trend, DonutChart, Card, Select, Row } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [days, set] = useState('30')
  const month = days === '30'
  return (
    <Stack>
      <Row style={{ justifyContent: 'space-between' }}>
        <h2>数据概览</h2>
        <Select label={<span>统计周期</span>} value={days} onChange={(e) => set(e.target.value)}>
          <option value="30">近 30 天</option>
          <option value="7">近 7 天</option>
        </Select>
      </Row>
      <Grid minWidth={144}>
        <Stat label="访问量" value={month ? '286,420' : '64,812'} />
        <Stat label="转化率" value={month ? '4.28%' : '5.02%'} />
        <Stat label="活跃用户" value={month ? '62,340' : '17,580'} />
      </Grid>
      <Grid minWidth={220}>
        <Card>
          <h3>趋势分析</h3>
          <Trend
            label="访问量趋势"
            values={month ? [2, 4, 3, 6, 5, 8, 6, 7, 10] : [1, 3, 2, 5, 4, 8, 9]}
          />
        </Card>
        <Card>
          <DonutChart
            label="来源"
            data={[
              { label: '桌面端', value: month ? 56 : 41 },
              { label: '移动端', color: '#12c79d', value: month ? 36 : 51 },
              { label: '其他', value: 8, color: '#96e6cd' },
            ]}
          />
        </Card>
      </Grid>
    </Stack>
  )
}
