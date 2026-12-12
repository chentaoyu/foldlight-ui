import { useState } from 'react'
import { RadioGroup } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState('week')
  return (
    <RadioGroup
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
