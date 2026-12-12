import { useState } from 'react'
import {
  BarChart,
  Card,
  Funnel,
  Grid,
  Heatmap,
  PageHeader,
  Segmented,
  Stack,
  Stat,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [channel, set] = useState('商城')
  const sales = channel === '商城' ? [62, 75, 58, 92, 81, 104, 121] : [19, 26, 28, 21, 36, 39, 43]
  const orders = sales.reduce((a, b) => a + b)
  const buyers = Math.round(orders * 0.8)
  return (
    <main>
      <Stack>
        <PageHeader
          title="电商分析"
          description="11 月末周 · 模拟数据"
          actions={
            <Segmented
              label="销售渠道"
              value={channel}
              onChange={set}
              options={['商城', '小程序'].map((value) => ({ value, label: value }))}
            />
          }
        />
        <Grid minWidth={175}>
          <Stat label="支付金额" value={'¥' + (orders * 160).toLocaleString()} />
          <Stat label="成交订单" value={orders} />
          <Stat label="支付人数" value={buyers} />
        </Grid>
        <Grid minWidth={290}>
          <Card>
            <h2>每日订单</h2>
            <BarChart
              label="本周订单数"
              data={sales.map((value, i) => ({ value, label: '一二三四五六日'[i] }))}
            />
          </Card>
          <Card>
            <h2>转化漏斗</h2>
            <Funnel
              label="转化人数"
              data={[
                { label: '浏览', value: orders * 9 },
                { label: '加购', value: orders * 2 },
                { label: '支付', value: buyers },
              ]}
            />
          </Card>
        </Grid>
        <Card>
          <h2>{channel} · 首购后留存率 (%)</h2>
          <Heatmap
            label="周留存率"
            columns={['首周', '次周', '第 3 周', '第 4 周']}
            rows={['11.03', '11.10', '11.17', '11.24'].map((label, i) => ({
              label,
              values: [
                100,
                ...[58, 42, 31].map((v, j) =>
                  j + i >= 3 ? null : v + i * 2 - (channel === '商城' ? 0 : 8),
                ),
              ],
            }))}
          />
        </Card>
      </Stack>
    </main>
  )
}
