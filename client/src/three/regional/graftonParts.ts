import { ShapeUtils, Vector2 } from 'three'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { slope } from './defrevilleParts'
import { shifted } from './graftonPlan'
import { coat, face, flat, sheet, type Coat, type Point } from './homeFinish'
import { paintWall, type Hole } from './homeFronts'
import { arch, cut, ring } from './tenisonMasonry'
import { along } from './wallFrame'

// Repeated parts of the Grafton Centre and its car parks. Walls stand on a line
// that runs from left to right seen from outside, with X along it and +Z out.
export const pink = coat('gault:#b99570'),
  yellow = coat('gault:#cbb076'),
  buff = coat('gault:#c8a878'),
  brown = coat('gault:#9f7a58'),
  tiles = coat('plain:#625b54'),
  render = coat('render:#e9e1cf'),
  metalRoof = flat('#8a9296'),
  felt = flat('#66655f'),
  deck = flat('#8f8c86'),
  concrete = flat('#c4baa4'),
  shade = flat('#26282a')
export const white = '#e8e9e6',
  red = '#7c3331',
  dark = '#2b2e31',
  stone = '#dccfb0',
  timber = '#4b3a30',
  maroon = '#5d302b',
  glass = 'glass:#3b4953'

export type Site = { k: Kit; level: number }
export const site = (k: Kit, b: Feature): Site => ({ k, level: foundationLevel(b) })
/** Foot of a wall, below the ground beside it. */
export const foot = ({ k, level }: Site, a: Vec2, b: Vec2) =>
  k.scope === 'building' ? -0.12 : wallProfile(a, b, level, -0.12).base
/** Level of the paving in front of a wall. */
export function paving({ k, level }: Site, a: Vec2, b: Vec2, s: number, out = 0.35) {
  if (k.scope === 'building') return 0
  const l = Math.hypot(b[0] - a[0], b[1] - a[1])
  const [dx, dz] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  return walkHeight(a[0] + dx * s - dz * out, a[1] + dz * s + dx * out) - level
}

export type Pane = {
  /** Left side, width, sill and head. */
  x: number
  w: number
  low: number
  top: number
  cols?: number
  rows?: number
  frame?: string
  glass?: string
  deep?: number
  sill?: boolean
}
const hole = ({ x, w, low, top, deep = 0.12 }: Pane): Hole => ({
  kind: 'window',
  x: x + w / 2,
  w,
  low,
  top,
  deep,
  lights: 1,
})
/** Glass between bars, w metres from x. */
export function glazing(
  k: Kit,
  { x, w, low, top, cols = 1, rows = 1, frame = white, glass: pane = glass, deep = 0.12 }: Pane,
  bar = 0.06
) {
  sheet(k, x, x + w, low, top, -deep, pane)
  for (let i = 0; i <= cols; i++) {
    const edge = i === 0 ? bar / 2 : i === cols ? -bar / 2 : 0
    k.box(x + (w * i) / cols + edge, (low + top) / 2, -deep + 0.03, bar, top - low, 0.06, frame)
  }
  for (let i = 0; i <= rows; i++) {
    const edge = i === 0 ? bar / 2 : i === rows ? -bar / 2 : 0
    k.box(x + w / 2, low + ((top - low) * i) / rows + edge, -deep + 0.025, w, bar, 0.05, frame)
  }
}
/** Brick wall with windows cut into it. */
export function front(
  s: Site,
  a: Vec2,
  b: Vec2,
  {
    brick,
    top,
    base,
    panes = [],
    coping,
  }: { brick: Coat; top: number | Vec2[]; base?: number; panes?: Pane[]; coping?: string },
  more?: (w: number) => void
) {
  const { k } = s
  along(k, a, b, (w) => {
    const tops: Vec2[] =
      typeof top === 'number'
        ? [
            [0, top],
            [w, top],
          ]
        : top
    paintWall(k, {
      w,
      base: base ?? foot(s, a, b),
      tops,
      holes: panes.map(hole),
      paint: () => brick,
      phase: a[0] + a[1],
    })
    for (const p of panes) {
      glazing(k, p)
      if (p.sill !== false) k.box(p.x + p.w / 2, p.low - 0.04, 0.02, p.w + 0.16, 0.08, 0.16, '#cbbf9f')
    }
    if (coping)
      for (let i = 1; i < tops.length; i++) {
        const [[x, y], [u, v]] = [tops[i - 1], tops[i]]
        k.box(
          (x + u) / 2,
          (y + v) / 2 + 0.04,
          -0.14,
          Math.hypot(u - x, v - y) + 0.04,
          0.1,
          0.4,
          coping,
          0,
          0,
          Math.atan2(v - y, u - x)
        )
      }
    more?.(w)
  })
}
/** Service door flush with the wall: one leaf or two. */
export function door(k: Kit, x: number, w: number, low: number, h = 2.2, tint = maroon) {
  k.box(x, low + h / 2, 0.012, w + 0.14, h + 0.14, 0.07, dark)
  const n = w > 1.3 ? 2 : 1
  for (let i = 0; i < n; i++) {
    const lx = x + ((i + 0.5) / n - 0.5) * w
    k.box(lx, low + h / 2, 0.035, w / n - 0.03, h, 0.07, tint)
    k.box(lx + (n > 1 && !i ? 1 : -1) * (w / n / 2 - 0.12), low + 1.02, 0.09, 0.03, 0.24, 0.04, '#b9b9b4')
  }
}
/** Ventilation doors with level slats. */
export function louvre(k: Kit, x: number, w: number, low: number, h: number, tint = '#7f8c96') {
  k.box(x, low + h / 2, 0.01, w - 0.02, h, 0.07, '#5d6870')
  const n = Math.round(h / 0.19)
  for (let i = 0; i < n; i++)
    k.box(x, low + ((i + 0.5) * h) / n, 0.045, w - 0.12, h / n - 0.05, 0.05, tint, 0.4)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.04), low + h / 2, 0.05, 0.08, h, 0.09, tint)
}

export type Arch = { x: number; w: number; sill: number; head: number; band?: number }
/** Wall with round-headed openings in pale stone. X is the middle of each opening. */
export function arched(
  s: Site,
  a: Vec2,
  b: Vec2,
  brick: Coat,
  top: Vec2[],
  holes: Arch[],
  { base, panes = [], frame = dark }: { base?: number; panes?: Pane[]; frame?: string } = {},
  more?: (w: number) => void
) {
  const { k } = s
  along(k, a, b, (w) => {
    const y = base ?? foot(s, a, b)
    const all = holes.map((h) => ({ ...h, rise: h.w / 2 }))
    cut(
      k,
      [[0, y], [w, y], ...top.slice().reverse()],
      [
        ...all.map((h) => ring(h)),
        ...panes.map((p) => ring({ x: p.x + p.w / 2, w: p.w, sill: p.low, head: p.top })),
      ],
      brick.tint,
      0,
      brick.gain
    )
    for (const h of all) {
      const inside = ring(h)
      // Reveals round the opening, then the glass behind them.
      for (let i = 0; i < inside.length; i++) {
        const [p, q] = [inside[i], inside[(i + 1) % inside.length]]
        k.tri([...p, 0], [...p, -0.22], [...q, -0.22], '#a4967c')
        k.tri([...p, 0], [...q, -0.22], [...q, 0], '#a4967c')
      }
      const fan = ShapeUtils.triangulateShape(
        inside.map((p) => new Vector2(...p)),
        []
      )
      for (const [i, j, l] of fan)
        k.tri([...inside[i], -0.2], [...inside[j], -0.2], [...inside[l], -0.2], glass)
      arch(k, h, h.band ?? 0.24, stone, 0.03)
      const spring = h.head - h.w / 2
      for (const e of [-1, 1])
        k.box(h.x + e * (h.w / 2 + 0.125), (h.sill + spring) / 2, 0.01, 0.24, spring - h.sill, 0.06, stone)
      k.box(h.x, spring, -0.155, h.w - 0.02, 0.07, 0.07, frame)
      if (h.w > 0.7) k.box(h.x, (h.sill + h.head) / 2, -0.165, 0.06, h.head - h.sill, 0.06, frame)
      k.box(h.x, h.sill + 0.05, -0.155, h.w - 0.02, 0.08, 0.08, frame)
    }
    for (const p of panes) {
      glazing(k, p)
      k.box(p.x + p.w / 2, p.low - 0.05, 0.02, p.w + 0.2, 0.1, 0.18, stone)
    }
    more?.(w)
  })
}

export type Cut = [out: number, y: number, paint?: Coat]
/**
 * Draw one cross-section along a line. The section climbs from the foot of the
 * wall, out under the eaves and in up the roof, so that every face looks outdoors.
 */
export function section(k: Kit, path: Vec2[], profile: Cut[], closed = false) {
  const rows = profile.map(([out, y]) => shifted(path, out, closed).map(([x, z]): Point => [x, y, z]))
  const n = closed ? path.length : path.length - 1
  let run = 0
  const lengths = profile.map(([o, y], i) =>
    i ? (run += Math.hypot(o - profile[i - 1][0], y - profile[i - 1][1])) : 0
  )
  let from = 0
  for (let i = 0; i < n; i++) {
    const [a, b] = [path[i], path[(i + 1) % path.length]]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const u = ([x, , z]: Point) => from + ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / l
    for (let j = 1; j < profile.length; j++) {
      const paint = profile[j][2]
      if (!paint) continue
      const quad = [
        rows[j - 1][i],
        rows[j - 1][(i + 1) % path.length],
        rows[j][(i + 1) % path.length],
        rows[j][i],
      ]
      const corners = quad.filter((p, m) => {
        const q = quad[(m + 1) % 4]
        return Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) > 0.01
      })
      if (corners.length < 3) continue
      if (paint === tiles) slope(k, corners, paint)
      else {
        const v = (p: Point) => (p === quad[0] || p === quad[1] ? lengths[j - 1] : lengths[j])
        face(
          k,
          corners,
          paint,
          corners.map((p) => [u(p), v(p)])
        )
      }
    }
    from += l
  }
}
/** Close the end of a section with a gable. */
export function gable(k: Kit, path: Vec2[], profile: Cut[], end: 'first' | 'last', paint: Coat, base: number) {
  const i = end === 'first' ? 0 : path.length - 1
  const at = ([out, y]: Cut): Point => {
    const [x, z] = shifted(path, out)[i]
    return [x, y, z]
  }
  const line = profile.filter((_, j) => j)
  const points = [at([line[0][0], base]), ...line.map(at), at([line.at(-1)![0], base])]
  const flatRing = [base, ...line.map((p) => p[1]), base].map((y, j) => {
    const out = [line[0][0], ...line.map((p) => p[0]), line.at(-1)![0]][j]
    return new Vector2(out, y)
  })
  // Seen from the far end of the line, the outside of the wall lies to the left.
  const flip = ShapeUtils.area(flatRing) > 0 === (end === 'last')
  for (const tri of ShapeUtils.triangulateShape(flatRing, [])) {
    const [a, b, c] = flip ? [tri[0], tri[2], tri[1]] : tri
    face(
      k,
      [points[a], points[b], points[c]],
      paint,
      [a, b, c].map((n) => [flatRing[n].x, flatRing[n].y])
    )
  }
}

/** Level surface seen from above, or from below as a ceiling. */
export function fill(k: Kit, outline: Vec2[], y: number, paint: Coat, below = false, holes: Vec2[][] = []) {
  const all = [outline, ...holes].flat()
  const v = (r: Vec2[]) => r.map((p) => new Vector2(...p))
  for (const tri of ShapeUtils.triangulateShape(v(outline), holes.map(v))) {
    const [a, b, c] = tri.map((i) => all[i])
    const turn = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    const order = turn > 0 === below ? [a, b, c] : [a, c, b]
    face(
      k,
      order.map(([x, z]): Point => [x, y, z]),
      paint,
      order
    )
  }
}
/** Roof or wall panel through any corners in order, seen with the first two at its foot. */
export function sloped(k: Kit, corners: Point[], paint: Coat) {
  slope(k, corners, paint)
}
/** Box of brick or metal on the roof, square to the centre. */
export function block(
  k: Kit,
  x: number,
  z: number,
  w: number,
  d: number,
  low: number,
  top: number,
  side: string,
  cap = '#6d6c67'
) {
  k.at(x, 0, z, 0.058, () => {
    k.box(0, (low + top) / 2, 0, w, top - low, d, side)
    k.box(0, top + 0.03, 0, w + 0.1, 0.08, d + 0.1, cap)
  })
}
/** Handrail of thin pipes. */
export function rail(k: Kit, w: number, y: number, z: number, high = 1, tint = '#8d9396', step = 2.2) {
  const n = Math.max(1, Math.round(w / step))
  for (let i = 0; i <= n; i++) k.box((w * i) / n, y + high / 2, z, 0.045, high, 0.045, tint)
  for (const t of [0.52, 1]) k.box(w / 2, y + high * t, z, w, 0.045, 0.045, tint)
}
/** Upright box with metal ribs, as the grey cladding of 2017. */
export function cladding(
  k: Kit,
  x0: number,
  x1: number,
  low: number,
  top: number,
  z: number,
  tint = '#5b656c'
) {
  sheet(k, x0, x1, low, top, z, 'matte:' + tint)
  const n = Math.round((x1 - x0) / 1.05)
  for (let i = 0; i <= n; i++)
    k.box(x0 + ((x1 - x0) * i) / n, (low + top) / 2, z + 0.02, 0.06, top - low, 0.05, '#4a5359')
}
/** Darker brick courses which band the foot of the eastern buildings. */
export function bands(k: Kit, x0: number, x1: number, low: number, n = 4, step = 0.55) {
  for (let i = 0; i < n; i++)
    k.box((x0 + x1) / 2, low + 0.35 + i * step, 0.004, x1 - x0, 0.15, 0.03, 'stock:#c4a58c')
}
