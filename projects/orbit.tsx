import { useState } from 'react'
import { PressBounce } from '@foldlight/ui/animation'
import { CircleReveal } from '@foldlight/ui/effects'
import { GravityLinks } from '@foldlight/ui/particles'
import { users, shield } from '@foldlight/ui/icons'
import { Frame, type Options } from './frame'
import {
  PageHeader,
  PermissionMatrix,
  Row,
  Card,
  Stack,
  Grid,
  Avatar,
  Button,
  SmartTable,
  FilterBuilder,
  Dialog,
  ConditionalForm,
  Tabs,
  Switch,
  Alert,
  AuthForm,
  PasswordInput,
  Stat,
  Icon,
  KeyValues,
  Pagination,
  type FilterGroup,
} from '@foldlight/ui/react'
const roles = ['管理员', '编辑', '访客']
const first = [
  '林乐',
  '赵一帆',
  '黄悦',
  '陆清',
  '陈朗',
  '周晨',
  '邵展',
  '贺新',
  '于珂',
  '徐小满',
  '纪川',
  '文冬',
].map((name, i) => ({
  name,
  email: 'member' + (i + 1) + '@example.org',
  role: i === 0 ? roles[0] : roles[(i % 2) + 1],
  expires: '',
}))
export default function Orbit({ dark }: Options) {
  const [tab, change] = useState('成员'),
    [members, set] = useState(first),
    [invite, open] = useState(false),
    [error, warn] = useState(''),
    [page, go] = useState(1)
  const [expanded, expand] = useState(false)
  const [rules, filter] = useState<FilterGroup>({ mode: 'all', rules: [] }),
    [permissions, grant] = useState<Record<string, string[]>>({
      管理员: ['查看', '编辑', '导出', '邀请成员'],
      编辑: ['查看', '编辑'],
      访客: ['查看'],
    })
  const [pass, enter] = useState(''),
    [lock, toggle] = useState(true),
    [notice, setNotice] = useState('')
  const visible = members.filter((member) => {
    const matches = rules.rules
      .filter((r) => r.value.trim())
      .map((r) => {
        const v = (r.field === 'name' ? member.name : member.role).toLowerCase(),
          s = r.value.toLowerCase().trim()
        return r.op === 'equals' ? v === s : v.includes(s)
      })
    return (
      !matches.length || (rules.mode === 'any' ? matches.some(Boolean) : matches.every(Boolean))
    )
  })
  const total = Math.max(1, Math.ceil(visible.length / 6))
  return (
    <Frame
      name="星桥团队"
      glyph={users}
      theme="celadon"
      dark={dark}
      active={tab}
      change={change}
      tabs={['成员', '角色权限', '账户安全']}
    >
      {tab === '成员' ? (
        <Stack>
          <PageHeader
            title="团队成员"
            description="折光设计团队 · 工作空间"
            actions={
              <PressBounce duration={250}>
                <Button
                  onClick={() => {
                    warn('')
                    open(true)
                  }}
                >
                  ＋ 邀请成员
                </Button>
              </PressBounce>
            }
          />
          <Grid minWidth={145}>
            {roles.map((role) => (
              <Stat
                key={role}
                label={role}
                value={members.filter((m) => m.role === role).length}
                note={permissions[role].length + ' 项权限'}
              />
            ))}
          </Grid>
          <Card>
            <Stack>
              <details onToggle={(e) => expand(e.currentTarget.open)}>
                <summary>按成员和角色筛选</summary>
                {expanded && (
                  <FilterBuilder
                    value={rules}
                    onChange={(r) => {
                      filter(r)
                      go(1)
                    }}
                    fields={[
                      { id: 'name', label: '成员' },
                      { id: 'role', label: '角色' },
                    ]}
                  />
                )}
              </details>
              <div className="sample-between">
                <b>匹配 {visible.length} 人</b>
                <Pagination page={page} total={total} onChange={go} />
              </div>
              <SmartTable
                key={page + '-' + members.length + '-' + JSON.stringify(rules)}
                label="本页成员"
                rows={visible.slice((page - 1) * 6, page * 6)}
                rowKey={(r) => r.email}
                columns={[
                  {
                    title: '成员',
                    id: 'name',
                    value: (r) => r.name,
                    render: (r) => (
                      <Row>
                        <Avatar name={r.name} />
                        {r.name}
                      </Row>
                    ),
                  },
                  { title: '工作邮箱', id: 'mail', value: (r) => r.email, width: 220 },
                  { title: '角色', id: 'role', value: (r) => r.role },
                  { title: '授权数', id: 'count', value: (r) => permissions[r.role].length },
                  { title: '到期', id: 'expire', value: (r) => r.expires || '长期' },
                ]}
              />
            </Stack>
          </Card>
          <Dialog title="邀请成员" open={invite} onClose={() => open(false)}>
            <Stack>
              <p>模拟邀请，不会发送邮件。</p>
              {invite && (
                <ConditionalForm
                  submitLabel="加入团队"
                  fields={[
                    { id: 'name', label: '成员姓名', required: true },
                    { id: 'email', label: '工作邮箱', type: 'email', required: true },
                    { id: 'role', label: '角色', options: ['编辑', '访客'], required: true },
                    {
                      id: 'days',
                      label: '访问天数',
                      type: 'number',
                      when: { field: 'role', equals: '访客' },
                      required: true,
                      validate: (v) => (/^[1-9]\d?$/.test(v) ? undefined : '请填写 1 至 99 天'),
                    },
                  ]}
                  onSubmit={(v) => {
                    if (members.some((m) => m.email.toLowerCase() === v.email.trim().toLowerCase()))
                      return warn('该邮箱已经加入团队')
                    set([
                      {
                        name: v.name,
                        email: v.email,
                        role: v.role,
                        expires: v.role === '访客' ? v.days + ' 天后' : '',
                      },
                      ...members,
                    ])
                    go(1)
                    filter({ mode: 'all', rules: [] })
                    open(false)
                  }}
                />
              )}
              {error && <Alert tone="danger">{error}</Alert>}
            </Stack>
          </Dialog>
        </Stack>
      ) : tab === '角色权限' ? (
        <Stack>
          <GravityLinks className="sample-banner" opacity={0.2}>
            <PageHeader
              title="角色权限"
              description="修改即应用到本页模拟成员。管理员为锁定角色。"
            />
          </GravityLinks>
          <Card>
            <PermissionMatrix
              roles={roles}
              permissions={['查看', '编辑', '导出', '邀请成员']}
              value={permissions}
              onChange={grant}
              locked={['管理员']}
            />
          </Card>
          <Grid>
            {roles.map((role) => (
              <Card key={role}>
                <Stack>
                  <h2>{role}</h2>
                  <KeyValues
                    entries={[
                      ['授权内容', permissions[role].join('、') || '无'],
                      ['影响人数', members.filter((m) => m.role === role).length],
                    ]}
                  />
                </Stack>
              </Card>
            ))}
          </Grid>
        </Stack>
      ) : (
        <Card>
          <Stack>
            <Row>
              <Icon glyph={shield} />
              <CircleReveal>
                <h2>账户安全</h2>
              </CircleReveal>
            </Row>
            <p>仅作交互演示。请用虚构的邮箱和密码，数据不会发送到服务器。</p>
            <Tabs
              label="账户设置"
              items={[
                {
                  label: '访问保护',
                  content: (
                    <Stack>
                      <Switch
                        label="新设备登录提醒"
                        checked={lock}
                        onChange={() => toggle(!lock)}
                      />
                      <PasswordInput
                        label="模拟访问口令"
                        autoComplete="new-password"
                        value={pass}
                        onChange={(e) => enter(e.target.value)}
                      />
                      <Row>
                        <Button
                          disabled={pass.length < 8}
                          onClick={() => {
                            enter('')
                            setNotice('已模拟更新访问口令')
                          }}
                        >
                          更新口令
                        </Button>
                        <small>最少 8 位</small>
                      </Row>
                    </Stack>
                  ),
                },
                {
                  label: '找回账户',
                  content: (
                    <AuthForm
                      mode="reset"
                      onSubmit={({ email }) => setNotice('已模拟重置 ' + email + '，未发送邮件')}
                    />
                  ),
                },
              ]}
            />
            {notice && <Alert tone="positive">{notice}</Alert>}
          </Stack>
        </Card>
      )}
    </Frame>
  )
}
