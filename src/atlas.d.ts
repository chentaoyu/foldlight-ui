import type { SceneColors } from './scene.js'
export { motionArt, motionReferenceFrames } from './illustrations.js'
export function createStudies(palette: SceneColors): typeof studyEngine
type Point = [number, number]
export const particleDemo: {
  paint(
    canvas: HTMLCanvasElement,
    n: number,
    t: number,
    low: boolean,
    point?: Point,
    trail?: Point[],
    palette?: SceneColors,
    amount?: number,
  ): void
  durations: number[]
  sample: number[]
}
type Draw = (seconds: number, mode: 'before' | 'after') => void
export const studyEngine: {
  duration: number
  time(id: string, seconds: number, mode: string): number
  demos: Record<string, (el: HTMLElement) => Draw | { tick: Draw; destroy?: () => void }>
  hints: Record<string, string>
}
