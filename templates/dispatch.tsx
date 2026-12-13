import React, { useState } from 'react'
import { Button, Card, Input, Select, Stack } from '@foldlight/ui'
const teams = { service: '客户服务', studio: '产品设计', infra: '基础设施' }
const seed = [
  { id: 107, subject: '更新帮助中心的退换货说明', team: 'service', done: false },
  { id: 106, subject: '检查移动端订单详情的间距', team: 'studio', done: false },
  { id: 105, subject: '同步华东仓物流状态', team: 'infra', done: true },
]
export default function App() {
  const [queue, setQueue] = useState(seed)
  const [title, setTitle] = useState('')
  const [team, setTeam] = useState(['service'])
  const pending = queue.filter((t) => !t.done)
  function add() {
    if (!title.trim() || title.length > 50 || !team[0]) return
    setQueue([{ id: queue[0].id + 1, subject: title.trim(), team: team[0], done: false }, ...queue])
    setTitle('')
  }
  return (
    <main className="dispatch">
      <header>
        <small>DESK　/　工单中心</small>
        <h1>
          收件箱 <em>{pending.length}</em>
        </h1>
      </header>
      <div className="split">
        <Card>
          <h2>分派新工单</h2>
          <Input
            label="工单标题"
            placeholder="输入待跟进的事项"
            limit="50"
            value={title}
            onValueChange={setTitle}
          />
          <Select
            label="处理组"
            placeholder="选择负责团队"
            options={teams}
            value={team}
            onValueChange={setTeam}
            clearable={false}
          />
          <Button
            label="加入队列"
            block
            icon="plus"
            state={title.trim() && title.length <= 50 ? 'normal' : 'disabled'}
            onClick={add}
          />
        </Card>
        <section aria-label="处理队列">
          {[...pending, ...queue.filter((t) => t.done)].map((t) => (
            <article key={t.id} className={t.done ? 'finished' : ''}>
              <Stack align="start" gap="8">
                <small>FL-{t.id}</small>
                <small>{teams[t.team as keyof typeof teams]}</small>
              </Stack>
              <h2>{t.subject}</h2>
              <Button
                size="sm"
                variant={t.done ? 'text' : 'soft'}
                label={t.done ? '重新打开' : '标为完成'}
                onClick={() =>
                  setQueue(
                    queue.map((row) => (row.id === t.id ? { ...row, done: !row.done } : row)),
                  )
                }
              />
            </article>
          ))}
        </section>
      </div>
    </main>
  )
}
