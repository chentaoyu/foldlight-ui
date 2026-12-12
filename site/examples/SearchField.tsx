import { useState } from 'react'
import { SearchField } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState('')
  return <SearchField label="搜索名称" value={value} onChange={set} />
}
