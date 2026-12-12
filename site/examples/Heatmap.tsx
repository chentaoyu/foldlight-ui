
import { Heatmap } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <Heatmap
      label="复购率 %"
      columns={['首月', '次月']}
      rows={[
        { label: '春季', values: [100, 62] },
        { label: '夏季', values: [100, null] },
      ]}
    />
  )
}
