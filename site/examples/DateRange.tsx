import { DateRange } from '@chentaoyu/foldlight-ui/react'
import { useState } from 'react'

export default function Example() {
  const [range, set] = useState({ start: '', end: '' })
  return <DateRange value={range} onChange={set} />
}
