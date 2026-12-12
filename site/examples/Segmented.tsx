import { useState } from 'react'
import { Segmented } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState('week')
  return (
    <Segmented
      label="频率"
      options={[
        { label: '每周', value: 'week' },
        { label: '每月', value: 'month' },
      ]}
      value={value}
      onChange={set}
    />
  )
}
