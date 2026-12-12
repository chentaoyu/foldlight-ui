export const motion = matchMedia('(prefers-reduced-motion: reduce)')

// A single transient layer per surface. Keep animation nodes out of the control
// tree, so replay never changes a value, steals focus, or restarts a task.
const active = new WeakMap()
export function stopEffect(surface) {
  const layer = active.get(surface)
  if (!layer) return
  active.delete(surface)
  for (const animation of layer.getAnimations({ subtree: true })) animation.cancel()
  layer.remove()
}
export function animate(surface, effect, subject = surface) {
  stopEffect(surface)
  const name = typeof effect === 'function' ? effect() : effect
  if (motion.matches || !['ripple', 'sweep', 'particles'].includes(name) || !surface.isConnected)
    return
  const frame = surface.getBoundingClientRect(),
    bounds = subject.getBoundingClientRect()
  if (!frame.width || !frame.height) return
  const w = frame.width,
    h = frame.height
  const x = bounds.x - frame.x + bounds.width / 2,
    y = bounds.y - frame.y + bounds.height / 2
  const layer = document.createElement('span')
  layer.className = 'aurora-fx'
  layer.dataset.fx = name
  layer.setAttribute('aria-hidden', 'true')
  surface.append(layer)
  active.set(surface, layer)
  const duration = 900
  const timeline = layer.animate([{ opacity: 1 }, { opacity: 1, offset: 0.74 }, { opacity: 0 }], {
    duration,
    fill: 'both',
  })
  timeline.onfinish = () => {
    if (active.get(surface) === layer) stopEffect(surface)
  }
  function draw(cls, style, frames, ms, delay = 0) {
    const el = document.createElement('i')
    el.className = cls
    Object.assign(el.style, style)
    layer.append(el)
    el.animate(frames, {
      duration: ms,
      delay,
      easing: cls === 'fx-beam' ? 'linear' : 'cubic-bezier(.17,.64,.3,1)',
      fill: 'both',
    })
  }
  if (name === 'sweep') {
    const width = Math.min(w, Math.max(bounds.width + 36, 100)),
      height = Math.min(h, Math.max(bounds.height + 14, 48))
    draw(
      'fx-beam',
      {
        left: x - width / 2 + 'px',
        top: y - height / 2 + 'px',
        width: width + 'px',
        height: height + 'px',
      },
      [
        { backgroundPosition: '97% 0', opacity: 0 },
        { opacity: 1, offset: 0.18 },
        { opacity: 1, offset: 0.82 },
        { backgroundPosition: '3% 0', opacity: 0 },
      ],
      830,
    )
  } else if (name === 'ripple') {
    const diameter = Math.max(
      130,
      Math.min(530, Math.max(bounds.width * 1.45, bounds.height * 1.25)),
    )
    for (let i = 0; i < 2; i++)
      draw(
        'fx-wave',
        { left: x + 'px', top: y + 'px', width: diameter + 'px', height: diameter + 'px' },
        [
          { transform: 'translate(-50%,-50%) scale(.05)', opacity: 1 },
          { opacity: 0.9, offset: 0.38 },
          { transform: 'translate(-50%,-50%) scale(1)', opacity: 0 },
        ],
        730,
        i * 155,
      )
  } else {
    const palette = ['#008876', '#16cea1', '#4a7af8', '#7865f0', '#00bcd4']
    for (let i = 0; i < 32; i++) {
      const a = i * 2.39996,
        r = 0.58 + (i % 7) * 0.07
      const dx = Math.cos(a) * r * Math.min(w * 0.47, Math.max(88, bounds.width * 0.66))
      const dy = Math.sin(a) * r * Math.min(h * 0.47, Math.max(64, bounds.height * 0.84))
      draw(
        'fx-mote',
        {
          left: x + 'px',
          top: y + 'px',
          background: palette[i % palette.length],
          borderRadius: i % 3 ? '50%' : '1px',
        },
        [
          { transform: 'scale(.1)', opacity: 0.2 },
          {
            opacity: 1,
            offset: 0.15,
            transform: 'translate(' + dx * 0.34 + 'px,' + dy * 0.34 + 'px) scale(1.1)',
          },
          {
            opacity: 1,
            offset: 0.66,
            transform:
              'translate(' + dx * 0.82 + 'px,' + dy * 0.82 + 'px) rotate(95deg) scale(.94)',
          },
          {
            transform: 'translate(' + dx + 'px,' + dy + 'px) rotate(145deg) scale(.25)',
            opacity: 0,
          },
        ],
        750,
        (i % 5) * 25,
      )
    }
  }
}
export function replay(host, explicit = false) {
  if (explicit && host.dataset.effect !== 'none' && !motion.matches) {
    const rect = host.getBoundingClientRect()
    const top = document.querySelector('.jumps')?.getBoundingClientRect().bottom || 0
    const center = rect.top + rect.height / 2
    if (center < top + 28 || center > innerHeight - 28)
      window.scrollBy({ top: center - (top + innerHeight) / 2, behavior: 'instant' })
  }
  const target =
    host.querySelector(
      '.field,.sample-button,.mini-dialog,.demo-table,.choice-button,.fl-demo > :first-child',
    ) || host
  animate(host, host.dataset.effect, target)
}
