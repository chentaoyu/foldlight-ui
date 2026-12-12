import { SankeyChart } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <SankeyChart
      label="流量分配"
      data={[
        { from: '搜索', to: '注册', value: 90 },
        { from: '搜索', to: '浏览', value: 130 },
        { from: '推荐', to: '浏览', value: 40 },
      ]}
    />
  )
}
