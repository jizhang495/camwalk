import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { archBricks, plane, type Item } from './catharineParts'
import { door, eavesBoard, onEdge, opening, room, sash, type Opening, type Site } from './gwydirParts'
import { coat, dim, face, panel, shaded, sheet, type Coat, type Point } from './homeFinish'
import { crestTiles } from './schoolCourtParts'

// Parts of the buildings on Ross Street that have a model of their own. Points are
// given as u along a front and v into the plot, see rossPlan.ts.
export const P = ([u, v]: Vec2): Vec2 => [u, -v]
export const at = ([u, v]: Vec2, y: number): Point => [u, y, -v]

/** Tom Amey Court and its neighbours: yellow-brown brick, blue-black slate, navy doors. */
export const court = coat('gault:#928167'),
  courtDark = coat('gault:#7a6a52'),
  courtSlate = coat('slate:#4c515b'),
  navy = '#1f2f57',
  white = '#eceeeb',
  black = '#232528'

/** Lower edge of a slope which hangs `out` over the wall at A, below the ridge at R. */
export function hang(a: Point, r: Point, out: number): Point {
  const d = Math.hypot(a[0] - r[0], a[2] - r[2])
  return [0, 1, 2].map((i) => a[i] + ((a[i] - r[i]) * out) / d) as Point
}
/** Slope from the eaves A-B to the ridge D-C, in two flat pieces where the four do not lie in one plane. */
export function slates(k: Kit, s: Site, paint: Coat, eaves: number, a: Point, b: Point, c: Point, d: Point) {
  const u = b.map((v, i) => v - a[i]),
    w = c.map((v, i) => v - a[i]),
    e = d.map((v, i) => v - a[i])
  const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]
  const off = Math.abs(n[0] * e[0] + n[1] * e[1] + n[2] * e[2]) / Math.hypot(n[0], n[1], n[2])
  if (off < 0.004) plane(k, s, paint, eaves, a, b, c, d)
  else {
    plane(k, s, paint, eaves, a, b, c)
    plane(k, s, paint, eaves, a, c, d)
  }
}
/** Flat face that looks down, for the underside of a roof. */
export function soffit(k: Kit, tint: string, ...ring: Point[]) {
  const [a, b, c] = ring
  const up = (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2])
  const r = up > 0 ? ring.slice().reverse() : ring
  for (let i = 2; i < r.length; i++) k.tri(r[0], r[i - 1], r[i], tint)
}

export type Saddle = {
  u: Vec2
  v: Vec2
  eaves: number
  ridge: number
  /** Place of the ridge between front and back. */
  mid?: number
  out?: number
  /** Overhang beyond the two gables. */
  ends?: Vec2
  paint: Coat
  crest?: boolean
  trim?: string
  gutter?: string
}
/** Two slopes over a rectangle, with the ridge along the front. */
export function saddle(
  k: Kit,
  s: Site,
  {
    u: [l, r],
    v: [f, b],
    eaves,
    ridge,
    mid = (f + b) / 2,
    out = 0.22,
    ends = [0.07, 0.07],
    paint,
    crest,
    trim = black,
    gutter = black,
  }: Saddle
) {
  const [L, R] = [l - ends[0], r + ends[1]]
  for (const [e, t] of [
    [f, -1],
    [b, 1],
  ]) {
    const rise = (ridge - eaves) / Math.abs(mid - e),
      low = eaves - rise * out
    plane(
      k,
      s,
      paint,
      eaves,
      at([L, e + t * out], low),
      at([R, e + t * out], low),
      at([R, mid], ridge),
      at([L, mid], ridge)
    )
    const [p, q] = t < 0 ? [l, r] : [r, l]
    eavesBoard(k, P([p, e]), P([q, e]), eaves, {
      trim,
      gutter,
      out,
      drop: rise * out,
      ends: t < 0 ? ends : [ends[1], ends[0]],
    })
  }
  if (crest) crestTiles(k, at([L, mid], ridge), at([R, mid], ridge))
}
/** Dark tile edge along a gable, in the frame of its wall. */
export function vergeLine(k: Kit, line: Vec2[], tint = '#4a4d53', z = 0.05) {
  for (let i = 1; i < line.length; i++) {
    const [a, b] = [line[i - 1], line[i]]
    k.box(
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2 - 0.05,
      z,
      Math.hypot(b[0] - a[0], b[1] - a[1]),
      0.08,
      0.08,
      tint,
      0,
      0,
      Math.atan2(b[1] - a[1], b[0] - a[0])
    )
  }
}

/** White sash under a low brick arch, with a sill of bricks on edge. */
export const brickSash = (
  mid: number,
  w: number,
  low: number,
  top: number,
  { brick = courtDark, rise = 0.07, glass }: { brick?: Coat; rise?: number; glass?: string } = {}
): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low,
  top,
  deep: 0.09,
  arch: rise,
  paint: (k, o) => {
    sash(k, o, { frame: white, lights: 1, glass })
    archBricks(k, o, rise, brick)
    brickSill(k, o, brick)
  },
})
/** Sloping bricks on edge under a window. */
export function brickSill(k: Kit, o: Opening, brick: Coat) {
  const [l, r, y, z] = [o.x - o.w / 2 - 0.06, o.x + o.w / 2 + 0.06, o.low, 0.045]
  panel(k, l, r, y - 0.15, y - 0.02, z, brick)
  face(
    k,
    [
      [l, y - 0.02, z],
      [r, y - 0.02, z],
      [r, y + 0.015, -o.deep],
      [l, y + 0.015, -o.deep],
    ],
    shaded(brick, 1.05),
    [
      [0, l],
      [0, r],
      [0.14, r],
      [0.14, l],
    ]
  )
  face(
    k,
    [
      [l, y - 0.15, 0],
      [r, y - 0.15, 0],
      [r, y - 0.15, z],
      [l, y - 0.15, z],
    ],
    shaded(brick, 0.5),
    [
      [l, 0],
      [r, 0],
      [r, z],
      [l, z],
    ]
  )
  for (const [x, t] of [
    [l, -1],
    [r, 1],
  ])
    k.at(x, 0, t < 0 ? 0 : z, (t * Math.PI) / 2, () =>
      panel(k, 0, z, y - 0.15, y - 0.02, 0, shaded(brick, 0.8))
    )
  const n = Math.round((r - l) / 0.075)
  for (let i = 1; i < n; i++) {
    const x = l + ((r - l) * i) / n
    sheet(k, x - 0.004, x + 0.004, y - 0.15, y - 0.02, z + 0.003, '#8f8064')
  }
}
/** Painted door behind a brick arch. `deep` sets it back into a dark porch. */
export const archedDoor = (
  mid: number,
  w: number,
  top: number,
  paint: string,
  {
    deep = 0.12,
    brick = courtDark,
    over = 0,
    frame = white,
  }: { deep?: number; brick?: Coat; over?: number; frame?: string } = {}
): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  top,
  deep,
  arch: 0.08,
  paint: (k, o) => {
    door(k, o, { paint, frame, over, kind: 'plain', step: '#a59d8f' })
    // Two small lights and a letter plate.
    const z = -o.deep + 0.046,
      y = o.low + 1.5
    for (const t of [-1, 1]) {
      sheet(k, o.x + t * 0.17 - 0.09, o.x + t * 0.17 + 0.09, y, y + 0.32, z, dim(paint, 0.6))
      sheet(k, o.x + t * 0.17 - 0.075, o.x + t * 0.17 + 0.075, y + 0.015, y + 0.305, z + 0.003, room(o.x + t))
    }
    k.box(o.x, o.low + 0.95, z + 0.005, 0.26, 0.05, 0.012, '#c9cbc8')
    archBricks(k, o, 0.08, brick)
  },
})

/** Small sash dormer under a flat lead top. `front` is its place behind the wall, `run` the run of the slope to its top. */
export function dormer(
  k: Kit,
  mid: number,
  {
    front,
    low,
    top,
    run,
    w = 0.95,
    lead = '#8a9096',
  }: { front: number; low: number; top: number; run: number; w?: number; lead?: string }
) {
  k.at(mid, 0, -front, 0, () => {
    const deep = run - front + 0.1
    // Cheeks run into the slates, so the box needs no back.
    k.box(0, (low + top) / 2 - 0.12, -deep / 2 - 0.012, w + 0.16, top - low + 0.24, deep, dim(lead, 0.85))
    k.box(0, top + 0.05, -deep / 2 + 0.06, w + 0.34, 0.09, deep + 0.2, lead)
    sash(k, opening(0, w, low, top, 0), { frame: white, lights: 1 })
    k.box(0, low - 0.045, 0.05, w + 0.1, 0.07, 0.14, white)
  })
}

/** Canted bay with three sashes under a slate hood. */
export function hoodedBay(
  k: Kit,
  s: Site,
  mid: number,
  { half, face: flat, out }: { half: number; face: number; out: number },
  brick: Coat,
  paintSlate: Coat
) {
  const ring: Vec2[] = [
    [mid - half, 0],
    [mid - flat, -out],
    [mid + flat, -out],
    [mid + half, 0],
  ]
  const [sill, head] = [0.72, 2.12]
  for (let i = 1; i < ring.length; i++) {
    const [a, b] = [P(ring[i - 1]), P(ring[i])]
    onEdge(k, a, b, (w) => {
      const foot = s.foot(a, b)
      panel(k, 0, w, foot, sill, 0, brick)
      const inset = i === 2 ? 0.07 : 0.1
      for (const [l, r] of [
        [0, inset],
        [w - inset, w],
      ])
        panel(k, l, r, sill, head, 0, brick)
      sash(k, opening(w / 2, w - 2 * inset, sill, head, 0.05), { frame: white, lights: 1 })
      k.box(w / 2, sill - 0.03, 0.02, w + 0.02, 0.07, 0.12, white)
      k.box(w / 2, head + 0.07, 0.04, w + 0.08, 0.14, 0.16, white)
    })
  }
  // Hood: three slopes against the wall.
  const low = head + 0.12,
    top = low + 0.55,
    m = (t: Vec2, y: number) => at([mid + (t[0] - mid) * 1.09, t[1] * 1.22], y),
    up = (t: Vec2) => at([mid + (t[0] - mid) * 0.72, 0.02], top)
  for (let i = 1; i < ring.length; i++) {
    const [a, b] = [ring[i - 1], ring[i]]
    const upper = i === 2 ? [up(b), up(a)] : i === 1 ? [up(ring[1])] : [up(ring[2])]
    plane(k, s, paintSlate, low, m(a, low), m(b, low), ...upper)
  }
  for (const i of [1, 2]) {
    const [p, q] = [m(ring[i], low), up(ring[i])]
    k.rod(p[0], p[1], p[2], q[0], q[1], q[2], 0.045, '#8a9096', 6)
  }
  k.box(mid, top + 0.02, 0.03, 1.1 * flat * 2, 0.09, 0.07, '#8a9096')
}

/** Brick stack with a plain cap. */
export { stack } from './gwydirParts'
