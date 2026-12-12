
import { DonutChart } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <DonutChart
      data={[
        { label: '搜索', value: 45 },
        { label: '推荐', value: 31 },
        { label: '直达', value: 24 },
      ]}
      label="流量来源"
    />
  )
}
