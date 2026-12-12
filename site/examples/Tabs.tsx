
import { Tabs } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <Tabs
      label="视图"
      items={[
        { label: '日报', content: '今天有 3 条记录' },
        { label: '周报', content: '本周有 21 条记录' },
      ]}
    />
  )
}
