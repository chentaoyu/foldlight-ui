import { useState } from 'react'
import InputExample from './examples/Input'
import {
  Button,
  Checkbox,
  Select,
  Switch,
  Badge,
  Alert,
  Progress,
  RangeField,
  Textarea,
} from '../dist/react.js'
const names = [
  'Button',
  'Select',
  'Input',
  'Textarea',
  'Checkbox',
  'Switch',
  'Badge',
  'Alert',
  'Progress',
]
const variants = ['primary', 'outline', 'quiet', 'danger'] as const
const tones = ['positive', 'neutral', 'danger'] as const
export function usePlayground(id: string) {
  const [variant, setVariant] = useState<(typeof variants)[number]>('primary')
  const [tone, setTone] = useState<(typeof tones)[number]>('positive')
  const [disabled, disable] = useState(false),
    [busy, wait] = useState(false),
    [multiple, multi] = useState(false),
    [invalid, warn] = useState(false),
    [count, set] = useState(3)
  if (!names.includes(id)) return
  const error = invalid ? '请检查填写的内容' : undefined
  const attrs = (disabled ? ' disabled' : '') + (error ? ' error="' + error + '"' : '')
  const controls = (
    <>
      {id === 'Button' && (
        <>
          <Select
            label="样式"
            value={variant}
            onChange={(e) => setVariant(e.target.value as typeof variant)}
          >
            {variants.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </Select>
          <Switch label="加载中" checked={busy} onChange={() => wait(!busy)} />
        </>
      )}
      {['Badge', 'Alert'].includes(id) && (
        <Select label="色调" value={tone} onChange={(e) => setTone(e.target.value as typeof tone)}>
          {tones.map((v) => (
            <option key={v}>{v}</option>
          ))}
        </Select>
      )}
      {id === 'Select' && <Switch label="多选" checked={multiple} onChange={() => multi(!multiple)} />}
      {['Input', 'Textarea', 'Select'].includes(id) && (
        <Switch label="错误提示" checked={invalid} onChange={() => warn(!invalid)} />
      )}
      {['Button', 'Input', 'Textarea', 'Checkbox', 'Switch', 'Select'].includes(id) && (
        <Switch label="禁用" checked={disabled} onChange={() => disable(!disabled)} />
      )}
      {id === 'Progress' && <RangeField min={0} max={8} label="已完成" value={count} onChange={set} />}
    </>
  )
  function source(raw: string) {
    switch (id) {
      case 'Button':
        return raw.replace(
          '<Button onClick',
          '<Button variant="' + variant + '"' + attrs + (busy ? ' busy' : '') + ' onClick',
        )
      case 'Progress':
        return raw.replace('value={3}', 'value={' + count + '}')
      case 'Alert':
      case 'Badge':
        return raw.replace('tone="positive"', 'tone="' + tone + '"')
      case 'Input':
        return raw
          .replace(/function Example\([^)]*\)/, 'function Example()')
          .replace(' {...titleProps}', attrs)
      case 'Select':
        return raw
          .replace(
            /export default function Example[\s\S]*?return \(/,
            'export default function Example() {\n  return (',
          )
          .replace(
            /<Select[\s\S]*?error=\{error\}\s*>/,
            '<Select label="区域"' +
              attrs +
              (multiple ? " multiple defaultValue={['华南']}" : ' defaultValue="华南"') +
              '>',
          )
      default:
        return raw.replace('<' + id + ' label', '<' + id + attrs + ' label')
    }
  }
  const props = { disabled, error }
  function reset() {
    setTone('positive')
    setVariant('primary')
    disable(false)
    warn(false)
    multi(false)
    wait(false)
    set(3)
  }
  const current = () => {
    switch (id) {
      case 'Button':
        return <Counter variant={variant} disabled={disabled} busy={busy} />
      case 'Input':
        return <InputExample {...props} />
      case 'Textarea':
        return <Textarea label="备注" {...props} />
      case 'Checkbox':
        return <Checkbox label="接收月报" disabled={disabled} defaultChecked />
      case 'Switch':
        return <Switch label="接收提醒" disabled={disabled} defaultChecked />
      case 'Progress':
        return <Progress label="本期任务" value={count} max={8} />
      case 'Alert':
        return <Alert tone={tone}>更改已保存</Alert>
      case 'Badge':
        return <Badge tone={tone}>在线</Badge>
      default:
        return null
    }
  }
  return {
    controls,
    source,
    reset,
    current: current(),
    selectProps: id === 'Select' ? { ...props, multiple } : undefined,
  }
}
function Counter(props: { variant: (typeof variants)[number]; busy: boolean; disabled: boolean }) {
  const [value, set] = useState(0)
  return (
    <Button {...props} onClick={() => set(value + 1)}>
      点击 {value} 次
    </Button>
  )
}
