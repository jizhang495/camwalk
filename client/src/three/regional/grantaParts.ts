import type { Vec2 } from '../../geo'
import type { Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { strip } from './barnabasChurch'
import { face, type Coat } from './homeFinish'
import { flat } from './maltingHouse'

// Arched openings with white painted surrounds, sashes and brickwork of The Granta.
export const white = '#f2f0e8',
  trim = '#ebe7d9',
  glass = 'glass:#354153',
  iron = 'enamel:#1f2424',
  sill = 'stone:#6b655a'

/** An opening with an elliptical head of the given rise, or a square one. */
export type Hole = { x: number; w: number; sill: number; head: number; depth: number; rise: number }
export const hole = (x: number, w: number, low: number, head: number, rise = 0, depth = 0.13): Hole => ({
  x,
  w,
  sill: low,
  head,
  depth,
  rise,
})
/** Height of the head at u metres from the middle. */
const crown = ({ w, head, rise }: Hole, u: number, grow = 0) => {
  const half = w / 2 + grow
  return head - rise + (rise + grow) * Math.sqrt(Math.max(0, 1 - (u / half) ** 2))
}
/** Points along the head from left to right, `grow` metres outside it. */
export const arc = (o: Hole, grow = 0, n = 12): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const a = Math.PI * (1 - i / n)
    return [o.x + (o.w / 2 + grow) * Math.cos(a), o.head - o.rise + (o.rise + grow) * Math.sin(a)]
  })

type Shape = {
  low: number
  /** Top of the wall by its place along it, and the places where the line bends. */
  top: number | ((x: number) => number)
  bends?: number[]
  /** Bricks up to a level, then the next ones. */
  bands: [to: number, brick: Coat][]
  holes?: Hole[]
  lining?: string
  /** Shade over the lowest courses. */
  damp?: boolean
}
/** Brick wall in columns, so that gables and arches keep one run of courses. */
export function brickwork(
  k: Kit,
  w: number,
  { low, top, bends = [], bands, holes = [], lining = '#b9ae8f', damp = true }: Shape
) {
  const high = (x: number) => (typeof top === 'number' ? top : top(x)),
    light = (y: number) => (damp ? 0.72 + 0.28 * Math.min(1, (y - low) / 0.7) : 1),
    brick = (y: number) => bands.find(([to]) => y < to)![1]
  const levels = [low + 0.7, ...bands.map(([to]) => to)]
  function piece(l: number, r: number, y: number, tl: number, tr: number) {
    if (Math.max(tl, tr) - y < 1e-4) return
    const cut = levels.find((v) => v > y + 1e-4 && v < Math.min(tl, tr) - 1e-4),
      [a, b] = [cut ?? tl, cut ?? tr],
      ring: Vec2[] = [
        [l, y],
        [r, y],
        [r, b],
        [l, a],
      ]
    face(
      k,
      ring.map(([u, v]): Point => [u, v, 0]),
      brick((y + Math.max(a, b)) / 2),
      ring.map(([u, v]): [number, number] => [u, v]),
      ring.map(([, v]) => light(v))
    )
    if (cut !== undefined) piece(l, r, cut, tl, tr)
  }
  const cuts = [-w / 2, w / 2, ...bends, ...holes.flatMap((o) => [o.x - o.w / 2, o.x + o.w / 2])]
    .sort((a, b) => a - b)
    .filter((x, i, all) => !i || x - all[i - 1] > 1e-4)
  for (let i = 1; i < cuts.length; i++) {
    const [l, r] = [cuts[i - 1], cuts[i]],
      m = (l + r) / 2
    let y = low
    for (const o of holes
      .filter((o) => Math.abs(m - o.x) < o.w / 2)
      .sort((a, b) => a.sill - b.sill)) {
      piece(l, r, y, o.sill, o.sill)
      y = o.head
    }
    piece(l, r, y, high(l), high(r))
  }
  for (const o of holes) {
    const { x, w: wide, sill: a, head, rise, depth } = o,
      [l, r, b] = [x - wide / 2, x + wide / 2, head - rise]
    flat(k, [[l, a, 0], [l, a, -depth], [l, b, -depth], [l, b, 0]], lining, [1, 0, 0]) // prettier-ignore
    flat(k, [[r, a, 0], [r, a, -depth], [r, b, -depth], [r, b, 0]], lining, [-1, 0, 0]) // prettier-ignore
    flat(k, [[l, a, 0], [r, a, 0], [r, a, -depth], [l, a, -depth]], lining, [0, 1, 0]) // prettier-ignore
    if (!rise) {
      flat(k, [[l, b, 0], [r, b, 0], [r, b, -depth], [l, b, -depth]], lining, [0, -1, 0]) // prettier-ignore
      continue
    }
    const line = arc(o),
      coat = brick(head)
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]]
      const ring: Vec2[] = [p, q, [q[0], head], [p[0], head]]
      face(
        k,
        ring.map(([u, v]): Point => [u, v, 0]),
        coat,
        ring.map(([u, v]): [number, number] => [u, v])
      )
      flat(k, [[p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], -depth], [p[0], p[1], -depth]], lining, [x - (p[0] + q[0]) / 2, -0.3, 0]) // prettier-ignore
    }
  }
}

/** White painted head with toothed ends and a small peak. `legs` runs the blocks down to the sill. */
export function surround(k: Kit, o: Hole, { wide = 0.21, peak = 0.1, legs = 0, blocks = true } = {}) {
  const n = 12,
    z = 0.035,
    spring = o.head - o.rise,
    inner = arc(o, 0.005, n),
    outer = arc(o, wide, n).map(([x, y]): Vec2 => [x, y + peak * Math.max(0, 1 - Math.abs(x - o.x) / 0.2)])
  for (let i = 1; i <= n; i++) {
    const [a, b, c, d] = [inner[i - 1], inner[i], outer[i], outer[i - 1]]
    flat(k, [[...a, z], [...b, z], [...c, z], [...d, z]], trim, [0, 0, 1]) // prettier-ignore
    flat(k, [[...d, z], [...c, z], [...c, 0], [...d, 0]], trim, [c[0] - o.x, 1, 0]) // prettier-ignore
  }
  for (const s of [-1, 1]) {
    const block = (y0: number, y1: number, size: number) =>
      k.box(o.x + s * (o.w / 2 + 0.004 + size / 2), (y0 + y1) / 2, z / 2, size, y1 - y0, z, trim)
    if (blocks) block(spring - 0.02, spring + 0.23, wide + 0.12)
    const count = Math.round(legs / 0.22)
    for (let i = 0; i < count; i++) {
      const y = spring - 0.02 - (i * legs) / count
      block(y - legs / count, y, i % 2 ? wide + 0.07 : wide - 0.05)
    }
    if (!blocks && !legs) block(spring - 0.12, spring, wide)
  }
}

type Bars = { cols?: number; rows?: number; lower?: number; fan?: boolean; tint?: string; pane?: string }
/** Sashes under an arched or a square head: upright bars, and `fan` bars from the springing. */
export function arched(
  k: Kit,
  o: Hole,
  { cols = 2, rows = 1, lower, fan = false, tint = white, pane = glass }: Bars = {}
) {
  const { x, w, sill: a, head, rise, depth } = o,
    spring = head - rise,
    z = -depth,
    meet = a + (head - a) * 0.5
  k.box(x, (a + head) / 2, z + 0.012, w - 0.01, head - a, 0.018, pane)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.036), (a + spring) / 2, z + 0.055, 0.072, spring - a, 0.1, tint)
  k.box(x, a + 0.045, z + 0.053, w - 0.144, 0.09, 0.096, tint)
  if (rise) strip(k, arc(o, -0.036), 0.036, z + 0.005, 0.1, tint)
  else k.box(x, head - 0.036, z + 0.053, w - 0.144, 0.072, 0.096, tint)
  k.box(x, meet, z + 0.05, w - 0.144, 0.055, 0.07, tint)
  const inner = w - 0.144
  const bars = (n: number, low: number, up: (u: number) => number) => {
    for (let i = 1; i < n; i++) {
      const u = (i / n - 0.5) * inner,
        t = up(u)
      k.box(x + u, (low + t) / 2, z + 0.036, 0.024, t - low, 0.034, tint)
    }
  }
  bars(lower ?? cols, a + 0.05, () => meet)
  bars(cols, meet, (u) => (fan ? spring : crown(o, u) - 0.05))
  for (let j = 1; j < rows; j++)
    for (const [low, high] of [
      [a + 0.05, meet],
      [meet, spring],
    ])
      k.box(x, low + ((high - low) * j) / rows, z + 0.036, inner, 0.022, 0.032, tint)
  if (fan) {
    k.box(x, spring, z + 0.038, inner, 0.03, 0.034, tint)
    const r = inner / 6
    strip(k, arc({ ...o, w: 2 * r, head: spring + r, rise: r }, 0, 8), 0.012, z + 0.02, 0.034, tint)
    for (const q of [0.3, 0.7]) {
      const [c, s] = [Math.cos(Math.PI * q), Math.sin(Math.PI * q)]
      k.rod(x + r * c, spring + r * s, z + 0.036, x + (inner / 2) * c, spring + rise * 0.93 * s, z + 0.036, 0.013, tint, 4) // prettier-ignore
    }
  }
}
export const ledge = (k: Kit, o: Hole, tint = sill, out = 0.07) =>
  k.box(o.x, o.sill - 0.045, (out - o.depth) / 2, o.w + 0.16, 0.09, out + o.depth, tint)
export const pipe = (k: Kit, x: number, low: number, high: number, z = 0.09) => {
  k.cyl(x, (low + high) / 2, z, 0.048, 0.048, high - low, iron, 8)
  for (let y = low + 0.4; y < high; y += 1.7) k.box(x, y, z - 0.03, 0.15, 0.06, 0.12, iron)
}
/** Half basket of flowers on a wall. */
export function basket(k: Kit, x: number, y: number, z = 0.16, tints = ['#e8c33a', '#d9a72c', '#c94a4a']) {
  k.box(x, y - 0.08, z, 0.46, 0.2, 0.26, '#6d5a44')
  for (let i = 0; i < 9; i++) {
    const u = (((i * 5) % 9) / 8 - 0.5) * 0.5,
      v = y + 0.06 + 0.05 * ((i * 7) % 4)
    k.ball(x + u, v, z + 0.02 * ((i % 3) - 1), 0.12, 0.1, 0.12, i % 2 ? '#6f8c4a' : '#5d7a3e')
    if (i % 2 === 0) k.ball(x + u, v + 0.09, z + 0.08, 0.045, 0.04, 0.045, tints[i % tints.length])
  }
}
