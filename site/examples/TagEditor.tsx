import { useState } from 'react'
import { TagEditor } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState(['网站', '产品'])
  return <TagEditor label="标签" value={value} onChange={set} />
}
