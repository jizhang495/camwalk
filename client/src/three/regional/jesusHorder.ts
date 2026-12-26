import type { Kit } from '../kit'
import { courtWorn } from './jesusWork'
import { lateStack, lateStone, type FlatLight, type LateLight, type Range } from './jesusRanges'

// The work of P. Morley Horder at Jesus College: brown brick, flush mullioned
// windows without labels, a tall stone foot with a brick band over it, and
// broad plain stacks. Levels come from the view of 14 January 2017, whose
// place and scale follow from three corners and two stacks of the laser survey.
// https://www.geograph.org.uk/photo/5382243
// https://www.geograph.org.uk/photo/4261882 (28 August 2009, the court side)
export const hordBrown = 'stock:#cfc9c0',
  /** Redder mixture of the wing that meets the ranges of 1885. */
  hordMixed = 'stock:#c9ab97',
  /** Reused old bricks of the narrow link. */
  hordOld = 'stock:#c8b7a2',
  hordFoot = 'portland:#cdc2aa',
  /** Weathered stone of the flush windows. */
  hordStone = 'portland:#d8cdb6',
  hordStack = 'stock:#b0ab99'

export const hordRange = (brick = hordBrown, coping = 10.75): Range => ({
  datum: 2.05,
  brick,
  parapet: brick,
  strings: [7.36],
  top: coping - 0.98,
  coping,
  plinth: [0.85, 0.09, hordFoot],
  course: 1.42,
  band: 'stock:#b7a09a',
  tone: lateStone,
})

const floors: [number, number][] = [
  [1.76, 1.42],
  [4.66, 1.42],
  [7.6, 1.45],
]
/** The same windows on the storeys from the first to the last, counted from the ground floor. */
export const flats = (
  xs: number[],
  lights: number,
  from = 0,
  to = 2,
  more: Partial<FlatLight> = {}
): FlatLight[] =>
  floors
    .slice(from, to + 1)
    .flatMap(([sill, h]) =>
      xs.map((x) => ({ x, sill, h, lights, clear: 0.56, jamb: 0.16, tone: hordStone, bonded: false, ...more }))
    )
/** Round-headed single lights of the top floor. */
export const arched = (xs: number[], lights = 1): LateLight[] =>
  xs.map((x) => ({
    x,
    sill: floors[2][0],
    h: 1.5,
    lights,
    w: lights === 1 ? 0.56 : 1.14,
    rise: 0.3,
    hood: 'none',
    panes: [3, 5],
    jamb: 0.2,
  }))
/** Small square light beside a doorway. */
export const eyelets = (xs: number[]): FlatLight[] =>
  xs.map((x) => ({
    x,
    sill: 2.5,
    h: 0.66,
    lights: 1,
    clear: 0.42,
    jamb: 0.1,
    panes: [2, 3],
    tone: courtWorn,
    bonded: false,
  }))
/** Windows of the half basement in the stone foot, in wall space. */
export function basement(k: Kit, xs: [number, number][], base: number) {
  for (const [x, lights] of xs) {
    const w = lights * 0.56,
      low = Math.max(base + 0.12, 0.02),
      h = 0.68 - low
    if (h < 0.3) continue
    k.box(x, low + h / 2, 0.075, w + 0.14, h + 0.1, 0.04, courtWorn)
    k.box(x, low + h / 2, 0.085, w, h, 0.04, 'glass:#2f373c')
    for (let i = 0; i <= lights; i++) k.box(x - w / 2 + i * 0.56, low + h / 2, 0.1, 0.05, h, 0.03, '#ddd8ca')
    for (const t of [0.02, 0.5, 0.98]) k.box(x, low + h * t, 0.1, w, 0.035, 0.028, '#ddd8ca')
  }
}
export function hordStacks(k: Kit, set: [number, number, number, number, number][]) {
  for (const [x, z, size, deep, top] of set)
    lateStack(k, x, z, 9.9, top, { size, deep, tint: hordStack, dark: 'stock:#9d9886' })
}
