import type { Kit } from '../kit'
import {
  lights,
  opening,
  room,
  sash,
  sill,
  slope,
  stack,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, panel, type Point } from '../regional/homeFinish'
import { gauged } from '../regional/tenisonMasonry'

// The college photographs show white two-over-two sashes with shallow
// gauged heads. The red string course meets the lower window sills.
export const yellow = 'gault:#dfc797:#ab987d:0.58',
  slate = 'slate:#5f5f64',
  iron = '#292727',
  frame = '#f6f3e9'
const stock = coat(yellow),
  red = coat('brick:#b36041:#a68b76:.75')
export const courses: Bands = [
  [0.904, stock],
  [0.981, red],
  [11, stock],
]
export const upper: Bands = [...courses.slice(0, 2), [6.655, stock], [6.731, red], [11, stock]]

export function windows(x: number, w = 1.145) {
  return [opening(x, w, 0.977, 2.604, 0.137), opening(x, w, 3.804, 5.424, 0.137)]
}
export function joinery(k: Kit, o: Opening, seed: number, blind = false) {
  if (blind) {
    panel(k, o.x - o.w / 2, o.x + o.w / 2, o.low, o.top, -o.deep, stock)
  } else {
    sash(k, o, { frame, lights: 2, glass: room(seed), blind: seed % 7 === 4 ? 0.34 : undefined })
  }
  if (o.top < 6) gauged(k, o.x, o.top, o.w + 0.074, 0.266, 0.116, '#ae785e')
  sill(k, o, frame, 0.06, 0.07, 0.056)
}

// Chimneys have narrow red caps.
export function stacks(k: Kit, xs: number[], ridge: number, top: number, z = -3.55) {
  for (const x of xs) {
    stack(k, { x, z, wide: 0.765, long: 0.92, low: ridge - 0.52, top: top - 0.2, brick: stock, pots: 0 })
    k.box(x, top - 0.124, z, 0.891, 0.193, 1.047, 'brick:#c47757')
    k.box(x, top - 0.105, z, 0.954, 0.053, 1.109, '#a46448')
    k.box(x, top, z, 0.974, 0.057, 1.129, '#c6ad88')
  }
}

export function roof(
  k: Kit,
  s: Site,
  w: number,
  eaves: number,
  peak: number,
  l: number,
  r: number,
  depth: number
) {
  const point = (x: number, v: number): Point => [
    x,
    eaves + (peak - eaves) * (1 - Math.abs(v - 3.55) / 3.55),
    -v,
  ]
  const pitch = (start: number, end: number, v: number) => {
    slope(k, s, [point(start, 3.55), point(end, 3.55), point(end, v), point(start, v)], coat(slate), eaves)
    k.box((start + end) / 2, point(0, v)[1] - 0.061, -v, end - start, 0.122, 0.151, iron)
  }
  pitch(0, w, -0.129)
  if (l > 0) pitch(0, l, 7.1)
  pitch(l, r, depth)
  if (r < w) pitch(r, w, 7.1)
  k.box(w / 2, peak + 0.044, -3.55, w + 0.084, 0.091, 0.132, '#814833')
}

export function entrance(k: Kit, o: Opening) {
  lights(k, o, { parts: 2, frame, bars: 3, glass: 'glass:#455059' })
  const x = o.x + o.w * 0.34
  k.box(o.x, o.low + 0.07, -o.deep + 0.05, o.w - 0.105, 0.138, 0.08, frame)
  k.box(x, o.low + 1.027, -o.deep + 0.143, 0.026, 0.374, 0.036, 'metal:#999c99')
  for (const y of [0.875, 1.178]) k.box(x, o.low + y, -o.deep + 0.091, 0.025, 0.033, 0.113, 'metal:#999c99')
  k.box(o.x, o.low - 0.061, -o.deep / 2 + 0.036, o.w + 0.083, 0.122, o.deep + 0.106, '#e5dcd0')
  gauged(k, o.x, o.top, o.w + 0.074, 0.266, 0.116, '#ae785e')
}
