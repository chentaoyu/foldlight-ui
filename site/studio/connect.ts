import { themes } from '../../dist/index.js'
import { designSystem, syncStyles } from './system'
import { capture, audit, repairs } from './quality'
import { exportApp } from './export'
import { inspect } from './inspect'
import { useEffect, useRef, useState } from 'react'
import { travel, transaction, pageOf, type StudioState, type Batch } from '@foldlight/ui/canvas'
import type { library } from './model'
const pairing = () => {
  if (location.hostname !== '127.0.0.1' || location.protocol !== 'http:') return ''
  const pair = new URLSearchParams(location.hash.split('?')[1]).get('pair')
  return pair && /^[a-f0-9]{64}$/.test(pair) ? pair : ''
}
export function useBridge(
  current: { current: StudioState },
  commit: (s: StudioState) => void,
  catalog: ReturnType<typeof library>,
  tell: (m: string) => void,
  propose: (rev: number, plans: import('./plans').Plan[]) => void,
) {
  const [token] = useState(pairing)
  const [active, allow] = useState(false)
  const [status, set] = useState('未连接')
  const actions = useRef({ commit, tell, propose })
  actions.current = { commit, tell, propose }
  useEffect(() => {
    if (token) history.replaceState(null, '', '#studio')
  }, [token])
  useEffect(() => {
    if (!active || !token) return
    let lastEdit: number | undefined
    const ws = new WebSocket('ws://' + location.host + '/canvas', token)
    set('连接中')
    ws.onopen = () => {
      actions.current.commit({ ...current.current, revision: Math.floor(Math.random() * 1e12) })
      set('已连接')
    }
    ws.onclose = () => {
      set('连接已断开')
      allow(false)
    }
    ws.onmessage = async (e) => {
      const { key, name, args } = JSON.parse(e.data)
      try {
        const state = current.current
        let value: unknown
        if (name === 'get_canvas')
          value = {
            revision: state.revision,
            selection: state.id,
            themes: ['studio', ...Object.values(themes).map((t) => t.slug)],
            page: pageOf(state),
            pages: state.doc.pages.map(({ name, id }) => ({ name, id })),
            catalog,
            help: '页面用 page_open 切换。Button 的 event 取 notice/navigate/get/post/toggle，target 取消息、页面 ID 或 /api/ 路径。Input 等可用 field 绑定到 {{字段名}}。容器 Grid Row Stack Card；Grid columns 为 1–6。Timeline 每行 时间|事件，Metric 数值|单位，Chart 逗号分隔数列，motion 取 fade/rise/none/particles/wave/fold。toggle 指向同页图层。页面转场用 look.transition。fx:sphere 可设 live=entities 和 text JSON，fx:P02 可设 live=transport。图层 effect 和页面 look.background 使用去掉 fx: 前缀的动效 ID，空字符串可移除。block: 数据区块支持 span 1–3。template: 和 project: 是完整组合示例。',
          }
        else if (name === 'inspect_canvas') value = { revision: state.revision, ...inspect() }
        else if (name === 'audit_canvas') value = { revision: state.revision, views: audit() }
        else if (name === 'capture_canvas') {
          const image = await capture()
          if (current.current.revision !== state.revision) throw Error('截图期间画布有变化，请重试')
          value = { revision: state.revision, image }
        } else if (name === 'export_app') {
          if (state.revision !== args.baseRevision) throw Error('版本已过期')
          const a = document.createElement('a')
          a.download = 'foldlight-app.zip'
          a.href = URL.createObjectURL(exportApp(state.doc))
          a.click()
          setTimeout(() => URL.revokeObjectURL(a.href), 5000)
          value = { revision: state.revision, downloadRequested: a.download }
        } else if (name === 'get_design_system')
          value = { revision: state.revision, ...designSystem(state) }
        else if (name === 'sync_design_system' || name === 'repair_canvas') {
          if (state.revision !== args.baseRevision) throw Error('版本已过期')
          const sync = name === 'sync_design_system'
          const operations = sync ? syncStyles(state) : repairs(state)
          if (operations.length) {
            const next = transaction(
              state,
              { baseRevision: state.revision, operations },
              Object.keys(catalog),
              true,
            )
            lastEdit = next.revision
            actions.current.commit({ ...next, id: state.id })
            actions.current.tell(sync ? '已同步未锁定页面，可撤销' : '已调整布局，可撤销')
          }
          value = { revision: current.current.revision, operations }
        } else if (name === 'propose_plans') {
          actions.current.propose(args.baseRevision, args.plans)
          value = { pendingReview: true }
        } else if (name === 'undo_batch') {
          if (lastEdit !== state.revision || args.baseRevision !== lastEdit)
            throw Error('只能撤销本会话最近一次且未被后续操作修改的批次')
          const back = travel(state)
          actions.current.commit(back)
          lastEdit = undefined
          value = { revision: back.revision }
        } else if (name === 'apply_batch') {
          const next = transaction(state, args as Batch, Object.keys(catalog), true)
          lastEdit = next.revision
          actions.current.commit(next)
          actions.current.tell('Agent 已编辑 ' + args.operations.length + ' 步，可撤销')
          value = { revision: next.revision, selection: next.id }
        } else throw Error('未知操作')
        if (ws.readyState === 1) ws.send(JSON.stringify({ key, value }))
      } catch (err) {
        if (ws.readyState === 1) ws.send(JSON.stringify({ key, error: String(err) }))
      }
    }
    return () => {
      ws.onmessage = null
      ws.onopen = null
      ws.onclose = null
      ws.close()
      set('未连接')
    }
  }, [active, token, catalog, current])
  return { token, active, status, allow }
}
