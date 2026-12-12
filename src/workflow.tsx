import { useEffect, useId, useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import { Button, Row, Stack, Badge, Input } from './core.js'
import type { GraphNode, Edge } from './plots.js'

export type FlowNode = GraphNode & { x: number; y: number }
export type Workflow = { nodes: FlowNode[]; edges: Edge[] }
const W = 960,
  H = 460,
  NW = 154,
  NH = 64
const clamp = (v: number, max: number) => Math.min(max, Math.max(0, Math.round(v)))
// Return a stable topological order. null denotes invalid wiring or a cycle.
export function executionOrder({ nodes, edges }: Workflow) {
  const incoming = new Map(nodes.map((n) => [n.id, 0]))
  const outgoing = new Map(nodes.map((n) => [n.id, new Set<string>()]))
  if (
    incoming.size !== nodes.length ||
    nodes.some((n) => !n.id || !Number.isFinite(n.x) || !Number.isFinite(n.y))
  )
    return null
  for (const { from, to } of edges) {
    const next = outgoing.get(from)
    if (!next || !incoming.has(to) || next.has(to)) return null
    next.add(to)
    incoming.set(to, incoming.get(to)! + 1)
  }
  const ready = nodes.filter((n) => !incoming.get(n.id)).map((n) => n.id)
  for (const id of ready) {
    for (const to of outgoing.get(id)!) {
      const count = incoming.get(to)! - 1
      incoming.set(to, count)
      if (count === 0) ready.push(to)
    }
  }
  return ready.length === nodes.length ? ready : null
}

export function WorkflowCanvas({
  value,
  onChange,
  label = '流程画布',
}: {
  value: Workflow
  onChange: (flow: Workflow) => void
  label?: string
}) {
  const [zoom, scale] = useState(1),
    [selected, pick] = useState(''),
    [source, link] = useState(''),
    [notice, tell] = useState('')
  const [position, setPosition] = useState<FlowNode>()
  const [run, play] = useState(-1),
    [paused, pause] = useState(false)
  const [draft, write] = useState('')
  const drag = useRef<{ id: number; startX: number; startY: number; node: FlowNode } | null>(null)
  const frame = useRef<HTMLDivElement>(null)
  const marker = useId().replaceAll(':', '')
  const order = executionOrder(value)
  const { nodes, edges } = value
  const active = nodes.find((n) => n.id === selected) ?? nodes[0]
  const start = nodes.find((n) => n.id === source)
  const current = order?.[run]
  const running = run >= 0 && run < nodes.length
  const focus = (id: string) => {
    pick(id)
    tell('')
  }
  useEffect(() => {
    if (!running || paused) return
    const timer = setTimeout(() => play((n) => n + 1), 950)
    return () => clearTimeout(timer)
  }, [run, running, paused])
  useEffect(() => {
    if (!current || !frame.current) return
    const el = nodes.find((n) => n.id === current)
    if (el) {
      frame.current.scrollLeft = (el.x + NW / 2) * zoom - frame.current.clientWidth / 2
      frame.current.scrollTop = (el.y + NH / 2) * zoom - frame.current.clientHeight / 2
    }
  }, [current, nodes, zoom])
  useEffect(() => {
    play(-1)
    link('')
    setPosition(undefined)
    drag.current = null
  }, [value])
  if (!order) return <p role="alert">流程数据无效，请检查节点和连线。</p>
  function commit(next: Workflow) {
    if (!executionOrder(next)) {
      tell('无法连接，请避免循环、重复或无效连线。')
      return
    }
    play(-1)
    tell('')
    link('')
    onChange(next)
  }
  function move(n: FlowNode, x: number, y: number) {
    return { ...n, x: clamp(x, W - NW), y: clamp(y, H - NH) }
  }
  function replace(next: FlowNode) {
    commit({ ...value, nodes: nodes.map((n) => (n.id === next.id ? next : n)) })
  }
  function target(n: FlowNode) {
    if (start) {
      commit({ ...value, edges: [...edges, { from: start.id, to: n.id }] })
      return
    }
    focus(n.id)
  }
  function changePosition(e: PointerEvent<HTMLButtonElement>) {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    return move(
      d.node,
      d.node.x + (e.clientX - d.startX) / zoom,
      d.node.y + (e.clientY - d.startY) / zoom,
    )
  }
  const display = nodes.map((n) => (position?.id === n.id ? position : n))
  const byId = new Map(display.map((n) => [n.id, n]))
  return (
    <Stack>
      <Row>
        <Button
          variant="outline"
          aria-label="缩小画布"
          disabled={zoom <= 0.5}
          onClick={() => scale(Math.max(0.5, zoom - 0.25))}
        >
          −
        </Button>
        <Button variant="quiet" aria-label="还原缩放" onClick={() => scale(1)}>
          {Math.round(zoom * 100)}%
        </Button>
        <Button
          variant="outline"
          aria-label="放大画布"
          disabled={zoom >= 1.75}
          onClick={() => scale(Math.min(1.75, zoom + 0.25))}
        >
          ＋
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            const root = frame.current
            if (root) {
              scale(Math.min(1, root.clientWidth / W))
              root.scrollTo(0, 0)
            }
          }}
        >
          全览
        </Button>
        <Button
          disabled={!nodes.length}
          onClick={() => {
            link('')
            if (running) pause(!paused)
            else {
              pause(false)
              play(0)
            }
          }}
        >
          {running ? (paused ? '继续回放' : '暂停回放') : '回放流程'}
        </Button>
        {run >= 0 && (
          <Button variant="quiet" onClick={() => play(-1)}>
            结束
          </Button>
        )}
      </Row>
      <div role="status">
        {running
          ? '执行中 · ' + byId.get(current!)?.label
          : run >= 0
            ? '回放完成 · ' + nodes.length + ' 个节点'
            : start
              ? '从「' + start.label + '」连接，请选择目标节点'
              : '拖动节点或用方向键移动，点击「开始连线」再选目标。'}
      </div>
      {notice && <div role="alert">{notice}</div>}
      <div
        ref={frame}
        className="fl-board"
        role="region"
        tabIndex={0}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            link('')
            tell('')
          }
        }}
      >
        <div style={{ width: W * zoom, height: H * zoom, position: 'relative', overflow: 'hidden' }}>
          <div
            style={{
              transform: 'scale(' + zoom + ')',
              transformOrigin: 'top left',
              width: W,
              height: H,
              position: 'relative',
            }}
          >
            <svg width={W} height={H} aria-hidden="true">
              <defs>
                <marker id={marker} markerWidth="7" markerHeight="7" refX="6" refY="3" orient="auto">
                  <path fill="var(--vc-accent)" d="M0 0L6 3L0 6Z" />
                </marker>
              </defs>
              {edges.map(({ from, to }, i) => {
                const a = byId.get(from)!,
                  b = byId.get(to)!
                const right = b.x >= a.x
                const x = a.x + (right ? NW : 0),
                  y = a.y + NH / 2,
                  u = b.x + (right ? -3 : NW + 3),
                  v = b.y + NH / 2
                const bend = (right ? 1 : -1) * Math.max(54, Math.abs(u - x) / 2)
                return (
                  <path
                    key={i}
                    d={
                      'M' +
                      x +
                      ' ' +
                      y +
                      ' C' +
                      (x + bend) +
                      ' ' +
                      y +
                      ' ' +
                      (u - bend) +
                      ' ' +
                      v +
                      ' ' +
                      u +
                      ' ' +
                      v
                    }
                    stroke="var(--vc-accent)"
                    strokeWidth={to === current ? 4 : 2}
                    opacity={to === current ? 1 : 0.65}
                    fill="none"
                    markerEnd={'url(#' + marker + ')'}
                  />
                )
              })}
            </svg>
            {display.map((n, i) => (
              <button
                type="button"
                key={n.id}
                className="fl-flow-node"
                aria-pressed={n.id === active?.id}
                aria-label={n.label}
                data-running={n.id === current}
                style={{ left: n.x, top: n.y, width: NW, height: NH }}
                onClick={() => target(n)}
                onKeyDown={(e) => {
                  const delta = (
                    {
                      ArrowRight: [1, 0],
                      ArrowLeft: [-1, 0],
                      ArrowDown: [0, 1],
                      ArrowUp: [0, -1],
                    } as Record<string, number[]>
                  )[e.key]
                  if (delta) {
                    e.preventDefault()
                    focus(n.id)
                    replace(move(n, n.x + delta[0] * 10, n.y + delta[1] * 10))
                  }
                }}
                onPointerDown={(e) => {
                  if (start || !e.isPrimary || e.button !== 0) return
                  e.currentTarget.setPointerCapture(e.pointerId)
                  drag.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY, node: n }
                }}
                onPointerMove={(e) => {
                  const next = changePosition(e)
                  if (next) setPosition(next)
                }}
                onLostPointerCapture={(e) => {
                  if (drag.current?.id === e.pointerId) {
                    drag.current = null
                    setPosition(undefined)
                  }
                }}
                onPointerUp={(e) => {
                  const next = changePosition(e)
                  if (next) {
                    drag.current = null
                    setPosition(undefined)
                    if (next.x !== nodes[i].x || next.y !== nodes[i].y) replace(next)
                  }
                }}
              >
                <span>{String(i + 1).padStart(2, '0')}</span>
                <b>{n.label}</b>
              </button>
            ))}
          </div>
        </div>
      </div>
      <Row>
        <Badge>
          {nodes.length} 个节点 · {edges.length} 条连线
        </Badge>
        {active && (
          <>
            <b>{active.label}</b>
            <Button
              variant="outline"
              onClick={() => {
                tell('')
                link(start ? '' : active.id)
              }}
            >
              {start ? '取消连线' : '开始连线'}
            </Button>
            <Button
              variant="quiet"
              onClick={() => {
                commit({
                  nodes: nodes.filter((n) => n !== active),
                  edges: edges.filter((e) => e.from !== active.id && e.to !== active.id),
                })
                pick('')
              }}
            >
              删除节点
            </Button>
          </>
        )}
      </Row>
      <Row>
        <Input label="节点名称" value={draft} maxLength={18} onChange={(e) => write(e.target.value)} />
        <Button
          disabled={!draft.trim()}
          onClick={() => {
            let id = nodes.length + 1
            while (byId.has('n' + id)) id++
            const index = Array.from({ length: 20 }, (_, i) => i).find((i) =>
              nodes.every(
                (n) =>
                  Math.abs(n.x - (24 + (i % 5) * 188)) >= NW ||
                  Math.abs(n.y - (24 + Math.floor(i / 5) * 110)) >= NH,
              ),
            )
            if (index === undefined) {
              tell('画布没有可用位置，移动或删除节点后再试。')
              return
            }
            const added = {
              id: 'n' + id,
              label: draft.trim(),
              x: 24 + (index % 5) * 188,
              y: 24 + Math.floor(index / 5) * 110,
            }
            commit({ ...value, nodes: [...nodes, added] })
            focus(added.id)
            write('')
            if (frame.current) {
              frame.current.scrollLeft = added.x * zoom
              frame.current.scrollTop = added.y * zoom
            }
          }}
        >
          添加节点
        </Button>
        {active && (
          <Button
            disabled={!draft.trim()}
            variant="outline"
            onClick={() => {
              replace({ ...active, label: draft.trim() })
              write('')
            }}
          >
            重命名所选
          </Button>
        )}
      </Row>
      <Row>
        {edges.map((e, i) => {
          const text = byId.get(e.from)!.label + ' → ' + byId.get(e.to)!.label
          return (
            <Button
              key={i}
              variant="outline"
              aria-label={'断开 ' + text}
              onClick={() => commit({ ...value, edges: edges.filter((_, j) => i !== j) })}
            >
              {text} ×
            </Button>
          )
        })}
      </Row>
    </Stack>
  )
}
