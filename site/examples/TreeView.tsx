import { useState } from 'react'
import { TreeView } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [v, set] = useState('desk')
  return (
    <TreeView
      label="目录"
      items={[
        {
          id: 'desk',
          label: '工作区',
          children: [
            { id: 'docs', label: '资料库' },
            { id: 'team', label: '团队' },
          ],
        },
      ]}
      value={v}
      onChange={set}
    />
  )
}
