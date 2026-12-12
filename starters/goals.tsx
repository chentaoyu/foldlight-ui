import { useState } from 'react'
import {
  Alert,
  Button,
  Card,
  Gauge,
  Grid,
  Input,
  KeyValues,
  PageHeader,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [balance, set] = useState(26000),
    [value, edit] = useState('1000')
  const n = Number(value),
    valid = Number.isSafeInteger(n) && n > 0 && n <= 50000 - balance
  return (
    <main>
      <Stack>
        <PageHeader title="储蓄目标" description="模拟数据" />
        <Grid minWidth={245}>
          <Card>
            <Gauge label="设备更新基金" value={balance} max={50000} />
            <KeyValues
              entries={[
                ['已存入', '¥' + balance],
                ['还差', '¥' + (50000 - balance)],
              ]}
            />
          </Card>
          <Card>
            <Stack>
              <h2>计划存入</h2>
              <Input
                type="number"
                label="金额（整元）"
                value={value}
                error={balance < 50000 && !valid ? '请输入不超过剩余目标的正整数' : undefined}
                onChange={(e) => edit(e.target.value)}
              />
              <Button
                disabled={!valid}
                onClick={() => {
                  set(balance + n)
                  edit('')
                }}
              >
                记录存入
              </Button>
              {balance === 50000 && <Alert tone="positive">目标达成</Alert>}
              <Button
                variant="outline"
                onClick={() => {
                  set(26000)
                  edit('1000')
                }}
              >
                还原样本
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Stack>
    </main>
  )
}
