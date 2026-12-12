import { useState } from 'react'
import type { ReactNode } from 'react'
import { Badge, Button, Card, Input, Row, Stack, Alert } from './core.js'
import { PasswordInput } from './controls.js'
import { Progress } from './analytics.js'
export function Avatar({ name, src }: { name: string; src?: string }) {
  return src ? (
    <img alt={name} src={src} className="fl-avatar" />
  ) : (
    <span className="fl-avatar" role="img" aria-label={name}>
      {Array.from(name.trim()).slice(0, 2).join('')}
    </span>
  )
}
export function ActivityList({
  items,
}: {
  items: readonly { title: ReactNode; detail?: ReactNode; time?: string }[]
}) {
  return (
    <ol className="fl-events">
      {items.map(({ title, detail, time }, i) => (
        <li key={i}>
          <div>
            <b>{title}</b>
            <div className="fl-muted">{detail}</div>
          </div>
          <small>{time}</small>
        </li>
      ))}
    </ol>
  )
}
export function KeyValues({ entries }: { entries: readonly [string, ReactNode][] }) {
  return (
    <dl className="fl-kv">
      {entries.map(([key, value], i) => (
        <div key={i}>
          <dt>{key}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}
export function PaymentCard({
  issuer,
  last4,
  holder,
  frozen = false,
}: {
  issuer: string
  last4: string
  holder: string
  frozen?: boolean
}) {
  return (
    <div className="fl-bank" data-frozen={frozen}>
      <b>{issuer}</b>
      <strong>••••　••••　••••　{last4.slice(-4)}</strong>
      <Row>
        {holder} · {frozen ? '已冻结' : '使用中'}
      </Row>
    </div>
  )
}
export function BudgetCard({
  name,
  spent,
  limit,
  actions,
}: {
  name: string
  spent: number
  limit: number
  actions?: ReactNode
}) {
  return (
    <Card>
      <Stack>
        <Row>
          <b>{name}</b>
          <Badge tone={spent > limit ? 'danger' : 'positive'}>
            {spent > limit ? '超出预算' : '预算内'}
          </Badge>
        </Row>
        <Progress label="已使用" max={limit} value={spent} />
        <div>
          ¥{spent.toLocaleString('zh-CN')} / ¥{limit.toLocaleString('zh-CN')}
        </div>
        {actions}
      </Stack>
    </Card>
  )
}
export function InvoiceSummary({
  items,
  currency = 'CNY',
}: {
  items: readonly { name: string; amount: number }[]
  currency?: string
}) {
  const { format } = new Intl.NumberFormat('zh-CN', { style: 'currency', currency })
  return (
    <Stack>
      <KeyValues entries={items.map((i) => [i.name, format(i.amount)])} />
      <Row>
        <b>合计</b>
        <strong>{format(items.reduce((s, i) => s + i.amount, 0))}</strong>
      </Row>
    </Stack>
  )
}
type Mode = 'login' | 'signup' | 'reset'
export function AuthForm({
  mode,
  onSubmit,
  busy = false,
  error,
}: {
  mode: Mode
  onSubmit: (fields: { email: string; password?: string }) => void
  busy?: boolean
  error?: string
}) {
  const [email, set] = useState('')
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        const fields = new FormData(e.currentTarget)
        onSubmit({
          email: email.trim(),
          ...(mode === 'reset' ? {} : { password: String(fields.get('password')) }),
        })
      }}
    >
      <Stack>
        <Input
          type="email"
          name="email"
          required
          label="邮箱"
          value={email}
          onChange={(e) => set(e.target.value)}
          autoComplete="email"
        />
        {mode !== 'reset' && (
          <PasswordInput
            key={mode}
            name="password"
            label="密码"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            minLength={mode === 'signup' ? 8 : undefined}
            required
          />
        )}
        {error && <Alert tone="danger">{error}</Alert>}
        <Button type="submit" busy={busy}>
          {{ login: '登录', signup: '注册账号', reset: '发送重置链接' }[mode]}
        </Button>
      </Stack>
    </form>
  )
}
export function NoteEditor({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (s: string) => void
}) {
  const [preview, set] = useState(false)
  return (
    <Stack>
      <Row>
        <b>{label}</b>
        <Button variant="outline" onClick={() => set(!preview)}>
          {preview ? '继续编辑' : '预览正文'}
        </Button>
        <small>{value.length} 字符</small>
      </Row>
      {preview ? (
        <div className="fl-note">
          {value
            .split('\n')
            .map((line, i) =>
              line.startsWith('# ') ? <h3 key={i}>{line.slice(2)}</h3> : <p key={i}>{line || ' '}</p>,
            )}
        </div>
      ) : (
        <textarea
          className="fl-control"
          aria-label={label}
          rows={6}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </Stack>
  )
}
