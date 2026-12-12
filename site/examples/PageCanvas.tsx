import { PageCanvas } from '@chentaoyu/foldlight-ui/react'
import { starterPage } from '@chentaoyu/foldlight-ui/studio'
export default function Example() {
  return <PageCanvas page={{ ...starterPage, title: '我的仪表盘' }} />
}
