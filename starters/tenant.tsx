import { useState } from 'react'
import {
  PageHeader,
  Stack,
  Card,
  Row,
  Button,
  Alert,
  ConditionalForm,
  PermissionMatrix,
  Badge,
} from '@chentaoyu/foldlight-ui/react'
const initial = { 所有者: ['查看', '发布', '计费'], 编辑: ['查看', '发布'], 访客: ['查看'] }
export default function Tenant() {
  const [info, set] = useState<Record<string, string>>()
  const [rights, update] = useState<Record<string, string[]>>(initial)
  const [ready, finish] = useState(false)
  return (
    <main>
      <Stack>
        <PageHeader
          title="新建工作空间"
          description="SaaS 租户开通模拟 · 无实际账号、邀请或支付"
          actions={<Badge>第 {ready ? 3 : info ? 2 : 1} 步 / 3</Badge>}
        />
        {!info ? (
          <Card>
            <ConditionalForm
              fields={[
                { id: 'name', label: '空间名称', required: true },
                { id: 'plan', label: '订阅方案', options: ['团队', '企业'], required: true },
                {
                  id: 'org',
                  label: '企业抬头',
                  required: true,
                  when: { field: 'plan', equals: '企业' },
                },
                {
                  id: 'seats',
                  label: '席位数量',
                  required: true,
                  type: 'number',
                  validate: (v) =>
                    Number.isInteger(Number(v)) && Number(v) >= 1 && Number(v) <= 100
                      ? undefined
                      : '请填写 1 到 100 的整数',
                },
              ]}
              onSubmit={set}
              submitLabel="设置角色"
            />
          </Card>
        ) : (
          <>
            <Card>
              <Stack>
                <h2>{info.name}</h2>
                <p>
                  {info.plan}版 · {info.seats} 个席位　{info.org}
                </p>
                {!ready ? (
                  <PermissionMatrix
                    roles={Object.keys(initial)}
                    value={rights}
                    onChange={update}
                    permissions={initial.所有者}
                    locked={['所有者']}
                  />
                ) : (
                  <>
                    <Alert tone="positive">模拟开通完成</Alert>
                    {Object.entries(rights).map(([r, p]) => (
                      <p key={r}>
                        {r} · {p.join('、') || '无权限'}
                      </p>
                    ))}
                  </>
                )}
                <Row>
                  <Button onClick={() => finish(!ready)}>{ready ? '修改角色' : '确认开通'}</Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      set(undefined)
                      finish(false)
                      update(initial)
                    }}
                  >
                    重新填写
                  </Button>
                </Row>
              </Stack>
            </Card>
          </>
        )}
      </Stack>
    </main>
  )
}
