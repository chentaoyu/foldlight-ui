import { useState, useId } from 'react'
import type { ReactNode } from 'react'
import { Button, Badge, Row } from './core.js'
import { Icon } from './workspace.js'
import { send } from './icons.js'

export function ChatComposer({
  onSend,
  busy = false,
  label = '消息',
}: {
  onSend: (message: string) => void
  busy?: boolean
  label?: string
}) {
  const [text, set] = useState('')
  const id = useId()
  return (
    <form
      className="fl-composer"
      onSubmit={(e) => {
        e.preventDefault()
        if (!busy && text.trim()) {
          onSend(text.trim())
          set('')
        }
      }}
    >
      <label htmlFor={id}>{label}</label>
      <textarea
        id={id}
        className="fl-control"
        rows={3}
        placeholder="输入消息…"
        value={text}
        onChange={(e) => set(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.nativeEvent.isComposing && (e.metaKey || e.ctrlKey))
            e.currentTarget.form?.requestSubmit()
        }}
      />
      <Row className="spread">
        <span className="fl-muted">⌘ / Ctrl + Enter</span>
        <Button type="submit" disabled={busy || !text.trim()}>
          <Icon glyph={send} size={16} />
          发送
        </Button>
      </Row>
    </form>
  )
}
export type ChatMessage = { id: string; author: string; body: ReactNode; mine?: boolean }
export function MessageList({ messages }: { messages: ChatMessage[] }) {
  return (
    <div className="fl-chat" role="log" aria-label="会话">
      {messages.map((m) => (
        <div key={m.id} data-mine={!!m.mine}>
          <strong>{m.author}</strong>
          <div>{m.body}</div>
        </div>
      ))}
    </div>
  )
}
export type AgentEvent = {
  id: string
  agent: string
  task: string
  status: 'waiting' | 'running' | 'done' | 'error'
  detail?: ReactNode
}
export function AgentTimeline({ events }: { events: AgentEvent[] }) {
  return (
    <ol className="fl-activity" aria-label="任务进度" aria-live="polite">
      {events.map((e) => (
        <li key={e.id} data-state={e.status}>
          <Row>
            <strong>{e.agent}</strong>
            <Badge
              tone={e.status === 'error' ? 'danger' : e.status === 'done' ? 'positive' : 'neutral'}
            >
              {{ waiting: '等待', running: '进行中', done: '完成', error: '失败' }[e.status]}
            </Badge>
          </Row>
          <div>{e.task}</div>
          {e.detail && (
            <details>
              <summary>查看记录</summary>
              {e.detail}
            </details>
          )}
        </li>
      ))}
    </ol>
  )
}
