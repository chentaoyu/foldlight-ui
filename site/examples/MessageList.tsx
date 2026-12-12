import { MessageList } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <MessageList
      messages={[
        { id: '1', author: '我', body: '收录了多少篇？', mine: true },
        { id: '2', author: '助手', body: '128 篇。' },
      ]}
    />
  )
}
