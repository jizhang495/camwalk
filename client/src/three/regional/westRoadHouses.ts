import type { Vec2 } from '../../geo'
import type { Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { fill, light, pierced, quad, rake, type Light, type Line } from './selwynStone'
import { tiles } from './selwynRange'
import { facing } from './westRoadMusic'

// Brickwork, joinery and roofs of the four Victorian houses which Selwyn College
// uses round Ann's Court. The tints were chosen from the photographs named in
// the models. Roofs are drawn as whole runs that pass into one another, which
// gives every valley without a seam.
export const red = 'brick:#cfab9b',
  moulded = 'brick:#8f6f63',
  reveal = 'brick:#b08a7a',
  hung = 'slate:#f3b6a2',
  scale = 'slate:#ffc6b2',
  tile = 'slate:#a08d86',
  bright = 'slate:#e0937a',
  ridgeTile = 'brick:#a5705e',
  cast = 'plaster:#cfc6b2',
  infill = 'plaster:#d8cfba',
  timber = 'matte:#2f2a27',
  white = 'enamel:#efece2',
  black = 'enamel:#20262a',
  lead = 'matte:#50585e',
  iron = 'metal:#252725',
  rail = 'enamel:#1f2322',
  pane = 'glass:#39444c'
const both = [-1, 1]

type Look = 'sash' | 'triple' | 'casement' | 'blank'
/** An opening. `nx` and `ny` are the panes across and up one sash, or the lights and rows of a casement. */
export type Pane = {
  x: number
  w: number
  sill: number
  head: number
  look?: Look
  nx?: number
  ny?: number
  rise?: number
}

/** White sliding sashes with small panes, the upper one in front. */
export function sash(k: Kit, x: number, sill: number, head: number, w: number, nx = 2, ny = 2, z = -0.1) {
  const t = 0.075,
    h = head - sill,
    y = (sill + head) / 2
  for (const s of both) {
    k.box(x + (s * (w - t)) / 2, y, z + 0.045, t, h, 0.09, white)
    k.box(x, y + (s * (h - t)) / 2, z + 0.045, w - 2 * t, t, 0.09, white)
  }
  const inner = w - 2 * t,
    half = (h - 2 * t) / 2
  for (const s of both) {
    const u = y + (s * half) / 2,
      face = z + (s > 0 ? 0.045 : 0.022)
    k.box(x, u, face - 0.012, inner, half, 0.02, pane)
    for (let i = 1; i < nx; i++) k.box(x + (i / nx - 0.5) * inner, u, face, 0.022, half, 0.018, white)
    for (let j = 1; j < ny; j++) k.box(x, u + (j / ny - 0.5) * half, face, inner, 0.022, 0.017, white)
    k.box(x, y + s * (h / 2 - t - 0.02), face, inner, 0.045, 0.024, white)
  }
  k.box(x, y, z + 0.04, inner, 0.055, 0.05, white)
}

/** A white casement of several lights with small panes. */
export function casement(
  k: Kit,
  x: number,
  sill: number,
  head: number,
  w: number,
  lights = 3,
  ny = 3,
  z = -0.08
) {
  const t = 0.07,
    h = head - sill,
    y = (sill + head) / 2
  k.box(x, y, z + 0.01, w - t, h - t, 0.02, pane)
  for (const s of both) {
    k.box(x + (s * (w - t)) / 2, y, z + 0.05, t, h, 0.1, white)
    k.box(x, y + (s * (h - t)) / 2, z + 0.05, w - 2 * t, t, 0.1, white)
  }
  for (let i = 1; i < lights; i++) k.box(x + (i / lights - 0.5) * (w - t), y, z + 0.045, 0.075, h, 0.08, white)
  for (let i = 0; i < lights; i++)
    k.box(x + ((i + 0.5) / lights - 0.5) * (w - t), y, z + 0.028, 0.022, h - t, 0.018, white)
  for (let j = 1; j < ny; j++) k.box(x, y + (j / ny - 0.5) * (h - t), z + 0.027, w - t, 0.022, 0.017, white)
}

function joinery(k: Kit, o: Pane) {
  const { x, w, sill, head, look = 'sash', nx, ny, rise } = o
  if (look === 'sash') sash(k, x, sill, head, w, nx, ny)
  else if (look === 'triple') {
    // Two narrow sashes beside a broad one, under one head.
    const side = w * 0.27
    for (const s of both) sash(k, x + (s * (w - side)) / 2, sill, head, side, 1, ny)
    sash(k, x, sill, head, w - 2 * side, nx, ny)
  } else if (look === 'casement') casement(k, x, sill, head, w, nx, ny)
  if (rise) fill(k, { x, w, sill: head, spring: head, rise }, -0.035, white)
}

/** The rakes of a gable between the ends of a wall, `x` across from its middle. */
export const gable = (w: number, x: number, top: number, tan: number): Vec2[] => [
  [-w / 2, top - tan * (x + w / 2)],
  [x, top],
  [w / 2, top - tan * (w / 2 - x)],
]
/** The same between two given ends, for a gable that meets another in a valley. */
export const between = (x: number, top: number, tan: number, l: number, r: number): Vec2[] => [
  [l, top - tan * (x - l)],
  [x, top],
  [r, top - tan * (r - x)],
]
const heightAt = (top: Line, x: number) => {
  if (typeof top === 'number') return top
  for (let i = 1; i < top.length; i++)
    if (x <= top[i][0] + 1e-6) {
      const [a, p] = top[i - 1],
        [b, q] = top[i]
      return p + ((q - p) * (x - a)) / (b - a)
    }
  return top[top.length - 1][1]
}

/** A moulded brick course which stops at the tiles on both sides of a gable. */
export function course(
  k: Kit,
  w: number,
  y: number,
  top: Line,
  high = 0.12,
  out = 0.05,
  tint = moulded,
  z = 0
) {
  const n = 40
  let from: number | undefined
  const end = (to: number) => {
    if (from !== undefined && to - from > 0.2)
      k.box((from + to) / 2, y, z + out / 2, to - from, high, out, tint)
    from = undefined
  }
  for (let i = 0; i <= n; i++) {
    const x = (i / n - 0.5) * w
    if (heightAt(top, x) >= y + high / 2) from ??= x
    else end(x - w / n)
  }
  end(w / 2)
}

/** The top of a wall carried on a little past both ends. */
const widened = (top: Line, out: number): Line => {
  if (typeof top === 'number') return top
  const n = top.length - 1
  const past = ([x, y]: Vec2, [a, b]: Vec2, d: number): Vec2 => [x + d, y + ((b - y) / (a - x)) * d]
  return [past(top[0], top[1], -out), ...top.slice(1, n), past(top[n], top[n - 1], out)]
}

export type Skin = {
  tint?: string
  /** Another finish above this level, standing proud of the brick. */
  upper?: { from: number; tint: string; out: number }
  strings?: number[]
  plinth?: number
}
/** One wall with real openings and its windows. Everything is measured from the middle of the wall. */
export function wall(
  k: Kit,
  w: number,
  low: number,
  top: Line,
  panes: Pane[] = [],
  skin: Skin = {},
  holes: Light[] = []
) {
  const { tint = red, upper, strings = [], plinth } = skin
  const cut = (o: Pane) => light(o.x, o.w, o.sill, o.head, o.rise ?? 0, 0.1, reveal)
  const shown = (o: Pane) => o.look !== 'blank'
  if (upper) {
    const above = panes.filter((o) => o.sill > upper.from),
      below = panes.filter((o) => o.sill <= upper.from)
    pierced(k, -w / 2, w / 2, low, upper.from + 0.05, tint, [...below.map(cut), ...holes])
    k.at(0, 0, upper.out, 0, () => {
      // The finish stands proud, so it runs past the ends to close the corners.
      const half = w / 2 + upper.out
      pierced(k, -half, half, upper.from, widened(top, upper.out), upper.tint, above.map(cut))
      for (const o of above.filter(shown)) frame(k, o, white)
    })
    k.box(0, upper.from, upper.out / 2 + 0.01, w + 2 * upper.out, 0.07, upper.out + 0.05, upper.tint)
    for (const o of below.filter(shown)) frame(k, o, moulded)
  } else {
    pierced(k, -w / 2, w / 2, low, top, tint, [...panes.map(cut), ...holes])
    for (const o of panes.filter(shown)) frame(k, o, moulded)
  }
  for (const y of strings) {
    course(k, w, y, top, 0.09, 0.05)
    course(k, w, y + 0.1, top, 0.07, 0.085)
  }
  if (plinth) {
    k.box(0, (low + plinth) / 2, 0.02, w + 0.04, plinth - low, 0.05, tint)
    k.box(0, plinth, 0.035, w + 0.07, 0.07, 0.08, moulded)
  }
}
function frame(k: Kit, o: Pane, sill: string) {
  joinery(k, o)
  k.box(o.x, o.sill - 0.035, 0.03, o.w + 0.12, 0.07, 0.15, sill)
}

/** A wall from a to b in the plan of the house, left to right seen from outside. */
export const face = (k: Kit, a: Vec2, b: Vec2, paint: (w: number) => void) => facing(k, a, b, paint)

/** Moulded eaves course with a row of small brick blocks under it. */
export function eavesBand(k: Kit, w: number, y: number, blocks = true) {
  k.box(0, y - 0.21, 0.03, w + 0.06, 0.07, 0.06, moulded)
  k.box(0, y, 0.075, w + 0.15, 0.09, 0.15, moulded)
  k.box(0, y + 0.09, 0.105, w + 0.21, 0.09, 0.21, moulded)
  if (!blocks) return
  const n = Math.max(1, Math.round(w / 0.19))
  for (let i = 0; i < n; i++) k.box(((i + 0.5) / n - 0.5) * w, y - 0.11, 0.035, 0.09, 0.12, 0.07, moulded)
}

/** Three courses of moulded brick under the tiles on both rakes, or one deep board. */
export function verge(k: Kit, line: Vec2[], out = 0, board?: string) {
  const [[l, p], [x, top], [r, q]] = line
  const run = (drop: number, thick: number, deep: number, tint: string) => {
    // The lower courses stop level with the foot of the gable.
    const cut = board ? 0 : drop
    for (const [end, foot] of [
      [l, p],
      [r, q],
    ]) {
      const slope = (top - foot) / (x - end)
      rake(k, end + cut / slope, foot + cut - drop, x, top - drop, thick, out + deep / 2, deep, tint)
    }
  }
  if (board) {
    run(0.13, 0.24, 0.05, board)
    return
  }
  run(0.12, 0.13, 0.2, moulded)
  run(0.25, 0.1, 0.12, red)
  run(0.37, 0.11, 0.07, moulded)
}

export type Run = {
  /** Direction of the ridge, where it lies across, and its two ends. */
  axis: 'u' | 'v'
  at: number
  from: number
  to: number
  ridge: number
  tan: number
  /** Reach of both slopes from the ridge, at the lower and the higher side. */
  low: number
  high: number
  tint?: string
  /** How far the lower side starts along its eave, where another roof covers its beginning. */
  valley?: number
  /** Length of a hip at each end. */
  hip?: [number, number]
  /** Gutters along the lower and the higher side. */
  gutters?: [boolean, boolean]
}
const slope = (r: Run, t: number) => r.ridge - r.tan * Math.abs(t - r.at)
/** A tiled roof over one range, closed from below under its eaves. */
export function roof(k: Kit, r: Run) {
  const {
    axis,
    at,
    from,
    to,
    ridge,
    low,
    high,
    tint = tile,
    valley = 0,
    hip = [0, 0],
    gutters = [true, true],
  } = r
  const p = (s: number, t: number, y: number): Point => (axis === 'u' ? [s, y, t] : [t, y, s])
  const a = at - low,
    b = at + high,
    f = from + hip[0],
    e = to - hip[1]
  const faces: Point[][] = [
    [p(from + valley, a, slope(r, a)), p(to, a, slope(r, a)), p(e, at, ridge), p(f, at, ridge)],
    [p(from, b, slope(r, b)), p(to, b, slope(r, b)), p(e, at, ridge), p(f, at, ridge)],
  ]
  if (hip[0]) faces.push([p(from, a, slope(r, a)), p(from, b, slope(r, b)), p(f, at, ridge)])
  if (hip[1]) faces.push([p(to, a, slope(r, a)), p(to, b, slope(r, b)), p(e, at, ridge)])
  for (const ring of faces) {
    tiles(k, ring, tint)
    under(k, ring)
  }
  k.rod(...p(f - (hip[0] ? 0 : 0.02), at, ridge), ...p(e + (hip[1] ? 0 : 0.02), at, ridge), 0.085, ridgeTile, 6)
  for (const [n, s, m] of [
    [0, from, f],
    [1, to, e],
  ])
    if (hip[n]) for (const t of [a, b]) k.rod(...p(s, t, slope(r, t)), ...p(m, at, ridge), 0.075, ridgeTile, 6)
  ;[a, b].forEach((t, i) => {
    if (!gutters[i]) return
    const y = slope(r, t) - 0.07,
      mid = (from + to) / 2,
      len = to - from
    if (axis === 'u') k.box(mid, y, t, len, 0.12, 0.13, iron)
    else k.box(t, y, mid, 0.13, 0.12, len, iron)
  })
}
/** The dark underside of a slope, ten centimetres below the tiles. */
export function under(k: Kit, ring: Point[], tint = 'matte:#4b3f39') {
  const [a, b, c] = ring
  const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]) > 0
  const line = (up ? [ring[0], ...ring.slice(1).reverse()] : ring).map(([x, y, z]): Point => [x, y - 0.1, z])
  for (let i = 2; i < line.length; i++) k.tri(line[0], line[i - 1], line[i], tint)
}

/** Tall brick stack. Ribs or separate shafts, oversailing courses and clay pots. */
export function stack(
  k: Kit,
  u: number,
  v: number,
  low: number,
  top: number,
  w: number,
  d: number,
  pots: [number, number],
  look: 'ribs' | 'shafts' | 'plain' = 'ribs'
) {
  k.at(u, 0, v, 0, () => {
    if (look === 'shafts') {
      // Square shafts set side by side, every second one forward.
      const n = pots[0],
        s = w / n
      for (let i = 0; i < n; i++) {
        const x = (i + 0.5) * s - w / 2,
          z = (i % 2 ? 0.14 : -0.06) * (d / 0.8)
        k.box(x, (low + top) / 2, z, s * 0.98, top - low, d * 0.8, red)
        for (const [y, by] of [
          [top - 0.55, 0.1],
          [top - 0.25, 0.16],
          [top - 0.12, 0.26],
          [top - 0.01, 0.16],
        ])
          k.box(x, y, z, s + by, 0.12, d * 0.8 + by, moulded)
      }
      k.box(0, low + 0.35, 0, w + 0.14, 1.1, d + 0.2, red)
      k.box(0, low + 0.93, 0, w + 0.2, 0.09, d + 0.26, moulded)
    } else {
      k.box(0, (low + top) / 2, 0, w, top - low, d, red)
      if (look === 'ribs')
        for (const s of both) {
          const n = Math.max(2, Math.round(w / 0.5)),
            m = Math.max(2, Math.round(d / 0.5)),
            h = top - low - 1.6,
            y = (low + top) / 2 + 0.25
          for (let i = 0; i <= n; i++) k.box((i / n - 0.5) * (w - 0.12), y, (s * d) / 2, 0.15, h, 0.12, red)
          for (let i = 0; i <= m; i++) k.box((s * w) / 2, y, (i / m - 0.5) * (d - 0.12), 0.12, h, 0.15, red)
          k.box(0, low + 0.85, (s * d) / 2, w + 0.14, 0.1, 0.16, moulded)
          k.box((s * w) / 2, low + 0.85, 0, 0.16, 0.1, d, moulded)
        }
      else k.box(0, top - 1.05, 0, w + 0.06, 0.08, d + 0.06, moulded)
      for (const [y, by] of [
        [top - 0.6, 0.12],
        [top - 0.3, 0.16],
        [top - 0.17, 0.28],
        [top - 0.04, 0.18],
      ])
        k.box(0, y, 0, w + by, 0.12, d + by, moulded)
    }
    for (let i = 0; i < pots[0]; i++)
      for (let j = 0; j < pots[1]; j++) {
        const z =
          look === 'shafts'
            ? (i % 2 ? 0.14 : -0.06) * (d / 0.8)
            : pots[1] < 2
              ? 0
              : ((j + 0.5) / pots[1] - 0.5) * (d - 0.05)
        k.cyl(
          ((i + 0.5) / pots[0] - 0.5) * (w - (look === 'shafts' ? 0 : 0.05)),
          top + 0.2,
          z,
          0.1,
          0.13,
          0.44,
          '#a86044',
          8
        )
      }
    k.box(0, low + 0.28, 0, w + 0.07, 0.12, d + 0.07, 'matte:#a3a7a7')
  })
}

/** Black studs over pale plaster, inside a gable above `foot`. The line is the edge of the roof. */
export function studs(k: Kit, line: Vec2[], foot: number, out = 0, step = 0.42) {
  const [[l, p], [x, top], [r, q]] = line
  const at = (y: number): Vec2 => [l + ((x - l) * (y - p)) / (top - p), r + ((x - r) * (y - q)) / (top - q)]
  const low = Math.max(foot, p, q),
    [a, b] = at(low)
  if (b - a < 0.3) return
  k.tri([a, low, out + 0.012], [b, low, out + 0.012], [x, top, out + 0.012], infill)
  // The upper corners of the board stay under the tiles.
  const [c, d] = at(low + 0.12)
  k.box((c + d) / 2, low, out + 0.05, d - c, 0.2, 0.09, timber)
  const n = Math.floor((b - a) / 2 / step)
  for (let i = -n; i <= n; i++) {
    const u = x + i * step,
      h = heightAt(line, u) - low - 0.12
    if (h > 0.2) k.box(u, low + h / 2, out + 0.04, 0.14, h, 0.06, timber)
  }
}

export function pipe(k: Kit, x: number, top: number, foot = -0.05, z = 0.1) {
  k.rod(x, foot, z, x, top, z, 0.045, iron, 6)
  k.box(x, top - 0.12, z, 0.2, 0.24, 0.18, iron)
  for (let y = foot + 1.1; y < top - 0.6; y += 2) k.box(x, y, z - 0.03, 0.16, 0.06, 0.13, iron)
}

/** An upright closing face in the plan, from a to b seen from outside, with any top line in metres along it. */
export function cheek(k: Kit, a: Vec2, b: Vec2, low: number, top: Vec2[], tint: string) {
  face(k, a, b, (w) =>
    pierced(
      k,
      -w / 2,
      w / 2,
      low,
      top.map(([x, y]): Vec2 => [x - w / 2, y]),
      tint
    )
  )
}

/** A white dormer with a hipped tile roof or a lead flat, facing +Z. `back` is where its roof meets the slope. */
export function dormer(
  k: Kit,
  w: number,
  foot: number,
  head: number,
  tan: number,
  cover: 'tile' | 'lead',
  lights = 2,
  ny = 3
) {
  // The slope rises away from the face, so a height above the foot gives the depth.
  const back = (y: number) => -(y - foot) / tan
  casement(k, 0, foot + 0.1, head - 0.08, w - 0.1, lights, ny, -0.03)
  k.box(0, (foot + head) / 2, -0.09, w, head - foot, 0.12, white)
  k.box(0, foot + 0.02, 0.03, w + 0.08, 0.07, 0.2, white)
  k.box(0, foot - 0.1, 0.08, w + 0.2, 0.05, 0.34, lead)
  for (const s of both) {
    // Tuck the lead cheek behind the painted front of the dormer.
    const x = s * (w / 2 - 0.01),
      p: Point = [x, foot, -0.03],
      q: Point = [x, head, -0.03],
      r: Point = [x, head, back(head)]
    if (s > 0) k.tri(p, r, q, lead)
    else k.tri(p, q, r, lead)
  }
  k.box(0, head + 0.05, 0.02, w + 0.2, 0.13, 0.26, white)
  const e = w / 2 + 0.16,
    y = head + 0.12,
    front = 0.2
  if (cover === 'lead') {
    const end = back(y)
    k.box(0, y + 0.02, (front + end) / 2, 2 * e, 0.07, front - end, 'matte:#8a959c')
    for (const x of [-e / 3, e / 3])
      k.box(x, y + 0.07, (front + end) / 2, 0.04, 0.04, front - end, 'matte:#7c878e')
    return
  }
  const peak = y + 0.62,
    a: Point = [-e, y, front],
    b: Point = [e, y, front],
    hip: Point = [0, peak, front - 0.75],
    end: Point = [0, peak, back(peak)]
  tiles(k, [a, b, hip], tile)
  tiles(k, [a, hip, end, [-e, y, back(y)]], tile)
  tiles(k, [b, hip, end, [e, y, back(y)]], tile)
  for (const p of [a, b]) k.rod(...p, ...hip, 0.05, ridgeTile, 5)
  k.rod(...hip, ...end, 0.05, ridgeTile, 5)
}

/** A flat or lean-to cover over a bay window, given its corners at the front from left to right. */
export function apron(k: Kit, front: Vec2[], back: Vec2[], y: number, rise: number, tint: string) {
  // Front corners in the plan at the level y, back corners against the wall.
  const f = front.map(([u, v]): Point => [u, y, v]),
    b = back.map(([u, v]): Point => [u, y + rise, v])
  if (tint.startsWith('slate')) {
    if (b.length === 2) {
      tiles(k, [f[0], f[1], b[0]], tint)
      tiles(k, [f[1], f[2], b[1], b[0]], tint)
      tiles(k, [f[2], f[3], b[1]], tint)
      for (const [p, q] of [
        [f[1], b[0]],
        [f[2], b[1]],
      ])
        k.rod(...p, ...q, 0.06, ridgeTile, 6)
    }
  } else {
    const ring = [...f, ...b.slice().reverse()]
    const up =
      (ring[1][2] - ring[0][2]) * (ring[2][0] - ring[0][0]) -
        (ring[1][0] - ring[0][0]) * (ring[2][2] - ring[0][2]) >
      0
    const line = up ? ring : ring.slice().reverse()
    for (let i = 2; i < line.length; i++) k.tri(line[0], line[i - 1], line[i], tint)
  }
}

/** A white bay window: one face of it, on a brick plinth, with a cornice. */
export function bayFace(k: Kit, w: number, low: number, sill: number, head: number, lights: number, ny = 4) {
  pierced(k, -w / 2, w / 2, low, sill, red)
  k.box(0, sill, 0.05, w + 0.1, 0.09, 0.14, white)
  k.box(0, (sill + head) / 2, -0.09, w, head - sill, 0.06, white)
  casement(k, 0, sill + 0.03, head, w, lights, ny, -0.06)
  k.box(0, head + 0.12, 0.02, w + 0.04, 0.26, 0.12, white)
  k.box(0, head + 0.27, 0.07, w + 0.14, 0.08, 0.22, white)
}

/** Iron rails from 0 to w along X. */
export function railing(k: Kit, w: number, low: number, high: number, step = 0.13) {
  for (const y of [low + 0.1, high]) k.box(w / 2, y, 0, w, 0.035, 0.03, rail)
  const n = Math.max(1, Math.round(w / step))
  for (let i = 0; i <= n; i++) k.box((i * w) / n, (low + high) / 2, 0, 0.018, high - low, 0.018, rail)
}

/** Rectangular level sheet in the plan, seen from above. */
export function flat(k: Kit, u0: number, u1: number, v0: number, v1: number, y: number, tint: string) {
  quad(k, [u0, y, v1], [u1, y, v1], [u1, y, v0], [u0, y, v0], tint)
}
/** The same from below, for a ceiling. */
export function ceiling(k: Kit, u0: number, u1: number, v0: number, v1: number, y: number, tint: string) {
  quad(k, [u0, y, v0], [u1, y, v0], [u1, y, v1], [u0, y, v1], tint)
}

/** Two rows of pointed tiles across a tile-hung wall, between its openings. */
export function scallops(k: Kit, w: number, y: number, top: Line, panes: Pane[] = [], z = 0.01) {
  const step = 0.23
  for (const [j, dy] of [0, 0.13].entries()) {
    const n = Math.floor(w / step) - (j ? 1 : 0)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * step
      if (heightAt(top, x) < y + dy + 0.3) continue
      if (
        panes.some((o) => Math.abs(x - o.x) < o.w / 2 + 0.14 && y + dy > o.sill - 0.2 && y + dy < o.head + 0.15)
      )
        continue
      k.box(x, y + dy, z + j * 0.006, 0.16, 0.16, 0.022, scale, 0, 0, Math.PI / 4)
    }
  }
}

type Door = { fan?: number; glazed?: number; leaves?: 1 | 2; frame?: string }
/** A panelled door in a white frame, standing in its opening. `glazed` is the share of glass above. */
export function door(
  k: Kit,
  x: number,
  floor: number,
  w: number,
  head: number,
  tint: string,
  { fan = 0, glazed = 0, leaves = 1, frame: edge = white }: Door = {}
) {
  const top = head - fan,
    h = top - floor,
    z = -0.09
  k.box(x, (floor + head) / 2, z, w, head - floor, 0.03, edge)
  for (const s of both)
    k.box(x + s * (w / 2 - 0.045), (floor + head) / 2, z + 0.06, 0.09, head - floor, 0.12, edge)
  k.box(x, head - 0.04, z + 0.06, w, 0.08, 0.12, edge)
  if (fan) {
    k.box(x, top + 0.03, z + 0.06, w, 0.07, 0.12, edge)
    k.box(x, top + fan / 2, z + 0.025, w - 0.18, fan - 0.1, 0.02, pane)
    for (const t of [-1, 1]) k.box(x + (t * w) / 7, top + fan / 2, z + 0.04, 0.022, fan - 0.1, 0.018, edge)
  }
  const inner = w - 0.18,
    one = inner / leaves
  for (let i = 0; i < leaves; i++) {
    const u = x + (i + 0.5) * one - inner / 2,
      lower = h * (1 - glazed)
    k.box(u, floor + h / 2, z + 0.03, one - 0.012, h - 0.05, 0.04, tint)
    const panel = (y: number, high: number, wide: number, at = u) =>
      k.box(at, y, z + 0.056, wide, high, 0.014, tint)
    if (glazed) {
      const g = h * glazed - 0.24,
        y = floor + lower + g / 2 + 0.04
      k.box(u, y, z + 0.056, one - 0.26, g, 0.012, pane)
      k.box(u, y, z + 0.066, 0.022, g, 0.014, tint)
      const n = Math.max(2, Math.round(g / 0.36))
      for (let j = 1; j < n; j++) k.box(u, y + (j / n - 0.5) * g, z + 0.065, one - 0.26, 0.022, 0.013, tint)
      panel(floor + lower / 2, lower - 0.3, one - 0.3)
    } else
      for (const s of both) {
        panel(floor + h * 0.27, h * 0.36, one * 0.32, u + s * one * 0.22)
        panel(floor + h * 0.7, h * 0.36, one * 0.32, u + s * one * 0.22)
      }
  }
  k.ball(
    x + (leaves > 1 ? 0.07 : inner / 2 - 0.08),
    floor + 1.02,
    z + 0.09,
    0.032,
    0.032,
    0.032,
    'metal:#b9a46a'
  )
  k.box(x, floor - 0.03, 0.1, w + 0.2, 0.09, 0.42, 'stone:#b9b2a4')
}

/**
 * Overhanging tiles along a level eave with a gutter. The eave runs from `from` to
 * `to` along the axis, and the slope falls towards the lower (-1) or higher (1) side.
 */
export function eave(
  k: Kit,
  axis: 'u' | 'v',
  from: number,
  to: number,
  side: number,
  y: number,
  tan: number,
  dir: 1 | -1,
  reach = 0.3
) {
  const p = (s: number, t: number, h: number): Point => (axis === 'u' ? [s, h, t] : [t, h, s]),
    out = side + dir * reach,
    low = y - tan * reach
  const ring = [p(from, side, y), p(to, side, y), p(to, out, low), p(from, out, low)]
  tiles(k, ring, tile)
  under(k, ring)
  const mid = p((from + to) / 2, out, low - 0.07)
  if (axis === 'u') k.box(...mid, to - from, 0.12, 0.13, iron)
  else k.box(...mid, 0.13, 0.12, to - from, iron)
}
