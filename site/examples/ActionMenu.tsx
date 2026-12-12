import { useState } from 'react'
import { ActionMenu } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState('中文')
  return (
    <>
      <ActionMenu
        label="切换语言"
        items={['中文', 'English'].map((label) => ({ label, action: () => set(label) }))}
      />
      <p>{value}</p>
    </>
  )
}
