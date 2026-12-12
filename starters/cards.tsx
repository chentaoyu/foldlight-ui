import { useState } from 'react'
import {
  BudgetCard,
  Button,
  ConfirmDialog,
  Grid,
  PageHeader,
  PaymentCard,
  RangeField,
  Stack,
} from '@chentaoyu/foldlight-ui/react'

export default function App() {
  const [frozen, set] = useState(false),
    [open, toggle] = useState(false),
    [limit, edit] = useState(6000)
  return (
    <main>
      <Stack>
        <PageHeader title="企业卡片" description="模拟数据" />
        <Grid minWidth={270}>
          <Stack>
            <PaymentCard issuer="Foldlight · 商务卡" holder="陈可" last4="0428" frozen={frozen} />
            <Button variant="outline" onClick={() => toggle(true)}>
              {frozen ? '恢复使用' : '冻结卡片'}
            </Button>
          </Stack>
          <BudgetCard
            name="本月支出"
            spent={2460}
            limit={limit}
            actions={
              <RangeField
                label="消费限额"
                value={limit}
                min={2500}
                max={10000}
                step={500}
                unit=" 元"
                onChange={edit}
              />
            }
          />
        </Grid>
        <ConfirmDialog
          open={open}
          title="确认卡片状态"
          confirm="确认变更"
          onClose={() => toggle(false)}
          onConfirm={() => {
            set(!frozen)
            toggle(false)
          }}
        >
          尾号 0428 的模拟卡片将{frozen ? '恢复使用' : '暂停使用'}。
        </ConfirmDialog>
      </Stack>
    </main>
  )
}
