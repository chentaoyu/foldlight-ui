import { useState } from 'react'
import { Checkbox } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState(true)
  return <Checkbox label="接收月报" checked={value} onChange={() => set(!value)} />
}
