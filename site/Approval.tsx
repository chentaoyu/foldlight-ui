import { useLayoutEffect, useRef, useState } from 'react'
import { Button, Checkbox, Dialog, Progress, Row, Stack, Textarea, Theme } from '../dist/react.js'
import { createMotionRuntime, type MotionEventRecord } from '../dist/live.js'
import { CopyButton } from './DetailCode'
import './approval.css'

const requests = [
  { id: '0024', name: '设计团队设备采购', amount: '¥ 6,280' },
  { id: '0025', name: '研发团队显示器采购', amount: '¥ 3,200' },
]
type Purchase = (typeof requests)[number]
type Decision = 'approved' | 'returned'
type Review = {
  item: Purchase
  dialogId: string
  attempt?: string
  timer?: number
}
const dialogTarget = 'approval-dialog'
const rowTarget = (id: string) => 'purchase-' + id
const statuses = { approved: '已通过，采购单已更新', returned: '已退回，等待补充附件' }

// Keep the dialog lifecycle separate from each submission. An error ends
// one submission but leaves the dialog and the user's draft intact.
export function Approval({ dark }: { dark: boolean }) {
  const runtime = useRef<ReturnType<typeof createMotionRuntime> | null>(null)
  const active = useRef<Review | null>(null)
  const serial = useRef(0)
  const [outcomes, update] = useState<Record<string, Decision>>({})
  const [item, select] = useState<Purchase>()
  const [note, edit] = useState('')
  const [simulate, failNext] = useState(false)
  const [busy, pending] = useState(false)
  const [failed, offerRetry] = useState<Decision>()
  const retry = useRef<HTMLButtonElement>(null)
  useLayoutEffect(() => {
    if (failed) retry.current?.focus()
  }, [failed])

  const [open, show] = useState<boolean | undefined>(false)
  const [progress, report] = useState(0)
  const [highlight, mark] = useState('')
  const [events, record] = useState<MotionEventRecord[]>([])
  useLayoutEffect(() => {
    const bus = createMotionRuntime()
    runtime.current = bus
    const log = (event: MotionEventRecord) => record((list) => [...list.slice(-17), event])
    const unsubscribeDialog = bus.subscribe(dialogTarget, (event) => {
      log(event)
      show(event.phase === 'start')
    })
    const unsubscribeRows = requests.map(({ id }) =>
      bus.subscribe(rowTarget(id), (event) => {
        log(event)
        if (event.phase === 'progress') report(event.progress ?? 0)
        if (event.phase === 'start' || event.phase === 'retry') report(0)
        if (event.phase === 'success') mark(event.targetId)
      }),
    )
    return () => {
      window.clearInterval(active.current?.timer)
      active.current = null
      unsubscribeDialog()
      unsubscribeRows.forEach((stop) => stop())
      bus.dispose()
      runtime.current = null
    }
  }, [])

  function emit(
    targetId: string,
    operationId: string,
    phase: MotionEventRecord['phase'],
    value?: number,
  ) {
    const dialog = targetId === dialogTarget
    const accepted = runtime.current?.emit({
      type: dialog ? 'review' : 'approval',
      targetId,
      operationId,
      phase,
      timestamp: Date.now(),
      ...(value === undefined ? {} : { progress: value }),
    })
    // A rejected visual event must not block opening or dismissing the form.
    if (!accepted && dialog) show(undefined)
  }

  function begin(row: Purchase, trigger: HTMLButtonElement) {
    if (active.current) return
    trigger.focus({ preventScroll: true })
    const dialogId = `review-${++serial.current}`
    active.current = { item: row, dialogId }
    select(row)
    edit('')
    offerRetry(undefined)
    failNext(false)
    mark('')
    emit(dialogTarget, dialogId, 'start')
  }
  function dismiss() {
    const review = active.current
    if (!review) return
    active.current = null
    window.clearInterval(review.timer)
    if (review.attempt) emit(rowTarget(review.item.id), review.attempt, 'cancel')
    pending(false)
    select(undefined)
    emit(dialogTarget, review.dialogId, 'cancel')
  }
  function submit(decision: Decision) {
    const review = active.current
    if (!review || review.attempt) return
    const id = review.item.id
    const target = rowTarget(id)
    const operation = `submit-${++serial.current}`
    review.attempt = operation
    pending(true)
    offerRetry(undefined)
    failNext(false)
    emit(target, operation, failed ? 'retry' : 'start')
    // Simulated request milestones. Only the result commits the business state.
    let step = 0
    review.timer = window.setInterval(() => {
      if (active.current !== review || review.attempt !== operation) return
      if (++step < 4) {
        emit(target, operation, 'progress', step / 4)
        return
      }
      window.clearInterval(review.timer)
      review.attempt = undefined
      pending(false)
      if (simulate) {
        offerRetry(decision)
        emit(target, operation, 'error')
        return
      }
      active.current = null
      update((rows) => ({ ...rows, [id]: decision }))
      select(undefined)
      emit(target, operation, 'success', 1)
      emit(dialogTarget, review.dialogId, 'success')
    }, 260)
  }
  return (
    <Theme theme="11" mode={dark ? 'dark' : 'light'} className="case-approval">
      <Stack>
        <div className="approval-intro">
          <h3>模拟审批 · 采购申请</h3>
          <p>数据仅用于演示。复核时勾选「模拟本次提交失败」，可体验保留意见并重试。</p>
        </div>
        <ul className="approval-list" aria-label="采购申请">
          {requests.map((row) => {
            const result = outcomes[row.id]
            return (
              <li
                key={row.id}
                data-target={rowTarget(row.id)}
                data-highlight={highlight === rowTarget(row.id)}
              >
                <div>
                  <small>采购申请 {row.id}</small>
                  <h4 id={rowTarget(row.id)}>
                    {row.name} · {row.amount}
                  </h4>
                  <p role="status">{result ? statuses[result] : '等待复核'}</p>
                </div>
                <Button
                  aria-describedby={rowTarget(row.id)}
                  aria-haspopup={result ? undefined : 'dialog'}
                  onClick={(e) => {
                    if (result) {
                      update((rows) => {
                        const next = { ...rows }
                        delete next[row.id]
                        return next
                      })
                      if (highlight === rowTarget(row.id)) mark('')
                    } else begin(row, e.currentTarget)
                  }}
                >
                  {result ? '重新演示' : '复核申请'}
                </Button>
              </li>
            )
          })}
        </ul>
        <details className="approval-events">
          <summary>查看事件绑定示例</summary>
          <p>
            弹窗订阅 approval-dialog，采购单按编号订阅。重试沿用采购单编号，使用新的操作
            ID。事件不包含审批意见。
          </p>
          <h4>最近的事件</h4>
          {events.length ? (
            <ol>
              {events.map((event, i) => (
                <li
                  key={i}
                  data-target={event.targetId}
                  data-operation={event.operationId}
                  data-phase={event.phase}
                >
                  <code>{event.targetId}</code> <code>{event.operationId}</code>{' '}
                  <b>
                    {event.phase}
                    {event.progress !== undefined
                      ? ' ' + Math.round(event.progress * 100) + '%'
                      : ''}
                  </b>
                </li>
              ))}
            </ol>
          ) : (
            <p>复核任意一条申请后，可在这里查看事件顺序。</p>
          )}
          <CopyButton text={binding} label="复制事件绑定代码" />
          <pre tabIndex={0}>
            <code>{binding}</code>
          </pre>
        </details>
      </Stack>
      <Dialog
        open={open ?? !!item}
        transition={open === undefined ? undefined : 'particles'}
        title="确认采购申请"
        onClose={dismiss}
      >
        <Stack>
          <p>
            {item?.id} · {item?.name} · {item?.amount}
          </p>
          <Textarea
            label="审批意见"
            rows={2}
            maxLength={200}
            value={note}
            readOnly={busy}
            placeholder="选填，请勿输入真实信息"
            onChange={(e) => edit(e.target.value)}
          />
          <Checkbox
            label="模拟本次提交失败"
            checked={simulate}
            disabled={busy}
            onChange={(e) => failNext(e.target.checked)}
          />
          {busy && <Progress label="正在提交" max={1} value={progress} />}
          {failed && <p role="alert">模拟网络超时，审批意见已保留。请重试。</p>}
          <Row className="approval-actions">
            <Button variant="quiet" onClick={dismiss}>
              取消
            </Button>
            <Button
              ref={failed === 'returned' ? retry : null}
              variant="outline"
              disabled={busy}
              onClick={() => submit('returned')}
            >
              {failed === 'returned' ? '重试退回' : '退回补充'}
            </Button>
            <Button
              ref={failed === 'approved' ? retry : null}
              disabled={busy}
              onClick={() => submit('approved')}
            >
              {failed === 'approved' ? '重试' : '确认通过'}
            </Button>
          </Row>
        </Stack>
      </Dialog>
    </Theme>
  )
}

const binding = `import { createMotionRuntime } from '@foldlight/ui/live'

// 挂载时绑定。show 控制 Dialog 的 open，transition 设为 "particles"。
export function bindApproval(rowId, show, setProgress, highlight) {
  // setProgress 的数值范围是 0 到 1，对应 <Progress max={1} />。
  const runtime = createMotionRuntime()
  const target = 'purchase-' + rowId
  const dialog = runtime.subscribe('approval-dialog', event => {
    show(event.phase === 'start')
  })
  const row = runtime.subscribe(target, event => {
    if (event.phase === 'start' || event.phase === 'retry') setProgress(0)
    if (event.phase === 'progress') setProgress(event.progress)
    if (event.phase === 'success') highlight(event.targetId)
  })
  return {
    review(operationId, phase) {
      // 打开用 start，提交完成用 success，取消用 cancel。
      runtime.emit({ type: 'review', targetId: 'approval-dialog',
        operationId, phase, timestamp: Date.now() })
    },
    submit(operationId, phase, progress) {
      // 首次提交用 start，出错后用新的 operationId 发 retry。
      runtime.emit({ type: 'approval', targetId: target,
        operationId, phase, timestamp: Date.now(),
        ...(progress === undefined ? {} : { progress }) })
    },
    dispose() {
      dialog()
      row()
      runtime.dispose()
    }
  }
}`
