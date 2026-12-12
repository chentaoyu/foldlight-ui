'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
export type Entity = {
  id: string
  label: string
  group?: string
  fields?: Record<string, string | number | boolean>
}
export type Relation = { source: string; target: string; label?: string }
export type Graph = { nodes: readonly Entity[]; edges: readonly Relation[] }
export function indexGraph(graph: Graph) {
  const ids = new Map<string, number>(),
    neighbors = graph.nodes.map(() => [] as { index: number; edge: Relation; out: boolean }[])
  graph.nodes.forEach((n, i) => {
    if (
      !n.id ||
      typeof n.id !== 'string' ||
      typeof n.label !== 'string' ||
      !n.label ||
      ids.has(n.id)
    )
      throw Error('实体需要唯一 ID 和名称')
    if (
      (n.group != null && typeof n.group !== 'string') ||
      (n.fields != null &&
        (typeof n.fields !== 'object' ||
          Array.isArray(n.fields) ||
          Object.values(n.fields).some((v) => !['number', 'string', 'boolean'].includes(typeof v))))
    )
      throw Error('字段只支持文本、数字或布尔值')
    ids.set(n.id, i)
  })
  const edges = graph.edges.map((edge) => {
    const a = ids.get(edge.source),
      b = ids.get(edge.target)
    if (
      a === undefined ||
      b === undefined ||
      a === b ||
      (edge.label != null && typeof edge.label !== 'string')
    )
      throw Error('连线需要两个不同且已存在的实体')
    neighbors[a].push({ index: b, edge, out: true })
    neighbors[b].push({ index: a, edge, out: false })
    return [a, b]
  })
  const groups = Array.from(new Set(graph.nodes.map((n) => n.group || '实体')))
  const colors = new Map(groups.map((group, i) => [group, palette[i % palette.length]]))
  const points = graph.nodes.map((n, i) => {
    // Add points progressively so incoming records never relocate older entities.
    let latitude = 0
    for (let n = i + 1, weight = 0.5; n > 0; n = Math.floor(n / 2), weight /= 2)
      latitude += (n % 2) * weight
    const y = 1 - 2 * latitude,
      r = Math.sqrt(1 - y * y),
      a = Math.PI / 2 + 2.39996323 * i
    return {
      x: r * Math.cos(a),
      y,
      z: r * Math.sin(a),
      color: colors.get(n.group || '实体')!,
    }
  })
  return { edges, neighbors, points, groups, ids }
}
const palette = ['#62ecd8', '#ac94ff', '#ffbb62', '#6ebaff', '#fb8da9']
export type SphereProps = {
  graph: Graph
  selectedId?: string
  onSelect?: (node: Entity) => void
  running?: boolean
  label?: string
}
export function EntitySphere({
  graph,
  selectedId,
  onSelect,
  running = true,
  label = '实体关系球',
}: SphereProps) {
  const { nodes } = graph,
    layout = useMemo(() => indexGraph(graph), [graph])
  const [id, set] = useState(''),
    [paused, pause] = useState(false),
    [query, search] = useState('')
  const idx = layout.ids.get(selectedId ?? id) ?? 0,
    current = nodes[idx]
  const ref = useRef<HTMLCanvasElement>(null),
    angle = useRef([-0.34, 0.22])
  const select = (i: number) => {
    if (!nodes[i]) return
    pause(true)
    set(nodes[i].id)
    onSelect?.(nodes[i])
    search('')
  }
  const pick = useRef(select)
  useEffect(() => {
    pick.current = select
  })
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const { points, edges, neighbors } = layout
    const adjacent = new Set(neighbors[idx].map((n) => n.index))
    const proj = points.map(() => ({ x: 0, y: 0, z: 0 }))
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0,
      last = 0,
      visible = false,
      drag = false,
      moved = 0,
      x0 = 0,
      y0 = 0,
      hover = -1
    function draw(now: number) {
      frame = 0
      if (!visible || document.hidden) return
      const spin = !paused && running && !media.matches && !drag && hover < 0
      if (spin) frame = requestAnimationFrame(draw)
      if (spin && now - last < 32) return
      if (spin) angle.current[0] += Math.min(60, now - last) * 0.00016
      last = now
      const c = canvas!,
        g = ctx!,
        w = c.clientWidth,
        h = c.clientHeight,
        r = Math.min(w, h) * 0.395
      const d = Math.min(2, devicePixelRatio)
      if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) {
        c.width = Math.round(w * d)
        c.height = Math.round(h * d)
      }
      g.setTransform(d, 0, 0, d, 0, 0)
      g.clearRect(0, 0, w, h)
      const [a, b] = angle.current,
        ca = Math.cos(a),
        sa = Math.sin(a),
        cb = Math.cos(b),
        sb = Math.sin(b)
      points.forEach((p, i) => {
        const x = p.x * ca - p.z * sa,
          z = p.z * ca + p.x * sa,
          v = proj[i]
        v.z = z * cb + p.y * sb
        const size = (r * 3) / (3 - v.z)
        v.x = w / 2 + x * size
        v.y = h / 2 + (p.y * cb - z * sb) * size
      })
      function line(i: number, j: number) {
        const a = proj[i],
          b = proj[j]
        g.moveTo(a.x, a.y)
        g.lineTo(b.x, b.y)
      }
      g.beginPath()
      const step = Math.max(1, Math.ceil(edges.length / 1600))
      for (let k = 0; k < edges.length; k += step) line(edges[k][0], edges[k][1])
      g.lineWidth = 0.75
      g.strokeStyle = edges.length > 400 ? '#8faaff17' : '#8faaff36'
      g.stroke()
      g.beginPath()
      adjacent.forEach((j) => line(idx, j))
      g.lineWidth = 1.25
      g.strokeStyle = '#72f9ddcc'
      g.stroke()
      proj.forEach((p, i) => {
        const hot = i === idx || i === hover || adjacent.has(i)
        if (hot) {
          g.shadowBlur = 14
          g.shadowColor = points[i].color
        }
        g.fillStyle = points[i].color
        g.globalAlpha = hot ? 1 : 0.48 + 0.34 * p.z
        g.beginPath()
        g.arc(
          p.x,
          p.y,
          hot ? 5 : (points.length > 300 ? 1.65 : 3.4) * (1 + p.z * 0.45),
          0,
          Math.PI * 2,
        )
        g.fill()
        if (hot) g.shadowBlur = 0
      })
      g.globalAlpha = 1
      const names = [idx, hover, ...Array.from(adjacent).slice(0, 5)],
        placed: number[][] = []
      g.font = '600 12px system-ui'
      for (const i of new Set(names)) {
        if (i < 0) continue
        const p = proj[i],
          title = nodes[i].label.slice(0, 22),
          size = Math.min(w - 14, g.measureText(title).width + 16)
        if (i === idx || i === hover) {
          g.strokeStyle = 'white'
          g.beginPath()
          g.arc(p.x, p.y, 10, 0, Math.PI * 2)
          g.stroke()
        }
        const x = Math.max(6, Math.min(w - size - 6, p.x - size / 2)),
          y = Math.max(4, p.y - 37)
        if (placed.some(([l, t, s]) => Math.abs(t - y) < 23 && x < l + s && x + size > l)) continue
        placed.push([x, y, size])
        g.fillStyle = i === idx ? '#cffcf0' : '#142640ed'
        g.beginPath()
        g.roundRect(x, y, size, 21, 5)
        g.fill()
        g.fillStyle = i === idx ? '#0a2832' : '#fff'
        g.fillText(title, x + 8, y + 15, Math.max(1, size - 16))
      }
    }
    const refresh = () => {
      cancelAnimationFrame(frame)
      last = 0
      frame = requestAnimationFrame(draw)
    }
    const hit = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      let best = 13,
        index = -1
      proj.forEach((p, i) => {
        const dist = Math.hypot(p.x - e.clientX + r.x, p.y - e.clientY + r.y)
        if (dist < best) {
          best = dist
          index = i
        }
      })
      return index
    }
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId)
      drag = true
      moved = 0
      x0 = e.clientX
      y0 = e.clientY
    }
    canvas.onpointermove = (e) => {
      if (drag) {
        const x = e.clientX - x0,
          y = e.clientY - y0
        moved += Math.hypot(x, y)
        x0 = e.clientX
        y0 = e.clientY
        angle.current[0] -= x * 0.009
        angle.current[1] -= y * 0.009
        hover = -1
      } else hover = hit(e)
      canvas.style.cursor = drag ? 'grabbing' : hover < 0 ? 'grab' : 'pointer'
      refresh()
    }
    canvas.onpointerup = (e) => {
      if (drag && moved < 6) pick.current(hit(e))
      drag = false
      refresh()
    }
    canvas.onpointercancel = () => {
      drag = false
      refresh()
    }
    canvas.onpointerleave = () => {
      hover = -1
      refresh()
    }
    const watch = new IntersectionObserver(([v]) => {
      visible = v.isIntersecting
      refresh()
    })
    watch.observe(canvas)
    const resize = new ResizeObserver(refresh)
    resize.observe(canvas)
    media.addEventListener('change', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      watch.disconnect()
      resize.disconnect()
      cancelAnimationFrame(frame)
      media.removeEventListener('change', refresh)
      document.removeEventListener('visibilitychange', refresh)
      canvas.onpointerdown =
        canvas.onpointerup =
        canvas.onpointermove =
        canvas.onpointerleave =
        canvas.onpointercancel =
          null
    }
  }, [layout, nodes, idx, paused, running])
  if (!current) return <div role="status">暂无实体</div>
  const matches = query
    ? nodes
        .filter((n) => (n.label + ' ' + n.id).toLowerCase().includes(query.toLowerCase()))
        .slice(0, 8)
    : []
  return (
    <div className="fl-orbit" data-fl-motion="sphere">
      <div className="fl-orbit-plot">
        <canvas
          ref={ref}
          tabIndex={0}
          role="img"
          aria-label={label + '，左右方向键选择实体'}
          onKeyDown={(e) => {
            if (['ArrowRight', 'ArrowLeft'].includes(e.key)) {
              e.preventDefault()
              select((idx + (e.key === 'ArrowRight' ? 1 : -1) + nodes.length) % nodes.length)
            }
          }}
        />
        <div className="fl-orbit-key">
          {layout.groups.slice(0, 5).map((name, i) => (
            <span key={name} style={{ color: palette[i] }}>
              ● {name}
            </span>
          ))}
        </div>
        <div className="fl-orbit-tools">
          <span>
            {nodes.length} 实体 · {graph.edges.length} 关系
          </span>
          {running && (
            <button type="button" onClick={() => pause(!paused)}>
              {paused ? '旋转' : '暂停'}
            </button>
          )}
        </div>
      </div>
      <div className="fl-orbit-info">
        <input
          type="search"
          value={query}
          aria-label="搜索实体"
          placeholder="搜索名称或 ID"
          onChange={(e) => search(e.target.value)}
        />
        {query ? (
          <>
            {!matches.length && <p>未找到实体</p>}
            {matches.map((n) => (
              <button type="button" key={n.id} onClick={() => select(layout.ids.get(n.id)!)}>
                {n.label} · {n.id}
              </button>
            ))}
          </>
        ) : (
          <>
            <h3 aria-live="polite">{current.label}</h3>
            <dl>
              {Object.entries({ ID: current.id, ...current.fields }).map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{String(v)}</dd>
                </div>
              ))}
            </dl>
            <small>直接关系 · {layout.neighbors[idx].length}</small>
            {layout.neighbors[idx].map(({ index, edge, out }, i) => (
              <button type="button" key={i} onClick={() => select(index)}>
                <span>
                  {out ? '→' : '←'} {edge.label || '关联'}
                </span>
                {nodes[index].label}
              </button>
            ))}
          </>
        )}
      </div>
    </div>
  )
}
