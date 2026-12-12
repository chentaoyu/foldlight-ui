import { useState } from 'react'
import { FileManager } from '@foldlight/ui/react'
export default function Example() {
  const [v, set] = useState<File[]>([])
  return <FileManager files={v} onChange={set} />
}
