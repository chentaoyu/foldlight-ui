import { useState } from 'react'
import {
  Card,
  DonutChart,
  Gauge,
  Grid,
  KeyValues,
  PageHeader,
  Select,
  Stack,
  Tabs,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [flow, set] = useState('财报抽取')
  const data = flow === '财报抽取' ? [950, 36, 14] : [638, 49, 13]
  const total = data.reduce((s, x) => s + x)
  return (
    <main>
      <Stack>
        <PageHeader
          title="管线分析"
          description="模拟数据"
          actions={
            <Select label="工作流" value={flow} onChange={(e) => set(e.target.value)}>
              <option>财报抽取</option>
              <option>新闻归档</option>
            </Select>
          }
        />
        <Grid minWidth={235}>
          <Card>
            <h2>自动通过率</h2>
            <Gauge label={'总计 ' + total + ' 份'} value={data[0]} max={total} />
          </Card>
          <Card>
            <h2>处理结果</h2>
            <DonutChart
              label="分流"
              data={data.map((value, i) => ({ label: ['通过', '待复核', '失败'][i], value }))}
            />
          </Card>
        </Grid>
        <Card>
          <h2>异常来源</h2>
          <Tabs
            label="异常类型"
            items={[
              {
                label: '待复核',
                content: (
                  <KeyValues
                    entries={[
                      [flow === '财报抽取' ? '跨页表' : '来源不明', data[1] - 8],
                      ['字段缺失', 8],
                    ]}
                  />
                ),
              },
              {
                label: '失败',
                content: (
                  <KeyValues
                    entries={[
                      ['格式无效', data[2] - 2],
                      ['超时', 2],
                    ]}
                  />
                ),
              },
            ]}
          />
        </Card>
      </Stack>
    </main>
  )
}
