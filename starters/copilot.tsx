import { useState } from 'react'
import {
  PageHeader,
  Card,
  Stack,
  SplitPane,
  ChatComposer,
  MessageList,
  Button,
  Badge,
  type ChatMessage,
} from '@chentaoyu/foldlight-ui/react'
const library = [
  {
    title: '报销指南',
    terms: ['发票', '报销', '差旅'],
    text: '出差结束后 10 个工作日内，将发票和审批单一并提交给财务。',
  },
  {
    title: '年假制度',
    terms: ['休假', '请假', '年假'],
    text: '在日历中选择休假日期，填写交接人后提交直属经理确认。',
  },
  {
    title: '设备管理',
    terms: ['电脑', '设备', '归还'],
    text: '更换设备前先备份文件，归还旧设备时请携带电源和登记单。',
  },
]
export default function Copilot() {
  const [thread, set] = useState<{ q: string; hit: number }[]>([])
  const [selected, show] = useState(0)
  function ask(q: string) {
    const hit = library.findIndex((d) => d.terms.some((t) => q.includes(t)))
    if (hit >= 0) show(hit)
    set([...thread, { q, hit }])
  }
  const messages: ChatMessage[] = thread.flatMap(({ q, hit }, i) => [
    { id: i + 'q', mine: true, author: '我', body: q },
    {
      id: i + 'a',
      author: '知识助手',
      body:
        hit < 0 ? (
          '没有找到对应条款，请补充关键词。'
        ) : (
          <Stack>
            <p>{library[hit].text}</p>
            <Button variant="outline" onClick={() => show(hit)}>
              查看出处 · {library[hit].title}
            </Button>
          </Stack>
        ),
    },
  ])
  return (
    <main>
      <Stack>
        <PageHeader
          title="制度问答"
          description="本地关键词检索示例 · 可试问发票、年假或电脑，回答只引用右侧条款。"
          actions={
            <Button
              variant="outline"
              onClick={() => {
                set([])
                show(0)
              }}
            >
              重新提问
            </Button>
          }
        />
        <SplitPane
          left={
            <Card>
              <Stack>
                {messages.length ? (
                  <MessageList messages={messages} />
                ) : (
                  <>
                    <h2>有什么需要查询？</h2>
                    <Button variant="outline" onClick={() => ask('差旅发票多久内要报销？')}>
                      差旅发票多久内要报销？
                    </Button>
                  </>
                )}
                <ChatComposer label="询问制度" onSend={ask} />
              </Stack>
            </Card>
          }
          right={
            <Card>
              <Stack>
                <Badge>
                  原文 · {selected + 1} / {library.length}
                </Badge>
                <h2>{library[selected].title}</h2>
                <p>{library[selected].text}</p>
                {library.map((r, i) => (
                  <Button
                    variant={i === selected ? 'primary' : 'quiet'}
                    key={i}
                    onClick={() => show(i)}
                  >
                    {r.title}
                  </Button>
                ))}
              </Stack>
            </Card>
          }
        />
      </Stack>
    </main>
  )
}
