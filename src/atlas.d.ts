type Point = [number, number]
export function motionArt(id: string, t: number, point?: Point): string
export const motionReferenceFrames: Record<string, number>
export const particleDemo: {
  paint(
    canvas: HTMLCanvasElement,
    n: number,
    t: number,
    low: boolean,
    point?: Point,
    trail?: Point[],
  ): void
  durations: number[]
  sample: number[]
}
type Draw = (seconds: number, mode: 'before' | 'after') => void
export const studyEngine: {
  patterns: Record<string, { title: string; theme: string }>
  duration: number
  time(id: string, seconds: number, mode: string): number
  demos: Record<string, (el: HTMLElement) => Draw | { tick: Draw; destroy?: () => void }>
  hints: Record<string, string>
}
