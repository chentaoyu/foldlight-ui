'use client'
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { EntitySphere, type SphereProps } from './entity-sphere.js'
import { StreamFlow, type Flow } from './stream.js'
import { Transition, type TransitionProps } from './transition.js'
import type { MotionOptions, mountMotion } from './motion.js'

export type MotionProps = Omit<MotionOptions, 'amount' | 'density'> & {
  /** Particle amount, as a percentage of the standard field. */
  density?: number
  trigger?: 'auto' | 'hover' | 'click' | 'manual'
  className?: string
  style?: CSSProperties
  label?: string
  children?: ReactNode
  value?: number
  format?: (value: number) => string
  /** Opacity of a decorative layer behind content. */
  opacity?: number
  graph?: SphereProps['graph']
  selectedId?: string
  onEntity?: SphereProps['onSelect']
  flow?: Flow
  open?: boolean
  scene?: TransitionProps['scene']
  onExited?: TransitionProps['onExited']
}
type Player = Pick<ReturnType<typeof mountMotion>, 'play' | 'seek' | 'destroy'>
type Host = { current: HTMLDivElement | null }
const first = (reverse: boolean) => (reverse ? 1 : 0)
function usePlayback(ref: Host, id: string, props: MotionProps) {
  const {
    running,
    trigger = 'auto',
    loop,
    duration,
    density,
    direction,
    mode,
    theme,
    speed,
    low,
    color,
    before,
    progress,
  } = props
  const latest = useRef(props)
  const player = useRef<Player | null>(null)
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    latest.current = props
  })
  useEffect(() => {
    const host = ref.current
    if (!host) return
    let disposed = false
    const scope = host.closest<HTMLElement>('[data-theme]')
    const reverse = direction === 'reverse'
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const light =
      low ??
      (navigator.hardwareConcurrency <= 4 ||
        ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4)
    const cleanup = () => {
      player.current?.destroy()
      player.current = null
    }
    const connect = ({ mountMotion: mount }: typeof import('./motion.js')) => {
      if (disposed) return
      const build = () => {
        cleanup()
        const current = latest.current
        player.current = mount(host, id, {
          theme: theme ?? scope?.dataset.theme,
          mode: mode ?? (scope?.dataset.mode === 'dark' ? 'dark' : 'light'),
          duration,
          amount: density,
          direction,
          speed,
          low: light,
          color,
          before,
          loop: loop ?? trigger !== 'click',
          running: current.running ?? (trigger === 'auto' && !reduce.matches),
          progress:
            current.progress ??
            ((loop === false || trigger === 'click') && !reduce.matches
              ? first(reverse)
              : undefined),
          onProgress: (t) => latest.current.onProgress?.(t),
          onFinish: () => latest.current.onFinish?.(),
        })
      }
      build()
      if (scope && (!theme || !mode)) {
        observer = new MutationObserver(build)
        observer.observe(scope, { attributes: true, attributeFilter: ['data-theme', 'data-mode'] })
      }
    }
    let observer: MutationObserver | undefined
    setFailed(false)
    // Keep the canvas and interactive studies out of the initial application chunk.
    import('./motion.js').then(connect).catch((e) => {
      if (!disposed) {
        setFailed(true)
        console.error('Foldlight motion ' + id, e)
      }
    })
    const sync = () =>
      player.current?.play(latest.current.running ?? (trigger === 'auto' && !reduce.matches))
    reduce.addEventListener('change', sync)
    return () => {
      disposed = true
      observer?.disconnect()
      reduce.removeEventListener('change', sync)
      cleanup()
    }
  }, [id, ref, trigger, loop, duration, density, direction, mode, theme, speed, low, color, before])
  useEffect(() => {
    player.current?.play(
      running ?? (trigger === 'auto' && !matchMedia('(prefers-reduced-motion: reduce)').matches),
    )
  }, [running, trigger])
  useEffect(() => {
    if (progress != null && running !== true) player.current?.seek(progress)
  }, [running, progress])
  return { player, failed }
}

function Scene({ id, name, options }: { id: string; name: string; options: MotionProps }) {
  const host = useRef<HTMLDivElement | null>(null)
  const { player, failed } = usePlayback(host, id, options)
  const { children, style, className, label, trigger, direction, opacity } = options
  const layer = children != null
  const hover = trigger === 'hover',
    click = trigger === 'click'
  const start = () => {
    if (click) player.current?.seek(first(direction === 'reverse'))
    player.current?.play(true)
  }
  const stop = () => player.current?.play(false)
  const ratio = id.startsWith('C') ? '8/5' : /^[PA]/.test(id) ? '15/8' : '5/3'
  const control = !layer && (hover || click)
  return (
    <div
      data-fl-motion={id}
      className={className}
      style={{
        ...(layer ? { position: 'relative', isolation: 'isolate' } : { aspectRatio: ratio }),
        ...style,
      }}
      aria-label={label ?? (control ? name : undefined)}
      role={control ? 'button' : label ? 'group' : undefined}
      tabIndex={control ? 0 : undefined}
      onPointerEnter={hover ? start : undefined}
      onPointerLeave={hover ? stop : undefined}
      onFocus={hover ? start : undefined}
      onBlur={hover ? stop : undefined}
      onClick={click ? start : undefined}
      onKeyDown={
        control
          ? (e) => {
              if (e.target === e.currentTarget && ['Enter', ' '].includes(e.key)) {
                e.preventDefault()
                start()
              }
            }
          : undefined
      }
    >
      <div
        aria-hidden={layer || undefined}
        ref={(node) => {
          if (node) node.inert = layer
          host.current = node
        }}
        style={
          layer
            ? {
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                borderRadius: 'inherit',
                zIndex: -1,
                pointerEvents: 'none',
                opacity: opacity ?? 0.32,
                display: 'grid',
                alignContent: 'center',
              }
            : { width: '100%' }
        }
      />
      {failed && !layer && <span role="status">动效加载失败 · {name}</span>}
      {children}
    </div>
  )
}

const entrances: Record<string, Keyframe[]> = {
  A25: [
    { opacity: 0, transform: 'translateY(12px)' },
    { opacity: 1, transform: 'none' },
  ],
  A13: [{ opacity: 0 }, { opacity: 1 }],
  A14: [
    { opacity: 0, transform: 'translateX(24px)' },
    { opacity: 1, transform: 'none' },
  ],
  A15: [{ clipPath: 'circle(0% at 50% 50%)' }, { clipPath: 'circle(75% at 50% 50%)' }],
  A11: [
    { opacity: 0, transform: 'scale(.94)' },
    { opacity: 1, transform: 'none' },
  ],
  A12: [{ transform: 'translateY(100%)' }, { transform: 'none' }],
  A20: [
    { opacity: 0, transform: 'translateY(24px)' },
    { opacity: 1, transform: 'none' },
  ],
  A03: [{ transform: 'none' }, { transform: 'scale(.96)' }, { transform: 'none' }],
  A02: [{ filter: 'none' }, { filter: 'brightness(1.12)' }, { filter: 'none' }],
  'C3.6': [{ transform: 'translateX(-110%)' }, { transform: 'translateX(110%)' }],
}
function Content({ id, options: p }: { id: string; options: MotionProps }) {
  const el = useRef<HTMLDivElement>(null),
    line = useRef<HTMLDivElement>(null)
  const {
    duration = 600,
    speed = 1,
    loop = false,
    direction = 'normal',
    running,
    trigger = id === 'A03' ? 'click' : id === 'A02' ? 'hover' : 'auto',
    progress,
  } = p
  const shine = id === 'C3.6'
  const done = useRef(p.onFinish)
  useEffect(() => {
    done.current = p.onFinish
  })
  useEffect(() => {
    const host = el.current!,
      target = line.current ?? host
    if (!target.animate) return
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const a = target.animate(entrances[id], {
      duration: Math.max(1, duration),
      iterations: loop ? Infinity : 1,
      direction,
      easing: 'cubic-bezier(.2,.65,.3,1)',
    })
    a.pause()
    a.playbackRate = Math.max(0, speed)
    a.onfinish = () => done.current?.()
    let visible = false,
      active = running ?? trigger === 'auto'
    const sync = () => {
      if (media.matches && running !== true) {
        a.cancel()
        return
      }
      if (!active || !visible || document.hidden) {
        if (a.playState === 'running') a.pause()
        return
      }
      if (a.playState !== 'finished') a.play()
    }
    const start = () => {
      active = true
      a.currentTime = 0
      sync()
    }
    const stop = () => {
      active = false
      a.cancel()
    }
    if (progress != null && running === false) a.currentTime = progress * duration
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      sync()
    })
    observer.observe(host)
    if (trigger === 'hover') {
      host.addEventListener('pointerenter', start)
      host.addEventListener('pointerleave', stop)
      host.addEventListener('focusin', start)
      host.addEventListener('focusout', stop)
    }
    if (trigger === 'click') host.addEventListener('click', start)
    document.addEventListener('visibilitychange', sync)
    media.addEventListener('change', sync)
    sync()
    return () => {
      observer.disconnect()
      a.cancel()
      document.removeEventListener('visibilitychange', sync)
      media.removeEventListener('change', sync)
      host.removeEventListener('pointerenter', start)
      host.removeEventListener('pointerleave', stop)
      host.removeEventListener('focusin', start)
      host.removeEventListener('focusout', stop)
      host.removeEventListener('click', start)
    }
  }, [id, trigger, duration, direction, speed, running, loop, progress])
  return (
    <div
      ref={el}
      className={p.className}
      data-fl-motion={id}
      aria-label={p.label}
      style={{ ...(shine ? { position: 'relative', overflow: 'hidden' } : {}), ...p.style }}
    >
      {p.children}
      {shine && (
        <div
          aria-hidden="true"
          ref={line}
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            transform: 'translateX(-110%)',
            background:
              'linear-gradient(110deg,transparent 30%,' +
              (p.color ?? '#ffffff') +
              ' 50%,transparent 70%)',
            opacity: p.opacity ?? 0.34,
          }}
        />
      )}
    </div>
  )
}

const rounded = (v: number) => Math.round(v).toLocaleString('en-US')
function Counter({ options: p }: { options: MotionProps }) {
  const ref = useRef<HTMLSpanElement>(null)
  const { value = 0, duration = 750, speed = 1, running, format = rounded } = p
  const previous = useRef(0),
    latest = useRef(p)
  useEffect(() => {
    latest.current = p
  })
  useEffect(() => {
    const node = ref.current!,
      media = matchMedia('(prefers-reduced-motion: reduce)')
    const from = previous.current
    previous.current = value
    let frame = 0,
      start = 0
    const draw = (t: number) => {
      node.textContent = latest.current.format?.(t) ?? rounded(t)
    }
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }
    const tick = (now: number) => {
      if (!start) start = now
      const f = Math.min(1, ((now - start) * speed) / duration)
      draw(from + (value - from) * (1 - (1 - f) ** 3))
      if (f < 1) frame = requestAnimationFrame(tick)
      else {
        stop()
        latest.current.onFinish?.()
      }
    }
    const reset = () => {
      stop()
      draw(value)
    }
    const observer = new IntersectionObserver(([e]) => {
      if (
        !e.isIntersecting ||
        document.hidden ||
        media.matches ||
        running === false ||
        duration <= 0 ||
        speed <= 0 ||
        from === value
      ) {
        reset()
        return
      }
      if (!start) {
        draw(from)
        frame = requestAnimationFrame(tick)
      }
    })
    observer.observe(node)
    media.addEventListener('change', reset)
    document.addEventListener('visibilitychange', reset)
    return () => {
      stop()
      observer.disconnect()
      media.removeEventListener('change', reset)
      document.removeEventListener('visibilitychange', reset)
    }
  }, [value, duration, speed, running])
  return (
    <span
      data-fl-motion="C2.4"
      ref={ref}
      style={p.style}
      className={p.className}
      aria-label={p.label ?? format(value)}
    >
      {format(value)}
    </span>
  )
}

/** Stable named components. Art scenes are lazy, content transitions never load the atlas. */
export function defineMotion(id: string, name: string) {
  function Motion(options: MotionProps) {
    if (id === 'sphere' && options.graph)
      return (
        <EntitySphere
          graph={options.graph}
          selectedId={options.selectedId}
          onSelect={options.onEntity}
          running={options.running}
          label={options.label}
        />
      )
    if (id === 'P02' && options.flow)
      return <StreamFlow flow={options.flow} label={options.label} />
    if (
      (id === 'P09' || id === 'P10') &&
      (options.open !== undefined || options.scene !== undefined)
    )
      return (
        <Transition {...options} effect="particles">
          {options.children}
        </Transition>
      )
    if (id === 'C2.4' && options.value != null) return <Counter options={options} />
    if (options.children != null && entrances[id]) return <Content id={id} options={options} />
    return <Scene id={id} name={name} options={options} />
  }
  Motion.displayName = name
  Motion.motionId = id
  return Motion
}
