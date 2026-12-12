
import { Accordion } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <Accordion
      items={[
        { label: '支持哪些主题？', content: '11 套配色，可切换深色模式。' },
        { label: '可以离线使用吗？', content: '可以。' },
      ]}
    />
  )
}
