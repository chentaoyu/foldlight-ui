import { useState } from 'react'
import { NoteEditor } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  const [value, set] = useState('# 周报')
  return <NoteEditor label="草稿" value={value} onChange={set} />
}
