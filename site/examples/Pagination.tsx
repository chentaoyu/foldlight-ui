import { useState } from 'react'
import { Pagination } from '@foldlight/ui/react'

export default function Example() {
  const [value, set] = useState(1)
  return <Pagination total={6} page={value} onChange={set} />
}
