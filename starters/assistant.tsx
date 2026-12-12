import { useState } from 'react'
import {
  PageHeader,
  Button,
  Badge,
  ChatComposer,
  MessageList,
  AgentTimeline,
  SplitPane,
  Stack,
  Card,
  type ChatMessage,
} from '@chentaoyu/foldlight-ui/react'
const tasks = [
  ['资料员', '检索本周文档', 'search_reports · 128 篇样例'],
  ['分析员', '统计复核进度', 'group_by_status · 已复核 106，待复核 22'],
  ['审核员', '校对并返回结果', 'check_total · 106 + 22 = 128'],
]
const welcome: ChatMessage = {
  id: 'start',
  author: '研究助手',
  body: '试试发一条消息，逐步查看三位智能体如何协作整理周报。',
}
export default function Assistant() {
  const [messages, set] = useState([welcome])
  const [step, move] = useState(-1)
  const busy = step >= 0 && step < tasks.length
  function advance() {
    if (step === tasks.length - 1)
      set([
        ...messages,
        {
          id: String(messages.length),
          author: '审核员',
          body: '示例周报已核对。本周收录 128 篇，已复核 106 篇（82.8%），待复核 22 篇。',
        },
      ])
    move(step + 1)
  }
  return (
    <main>
      <Stack>
        <PageHeader
          title="研究助手"
          description="本地模拟 · 任意消息均演示同一份周报，不调用模型和外部工具。"
          actions={
            <Button
              variant="outline"
              onClick={() => {
                set([welcome])
                move(-1)
              }}
            >
              清空会话
            </Button>
          }
        />
        <SplitPane
          initial={60}
          left={
            <Card>
              <Stack>
                <MessageList messages={messages} />
                <ChatComposer
                  busy={busy}
                  onSend={(body) => {
                    set([...messages, { id: String(messages.length), author: '我', body, mine: true }])
                    move(0)
                  }}
                />
              </Stack>
            </Card>
          }
          right={
            <Card>
              <Stack>
                <Badge>任务进度 · {Math.max(step, 0)} / 3</Badge>
                <AgentTimeline
                  events={tasks.map(([agent, task, detail], i) => ({
                    id: agent,
                    agent,
                    task,
                    detail: i < step ? detail : undefined,
                    status: i < step ? 'done' : i === step ? 'running' : 'waiting',
                  }))}
                />
                {busy && <Button onClick={advance}>完成当前步骤</Button>}
              </Stack>
            </Card>
          }
        />
      </Stack>
    </main>
  )
}
