import { AgentTimeline } from '@chentaoyu/foldlight-ui/react'

export default function Example() {
  return (
    <AgentTimeline
      events={[
        { id: '1', agent: '资料员', task: '查询资料', status: 'done', detail: '检索到 128 篇' },
        { id: '2', agent: '审核员', task: '校对', status: 'running' },
      ]}
    />
  )
}
