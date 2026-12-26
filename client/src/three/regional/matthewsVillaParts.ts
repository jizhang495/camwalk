import type { Vec2 } from '../../geo'
import { sashWindow } from '../blocks/sashWindow'
import type { Kit } from '../kit'
import { coat, dim, sheet, spandrels, type Coat, type Point } from './defrevilleParts'
import { face } from './homeFinish'
import {
  bars,
  black,
  both,
  brickArch,
  deep,
  french,
  frenchHoles,
  reliefArch,
  sash,
  soldiers,
  triple,
  white,
  type Opening,
} from './matthewsCornerParts'

// Windows, doors, brackets and stacks which only the middle blocks and the end houses
// of St Matthew's Gardens have. X runs along a wall and the face of the wall is z = 0.

const frame = '#f0efea',
  trim = '#e2d5ab'
export const navy = '#1b2a62'

export type Kind = 'sash' | 'slim' | 'triple' | 'twin' | 'pair' | 'french' | 'broad'
export type Window = {
  kind: Kind
  /** Distance of the middle from the start of the wall. */
  at: number
  low: number
  top: number
  w?: number
  /** Floor of a French window. */
  foot?: number
  railed?: boolean
  head?: 'arch' | 'soldiers' | 'label' | 'relief' | 'crown'
  /** No sill, where a course under the window runs along the whole wall. */
  bare?: boolean
}
const usual: Record<Kind, number> = {
  sash: 0.8,
  slim: 0.56,
  triple: 1.85,
  twin: 1.95,
  pair: 1.14,
  french: 2.1,
  broad: 2.7,
}
/** Glazed doors between two sashes: width of the doors and of each sash. */
const middle = 1.16,
  beside = 0.58
export const sizeOf = ({ kind, w }: Window) => w ?? usual[kind]
const riseOf = (o: Window) => (o.head === 'arch' ? Math.min(0.19, sizeOf(o) * 0.095) : 0)

/** Openings to cut for a window whose middle is at X. */
export function holesOf(o: Window, x: number): Opening[] {
  const w = sizeOf(o),
    { low, top, foot = low } = o
  if (o.kind === 'french') return frenchHoles(x, w, low, top, foot)
  if (o.kind === 'pair') return [{ x, w, low: foot, top }]
  if (o.kind === 'broad') {
    const each = (w - middle) / 2
    return [
      { x: x - (middle + each) / 2, w: each, low, top },
      { x, w: middle, low: foot, top },
      { x: x + (middle + each) / 2, w: each, low, top },
    ]
  }
  return [{ x, w, low, top }]
}
/** Frame, glass, sill, railing and head of one window. */
export function fit(k: Kit, o: Window, x: number, wall: Coat) {
  const w = sizeOf(o),
    rise = riseOf(o),
    { low, top, foot = low, head } = o
  const hole: Opening = { x, w, low, top, rise }
  if (rise) spandrels(k, { x, w, sill: low, head: top, rise }, wall, deep)
  if (o.kind === 'french') french(k, hole, foot, !!o.railed)
  else if (o.kind === 'pair') pair(k, x, w, foot, top - rise, !!o.railed)
  else if (o.kind === 'broad') broad(k, hole, foot)
  else if (o.kind === 'triple') triple(k, hole)
  else if (o.kind === 'twin') twin(k, hole)
  else if (o.bare) {
    sashWindow(k, x, (low + top - rise) / 2, -deep, w, top - rise - low, o.kind === 'slim' ? 1 : 2, frame)
    if (rise) sheet(k, x - w / 2, x + w / 2, top - rise - 0.02, top, -deep + 0.034, frame)
  } else sash(k, hole, o.kind === 'slim' ? 1 : 2)
  if (head === 'arch') brickArch(k, hole)
  if (head === 'soldiers') soldiers(k, x, top + 0.006, w + 0.12)
  if (head === 'label' || head === 'relief') label(k, x, top + 0.2, w)
  if (head === 'relief' || head === 'crown') reliefArch(k, x, top + (head === 'crown' ? 0.14 : 0.24), 1.02)
}
/** Raised render over an opening, stepped down at both ends. */
export function label(k: Kit, x: number, y: number, w: number) {
  const half = w / 2 + 0.16
  k.box(x, y, 0.024, 2 * half, 0.065, 0.048, trim)
  k.box(x, y + 0.036, 0.034, 2 * half + 0.03, 0.02, 0.068, dim(trim, 1.06))
  for (const s of both) {
    k.box(x + s * (half - 0.03), y - 0.085, 0.024, 0.06, 0.11, 0.048, trim)
    k.box(x + s * (half + 0.09), y - 0.115, 0.024, 0.2, 0.055, 0.048, trim)
  }
}
/** Two sashes side by side with a broad white post between them. */
function twin(k: Kit, { x, w, low, top, rise = 0 }: Opening) {
  const post = 0.16,
    each = (w - post) / 2,
    h = top - rise - low
  for (const s of both) sashWindow(k, x + (s * (each + post)) / 2, low + h / 2, -deep, each, h, 2, frame)
  k.box(x, low + h / 2, -deep + 0.036, post, h, 0.078, frame)
  if (rise) sheet(k, x - w / 2, x + w / 2, top - rise - 0.02, top, -deep + 0.034, frame)
  k.box(x, low - 0.05, 0.035, w + 0.2, 0.1, 0.19, white)
}
/** Pair of glazed doors behind a railing, with a sash and a broad white post on both sides. */
function broad(k: Kit, { x, w, low, top }: Opening, foot: number) {
  pair(k, x, middle, foot, top, true)
  for (const s of both) {
    const u = x + s * (w / 2 - beside / 2),
      h = top - low
    sashWindow(k, u, low + h / 2, -deep, beside, h, 2, frame)
    const [a, b] = [middle / 2, w / 2 - beside]
    k.box(x + (s * (a + b)) / 2, low + h / 2, -deep + 0.036, b - a, h, 0.078, frame)
    k.box(x + (s * (a + w / 2 + 0.1)) / 2, low - 0.05, 0.035, w / 2 + 0.1 - a, 0.1, 0.19, white)
  }
}
/** Pair of glazed doors behind a railing. */
function pair(k: Kit, x: number, w: number, foot: number, top: number, railed: boolean) {
  const h = top - foot,
    y = foot + h / 2
  for (const s of both) k.box(x + s * (w / 2 - 0.035), y, -deep + 0.04, 0.07, h, 0.08, frame)
  k.box(x, top - 0.035, -deep + 0.04, w, 0.07, 0.08, frame)
  k.box(x, foot + 0.02, -deep + 0.06, w + 0.04, 0.05, 0.16, white)
  const l = (w - 0.14) / 2
  for (const s of both) {
    const u = x + (s * l) / 2
    sheet(k, u - l / 2, u + l / 2, foot + 0.04, top - 0.07, -deep + 0.012, 'glass:#354153')
    for (const t of both) k.box(u + t * (l / 2 - 0.045), y, -deep + 0.03, 0.09, h - 0.1, 0.05, frame)
    k.box(u, foot + 0.15, -deep + 0.03, l, 0.2, 0.05, frame)
    k.box(u, top - 0.12, -deep + 0.03, l, 0.11, 0.05, frame)
  }
  k.box(x + 0.06, foot + 0.98, -deep + 0.065, 0.025, 0.14, 0.03, '#c9c8c2')
  if (railed) bars(k, x, foot, w + 0.16, 1.05)
}
/** Two glazed doors in a deep porch. */
export function entrance(k: Kit, x: number, foot: number, w: number, high: number, tint = navy) {
  const top = foot + high,
    y = foot + high / 2
  for (const s of both) k.box(x + s * (w / 2 + 0.04), y, 0.05, 0.08, high, 0.1, tint)
  k.box(x, top + 0.04, 0.05, w + 0.16, 0.08, 0.1, tint)
  const l = w / 2
  for (const s of both) {
    const u = x + (s * l) / 2
    k.box(u, y, 0.025, l - 0.012, high, 0.05, tint)
    sheet(k, u - l / 2 + 0.11, u + l / 2 - 0.11, foot + 1, top - 0.13, 0.052, dim(tint, 0.6))
    sheet(k, u - l / 2 + 0.13, u + l / 2 - 0.13, foot + 1.02, top - 0.15, 0.054, 'glass:#4b5a66')
    sheet(k, u - l / 2 + 0.12, u + l / 2 - 0.12, foot + 0.2, foot + 0.84, 0.052, dim(tint, 0.8))
    k.box(x + s * 0.09, foot + 1.12, 0.09, 0.03, 0.42, 0.05, 'metal:#c4c2ba')
  }
}
/** Round light with a dark rim. */
export function roundLamp(k: Kit, x: number, y: number, z = 0) {
  k.ball(x, y, z + 0.03, 0.15, 0.15, 0.07, black)
  k.ball(x, y, z + 0.05, 0.115, 0.115, 0.075, '#e9e6d8')
}
export const entryPanel = (k: Kit, x: number, y: number, z = 0) =>
  k.box(x, y, z + 0.02, 0.15, 0.36, 0.04, 'metal:#8e8c86')

/** Black pipe from the gutter to the ground, with its bend under the eaves. */
export function pipe(
  k: Kit,
  x: number,
  top: number,
  foot: number,
  out: number,
  { z = 0.075, tint = black } = {}
) {
  const elbow = top - 0.55
  k.rod(x, top, out, x, elbow, z, 0.038, black, 7)
  k.cyl(x, (elbow + foot) / 2, z, 0.04, 0.04, elbow - foot, tint, 8)
  const n = Math.max(2, Math.round((elbow - foot) / 1.9))
  for (let i = 0; i < n; i++) k.cyl(x, foot + ((elbow - foot) * (i + 0.6)) / n, z, 0.052, 0.052, 0.08, tint, 8)
}
/** Curved bracket under deep eaves: a quarter circle in outline. */
export function bracket(
  k: Kit,
  x: number,
  y: number,
  reach: number,
  high: number,
  thick = 0.075,
  tint = white
) {
  const n = 6
  const line = Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = (Math.PI / 2) * (i / n)
    // From the foot on the wall up to the tip under the eaves.
    return [0.05 + (reach - 0.05) * (1 - Math.cos(t)), y - high + (high - 0.06) * Math.sin(t)]
  })
  const [l, r] = [x - thick / 2, x + thick / 2]
  for (let i = 1; i <= n; i++) {
    const [a, b] = [line[i - 1], line[i]]
    // Two cheeks and the curved underside.
    for (const [u, s] of [
      [l, -1],
      [r, 1],
    ]) {
      const quad: Point[] = [
        [u, a[1], 0],
        [u, a[1], a[0]],
        [u, b[1], b[0]],
        [u, b[1], 0],
      ]
      const order = s > 0 ? quad : quad.reverse()
      k.tri(order[0], order[1], order[2], tint)
      k.tri(order[0], order[2], order[3], tint)
    }
    k.tri([l, a[1], a[0]], [r, a[1], a[0]], [r, b[1], b[0]], tint)
    k.tri([l, a[1], a[0]], [r, b[1], b[0]], [l, b[1], b[0]], tint)
  }
  k.box(x, y - 0.03, reach / 2, thick + 0.03, 0.06, reach, tint)
}
/** Pairs of small square brackets in front of a board under the eaves. */
export function blocksUnder(
  k: Kit,
  from: number,
  to: number,
  y: number,
  reach: number,
  step = 1.15,
  board: Vec2 = [from, to]
) {
  const n = Math.max(1, Math.round((to - from) / step))
  k.box((board[0] + board[1]) / 2, y - 0.08, 0.012, board[1] - board[0], 0.16, 0.024, '#e4dabb')
  for (let i = 0; i < n; i++)
    for (const s of both) {
      const x = from + ((to - from) * (i + 0.5)) / n + s * 0.1
      k.box(x, y - 0.05, reach / 2, 0.075, 0.1, reach, white)
      k.box(x, y - 0.13, 0.075, 0.075, 0.1, 0.15, white)
    }
}

const cream = coat('render:#dccfae')
/** Cream stack with a stepped cap and a row of pots, its long side along X. */
export function stack(k: Kit, u: number, v: number, foot: number, top: number, pots: number, w = 1, d = 0.72) {
  k.at(u, 0, -v, 0, () => {
    const steps: [number, number, number][] = [
      [0, foot, top - 0.36],
      [0.05, top - 0.36, top - 0.29],
      [0.01, top - 0.29, top - 0.2],
      [0.08, top - 0.2, top - 0.14],
      [0.14, top - 0.14, top - 0.05],
      [0.06, top - 0.05, top],
    ]
    for (const [by, a, b] of steps) k.box(0, (a + b) / 2, 0, w + 2 * by, b - a, d + 2 * by, cream.tint)
    // Groove between the flues on both broad sides.
    for (const s of both)
      k.box(0, (foot + top - 0.1) / 2, (s * d) / 2, 0.045, top - foot - 0.7, 0.012, '#a89c7e')
    for (let i = 0; i < pots; i++) {
      const x = (i - (pots - 1) / 2) * Math.min(0.42, (w - 0.2) / pots)
      k.cyl(x, top + 0.18, 0, 0.1, 0.115, 0.38, '#96573f', 10)
      k.cyl(x, top + 0.36, 0, 0.122, 0.122, 0.05, '#a26249', 10)
      k.cyl(x, top + 0.386, 0, 0.08, 0.08, 0.004, '#1d1a19', 10)
    }
  })
}
/** Lead apron round the foot of a stack on a slope which falls to both sides. */
export function flashing(k: Kit, u: number, v: number, y: number, w: number, d: number, along: boolean) {
  k.box(u, y, -v, w + 0.05, along ? 0.34 : 0.3, d + 0.05, '#8b9498')
}

/** Lead hood with a hollow curve in front and at both ends. X0 and X1 are its ends and Y is its lip. */
export function leadHood(k: Kit, x0: number, x1: number, y: number, out: number, high: number) {
  const metal = coat('zinc:#8d979b')
  const line: Vec2[] = [
    [1, 0],
    [0.78, 0.09],
    [0.56, 0.22],
    [0.37, 0.41],
    [0.21, 0.65],
    [0.09, 0.87],
    [0, 1],
  ]
  // Both ends run in to a narrow top against the wall.
  const end = (x1 - x0) / 2 - 0.18
  const at = (s: number, [f, h]: Vec2, front: boolean): Point => [
    s < 0 ? x0 + end * (1 - f) : x1 - end * (1 - f),
    y + 0.1 + h * high,
    front ? 0.02 + out * f : 0,
  ]
  const tone = [0.86, 0.92, 0.98, 1, 0.94, 0.88]
  for (let i = 1; i < line.length; i++) {
    const [p, q] = [line[i - 1], line[i]]
    const paint = { ...metal, gain: metal.gain * tone[i - 1] }
    const quads: Point[][] = [
      [at(-1, p, true), at(1, p, true), at(1, q, true), at(-1, q, true)],
      [at(-1, p, false), at(-1, p, true), at(-1, q, true), at(-1, q, false)],
      [at(1, p, true), at(1, p, false), at(1, q, false), at(1, q, true)],
    ]
    for (const quad of quads)
      face(
        k,
        quad,
        paint,
        quad.map(([u, v, z]): Vec2 => [u + z, v])
      )
  }
  // Lead stepped up the wall behind it.
  const m = (x0 + x1) / 2
  for (const s of both)
    for (let i = 0; i < 7; i++) {
      const h = ((i + 0.5) / 7) * high
      let n = 1
      while (line[n][1] * high < h) n++
      const [p, q] = [line[n - 1], line[n]]
      const f = p[0] + ((q[0] - p[0]) * (h / high - p[1])) / (q[1] - p[1])
      k.box(m + s * (0.18 + end * f), y + 0.12 + h, 0.012, 0.26, high / 7, 0.02, '#747b80')
    }
  const w = x1 - x0,
    x = (x0 + x1) / 2
  k.box(x, y + 0.065, out / 2 + 0.015, w + 0.02, 0.07, out + 0.03, white)
  k.box(x, y, out / 2, w - 0.08, 0.08, out - 0.05, white)
  k.box(x, y + 0.13 + high, 0.012, 0.5, 0.12, 0.024, '#747b80')
}
/** Closed shed for bins or meters: brick ends, louvres in front and a ribbed roof. */
export function louvredShed(k: Kit, w: number, d: number) {
  const h = 1.08,
    ridge = 1.5
  k.box(0, h / 2 - 0.1, 0, w, h + 0.2, d, coat('painted:#c6ab84').tint)
  for (const s of both) {
    const [a, b] = [s * 0.06, s * (w / 2 - 0.24)]
    const x = (a + b) / 2,
      l = Math.abs(b - a)
    k.box(x, h / 2 + 0.02, d / 2, l, h - 0.1, 0.03, '#1b1e23')
    for (let i = 0; i < 11; i++) k.box(x, 0.12 + i * 0.087, d / 2 + 0.024, l, 0.06, 0.012, '#353941', 0.6)
  }
  k.box(0, h + 0.05, 0, w + 0.14, 0.12, d + 0.16, '#d9d4c5')
  // Four slopes with pale ribs.
  const [x, z] = [w / 2 + 0.1, d / 2 + 0.1],
    inner = w / 2 - 0.5,
    y = h + 0.11
  const lead = coat('zinc:#77797a')
  const quads: Point[][] = [
    [
      [-x, y, z],
      [x, y, z],
      [inner, ridge, 0],
      [-inner, ridge, 0],
    ],
    [
      [x, y, -z],
      [-x, y, -z],
      [-inner, ridge, 0],
      [inner, ridge, 0],
    ],
    [
      [x, y, z],
      [x, y, -z],
      [inner, ridge, 0],
    ],
    [
      [-x, y, -z],
      [-x, y, z],
      [-inner, ridge, 0],
    ],
  ]
  for (const quad of quads)
    face(
      k,
      quad,
      lead,
      quad.map(([u, v]): Vec2 => [u, v])
    )
  const n = Math.round((2 * x) / 0.3)
  for (let i = 0; i <= n; i++) {
    const u = (i / n - 0.5) * 2 * x,
      t = Math.min(1, (x - Math.abs(u)) / (x - inner))
    if (t < 0.05) continue
    for (const s of both) k.rod(u, y, s * z, u, y + (ridge - y) * t, s * z * (1 - t), 0.022, '#b9b6aa', 5)
  }
  k.rod(-inner, ridge, 0, inner, ridge, 0, 0.05, '#b9b6aa', 6)
  for (const s of both) for (const t of both) k.rod(s * x, y, t * z, s * inner, ridge, 0, 0.035, '#b9b6aa', 6)
}
/** Satellite dish on an arm. */
export function dish(k: Kit, x: number, y: number) {
  k.box(x, y - 0.17, 0.16, 0.04, 0.04, 0.32, '#5c5f61')
  k.ball(x, y, 0.34, 0.36, 0.36, 0.05, '#4b4e51')
  k.rod(x, y - 0.32, 0.3, x, y - 0.3, 0.72, 0.015, '#8c8f90', 5)
}
