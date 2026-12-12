import { NetworkGraph } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  return (
    <NetworkGraph
      label="团队"
      nodes={['产品', '设计', '开发', '测试'].map((id) => ({ id, label: id }))}
      edges={['设计', '开发', '测试'].map((to) => ({ from: '产品', to }))}
    />
  )
}
