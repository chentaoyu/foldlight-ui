import { useState } from 'react'
import { RichTextEditor } from '@chentaoyu/foldlight-ui/react'
export default function Example() {
  const [v, set] = useState('编辑文字')
  return <RichTextEditor value={v} onChange={set} />
}
