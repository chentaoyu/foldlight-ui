import { useState } from 'react'
import {
  Alert,
  AuthForm,
  Button,
  Card,
  PageHeader,
  Row,
  Stack,
  Toast,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [mode, set] = useState<'login' | 'signup' | 'reset'>('login'),
    [done, finish] = useState(false)
  return (
    <main>
      <Stack>
        <PageHeader title="账号入口" description="模拟数据" />
        <Card style={{ maxWidth: 450, width: '100%', margin: 'auto' }}>
          <Stack>
            <h2>{{ login: '欢迎回来', signup: '创建账号', reset: '找回密码' }[mode]}</h2>
            <Alert>本地演示，请使用虚构邮箱和密码。注册密码至少 8 位。</Alert>
            {done ? (
              <Toast onDismiss={() => finish(false)}>演示完成，未发送或保存信息</Toast>
            ) : (
              <AuthForm mode={mode} onSubmit={() => finish(true)} />
            )}
            <Row>
              {(['login', 'signup', 'reset'] as const)
                .filter((m) => m !== mode)
                .map((m) => (
                  <Button
                    key={m}
                    variant="quiet"
                    onClick={() => {
                      set(m)
                      finish(false)
                    }}
                  >
                    {{ login: '返回登录', signup: '创建账号', reset: '忘记密码' }[m]}
                  </Button>
                ))}
            </Row>
          </Stack>
        </Card>
      </Stack>
    </main>
  )
}
