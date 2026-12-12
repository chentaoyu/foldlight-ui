import { useState } from 'react'
import {
  Card,
  DonutChart,
  Grid,
  PageHeader,
  Ranking,
  Select,
  SparkStat,
  Stack,
  Stat,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [batch, set] = useState('冬季上新')
  const open = batch === '冬季上新' ? 3600 : 2580,
    click = open / 5
  return (
    <main>
      <Stack>
        <PageHeader
          title="邮件分析"
          description="模拟数据"
          actions={
            <Select label="邮件批次" value={batch} onChange={(e) => set(e.target.value)}>
              <option>冬季上新</option>
              <option>会员周刊</option>
            </Select>
          }
        />
        <Grid minWidth={185}>
          <Stat label="成功送达" value="10,000" />
          <SparkStat
            label="打开率"
            display={open / 100 + '%'}
            values={[18, 22, 17, 24, 22, open / 100]}
          />
          <Stat label="点击率" value={click / 100 + '%'} />
        </Grid>
        <Grid minWidth={285}>
          <Card>
            <h2>读者路径</h2>
            <DonutChart
              label="邮件互动"
              data={[
                { label: '已点击', value: click },
                { label: '只打开', value: open - click },
                { label: '未打开', value: 10000 - open },
              ]}
            />
          </Card>
          <Card>
            <h2>点击来源</h2>
            <Ranking
              label="链接点击"
              data={['商品详情', '活动页', '品牌主页'].map((label, i) => ({
                label,
                value: click * [0.5, 0.25, 0.25][i],
              }))}
            />
          </Card>
        </Grid>
      </Stack>
    </main>
  )
}
