
import { Funnel } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <Funnel
      label="转化"
      data={[
        { label: '到访', value: 250 },
        { label: '注册', value: 80 },
        { label: '续费', value: 35 },
      ]}
    />
  )
}
