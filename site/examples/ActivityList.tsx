
import { ActivityList } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <ActivityList
      items={[
        { title: '完成排版', detail: '设计组', time: '10:30' },
        { title: '提交复核', time: '11:20' },
      ]}
    />
  )
}
