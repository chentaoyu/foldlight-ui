import { useState } from 'react'
import {
  PageHeader,
  Card,
  Stack,
  Row,
  Grid,
  Input,
  Stat,
  Button,
  CompareChart,
  Alert,
} from '@chentaoyu/foldlight-ui/react'
const basket = [
  { name: '成长', values: [100, 113, 107, 125, 119, 132], shock: -18 },
  { name: '稳健', values: [100, 101, 105, 102, 110, 109], shock: -5 },
  { name: '现金', values: [100, 100, 100, 100, 100, 100], shock: 0 },
]
export default function Portfolio() {
  const [weights, set] = useState(['50', '30', '20'])
  const [stress, adjust] = useState(1)
  const sum = weights.reduce((n, w) => n + Number(w), 0)
  const ok =
    weights.every((w) => w.trim() && Number(w) >= 0 && Number(w) <= 100) && Math.abs(sum - 100) < 1e-6
  const values = basket[0].values.map((_, i) =>
    basket.reduce((v, s, k) => v + (s.values[i] * Number(weights[k])) / 100, 0),
  )
  const loss = basket.reduce((total, s, i) => total + (s.shock * stress * Number(weights[i])) / 100, 0)
  return (
    <main>
      <Stack>
        <PageHeader
          title="组合压力测试"
          description="虚构资产 · 历史曲线与压力情景分别计算，权重按百分比填写。"
          actions={
            <Button
              variant="outline"
              onClick={() => {
                set(['50', '30', '20'])
                adjust(1)
              }}
            >
              重置组合
            </Button>
          }
        />
        <Card>
          <Stack>
            <Grid minWidth={140}>
              {basket.map((s, i) => (
                <Input
                  key={s.name}
                  type="number"
                  label={s.name + '权重'}
                  min={0}
                  max={100}
                  value={weights[i]}
                  onChange={(e) => set(weights.map((w, j) => (i === j ? e.target.value : w)))}
                />
              ))}
            </Grid>
            <Row className="spread">
              <strong>合计 {Number(sum.toFixed(3))}%</strong>
              <Row>
                {[1, 2].map((v) => (
                  <Button
                    key={v}
                    variant={v === stress ? 'primary' : 'outline'}
                    onClick={() => adjust(v)}
                  >
                    {v === 1 ? '一般冲击' : '加倍冲击'}
                  </Button>
                ))}
              </Row>
            </Row>
          </Stack>
        </Card>
        {ok ? (
          <>
            <Grid minWidth={165}>
              <Stat label="模拟期末净值" value={values.at(-1)!.toFixed(2)} />
              <Stat label="情景损益率" value={loss.toFixed(2) + '%'} />
              <Stat label="每万元情景损益" value={(loss * 100).toFixed(2) + ' 元'} />
            </Grid>
            <Card>
              <h2>组合与稳健资产 · 起点 100</h2>
              <CompareChart
                label="组合净值"
                labels={['起点', '一月', '二月', '三月', '四月', '五月']}
                series={[
                  { name: '组合', values },
                  { name: '稳健', values: basket[1].values },
                ]}
                format={(n) => n.toFixed(2)}
              />
            </Card>
            <small>
              情景假设为成长 {stress * -18}%、稳健 {stress * -5}%、现金
              0%，按输入权重求和。示例不预测市场。
            </small>
          </>
        ) : (
          <Alert tone="danger">请填写 0 到 100 的权重，合计须为 100%。</Alert>
        )}
      </Stack>
    </main>
  )
}
