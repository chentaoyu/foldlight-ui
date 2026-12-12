# 按目标订阅业务动效

`createMotionRuntime()` 创建一个隔离的内存实例。业务层根据请求结果更新表单、状态、错误提示和焦点，再发出事件。动画可以关闭、取消或失败，业务流程都应照常完成。不要用 `emit` 的返回值决定是否保存，也不要等待动画结束再提交。

运行时实现不依赖 React、DOM 或计时器。公共入口 `@foldlight/ui/live` 同时导出 React 组件，使用该入口的应用仍需安装 React。站内使用相同的 `dist/live.js` 导出。

## 接口与顺序

| 调用                            | 结果                                                                                     |
| ------------------------------- | ---------------------------------------------------------------------------------------- |
| `emit(event)`                   | 接受事件返回 `true`，包括没有订阅者的情况。无效、重复、过期或已释放时返回 `false`。      |
| `subscribe(targetId, listener)` | 仅接收此目标后续接受的事件。返回可重复调用的退订函数。每次注册独立，退订不重置操作状态。 |
| `dispose()`                     | 清空操作、订阅和待通知事件，可重复调用。此实例不再接受事件或订阅。                       |

`MotionEventRecord` 中的 `type`、`targetId`、`operationId` 均为非空字符串。同一操作保持类型和目标不变。不同目标可以使用同一操作 ID，各自维护顺序。每个目标使用同一时钟生成有限、非负的 `timestamp`，推荐使用 `performance.now()`。早于该目标最后一次已接受事件的记录会被丢弃。同一时刻按调用顺序处理。

| `phase`                      | 规则                                                                                                                                  |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `start`                      | 使用该目标未用过的操作 ID。立即替代当前操作，旧操作后续的响应和重复开始均无效。不会自动补发 `cancel`。                                |
| `progress`                   | 仅当前进行中的操作可以推进。必须提供 0 到 1 的有限数值 `progress`，已报告过的进度必须严格增加。到达 1 仍需业务层确认结果。            |
| `success`、`error`、`cancel` | 操作结束，后续同一 ID 的事件全部无效。其他阶段的 `progress` 可省略，提供时也须在 0 到 1 内且不倒退。                                  |
| `retry`                      | 仅在同目标、同类型的 `error` 后，用新操作 ID 开始重试，进度重新计算。直接发送 `retry`，无需再发 `start`。取消后重新提交使用 `start`。 |

通知同步派发。监听器中再次发出的事件先检查并更新状态，等当前事件通知完再按顺序派发。中途退订立即生效。监听器抛错或返回的 Promise 被拒绝不会阻止其他监听器，运行时不等待异步渲染。渲染器负责终止旧动画和清理自身资源，业务层负责防止重复请求、取消实际请求和忽略过期结果。

## 复用同一渲染逻辑

下面的绑定可分别用于不同列表行。每个绑定只管理自身的动画。业务层在更新可读的审批状态后发出 `success`，减少动态效果时保留正常状态显示。

```ts
import { createMotionRuntime, type MotionEventRecord } from '@foldlight/ui/live'

const runtime = createMotionRuntime()

function bindRow(targetId: string, row: HTMLElement) {
  let animation: Animation | undefined
  const off = runtime.subscribe(targetId, (event) => {
    if (event.phase === 'progress') return
    animation?.cancel()
    if (event.type !== 'approval.submit' || event.phase !== 'success') return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    animation = row.animate([{ opacity: 0.7 }, { opacity: 1 }], { duration: 180 })
  })
  return () => {
    off()
    animation?.cancel()
  }
}

function announce(
  targetId: string,
  operationId: string,
  phase: MotionEventRecord['phase'],
  progress?: number,
) {
  runtime.emit({
    type: 'approval.submit',
    targetId,
    operationId,
    phase,
    progress,
    timestamp: performance.now(),
  })
}
```

例如在行挂载时调用 `const unbind = bindRow('row-7', row)`。首次提交发出 `announce('row-7', 'op-1', 'start')`，失败时保留表单并发出 `announce('row-7', 'op-1', 'error')`。再次提交发出 `announce('row-7', 'op-2', 'retry')`，成功后发出 `announce('row-7', 'op-2', 'success')`。行卸载时调用 `unbind()`。

运行时只复制并冻结协议字段，忽略额外属性，不记录请求正文、表单内容或监听器异常。请用不含用户信息的标识符。为了阻止旧 ID 再次启动，实例会保留每个目标的最后一条记录和所有已开始的操作 ID。按页面或任务创建实例，在该范围结束时调用 `runtime.dispose()` 释放这些记录。
