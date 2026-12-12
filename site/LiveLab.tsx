import { useEffect, useMemo, useRef, useState } from 'react'
import { Button, Dialog, Theme } from '@foldlight/ui/react'
import { ParticleSphere, ColorFlow } from '@foldlight/ui/particles'
import {
  createFlow,
  Transition,
  type Entity,
  type Graph,
  type TransitionEffect,
} from '@foldlight/ui/live'
import { toStudio } from './studio/transfer'
import { CopyButton } from './DetailCode'
import './live.css'

const names = [
  '青屿智能',
  '芯片模组',
  '望舒光电',
  '光学传感器',
  '微澜研究院',
  '照野电子',
  '南湾精工',
  '智能终端',
  '云端实验室',
  '恒川能源',
]
function network(count: number): Graph {
  const nodes = Array.from({ length: count }, (_, i) => {
    const type = [0, 1, 0, 1, 2, 0][i % 6],
      group = ['企业', '产品', '机构'][type]
    return {
      id: 'N' + String(i + 1).padStart(4, '0'),
      label: names[i] || group + ' ' + String(i + 1).padStart(3, '0'),
      group,
      fields: {
        类别: group,
        地区: ['上海', '广州', '杭州', '北京', '苏州'][i % 5],
        关联项目: 2 + ((i * 17) % 31),
      },
    }
  })
  const edges = nodes.slice(1).map((n, i) => ({
    source: nodes[Math.floor(i / 3)].id,
    target: n.id,
    label: n.group === '产品' ? '研发' : n.group === '企业' ? '供应' : '合作',
  }))
  return { nodes, edges }
}
const tabs = ['关系球', '弹窗开合', '页面切换', '数据传输']
const effects = { particles: '粒子聚散', wave: '光幕扫过', fold: '翻折' } as const
const snippets = [
  'import { ParticleSphere } from "@foldlight/ui/particles"\n\n<ParticleSphere graph={{ nodes, edges }} onEntity={setEntity} />',
  'import { Dialog } from "@foldlight/ui/react"\n\n<Dialog title="实体详情" open={open} transition="particles" onClose={() => setOpen(false)}>\n  <Details />\n</Dialog>',
  'import { Transition } from "@foldlight/ui/live"\n\n<Transition scene={pageId} effect="particles">\n  <Page id={pageId} />\n</Transition>',
  'import { ColorFlow } from "@foldlight/ui/particles"\nimport { createFlow } from "@foldlight/ui/live"\n\nconst [flow] = useState(createFlow)\n// 在请求事件中调用，传输计数不包含协议头。\nasync function load() {\n  flow.emit({ direction: "send" })\n  try {\n    const res = await fetch("/api/feed")\n    if (!res.ok || !res.body) throw Error("请求失败")\n    return await new Response(res.body.pipeThrough(flow.tap())).text()\n  } catch (err) {\n    flow.emit({direction: "receive", state: "error"})\n    throw err\n  }\n}\n\n<ColorFlow flow={flow} />',
]
function Transport() {
  const [flow] = useState(createFlow)
  const [graph, updateGraph] = useState<Graph>({ nodes: [], edges: [] })
  const count = graph.nodes.length
  const [state, change] = useState('待连接')
  const abort = useRef<AbortController | null>(null)
  useEffect(() => () => abort.current?.abort(), [])
  async function start(fail: boolean) {
    abort.current?.abort()
    const ctl = (abort.current = new AbortController())
    const signal = ctl.signal
    const data = network(24)
    const encoder = new TextEncoder(),
      decoder = new TextDecoder()
    updateGraph({ nodes: [], edges: [] })
    change('已发送查询')
    flow.emit({ direction: 'send', bytes: 32 })
    let i = 0
    const reader = new ReadableStream<Uint8Array>({
      async pull(c) {
        await new Promise((r) => setTimeout(r, i === 0 ? 830 : 155))
        if (signal.aborted) {
          c.close()
          return
        }
        if (fail && i === 6) {
          c.error(new Error('断开连接'))
          return
        }
        c.enqueue(encoder.encode(JSON.stringify({ node: data.nodes[i], edge: data.edges[i - 1] })))
        if (++i >= 24) c.close()
      },
    })
      .pipeThrough(flow.tap(), { signal })
      .getReader()
    try {
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        if (signal.aborted) return
        const { node, edge } = JSON.parse(decoder.decode(value))
        updateGraph((g) => ({
          nodes: [...g.nodes, node],
          edges: edge ? [...g.edges, edge] : g.edges,
        }))
        change('正在接收')
      }
      if (!signal.aborted) change('接收完成')
    } catch {
      if (!signal.aborted) {
        flow.emit({ direction: 'receive', state: 'error' })
        change('连接中断')
      }
    }
  }
  return (
    <>
      <ColorFlow flow={flow} />
      <div className="ml-log">
        <b role="status">{state}</b>
        <span>{count} / 24 块</span>
      </div>
      <div className="ml-meter">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} data-filled={i < count} />
        ))}
      </div>
      <div className="ml-tools">
        <Button onClick={() => start(false)}>请求数据</Button>
        <Button variant="quiet" onClick={() => start(true)}>
          模拟断线
        </Button>
        <Button
          variant="quiet"
          onClick={() => {
            abort.current?.abort()
            change('已停止')
          }}
        >
          停止接收
        </Button>
      </div>
      {count > 0 && (
        <>
          <p>每收到一条实体记录，关系球就多一个节点。断线后可以继续查看已收到的数据。</p>
          <ParticleSphere graph={graph} />
        </>
      )}
    </>
  )
}
function Pages({ effect }: { effect: TransitionEffect }) {
  const [id, set] = useState(0)
  return (
    <>
      <div className="ml-tools">
        {['订单概览', '物流轨迹', '结算明细'].map((v, i) => (
          <button key={i} aria-pressed={i === id} onClick={() => set(i)}>
            {v}
          </button>
        ))}
      </div>
      <Transition scene={id} effect={effect}>
        <div className={'ml-board tone' + id}>
          <small>青屿智能　 /　 FL-0264</small>
          <h3>{['光学模组 × 120', '已到达苏州仓', '¥ 48,600.00'][id]}</h3>
          <div className="ml-track">
            {[
              ['订单确认', '已出库', '运输中'],
              ['杭州', '上海', '苏州'],
              ['含税金额', '对公转账', '结算完成'],
            ][id].map((v, i) => (
              <span key={v}>
                <i />
                {v}
              </span>
            ))}
          </div>
        </div>
      </Transition>
    </>
  )
}
export function LiveLab({ id = 'sphere', dark = false }: { id?: string; dark?: boolean }) {
  const [tab, change] = useState(
    id === 'P02' ? 3 : id === 'P09' || id === 'P10' ? 2 : id === 'Dialog' ? 1 : 0,
  )
  const [effect, preset] = useState<TransitionEffect>('particles'),
    [count, size] = useState(96)
  const graph = useMemo(() => network(count), [count])
  const [selected, pick] = useState<Entity>(graph.nodes[0]),
    [open, set] = useState(false)
  const [show, toggle] = useState(true)
  const note = [
    '拖动球体旋转，点击节点查看字段，沿关系列表继续追踪。',
    '弹窗保持挂载，退出完成后归还焦点。也可单独隐藏下方卡片。',
    '切换页面，旧页先退出，新页再进入。连续切换会以最后一次选择为准。',
    '点击请求数据，观察实体逐条汇入关系球。紫色向右发送，青色向左接收，红色表示中断。字节数累计。',
  ]
  const code = snippets[tab].replace('"particles"', JSON.stringify(effect))
  const send = () =>
    tab === 2
      ? toStudio({ action: 'transition', effect })
      : toStudio({
          action: 'live',
          kind: tab === 0 ? 'fx:sphere' : tab === 3 ? 'fx:P02' : 'Dialog',
          effect,
        })
  return (
    <Theme mode={dark ? 'dark' : 'light'} theme="aurora" className="ml-demo">
      <div className="ml-head">
        <h2>动效应用</h2>
        <small>模拟数据</small>
      </div>
      <div className="ml-tools">
        {tabs.map((v, i) => (
          <button
            key={v}
            aria-pressed={tab === i}
            onClick={() => {
              change(i)
              set(false)
            }}
          >
            {v}
          </button>
        ))}
      </div>
      <p>{note[tab]}</p>
      {tab === 0 && (
        <>
          <ParticleSphere graph={graph} onEntity={pick} selectedId={selected.id} />
          <div className="ml-tools">
            {[96, 2048].map((i) => (
              <button
                key={i}
                aria-pressed={i === count}
                onClick={() => {
                  size(i)
                  pick(graph.nodes[0])
                }}
              >
                {i} 个实体
              </button>
            ))}
            <Button onClick={() => set(true)}>查看实体详情</Button>
          </div>
        </>
      )}
      {(tab === 1 || tab === 2) && (
        <div className="ml-tools">
          {(Object.keys(effects) as TransitionEffect[]).map((k) => (
            <button key={k} aria-pressed={effect === k} onClick={() => preset(k)}>
              {effects[k]}
            </button>
          ))}
        </div>
      )}
      {tab === 1 && (
        <>
          <div className="ml-tools">
            <Button onClick={() => set(true)}>打开弹窗</Button>
            <Button variant="quiet" onClick={() => toggle(!show)}>
              {show ? '隐藏卡片' : '显示卡片'}
            </Button>
          </div>
          <div style={{ minHeight: 154 }}>
            <Transition open={show} effect={effect}>
              <div className="ml-board">
                <small>供应链研究 / 关注实体</small>
                <h3>{selected.label}</h3>
                <span>跟踪 {selected.fields?.关联项目} 个项目</span>
              </div>
            </Transition>
          </div>
        </>
      )}
      {tab === 2 && <Pages effect={effect} />}
      {tab === 3 && <Transport />}
      <Dialog title={selected.label} transition={effect} open={open} onClose={() => set(false)}>
        <div className="ml-entity">
          <small>实体编号　{selected.id}</small>
          {Object.entries(selected.fields || {}).map(([k, v]) => (
            <div className="ml-log" key={k}>
              <span>{k}</span>
              <b>{v}</b>
            </div>
          ))}
          <Button onClick={() => set(false)}>完成</Button>
        </div>
      </Dialog>
      <div className="ml-foot">
        <button className="ml-add" onClick={send}>
          {['添加示例关系球', '添加交互弹窗', '设为当前页转场', '绑定页面请求'][tab]} → Studio
        </button>
        <details key={tab}>
          <summary>查看接入代码</summary>
          <pre tabIndex={0}>{code}</pre>
          <CopyButton text={code} label="复制接入代码" />
        </details>
      </div>
    </Theme>
  )
}
