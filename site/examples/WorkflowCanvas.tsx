import { useState } from 'react'
import { WorkflowCanvas } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [flow, set] = useState({
    nodes: [
      { id: 'a', label: '读取', x: 32, y: 100 },
      { id: 'b', label: '复核', x: 280, y: 100 },
    ],
    edges: [{ from: 'a', to: 'b' }],
  })
  return <WorkflowCanvas value={flow} onChange={set} />
}
