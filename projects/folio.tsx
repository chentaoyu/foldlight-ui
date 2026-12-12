import { useState } from 'react'
import { FadeIn } from '@foldlight/ui/animation'
import { CircleReveal } from '@foldlight/ui/effects'
import { Fireflies } from '@foldlight/ui/particles'
import { bookOpen } from '@foldlight/ui/icons'
import { Frame, type Options } from './frame'
import {
  Avatar,
  Row,
  Badge,
  ActivityList,
  Card,
  Stack,
  SplitPane,
  TreeView,
  FileManager,
  RichTextEditor,
  Button,
  Breadcrumbs,
  ActionMenu,
  MessageList,
  ChatComposer,
  AgentTimeline,
  Alert,
  type ChatMessage,
} from '@foldlight/ui/react'
const initial = [
  {
    name: '海岸的清晨',
    text: '## 沿着防波堤向东\n五点半，鱼市的灯还亮着。第一班船靠上了码头，**海风**带着晒网场的盐味。\n\n## 出行笔记\n从南门步行十五分钟，沿路有三处观景台。',
  },
  { name: '城市漫步', text: '## 老街新生\n穿过有轨电车的终点站，从旧书店开始今天的散步。' },
  { name: '风物清单', text: '## 春季来信\n记录这个季节的植物、声音与味道。' },
]
export default function Folio({ dark }: Options) {
  const [papers, set] = useState(
      initial.map((p) => ({ ...p, sent: false, chat: [] as ChatMessage[] })),
    ),
    [idx, pick] = useState(0)
  const [files, manage] = useState<File[]>([]),
    [compact, short] = useState(false)
  const doc = papers[idx]
  function update(data: Partial<typeof doc>) {
    set(papers.map((p, i) => (i === idx ? { ...p, ...data } : p)))
  }
  function edit(text: string) {
    update({ text, sent: false })
  }
  const outline = (
    <Card>
      <Stack>
        <h2>本期稿件</h2>
        <TreeView
          label="稿件目录"
          value={String(idx)}
          items={papers.map((p, i) => ({ id: String(i), label: p.name }))}
          onChange={(id) => pick(Number(id))}
        />
        {papers.some((p) => p.sent) && (
          <ActivityList
            items={papers.filter((p) => p.sent).map((p) => ({ title: p.name, detail: '已送审' }))}
          />
        )}
      </Stack>
    </Card>
  )
  const review = (
    <Card>
      <Stack>
        <Row>
          <Avatar name="陈岚" />
          <b>校对讨论</b>
          <Badge>{doc.chat.length + 1} 条</Badge>
        </Row>
        <MessageList
          messages={[
            { id: 'intro', author: '陈岚', body: '这篇稿件还需要核对哪些信息？' },
            ...doc.chat,
          ]}
        />
        <ChatComposer
          label="发给编辑"
          onSend={(body) =>
            update({
              chat: [...doc.chat, { id: String(doc.chat.length), author: '我', body, mine: true }],
            })
          }
        />
      </Stack>
    </Card>
  )
  return (
    <Frame
      name="墨屿编辑部"
      glyph={bookOpen}
      theme="pine"
      dark={dark}
      active={compact ? '素材库' : '编审台'}
      change={(v) => short(v === '素材库')}
      tabs={['编审台', '素材库']}
    >
      {compact ? (
        <Card>
          <Stack>
            <Fireflies className="sample-banner" density={85}>
              <h2>本期素材</h2>
              <span>岛屿月刊 · 六月号</span>
            </Fireflies>
            <p>仅在本地整理，支持改名、移除和撤销。</p>
            <FileManager files={files} onChange={manage} />
          </Stack>
        </Card>
      ) : (
        <Stack>
          <div className="sample-between">
            <Breadcrumbs
              items={[{ label: '岛屿月刊' }, { label: '六月号' }, { label: doc.name }]}
            />
            <Row>
              <ActionMenu
                label="稿件操作"
                items={[
                  {
                    label: '复制为新稿',
                    action: () => {
                      set([
                        ...papers,
                        {
                          ...doc,
                          name: doc.name + ' 副本 ' + (papers.length + 1),
                          chat: [],
                          sent: false,
                        },
                      ])
                      pick(papers.length)
                    },
                  },
                  { label: '撤回送审', disabled: !doc.sent, action: () => update({ sent: false }) },
                ]}
              />
              <Button
                disabled={!doc.text.trim() || doc.sent}
                onClick={() => update({ sent: true })}
              >
                {doc.sent ? '已送审' : '提交审阅'}
              </Button>
            </Row>
          </div>
          {doc.sent && (
            <CircleReveal>
              <Alert tone="positive">稿件已进入复核队列，修改内容会退回草稿。</Alert>
            </CircleReveal>
          )}
          <SplitPane
            label="稿件目录宽度"
            initial={26}
            left={outline}
            right={
              <Stack>
                <Card>
                  <Stack>
                    <Row>
                      <FadeIn key={idx}>
                        <h2>{doc.name}</h2>
                      </FadeIn>
                      <Badge>{doc.text.length} 字符</Badge>
                    </Row>
                    <RichTextEditor label="稿件正文" value={doc.text} onChange={edit} />
                  </Stack>
                </Card>
                {review}
              </Stack>
            }
          />
          <AgentTimeline
            events={[
              {
                id: 'a',
                agent: '撰稿人',
                task: '正文编辑',
                status: doc.text.trim() ? 'done' : 'waiting',
              },
              {
                id: 'b',
                agent: '责任编辑',
                task: '审阅稿件',
                status: doc.sent ? 'running' : 'waiting',
                detail: doc.sent ? '正在核对稿件' : '等待提交',
              },
            ]}
          />
        </Stack>
      )}
    </Frame>
  )
}
