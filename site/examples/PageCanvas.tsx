import { PageCanvas } from '@foldlight/ui/react'
import { starterPage } from '@foldlight/ui/studio'
export default function Example() {
  return <PageCanvas page={{ ...starterPage, title: '我的仪表盘' }} />
}
