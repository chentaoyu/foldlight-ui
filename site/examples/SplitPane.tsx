import { SplitPane } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <SplitPane left={<p>文档列表</p>} right={<p>拖动分隔线，或用左右键调整宽度。窄屏时上下排列。</p>} />
  )
}
