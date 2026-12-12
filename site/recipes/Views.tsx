import { useState } from 'react'
import { Segmented } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [view, set] = useState('概览')
  return (
    <Segmented
      label="栏目"
      options={['概览', '数据', '分析', '设置'].map((label) => ({ label, value: label }))}
      value={view}
      onChange={set}
    />
  )
}
