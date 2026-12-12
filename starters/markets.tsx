import { useState } from 'react'
import {
  Badge,
  CandleChart,
  Card,
  DualAxisChart,
  Grid,
  PageHeader,
  Segmented,
  Stack,
  Stat,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [period, set] = useState('20')
  const rows = Array.from({ length: 60 }, (_, i) => {
    const open = 68 + Math.sin(i * 0.4) * 3 + i * 0.24,
      close = open + Math.sin(i * 1.67) * 2.4
    return {
      label: (i < 30 ? '11/' : '12/') + String((i % 30) + 1).padStart(2, '0'),
      open,
      close,
      high: Math.max(open, close) + 1.1,
      low: Math.min(open, close) - 1.2,
      volume: Math.round(58 + Math.sin(i * 1.6) * 29 + i / 2),
    }
  }).slice(-Number(period))
  const last = rows[rows.length - 1],
    prev = rows[rows.length - 2]

  return (
    <main>
      <Stack>
        <PageHeader
          title="行情研究"
          description="模拟标的 FL-01 · 绿涨红跌 · 模拟数据"
          actions={
            <Segmented
              label="时间范围"
              value={period}
              onChange={set}
              options={['10', '20', '60'].map((value) => ({ label: value + ' 日', value }))}
            />
          }
        />
        <Grid minWidth={190}>
          <Stat
            label="收盘价"
            value={last.close.toFixed(2)}
            note={
              <Badge tone={last.close >= prev.close ? 'positive' : 'danger'}>
                {((last.close / prev.close - 1) * 100).toFixed(2)}%
              </Badge>
            }
          />
          <Stat label="区间最高" value={Math.max(...rows.map((r) => r.high)).toFixed(2)} />
          <Stat label="区间最低" value={Math.min(...rows.map((r) => r.low)).toFixed(2)} />
        </Grid>
        <Card>
          <h2>每日价格 · {period} 日</h2>
          <CandleChart key={period} label="模拟行情" data={rows} />
        </Card>
        <Card>
          <h2>成交量与换手率</h2>
          <DualAxisChart
            key={period}
            label="成交情况"
            data={rows.map((r) => ({ label: r.label, left: r.volume, right: r.volume / 32 }))}
            leftLabel="成交量（万股）"
            rightLabel="换手率（%）"
          />
        </Card>
      </Stack>
    </main>
  )
}
