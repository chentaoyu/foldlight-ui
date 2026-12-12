import { useState } from 'react'
import { Button } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState(0)
  return <Button onClick={() => set(value + 1)}>点击 {value} 次</Button>
}
