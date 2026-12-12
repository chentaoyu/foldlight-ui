import { getTokens, type ThemeOptions } from './index.js'

// Canvas gradients use six-digit hex so a renderer can append an alpha channel.
export function blend(a: string, b: string, t: number) {
  return (
    '#' +
    [1, 3, 5]
      .map((i) =>
        Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}
export function sceneColors(options: ThemeOptions & { color?: string } = {}) {
  const v = getTokens(options),
    dark = options.mode === 'dark'
  const { ink, canvas, surface, muted } = v
  const accent = options.color && /^#[0-9a-f]{6}$/i.test(options.color) ? options.color : v.accent
  return {
    accent,
    ink,
    canvas,
    surface,
    muted,
    dark,
    on: v['on-accent'],
    font: v.font,
    mono: v.mono,
    radius: parseFloat(v['control-radius']),
    panel: parseFloat(v.radius),
    field: blend(surface, ink, 0.07),
    soft: blend(surface, accent, 0.13),
    line: blend(surface, ink, 0.18),
    sky: blend(accent, dark ? '#8caaff' : '#426aee', 0.68),
    sun: blend(accent, dark ? '#ffc884' : '#d27125', 0.84),
    mint: blend(accent, '#52e8c0', dark ? 0.35 : 0.65),
    deep: blend(accent, '#0c243b', 0.84),
    haze: blend(canvas, accent, dark ? 0.038 : 0.055),
  }
}
export type SceneColors = ReturnType<typeof sceneColors>
