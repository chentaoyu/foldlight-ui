import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Theme, Segmented, RangeField, Switch } from '../dist/react.js'
import { motions } from './motions'
import usage from '../projects/motions.json'

export const projectMotionIds = new Set(
  Object.values(usage).flatMap((paths) => Object.values(paths).flat()),
)
const scenes = [
  ['ocean', '粒子波峰'],
  ['aurora', '极光帷幕'],
  ['C6.3', '字符解码'],
  ['C2.4', '数字滚轮'],
]
export function Lab({ run, dark }: { run: boolean; dark: boolean }) {
  const [id, change] = useState('ocean'),
    [speed, rate] = useState(100),
    [flipped, reverse] = useState(false)
  const { Component, name, pkg } = motions.get(id)!
  return (
    <section className="lab-stage" aria-label="动效试验台">
      <div className="lab-screen">
        <Component
          key={id}
          running={run}
          speed={speed / 100}
          mode="dark"
          theme="cobalt"
          direction={flipped ? 'reverse' : 'normal'}
          color="#47eac5"
        />
      </div>
      <Theme className="lab-deck" theme="11" mode={dark ? 'dark' : 'light'}>
        <small>@foldlight/ui/{pkg}</small>
        <h2>{name}</h2>
        <Segmented
          label="精选动效"
          options={scenes.map(([value, label]) => ({ label, value }))}
          value={id}
          onChange={change}
        />
        <RangeField
          label="播放速度"
          min={25}
          max={200}
          step={25}
          unit="%"
          value={speed}
          onChange={rate}
        />
        <div>
          <Switch label="反向" checked={flipped} onChange={() => reverse(!flipped)} />
          <a href={'#gallery/lab/' + id}>
            查看代码和参数 <ArrowUpRight size={16} />
          </a>
        </div>
      </Theme>
    </section>
  )
}
