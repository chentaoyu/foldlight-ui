import { useState } from 'react'
import { RangeField } from '@foldlight/ui/react'

export default function Example() {
  const [value, set] = useState(40)
  return <RangeField label="额度" value={value} onChange={set} />
}
