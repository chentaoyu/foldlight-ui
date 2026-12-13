import React, { useState } from 'react'
import { Button, Card, Sortable, Switch } from '@foldlight/ui'
const setlist: Record<string, number> = {
  入场序曲: 15,
  即兴三重奏: 28,
  中场休息: 10,
  夜航组曲: 35,
  安可: 8,
}
const original = Object.keys(setlist).join(',')
function time(n: number) {
  return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0')
}
export default function App() {
  const [order, reorder] = useState(original)
  const [locked, lock] = useState(false)
  let minute = 19 * 60
  return (
    <main className="rundown">
      <header>
        <small>LIVE　/　夏夜特别场</small>
        <h1>演出排期</h1>
        <p>拖动节目，或聚焦后按 ↑ ↓ 调整出场顺序。</p>
      </header>
      <div className="split">
        <Card>
          <Switch
            label="锁定开场节目"
            checked={locked}
            confirm={false}
            fail={false}
            onChange={(_, v) => lock(Boolean(v))}
          />
          <Sortable
            effect="sweep"
            order={order}
            lockFirst={locked}
            onChange={(k, v) => {
              if (k === 'order') reorder(String(v))
            }}
          />
          <Button label="恢复原顺序" variant="neutral" onClick={() => reorder(original)} />
        </Card>
        <section aria-label="时间线" aria-live="polite">
          {order.split(',').map((name) => {
            const start = minute
            minute += setlist[name]
            return (
              <article key={name}>
                <time>{time(start)}</time>
                <strong>{name}</strong>
                <small>{setlist[name]} min</small>
              </article>
            )
          })}
          <p>预计散场　{time(minute)}</p>
        </section>
      </div>
    </main>
  )
}
