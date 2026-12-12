import { AppShell } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <AppShell
      brand="折光"
      groups={[
        {
          title: '资料',
          pages: [
            { id: 'a', title: '概览', content: '本周收录 128 篇' },
            { id: 'b', title: '收藏', content: '已收藏 3 篇' },
          ],
        },
      ]}
    />
  )
}
