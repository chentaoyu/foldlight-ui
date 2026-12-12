import type { ReactNode } from 'react'
import { Theme, Icon, Segmented } from '@foldlight/ui/react'
import type { Glyph } from '@foldlight/ui/icons'
import '@foldlight/ui/style.css'
import './project.css'

export type Options = { dark?: boolean }
export const choices = (labels: string[]) => labels.map((label) => ({ label, value: label }))
export function Frame({
  theme,
  dark,
  glyph,
  name,
  tabs,
  active,
  change,
  children,
}: Options & {
  theme: string
  glyph: Glyph
  name: string
  tabs?: string[]
  active?: string
  change?: (v: string) => void
  children: ReactNode
}) {
  return (
    <Theme theme={theme} mode={dark ? 'dark' : 'light'} className="sample-app">
      <header className="sample-top">
        <strong>
          <i>
            <Icon glyph={glyph} size={19} />
          </i>
          {name}
        </strong>
        {tabs && active && change && (
          <Segmented label="项目导航" options={choices(tabs)} value={active} onChange={change} />
        )}
        <small>模拟数据</small>
      </header>
      <div className="sample-page">{children}</div>
    </Theme>
  )
}
export const money = (v: number) => '¥' + v.toLocaleString('zh-CN', { maximumFractionDigits: 2 })
export const series = (names: string[], values: number[]) =>
  names.map((label, i) => ({ label, value: values[i] }))
