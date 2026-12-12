import { useState } from 'react'
import {
  PageHeader,
  Grid,
  Stat,
  Stack,
  Row,
  Card,
  Select,
  DataTable,
  Segmented,
  CompareChart,
  Button,
  Badge,
} from '@chentaoyu/foldlight-ui/react'
const instruments = [
  { code: 'FL-01', name: '云端设备', prices: [52, 53, 56, 55, 61, 60, 62, 63, 61, 65, 68, 72] },
  { code: 'FL-02', name: '轻工制造', prices: [33, 35, 33, 37, 36, 35, 37, 38, 43, 42, 41, 39] },
  { code: 'FL-03', name: '港口物流', prices: [21, 20, 19, 21, 23, 24, 22, 26, 28, 27, 26, 28] },
  { code: 'FL-04', name: '基础材料', prices: [82, 79, 77, 78, 76, 79, 77, 73, 74, 72, 74, 75] },
]
const base = [100, 101, 103, 104, 102, 106, 112, 108, 114, 116, 112, 118]
const rate = (n: number) => n.toFixed(2) + '%'
function score(prices: number[], period: number) {
  const rows = prices.slice(-period)
  const values = rows.map((n) => (n / rows[0] - 1) * 100)
  let peak = rows[0],
    drawdown = 0
  for (const price of rows) {
    peak = Math.max(peak, price)
    drawdown = Math.min(drawdown, (price / peak - 1) * 100)
  }
  return { values, drawdown, change: values[values.length - 1] }
}
export default function Research() {
  const [code, choose] = useState('FL-01')
  const [period, set] = useState('12')
  const n = Number(period)
  const list = instruments.map((s) => ({ ...s, ...score(s.prices, n) }))
  const stock = list.find((s) => s.code === code)!
  const bench = score(base, n)
  return (
    <main>
      <Stack>
        <PageHeader
          title="投研对比"
          description="虚构标的与基准 · 同一起点累计涨跌幅"
          actions={
            <Segmented
              label="观察区间"
              value={period}
              onChange={set}
              options={['3', '6', '12'].map((v) => ({ label: v + ' 个月', value: v }))}
            />
          }
        />
        <Row className="spread">
          <Select label="自选标的" value={code} onChange={(e) => choose(e.target.value)}>
            {instruments.map((s) => (
              <option key={s.code} value={s.code}>
                {s.code} · {s.name}
              </option>
            ))}
          </Select>
          <Badge>月末采样 · 模拟数据</Badge>
        </Row>
        <Grid minWidth={170}>
          <Stat label="区间涨跌幅" value={rate(stock.change)} />
          <Stat label="相对基准" value={(stock.change - bench.change).toFixed(2) + ' 个百分点'} />
          <Stat label="最大回撤" value={rate(stock.drawdown)} />
        </Grid>
        <Card>
          <h2>{stock.name} vs. 模拟基准</h2>
          <CompareChart
            key={code + period}
            label="累计涨跌幅"
            labels={base.map((_, i) => i + 1 + ' 月').slice(-n)}
            format={rate}
            series={[
              { name: stock.name, values: stock.values },
              { name: '基准', values: bench.values },
            ]}
          />
        </Card>
        <Card>
          <h2>自选列表</h2>
          <DataTable
            label="标的表现"
            rowKey={(r) => r.code}
            rows={list}
            columns={[
              {
                id: 'name',
                header: '标的',
                cell: (r) => (
                  <Button
                    aria-pressed={r.code === code}
                    variant={r.code === code ? 'primary' : 'quiet'}
                    onClick={() => choose(r.code)}
                  >
                    {r.name}
                  </Button>
                ),
              },
              { id: 'start', header: '期初', cell: (r) => r.prices.at(-n) },
              { id: 'end', header: '期末', cell: (r) => r.prices.at(-1) },
              { id: 'change', header: '涨跌幅', cell: (r) => rate(r.change) },
              { id: 'drawdown', header: '最大回撤', cell: (r) => rate(r.drawdown) },
            ]}
          />
        </Card>
        <details>
          <summary>核对计算口径与原始数据</summary>
          <p>
            以区间第一个月末为起点。回撤按各月末相对此前最高月末价格的跌幅计算。仅演示界面与计算，不连接行情服务。
          </p>
          <DataTable
            label="月末序列"
            rows={stock.prices
              .map((price, i) => ({ month: i + 1, price, benchmark: base[i] }))
              .slice(-n)}
            rowKey={(r) => r.month}
            columns={[
              { id: 'month', header: '月份', cell: (r) => r.month },
              { id: 'price', header: stock.name, cell: (r) => r.price },
              { id: 'base', header: '基准', cell: (r) => r.benchmark },
            ]}
          />
        </details>
      </Stack>
    </main>
  )
}
