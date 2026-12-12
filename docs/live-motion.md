# 动效应用

在本分支构建的离线 HTML 中打开「动效实验室 → 动效应用」。可切换 96 或 2048 个模拟实体，按名称、ID 搜索，拖动球体或用左右方向键选择。点关系可以跳到相邻节点，点「查看实体详情」打开弹窗。切换到「数据传输」，点击「请求数据」会逐条接收 24 条模拟记录。点「模拟断线」可观察只收到前六条时的状态。模拟源将一条 JSON 编码成一个块，真实网络需单独处理消息边界。

## 同一套转场

在 React 应用入口导入 `@foldlight/ui/style.css`。示例基于本分支构建的 UI 包。

```tsx
import { useState } from 'react'
import { Button, Dialog, Theme } from '@foldlight/ui/react'
import { Transition } from '@foldlight/ui/live'

export function Orders() {
  const [open, setOpen] = useState(false)
  const [page, setPage] = useState(0)
  const [visible, show] = useState(true)
  return <Theme>
    <Button onClick={() => setPage(1-page)}>切换页面</Button>
    <Button onClick={() => show(!visible)}>切换摘要</Button>
    <Button onClick={() => setOpen(true)}>订单详情</Button>
    <Transition open={visible} effect="particles"><section>今日成交 128 笔</section></Transition>
    <Transition scene={page} effect="wave">
      {page ? <section>物流轨迹</section> : <section>订单概览</section>}
    </Transition>
    <Dialog open={open} onClose={() => setOpen(false)} title="订单" transition="particles">
      运输中
    </Dialog>
  </Theme>
}
```

- `particles` 采样实际文字和布局轮廓，`wave` 用光幕揭示，`fold` 用透视翻折。粒子是近似轮廓，图片和画布只采样边界。
- 让 Transition 留在树上，使用 open 控制显隐。使用 scene 标识页面，保留旧内容至退场结束。连续切换只进入最后选择的页面。退出后子树会卸载，需保留的状态放到上层。同一浏览器文档内可做完整双向切换。
- ParticleText 和 PixelDust 传入 open 或 scene 时也能包裹 React 内容，原有独立艺术场景仍可使用。开启系统减少动态效果时立即切换，关系球允许手动旋转，传输仍显示状态与字节数。

## 实体关系与数据传输

```tsx
import { useState } from 'react'
import { createFlow, type Graph } from '@foldlight/ui/live'
import { ColorFlow, ParticleSphere } from '@foldlight/ui/particles'

export function Network({graph}: {graph: Graph}) {
  const [flow] = useState(createFlow)
  const [selected, set] = useState<string>()
  async function request() {
    flow.emit({direction: 'send'})
    try {
      const res = await fetch('/api/graph')
      if (!res.ok || !res.body) throw Error('接收失败')
      return await new Response(res.body.pipeThrough(flow.tap())).json()
    } catch (err) {
      flow.emit({direction:'receive', state:'error'})
      throw err
    }
  }
  return <>
    <button onClick={() => request().catch(console.error)}>测试传输</button>
    <ColorFlow flow={flow}/>
    <ParticleSphere graph={graph} selectedId={selected} onEntity={n=>set(n.id)}/>
  </>
}
```

传入的 graph 示例

```json
{"nodes":[{"id":"a","label":"青屿智能","group":"企业","fields":{"地区":"上海"}},{"id":"b","label":"芯片模组","group":"产品"}],"edges":[{"source":"a","target":"b","label":"研发"}]}
```

实体 ID 唯一，关系有方向，字段值支持字符串、布尔值、数字。球面位置用于排布，距离不代表相关强度。节点按追加顺序定位，背景连线超过 1600 条会抽样，选中实体的直接关系完整保留。推荐传入稳定的 graph 引用，数据更新时替换对象。

流场只观察接入的事件，计数为应用层字节，不含 HTTP 头。flow.tap() 原样转发 Uint8Array，flow.emit 可用于 WebSocket、SSE 或任务队列。成功结束传输和业务处理成功是两个阶段。发生错误时主动发出 error。屏外暂停绘图，每个视图至多保留 96 条活动轨迹。

## 在 Studio 和 MCP 中配置

| 目标 | 画布配置 |
| --- | --- |
| 页面 | 在画布属性选择页面转场，设置 look.transition 为 particles、wave、fold 或 none |
| 弹窗 | Dialog 图层设置 motion，预览时点按钮打开，按 Esc 关闭 |
| 组件或容器 | Button 的 event 设为 toggle，target 填同页目标图层 ID。可设置目标的 motion，不能隐藏触发器或其祖先 |
| 关系球 | fx:sphere 的 live 设为 entities，text 写入上面的 JSON 字符串。编辑器上限 5000 字，大图请使用 React 数据源 |
| 数据流 | fx:P02 的 live 设为 transport，绑定同页 GET 与 POST。需同源服务提供 /api/ 路径，离线 HTML 用实验室模拟 |

以上绑定随画布 JSON 和 React 工程导出。修改前先读取当前版本与选区，再用 apply_batch 操作。导出的真实接口示例按单个 JSON 对象处理响应，流场可以显示分块进度，业务字段在响应解析完成后更新。
