import { panel, sheet, stroke, type Point } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import type { Vec2 } from '../../geo'
import { datum, type House } from './jesusLaneEastPlan'
import { houseSash, panelledDoor, pots, shaft } from './jesusLaneHouses'
import { hole, iron, lead, slates, wall, white, type Face, type Hole } from './radegundParts'
import { slope } from './wesleyCourt'

// Stone dressings, bays, roofs and ironwork of 64 to 72 Jesus Lane. Heights are
// metres above the pavement at Nos 64 to 68, like the figures of the plan.
export { datum }
export const buff = 'portland:#ddcdab',
  chalk = '#e6e2d6',
  sillStone = 'portland:#a9a294',
  black = 'enamel:#22211f',
  red = 'enamel:#8d1c22',
  redLine = 'enamel:#4d0f13',
  glazing = 'glass:#39434b',
  tar = 'paintedStock:#2b2a2a'
const both = [-1, 1]

/** Eaves, ridge and depth of the terrace from the street to the back. */
export const roof = { eave: 10.78, ridge: 13.4, at: 4.72 }
const rise = (roof.ridge - roof.eave) / roof.at

/** A flat shape in the plane of the wall, drawn towards the street. */
export function flat(k: Kit, points: Vec2[], z: number, tint: string) {
  const turn = points.reduce((sum, [x, y], i) => {
    const [u, v] = points[(i + 1) % points.length]
    return sum + x * v - u * y
  }, 0)
  const p = (turn < 0 ? points.slice().reverse() : points).map(([x, y]): Point => [x, y, z])
  for (let i = 2; i < p.length; i++) k.tri(p[0], p[i - 1], p[i], tint)
}

/** Double scroll cut into the middle of each lintel. */
function scroll(k: Kit, x: number, y: number, z: number, size: number, tint: string) {
  for (const s of both) {
    const turn: Vec2[] = [
      [0.02, -0.5],
      [0.3, 0.1],
      [0.62, 0.42],
      [1, 0.16],
      [0.86, -0.3],
      [0.52, -0.2],
      [0.6, 0.08],
    ]
    for (let i = 1; i < turn.length; i++) {
      const [[a, b], [c, d]] = [turn[i - 1], turn[i]]
      stroke(k, x + s * a * size, y + b * size, x + s * c * size, y + d * size, z, 0.017, tint)
    }
  }
}
/** Stone lintel. Its lower edge drops over the jambs and at the middle in two shallow curves. */
export function lintel(k: Kit, o: Hole, tint = buff, { w = o.w + 0.25, high = 0.31, x = o.x, z = 0.022 } = {}) {
  const y = o.head
  k.box(x, y + high / 2, z / 2 - 0.05, w, high, z + 0.1, tint)
  const drop = 0.075,
    n = 5
  for (const s of both)
    for (let i = 0; i < n; i++) {
      const at = (j: number): Vec2 => {
        const t = j / n
        return [o.x + s * t * (o.w / 2), y - drop * (0.55 + 0.45 * t) * Math.abs(2 * t - 1) ** 1.7]
      }
      const [[a, h], [b, H]] = [at(i), at(i + 1)]
      flat(
        k,
        [
          [a, h],
          [b, H],
          [b, y],
          [a, y],
        ],
        z,
        tint
      )
      const [p, q]: Point[] = [
        [a, h, z],
        [b, H, z],
      ]
      const [r, t]: Point[] = [
        [b, H, -0.08],
        [a, h, -0.08],
      ]
      if (s < 0) sheet(k, p, q, r, t, tint, 0.7, 0.5)
      else sheet(k, q, p, t, r, tint, 0.7, 0.5)
    }
  scroll(k, o.x, y + 0.055, z + 0.004, 0.105, tint === buff ? '#7a6340' : '#8f8a7c')
}

/** A hung sash with one pane or two in each half, behind white reveals. */
export const sash = (k: Kit, o: Hole, columns = 1, sill = sillStone) =>
  houseSash(k, o, { columns, rows: 1, trim: white, sill, glass: glazing })

export type BayLook = {
  half: number
  front: number
  out: number
  sill: number
  head: number
  top: number
  /** Foot of the slates, and their top on the wall. */
  eave: number
  peak: number
  stone: string
  base: string
  /** Level at which the paint or brick of the foot ends. */
  plinth: number
  /** Width of the front light. Lights stand in the splays too, unless the bay has one only. */
  light: number
  single?: boolean
  columns?: number
  lintels?: string
  cellar?: { w: number; low: number; high: number }
  /** Top of the black paint at the foot. */
  tar?: number
}
/** Canted bay under a hipped slate cap. X is its middle on the wall. */
export function cantedBay(k: Kit, f: Face, x: number, b: BayLook) {
  const p: Vec2[] = [
    [x - b.half, 0],
    [x - b.front, b.out],
    [x + b.front, b.out],
    [x + b.half, 0],
  ]
  p.slice(1).forEach(([u, v], i) => {
    const [a, c] = p[i],
      w = Math.hypot(u - a, v - c),
      middle = i === 1
    k.at((a + u) / 2, 0, (c + v) / 2, Math.atan2(c - v, u - a), () => {
      const cellar = middle && b.cellar ? [hole(0, b.cellar.w, b.cellar.low, b.cellar.high, 0.12)] : []
      if (b.tar) wall(k, -w / 2, w / 2, f.base, b.tar, tar, [], true)
      wall(k, -w / 2, w / 2, b.tar ?? f.base, b.plinth, b.base, cellar, !b.tar)
      const light = middle || !b.single ? [hole(0, middle ? b.light : w * 0.64, b.sill, b.head, 0.13)] : []
      wall(k, -w / 2, w / 2, b.plinth, b.top, b.stone, light)
      for (const o of light) {
        sash(k, o, middle ? b.columns : 1, b.lintels)
        if (b.lintels) lintel(k, o, b.lintels, { w: Math.min(w, o.w + 0.24), high: b.top - b.head - 0.12 })
        else scroll(k, 0, b.head + 0.13, 0.006, 0.1, '#7a6340')
        // The heads of the lights curve down over the jambs.
        if (!b.lintels)
          for (const s of both)
            flat(
              k,
              [
                [(s * o.w) / 2, b.head],
                [(s * o.w) / 2, b.head - 0.07],
                [s * o.w * 0.4, b.head - 0.02],
                [s * o.w * 0.25, b.head],
              ],
              0.003,
              b.stone
            )
      }
      for (const o of cellar) grating(k, o)
      k.box(0, b.plinth + 0.055, 0.02, w + 0.05, 0.11, 0.1, b.lintels ?? b.stone)
      k.box(0, b.top - 0.05, 0.035, w + 0.05, 0.1, 0.13, b.stone)
      k.box(0, b.eave - 0.05, 0.07, w + 0.1, 0.1, 0.2, black)
    })
  })
  const e = 0.17,
    y = b.eave,
    r = 0.5 * b.front + 0.16
  const q: Point[] = [
    [x - b.half - e, y, 0],
    [x - b.front - e * 0.5, y, b.out + e],
    [x + b.front + e * 0.5, y, b.out + e],
    [x + b.half + e, y, 0],
  ]
  const top: Point[] = [
    [x - r, b.peak, 0],
    [x + r, b.peak, 0],
  ]
  slope(k, slates, q[1], q[2], top[1], top[0])
  slope(k, slates, q[0], q[1], top[0])
  slope(k, slates, q[2], q[3], top[1])
  const roll = (a: Point, c: Point) =>
    k.rod(a[0], a[1], a[2] + 0.01, c[0], c[1], c[2] + 0.01, 0.028, '#8c8d8a', 5)
  roll(q[1], top[0])
  roll(q[2], top[1])
  roll(q[0], top[0])
  roll(top[0], top[1])
  roll(top[1], q[3])
}

/** Basement light behind upright bars. */
export function grating(k: Kit, { x, w, sill, head, depth }: Hole) {
  const y = (sill + head) / 2,
    h = head - sill
  panel(k, x, y, 0.003 - depth, w, h, 'glass:#262c30', 0.9, 0.6)
  for (const s of both) {
    k.box(x + s * (w / 2 - 0.03), y, 0.03 - depth, 0.06, h, 0.06, white)
    k.box(x, y + s * (h / 2 - 0.03), 0.03 - depth, w - 0.1, 0.06, 0.06, white)
  }
  k.box(x, y, 0.028 - depth, 0.05, h, 0.05, white)
  const n = Math.round(w / 0.13)
  for (let i = 0; i <= n; i++) k.box(x + (i / n - 0.5) * w, y - 0.02, 0.05, 0.018, h + 0.12, 0.018, iron)
  for (const v of [sill + 0.02, head + 0.03]) k.box(x, v, 0.05, w + 0.06, 0.03, 0.02, iron)
}

/** Red front door under a plain light, set back in a white frame. */
export function redDoor(k: Kit, o: Hole, leaf = 3.4) {
  const { x, w, sill, head, depth } = o,
    z = -depth
  for (const s of both)
    k.box(x + s * (w / 2 - 0.045), (sill + head) / 2, z + 0.05, 0.09, head - sill, 0.12, white)
  k.box(x, leaf + 0.035, z + 0.05, w - 0.16, 0.08, 0.11, white)
  k.box(x, head - 0.035, z + 0.05, w - 0.16, 0.07, 0.1, white)
  panel(k, x, (leaf + head) / 2, z + 0.02, w - 0.17, head - leaf - 0.1, 'glass:#4b5148', 1, 0.7)
  k.box(x, sill + 0.03, z + 0.08, w, 0.06, 0.22, 'portland:#b0aca0')
  panelledDoor(
    k,
    x,
    sill + 0.06,
    w - 0.18,
    leaf - sill - 0.065,
    z,
    red,
    [
      [0.08, 0.36],
      [0.52, 0.94],
    ],
    redLine
  )
}

/** Back door with a pane over one panel. */
export function backDoor(k: Kit, { x, w, sill, head, depth }: Hole, tint: string) {
  const z = -depth,
    h = head - sill,
    y = (sill + head) / 2
  for (const s of both) k.box(x + s * (w / 2 - 0.035), y, z + 0.04, 0.07, h, 0.1, white)
  k.box(x, head - 0.035, z + 0.04, w - 0.12, 0.07, 0.1, white)
  k.box(x, y - 0.03, z + 0.01, w - 0.13, h - 0.07, 0.05, tint)
  k.box(x, sill + h * 0.7, z + 0.037, w - 0.36, h * 0.36, 0.012, 'glass:#3a444a')
  for (const u of [-0.5, 0.5]) k.box(x + u * (w - 0.36), sill + h * 0.7, z + 0.042, 0.03, h * 0.36, 0.02, tint)
  k.box(x, sill + h * 0.26, z + 0.038, w - 0.36, h * 0.3, 0.008, '#4c4f52')
  k.box(x, sill + h * 0.26, z + 0.044, w - 0.41, h * 0.3 - 0.05, 0.012, tint)
  k.box(x, sill - 0.05, 0.1, w + 0.16, 0.12, 0.3 + depth, 'portland:#a3a196')
}

/** Brick cornice on small blocks below the gutter. */
export function dentils(k: Kit, l: number, r: number, y: number, tint: string) {
  const w = r - l,
    x = (l + r) / 2,
    n = Math.max(1, Math.round(w / 0.225))
  k.box(x, y - 0.36, 0.015, w, 0.075, 0.07, tint)
  for (let i = 0; i < n; i++) k.box(l + ((i + 0.5) * w) / n, y - 0.27, 0.03, 0.11, 0.1, 0.09, tint)
  k.box(x, y - 0.18, 0.045, w, 0.08, 0.13, tint)
}

/** A pair's gable over one slope of the main roof. Each house draws its half of it. */
export type Cross = { half: number; apex: number }
/**
 * One slope of the main roof, seen along the wall below it. X turns the distance from the
 * party line of the pair into a position on that wall.
 */
export function flank(k: Kit, w: number, X: (t: number) => number, cross?: Cross) {
  const over = 0.24,
    { eave, ridge, at } = roof
  const P = (t: number, y: number, d: number): Point => [X(t), y, -d]
  const low = eave - rise * over,
    from = cross?.half ?? 0
  slope(k, slates, P(from, low, -over), P(w, low, -over), P(w, eave, 0), P(from, eave, 0))
  if (!cross) return slope(k, slates, P(0, eave, 0), P(w, eave, 0), P(w, ridge, at), P(0, ridge, at))
  const back = (cross.apex - eave) / rise,
    peak = P(0, cross.apex, back)
  slope(
    k,
    slates,
    P(from, eave, 0),
    P(w, eave, 0),
    P(w, ridge, at),
    ...(back < at - 0.01 ? [P(0, ridge, at)] : []),
    peak
  )
  slope(k, slates, peak, P(0, cross.apex, -0.06), P(from, eave, -0.06), P(from, eave, 0))
}
/** The brick of that gable above the eaves, with one window beside the party line. */
export function gableWall(
  k: Kit,
  X: (t: number) => number,
  { half, apex }: Cross,
  tint: string,
  window: Hole,
  t: number,
  low = 10.74
) {
  const inner = t + window.w / 2 + 0.1,
    edge = (y: number) => (half * (apex - y)) / (apex - roof.eave),
    top = window.head + 0.02
  const [a, b] = [X(0), X(inner)].sort((p, q) => p - q)
  wall(k, a, b, low, top, tint, [window], false, white)
  flat(
    k,
    [
      [X(inner), low],
      [X(half), low],
      [X(edge(top)), top],
      [X(inner), top],
    ],
    0,
    tint
  )
  flat(
    k,
    [
      [X(0), top],
      [X(edge(top)), top],
      [X(0), apex],
    ],
    0,
    tint
  )
}
/** Thin stone coping up one side of a gable. */
export function coping(k: Kit, X: (t: number) => number, { half, apex }: Cross, tint = 'portland:#bdb7a6') {
  const [x, y] = [X(half + 0.05), roof.eave - 0.02],
    [u, v] = [X(0), apex + 0.05]
  k.box(
    (x + u) / 2,
    (y + v) / 2 + 0.03,
    -0.06,
    Math.hypot(u - x, v - y) + 0.04,
    0.09,
    0.32,
    tint,
    0,
    0,
    Math.atan2(v - y, u - x) + (u < x ? Math.PI : 0)
  )
}

/** Lead dormer with a low gable and two white lights. */
export function gabledDormer(k: Kit, x: number, tint = lead) {
  const w = 1.06,
    front = 1.3,
    low = 11.5,
    high = 12.5,
    peak = 12.82
  const reach = (y: number) => -(y - roof.eave) / rise,
    z = -front
  k.box(x, (low + high) / 2 - 0.1, (z + reach(high)) / 2, w, high - low + 0.2, z - reach(high), tint)
  const eave = 0.09
  for (const s of both) {
    const edge: Point[] = [
      [x + s * (w / 2 + eave), high - 0.03, z + 0.09],
      [x + s * (w / 2 + eave), high - 0.03, reach(high) - 0.05],
      [x, peak, reach(peak)],
      [x, peak, z + 0.09],
    ]
    slope(k, '#7c8084', edge[0], edge[1], edge[2], edge[3])
  }
  flat(
    k,
    [
      [x - w / 2 - eave, high - 0.05],
      [x + w / 2 + eave, high - 0.05],
      [x + w / 2 + eave, high - 0.03],
      [x, peak],
      [x - w / 2 - eave, high - 0.03],
    ],
    z + 0.088,
    '#8f9396'
  )
  k.box(x, high - 0.05, z + 0.045, w + 2 * eave, 0.04, 0.086, '#7c8084')
  const y = (low + high) / 2 + 0.04,
    h = high - low - 0.16
  k.box(x, y, z + 0.02, w - 0.04, h, 0.06, white)
  for (const s of both) panel(k, x + s * 0.235, y, z + 0.053, 0.35, h - 0.16, 'glass:#5a6770', 1, 0.85)
  for (const s of both)
    k.box(x + s * (w / 2 + 0.008), (low + high) / 2, z - 0.55, 0.02, high - low, 0.03, '#75797c')
}

/** Broad stack on a party line. Four courses step out below the cap. */
export function broadStack(k: Kit, x: number, tint: string, clay: string, high = 14.72, count = 9) {
  const [front, back] = [3, 5.75],
    d = back - front,
    z = -(front + back) / 2,
    w = 1.1,
    foot = roof.eave + front * rise - 0.3
  shaft(k, x, z, w - 0.08, d - 0.08, foot, high, tint)
  k.box(x, high - 0.98, z, w, 0.1, d, tint)
  for (const [y, e] of [
    [high - 0.42, -0.02],
    [high - 0.34, 0.03],
  ])
    k.box(x, y, z, w + e, 0.08, d + e, tint)
  k.box(x, high + 0.03, z, w - 0.1, 0.07, d - 0.1, '#8d877b')
  const each = (d - 0.42) / (count - 1)
  pots(
    k,
    Array.from({ length: count }, (_, i) => [x, z + (i - (count - 1) / 2) * each]),
    high + 0.05,
    clay,
    0.58
  )
}

/** Half of a broad flight, from the landing to the pavement. */
export function broadSteps(
  k: Kit,
  f: Face,
  l: number,
  r: number,
  { landing, deep, reach }: { landing: number; deep: number; reach: number }
) {
  const x = (l + r) / 2,
    foot = f.ground(x, reach),
    n = Math.max(2, Math.round((landing - foot) / 0.21)),
    up = (landing - foot) / n,
    run = (reach - deep) / (n - 1)
  for (let i = 0; i < n; i++) {
    const y = landing - i * up,
      d = deep + i * run,
      rear = i ? d - run : -0.24
    k.box(
      x,
      (y + foot - 0.2) / 2,
      (rear + d) / 2,
      r - l,
      y - foot + 0.2,
      d - rear,
      i % 2 ? 'portland:#94938a' : 'portland:#9d9c92'
    )
    k.box(x, y - 0.017, d - 0.055, r - l, 0.05, 0.15, 'portland:#b4b2a7')
  }
  return (z: number) => landing - Math.max(0, Math.ceil((z - deep) / run - 1e-6)) * up
}
/** Iron rail beside the steps, level at the door and swept down to the pavement. */
export function sweptRail(
  k: Kit,
  x: number,
  under: (z: number) => number,
  top: number,
  foot: number,
  reach: number
) {
  const line: Vec2[] = [
    [0.06, top + 0.86],
    [0.4, top + 0.84],
    [0.62, top + 0.72],
    [reach - 0.12, foot + 0.94],
    [reach + 0.02, foot + 0.86],
  ]
  for (let i = 1; i < line.length; i++)
    k.rod(x, line[i - 1][1], line[i - 1][0], x, line[i][1], line[i][0], 0.02, iron, 6)
  const at = (z: number) => {
    const i = Math.max(
        1,
        line.findIndex(([u]) => u >= z - 1e-6)
      ),
      [[a, y], [b, v]] = [line[i - 1], line[i]]
    return y + ((v - y) * (z - a)) / (b - a)
  }
  for (const z of [0.1, 0.34, 0.58, 0.82, 1.06, reach - 0.1])
    k.box(x, (at(z) + under(z)) / 2, z, 0.022, at(z) - under(z), 0.022, iron)
}

/** Hipped or gabled range over a convex plan. */
export type Plane = { from: Vec2; to: Vec2; eave: number; pitch: number }
export const heightOn = ({ from: [a, b], to: [c, d], eave, pitch }: Plane, [s, v]: Vec2) => {
  const w = Math.hypot(c - a, d - b)
  return eave + (pitch * ((s - a) * (d - b) - (v - b) * (c - a))) / w
}
/** Cut a convex plan to the part where a linear function is not positive. */
function cut(points: Vec2[], f: (p: Vec2) => number): Vec2[] {
  return points.flatMap((p, i) => {
    const q = points[(i + 1) % points.length],
      [a, b] = [f(p), f(q)]
    const out: Vec2[] = a <= 0 ? [p] : []
    if (a < 0 !== b < 0 && a !== b) {
      const t = a / (a - b)
      if (t > 1e-6 && t < 1 - 1e-6) out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])])
    }
    return out
  })
}
/** Slates over a convex plan under several planes. Place turns plan distances into the local frame. */
export function lids(k: Kit, plan: Vec2[], planes: Plane[], place: (p: Vec2) => Vec2) {
  for (const own of planes) {
    let part = plan
    for (const other of planes)
      if (other !== own) part = cut(part, (p) => heightOn(own, p) - heightOn(other, p))
    if (part.length < 3) continue
    const [a, b] = [place(own.from), place(own.to)],
      w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [dx, dz] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
    const points = part.map((p): Point => {
      const [x, z] = place(p)
      return [x, heightOn(own, p), z]
    })
    const uv = ([x, y, z]: Point): [number, number] => {
      const s = (x - a[0]) * dx + (z - a[1]) * dz
      const rest = Math.hypot(x - a[0] - s * dx, z - a[1] - s * dz) * Math.sign(y - own.eave || 1)
      return [s, rest * Math.hypot(1, own.pitch)]
    }
    for (let i = 2; i < points.length; i++) {
      let [p, q] = [points[i - 1], points[i]]
      const o = points[0]
      if ((p[2] - o[2]) * (q[0] - o[0]) - (p[0] - o[0]) * (q[2] - o[2]) < 0) [p, q] = [q, p]
      k.tri(o, p, q, slates, [uv(o), uv(p), uv(q)])
    }
  }
}
export type { House }
