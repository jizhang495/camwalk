import type { Feature, Vec2 } from '../../geo'
import { foundationLevel, wallProfile } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { walkHeight } from '../walkHeight'
import { ShapeUtils, Vector2 } from 'three'
import { plate, type Pt } from './bodleyMasonry'
import { manorBrick, manorSlate } from './manorPlaceNorth'
import { sheet, wall, type Hole, type Point } from './magdaleneCourt'

// King Street range of Manor Place, by Ivor Smith and Cailey Hutton, built
// from 1976 to 1977. Six mapped blocks make one curved front: canted bays on
// the ground floor below a concrete edge, tall windows in pairs, a slate
// mansard with metal dormers, and a white pipe at every flat. The corner of
// Manor Street is a plain brick tower whose flank steps down to the north.
// https://www.jesus.cam.ac.uk/articles/archive-month-manor-place-development
// https://www.geograph.org.uk/photo/5141952 (2016, front from the west)
// https://www.geograph.org.uk/photo/3821155 (26 October 2013, front from the east)
// https://www.geograph.org.uk/photo/7284261 (2022, corner)
// https://www.geograph.org.uk/photo/5503386 (17 August 2017, flank)
// https://www.geograph.org.uk/photo/709687 (22 February 2008, flank)
// https://www.geograph.org.uk/photo/3957391 (19 February 2014, east gable)
// Heights of the roof come from the public laser survey, the others are scaled
// from the photographs. The sides towards the court are an estimate.
export { manorBrick, manorSlate }
const reveal = 'stock:#cdb692',
  concrete = 'portland:#cfc8b8',
  frame = '#46525a',
  pane = 'glass:#3a464d',
  curtain = 'glass:#a9b3ae',
  white = '#e6e6e0',
  line = '#c6beab',
  zinc = '#c3c7c7',
  cap = '#5d5a53',
  felt = 'matte:#84857f',
  steel = 'metal:#3b4246'

/** One level above the sea for all blocks, so that their bands meet. */
export const streetDatum = 2.9
/** Underside and top of the concrete edge, and the sill of the bays. */
const head = 2.5,
  edge = 2.68,
  sill = 1.42
const eaves = 6.02
/** Planes of the bays: their fronts, and the recesses between them. */
const fore = -0.06,
  deep = -0.6

/** Height of the roof by distance from the front. */
export type Section = Pt[]
export const mansard: Section = [
  [0, eaves],
  [0.1, eaves + 0.03],
  [1.2, 8.2],
  [4.9, 8.2],
  [7.65, 5.35],
  [14, 5.35],
]
export const tower: Section = [
  [0, 8.35],
  [5.8, 8.35],
  [8.05, 5.9],
  [14, 5.9],
]
export const rise = (s: Section, d: number) => {
  for (let i = 1; i < s.length; i++)
    if (d <= s[i][0]) {
      const [a, y] = s[i - 1],
        [b, v] = s[i]
      return y + ((v - y) * Math.max(0, d - a)) / (b - a)
    }
  return s[s.length - 1][1]
}

/** A front in metres from its left end, x to the right and d into the building. */
export type Front = ReturnType<typeof frontOf>
export function frontOf(site: Feature, a: Vec2, b: Vec2) {
  const yaw = yawOf(a, b),
    w = length(a, b),
    c = Math.cos(yaw),
    s = Math.sin(yaw),
    lift = streetDatum - foundationLevel(site)
  return {
    site,
    a,
    b,
    w,
    yaw,
    lift,
    local: ([x, z]: Vec2): Vec2 => [(x - a[0]) * c - (z - a[1]) * s, -((x - a[0]) * s + (z - a[1]) * c)],
    world: (x: number, d: number): Vec2 => [a[0] + x * c - d * s, a[1] - x * s - d * c],
  }
}
export const inFront = (k: Kit, f: Front, paint: () => void) => k.at(f.a[0], f.lift, f.a[1], f.yaw, paint)
export const footOf = (k: Kit, f: Front, a = f.a, b = f.b) =>
  (k.scope === 'building' ? -0.12 : wallProfile(a, b, foundationLevel(f.site), -0.12).base) - f.lift
/** Height of the ground at a map point, from the common level. */
export const groundAt = (k: Kit, f: Front, p: Vec2) =>
  k.scope === 'building' ? -f.lift : walkHeight(...p) - streetDatum

/** The outline cut to a strip between two distances from the front. */
function strip(ring: Vec2[], low: number, high: number) {
  const cut = (points: Vec2[], keep: (d: number) => boolean, at: number) => {
    const out: Vec2[] = []
    points.forEach((p, i) => {
      const q = points[(i + 1) % points.length]
      if (keep(p[1])) out.push(p)
      if (keep(p[1]) !== keep(q[1])) {
        const t = (at - p[1]) / (q[1] - p[1])
        out.push([p[0] + (q[0] - p[0]) * t, at])
      }
    })
    return out
  }
  return cut(
    cut(ring, (d) => d >= low - 1e-6, low),
    (d) => d <= high + 1e-6,
    high
  )
}

/** Close the whole outline with a roof that follows the section. */
export function covering(k: Kit, f: Front, ring: Vec2[], s: Section) {
  const flat = ring.map(f.local)
  inFront(k, f, () => {
    let run = 0
    for (let i = 1; i < s.length; i++) {
      const [a, y] = s[i - 1],
        [b, v] = s[i],
        steep = Math.hypot(b - a, v - y),
        part = strip(flat, i === 1 ? -1 : a, b)
      if (part.length < 3) continue
      const tint = Math.abs(v - y) > 0.5 ? manorSlate : felt
      const at = ([x, d]: Vec2): Point => [x, rise(s, d), -d]
      const uv = ([x, d]: Vec2): Vec2 => [x, run + ((d - a) / (b - a)) * steep]
      for (const t of ShapeUtils.triangulateShape(
        part.map(([x, d]) => new Vector2(x, d)),
        []
      )) {
        const [p, q, r] = t.map((j) => part[j])
        k.tri(at(p), at(q), at(r), tint, [uv(p), uv(q), uv(r)])
      }
      run += steep
    }
  })
}

/** A wall of the outline from a to b, as high as the roof behind it. */
export function flank(
  k: Kit,
  f: Front,
  s: Section,
  a: Vec2,
  b: Vec2,
  holes: Hole[] = [],
  paint?: (w: number, base: number, top: Vec2[]) => void,
  coped = true
) {
  const [, p] = f.local(a),
    [, q] = f.local(b),
    w = length(a, b),
    base = footOf(k, f, a, b)
  const top: Vec2[] = [
    [0, rise(s, Math.max(0, p))],
    ...s
      .map(([d, y]): Vec2 => [((d - p) / (q - p)) * w, y])
      .filter(([x]) => x > 0.02 && x < w - 0.02)
      .sort((m, n) => m[0] - n[0]),
    [w, rise(s, Math.max(0, q))],
  ]
  k.at(a[0], f.lift, a[1], yawOf(a, b), () => {
    wall(k, w, base, top, manorBrick, holes)
    if (coped) coping(k, top)
    paint?.(w, base, top)
  })
}
/** Dark metal edge along the top of a wall. */
export function coping(k: Kit, top: Vec2[], z = -0.1, wide = 0.27) {
  top.slice(1).forEach(([x, y], i) => {
    const [u, v] = top[i]
    k.box(
      (x + u) / 2,
      (y + v) / 2 + 0.03,
      z,
      Math.hypot(x - u, y - v) + 0.05,
      0.07,
      wide,
      cap,
      0,
      0,
      Math.atan2(y - v, x - u)
    )
  })
}

export type Light = {
  x: number
  y: number
  w: number
  h: number
  lights?: number
  /** Height of a transom as a share of the window. */
  transom?: number
  /** Depth of the frame behind the brickwork. */
  back?: number
  veil?: boolean
}
export const holeOf = (o: Light): Hole => ({ x: o.x, w: o.w, low: o.y, high: o.y + o.h })
/** Dark metal window with a brick reveal and sill. */
export function casement(k: Kit, o: Light) {
  const { x, y, w, h } = o,
    n = o.lights ?? 1,
    back = o.back ?? 0.16
  glazing(k, x - w / 2, x + w / 2, y, y + h, -back, n, o.transom, o.veil ? 0 : -1)
  if (back < 0.08) return
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.006), y + h / 2, -back / 2, 0.02, h, back, reveal)
  k.box(x, y + h + 0.006, -back / 2, w, 0.02, back, reveal)
  k.box(x, y - 0.012, -back / 2 + 0.01, w, 0.035, back + 0.02, cap)
}
function glazing(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  z: number,
  n: number,
  transom?: number,
  veil = -1,
  bar = 0.055
) {
  const w = r - l,
    h = high - low
  sheet(k, [l, low, z], [r, low, z], [r, high, z], [l, high, z], pane)
  if (veil >= 0 && veil < n) {
    const a = l + (w * veil) / n,
      b = a + (w / n) * 0.9
    sheet(k, [a, low, z + 0.008], [b, low, z + 0.008], [b, high, z + 0.008], [a, high, z + 0.008], curtain)
  }
  for (let i = 0; i <= n; i++)
    k.box(
      l + (w * i) / n + (i ? (i === n ? -bar / 2 : 0) : bar / 2),
      (low + high) / 2,
      z + 0.03,
      bar,
      h,
      0.06,
      frame
    )
  for (const y of [low + bar / 2, high - bar / 2, ...(transom ? [low + h * transom] : [])])
    k.box((l + r) / 2, y, z + 0.032, w, bar, 0.062, frame)
}

/** Corners of the ground floor in plan, with the lights of the stretch that follows. */
export type Step = { x: number; z: number; lights?: number; veil?: number }
/** Even row of canted bays, two to a flat. The white pipes stand before a bay. */
export function bays(w: number, flats: number, gate?: number, corner = false): Step[] {
  const flat = w / flats,
    foot = Math.min(1.7, flat / 4 - 0.05),
    out: Step[] = []
  for (let j = 0; j < flats * 2 + 1; j++) {
    const c = 0.1 * flat + (j * flat) / 2
    let [p, q, r, s] = [c - foot, c - 0.9, c + 0.9, c + foot]
    if (corner) {
      if (p > w - 1) continue
      s = Math.min(s, w - 0.4)
      r = Math.min(r, s)
    }
    if (gate !== undefined) {
      const [a, b] = [gate - 0.95, gate + 0.95]
      if (r > a && r < b + 0.4) [r, s] = [a, a]
      else if (s > a && s < b) [r, s] = [Math.min(r, a), a]
      if (q > a - 0.4 && q < b) [p, q] = [b, b]
      else if (p > a && p < b) p = b
      if (r - q < 0.5) continue
    }
    out.push(
      { x: p, z: deep, lights: q > p ? 1 : 0, veil: j % 3 ? -1 : 0 },
      { x: q, z: fore, lights: 3, veil: (j * 2) % 5 },
      { x: r, z: fore, lights: s > r ? 1 : 0, veil: j % 2 ? 0 : -1 },
      { x: s, z: deep }
    )
  }
  // Keep the stretch of this block. The neighbours carry the front on.
  const inside: Step[] = []
  for (let i = 0; i < out.length; i++) {
    const p = out[i],
      q = out[i + 1]
    if (p.x >= 0 && p.x <= w) inside.push(p)
    if (!q) break
    for (const x of [0, w])
      if (p.x < x && q.x > x) inside.push({ ...p, x, z: p.z + ((q.z - p.z) * (x - p.x)) / (q.x - p.x) })
  }
  if (inside[0].x > 0) inside.unshift({ x: 0, z: deep })
  if (inside[inside.length - 1].x < w) inside.push({ x: w, z: deep })
  return inside
}

/** Brick aprons and glass of the ground floor. The gate opening stays free. */
export function groundFloor(k: Kit, w: number, base: number, steps: Step[], gate?: number) {
  steps.slice(1).forEach((q, i) => {
    const p = steps[i],
      run = Math.hypot(q.x - p.x, q.z - p.z)
    if (run < 0.01) return
    const passage = gate !== undefined && p.x < gate && q.x > gate
    k.at(p.x, 0, p.z, Math.atan2(p.z - q.z, q.x - p.x), () => {
      const low = p.lights ? sill : head + 0.02
      const brick = (l: number, r: number) =>
        sheet(k, [l, base, 0], [r, base, 0], [r, low, 0], [l, low, 0], manorBrick, [
          [p.x + l, base],
          [p.x + r, base],
          [p.x + r, low],
          [p.x + l, low],
        ])
      if (passage) {
        brick(0, gate - p.x - half)
        brick(gate - p.x + half, run)
      } else brick(0, run)
      if (!p.lights) return
      // A sliver of a bay that the next block carries on.
      if (run < 0.3) {
        k.box(run / 2, (sill + head) / 2, -0.02, run, head - sill, 0.07, frame)
        return
      }
      const end = (x: number) => x > 0.001 && x < w - 0.001
      k.box(run / 2, sill - 0.025, 0.0, run + 0.02, 0.07, 0.16, frame)
      glazing(k, 0, run, sill, head + 0.02, -0.035, p.lights, undefined, p.veil ?? -1, end(p.x) ? 0.075 : 0.05)
    })
  })
  // Concrete edge under the upper wall, and the ceiling of the recesses.
  k.box(w / 2, (head + edge) / 2, -0.07, w, edge - head, 0.26, concrete)
  sheet(
    k,
    [0, head + 0.01, -0.19],
    [w, head + 0.01, -0.19],
    [w, head + 0.01, deep],
    [0, head + 0.01, deep],
    concrete
  )
  k.box(w / 2, 2.96, 0.012, w, 0.03, 0.045, line)
}

/** Half the clear width of a gated passage. */
export const half = 0.72
/** Brick passage through the building behind a shut gate, from the recess to the rear. */
export function passage(k: Kit, gate: number, rear: (x: number) => number, floor: number) {
  const [l, r] = [gate - half, gate + half],
    at = (x: number, y: number, back: boolean): Point => [x, y, back ? -rear(x) : deep]
  // Both sides face into the passage.
  for (const [x, a, b] of [
    [l, false, true],
    [r, true, false],
  ] as const) {
    const run = (back: boolean) => (back ? rear(x) : 0)
    sheet(k, at(x, floor - 0.3, a), at(x, floor - 0.3, b), at(x, head, b), at(x, head, a), manorBrick, [
      [run(a), floor - 0.3],
      [run(b), floor - 0.3],
      [run(b), head],
      [run(a), head],
    ])
  }
  sheet(k, at(l, head, false), at(r, head, false), at(r, head, true), at(l, head, true), concrete)
  sheet(k, at(l, floor, false), at(r, floor, false), at(r, floor, true), at(l, floor, true), 'flags:#bdb6a8')
  for (const [z, face] of [
    [deep - 0.1, 1],
    [-rear(gate) + 0.12, -1],
  ])
    k.at(gate, floor, z, face > 0 ? 0 : Math.PI, () => bars(k, 2 * half, head - floor - 0.04, 0.1))
}
/** A shut steel gate of upright bars, centred on x. */
export function bars(k: Kit, w: number, h: number, low = 0.08) {
  for (const s of [-1, 1]) k.box(s * (w / 2 - 0.03), h / 2, 0, 0.06, h, 0.06, steel)
  for (const y of [low + 0.03, h * 0.45, h - 0.04]) k.box(0, y, 0, w, 0.05, 0.05, steel)
  const n = Math.round(w / 0.125)
  for (let i = 1; i < n; i++) k.box(-w / 2 + (w * i) / n, (low + h) / 2, 0, 0.022, h - low, 0.022, steel)
  k.box(w * 0.32, h * 0.45, 0.03, 0.12, 0.2, 0.06, steel)
}

/** Dormer with an upright metal window. An open side joins the next block. */
export function dormer(k: Kit, l: number, r: number, lights: number, open?: 'left' | 'right', veil = -1) {
  const z = -0.22,
    [low, high] = [6.3, 7.52]
  const back = (y: number) => -(0.1 + ((y - eaves - 0.03) * 1.1) / (8.2 - eaves - 0.03))
  glazing(k, l, r, low, high, z, lights, undefined, veil, 0.065)
  k.box((l + r) / 2, low - 0.04, z + 0.05, r - l, 0.09, 0.18, zinc)
  const [a, b] = [l - (open === 'left' ? 0 : 0.1), r + (open === 'right' ? 0 : 0.1)]
  k.box((a + b) / 2, high + 0.045, (z + back(high)) / 2 + 0.02, b - a, 0.08, z - back(high) + 0.24, zinc)
  for (const [x, side] of [
    [l, 'left'],
    [r, 'right'],
  ] as const) {
    if (side === open) continue
    k.tri([x, low - 0.08, z], [x, high, z], [x, high, back(high)], 'slate:#a9afb3', [
      [0, low],
      [0, high],
      [0.62, high],
    ])
  }
}
/** White pipe with the tall box at its foot. */
export function whitePipe(k: Kit, x: number, base: number, top = eaves) {
  k.cyl(x, (base + top) / 2, 0.11, 0.055, 0.055, top - base, white, 8)
  k.box(x, top - 0.08, 0.1, 0.2, 0.2, 0.17, white)
  k.box(x, base + 0.98, 0.1, 0.3, 1.24, 0.2, white)
}

export type Block = {
  /** Position of a gated passage from the west end. */
  gate?: number
  /** Leave out the roof lights of the first flat, beside the bend. */
  bend?: boolean
  /** The range ends here with a gable to the east. */
  gable?: boolean
  seed?: number
}
/** One ordinary block of two flats. Its ring starts at the south-east corner. */
export function manorBlock(k: Kit, site: Feature, o: Block = {}) {
  const ring = site.points as Vec2[],
    n = ring.length,
    f = frontOf(site, ring[n - 1], ring[0]),
    seed = o.seed ?? 0
  const base = footOf(k, f),
    flat = f.w / 2,
    q = flat / 7.2
  covering(k, f, ring, mansard)
  // Sides and rear. Party walls stand only where a neighbour leaves them open.
  const rears = ring.slice(1, n - 1).map((a, i): [Vec2, Vec2] => [a, ring[i + 2]])
  const farRear = (x: number) => {
    const all = rears.flatMap(([a, b]) => {
      const [u, d] = f.local(a),
        [v, e] = f.local(b)
      return Math.min(u, v) <= x && x <= Math.max(u, v) && Math.abs(u - v) > 0.6
        ? [d + ((e - d) * (x - u)) / (v - u)]
        : []
    })
    return all.length ? Math.max(...all) : 7.6
  }
  rears.forEach(([a, b], i) => {
    // The last piece is the party wall to the west, or part of it.
    if (i === rears.length - 1 && n > 5) flank(k, f, mansard, a, b, [], undefined, false)
    else courtSide(k, f, a, b, seed + i, o.gate === undefined ? undefined : f.world(o.gate, farRear(o.gate)))
  })
  if (o.gable) eastGable(k, f, ring[0], ring[1])
  else flank(k, f, mansard, ring[0], ring[1], [], undefined, false)

  inFront(k, f, () => {
    const windows = [0, 1].flatMap((j): Light[] => {
      const at = (x: number) => (j * 7.2 + x) * q
      return [
        { x: at(0.68), y: 3.8, w: 0.38, h: 1.02, back: 0.2 },
        { x: at(1.88), y: 3.08, w: 0.76, h: 1.98, lights: 3, transom: 0.36, back: 0.05 },
        { x: at(2.94), y: 3.08, w: 0.76, h: 1.98, lights: 3, transom: 0.36, back: 0.05, veil: j === seed % 2 },
        { x: at(5.12), y: 3.8, w: 0.4, h: 1.02, back: 0.2 },
        { x: at(5.82), y: 3.8, w: 0.4, h: 1.02, back: 0.2 },
      ]
    })
    wall(
      k,
      f.w,
      edge - 0.02,
      [
        [0, eaves],
        [f.w, eaves],
      ],
      manorBrick,
      windows.map(holeOf)
    )
    windows.forEach((o) => casement(k, o))
    groundFloor(k, f.w, base, bays(f.w, 2, o.gate, o.gable), o.gate)
    if (o.gate !== undefined) passage(k, o.gate, farRear, groundAt(k, f, f.world(o.gate, -0.6)) + 0.02)
    gutter(k, 0, f.w)
    for (const x of [0, flat]) whitePipe(k, x + 0.06, base)
    if (o.gable) whitePipe(k, f.w - 0.1, base)
    // Four lights over each party line, two over the middle of a flat.
    if (!o.bend) dormer(k, 0, 1.2, 2, 'left')
    dormer(k, flat - 1.2, flat + 1.2, 4, undefined, seed % 4)
    if (!o.gable) dormer(k, f.w - 1.2, f.w, 2, 'right')
    for (const x of o.bend ? [1.5] : [0.5, 1.5]) dormer(k, x * flat - 0.5, x * flat + 0.5, 2)
    // Low housing of tanks and vents on the flat top.
    if (seed % 2) {
      k.box(flat * 1.2, 8.5, -3.1, 1.5, 0.6, 1.2, 'slate:#a9afb3')
      k.box(flat * 1.2, 8.83, -3.1, 1.65, 0.07, 1.35, zinc)
    }
    for (const x of [0.35, 1.1, 1.8]) k.cyl(flat * x, 8.4, -2.3, 0.05, 0.05, 0.4, '#6c6f6f', 6)
  })
}
/** White gutter above a dark joint at the foot of the slates. */
export function gutter(k: Kit, l: number, r: number) {
  const x = (l + r) / 2
  k.box(x, eaves + 0.03, 0.07, r - l + 0.01, 0.13, 0.17, '#dcdcd6')
  k.box(x, eaves - 0.08, 0.02, r - l, 0.05, 0.05, '#5a554c')
}

function eastGable(k: Kit, f: Front, a: Vec2, b: Vec2) {
  const w = length(a, b),
    base = footOf(k, f, a, b)
  const top = mansard.filter(([d]) => d < w).map(([d, y]): Pt => [d, y])
  top.push([w, rise(mansard, w)])
  k.at(a[0], f.lift, a[1], yawOf(a, b), () => {
    // The ground floor stands back at the corner, as on the front.
    plate(k, [[-deep, base], [w, base], ...top.slice().reverse(), [0, head], [-deep, head]], [], 0, manorBrick)
    coping(k, top, -0.09, 0.24)
    k.box(0.47, (head + edge) / 2, 0.012, 1, edge - head, 0.07, concrete)
    k.cyl(2.35, 1.95, 0.05, 0.16, 0.16, 0.1, '#2b2d2e', 14, Math.PI / 2)
    k.cyl(2.35, 1.95, 0.09, 0.11, 0.11, 0.06, '#dfe0d8', 14, Math.PI / 2)
    k.box(1.45, 1.75, 0.015, 0.5, 0.32, 0.03, '#dedbd1')
    k.box(1.45, 1.5, 0.015, 0.5, 0.1, 0.03, '#b9b6ab')
    k.cyl(5.8, 3.4, 0.06, 0.035, 0.035, 3.4, white, 6, 0, 0, Math.PI / 2)
  })
}

/** Plain court side with the stair and door of two flats in its deeper part. */
function courtSide(k: Kit, f: Front, a: Vec2, b: Vec2, seed: number, exit?: Vec2) {
  const w = length(a, b)
  const [, p] = f.local(a),
    [, q] = f.local(b)
  const top = Math.min(rise(mansard, p), rise(mansard, q))
  if (w < 2.5 || Math.abs(p - q) > 0.5 * w) return flank(k, f, mansard, a, b)
  const step = groundAt(k, f, [
    (a[0] + b[0]) / 2 + 0.4 * Math.sin(yawOf(a, b)),
    (a[1] + b[1]) / 2 + 0.4 * Math.cos(yawOf(a, b)),
  ])
  // Where the passage comes out, measured along this wall.
  const out = exit ? ((exit[0] - a[0]) * (b[0] - a[0]) + (exit[1] - a[1]) * (b[1] - a[1])) / w : -9
  const free = (x: number, r: number) => Math.abs(x - out) > r + half + 0.2 && x > r + 0.25 && x < w - r - 0.25
  const wide = w > 6
  const windows: Light[] = []
  const door = wide ? w / 2 + (out > 0 && Math.abs(out - w / 2) < 2 ? 1.6 : 0) : undefined
  for (let i = 0; i < Math.floor(w / 2.3); i++) {
    let x = (w * (i + 0.5)) / Math.floor(w / 2.3)
    let wideLight = (i + seed) % 2 === 0
    if (door !== undefined && Math.abs(x - door) < 1.75) {
      // Only a narrow window fits beside the door.
      if (Math.abs(x - door) < 0.9) continue
      x = door + Math.sign(x - door) * 1.65
      wideLight = false
    }
    windows.push({
      x,
      y: 3.75,
      w: wideLight ? 1.25 : 0.7,
      h: Math.min(1.1, top - 4.1),
      lights: wideLight ? 2 : 1,
    })
    if (free(x, 0.7))
      windows.push({
        x,
        y: 1.2,
        w: wideLight ? 1.25 : 0.7,
        h: 1.15,
        lights: wideLight ? 2 : 1,
        veil: !wideLight,
      })
  }
  const holes = windows.map(holeOf)
  if (door !== undefined) {
    holes.push({ x: door, w: 1.7, low: step, high: step + 2.25 })
    windows.push({ x: door, y: 3.3, w: 1.1, h: Math.min(1.7, top - 3.6), lights: 2, transom: 0.4 })
    holes.push(holeOf(windows[windows.length - 1]))
  }
  const mouth = out > 0 && out < w
  const paint = (w: number) => {
    for (const o of windows) casement(k, o)
    k.box(w / 2, edge - 0.09, 0.012, w, 0.1, 0.05, concrete)
    k.box(w / 2, top + 0.02, 0.07, w, 0.12, 0.15, '#dcdcd6')
    k.cyl(0.3, (top + step) / 2, 0.09, 0.05, 0.05, top - step, white, 8)
    if (door === undefined) return
    // Glazed door and side light below a concrete slab.
    glazing(k, door - 0.85, door + 0.85, step, step + 2.25, -0.3, 2, undefined, -1, 0.08)
    k.box(door + 0.42, step + 0.55, -0.27, 0.7, 0.95, 0.04, '#5d6a70')
    k.box(door + 0.12, step + 1.05, -0.22, 0.03, 0.35, 0.05, white)
    for (const s of [-1, 1]) k.box(door + s * 0.856, step + 1.12, -0.15, 0.02, 2.25, 0.3, reveal)
    k.box(door, step + 2.33, 0.2, 2.3, 0.14, 0.9, concrete)
    k.box(door, step + 0.02, -0.12, 1.7, 0.05, 0.36, concrete)
    k.box(door - 1.15, step + 1.9, 0.05, 0.2, 0.2, 0.1, '#dfe0d8')
  }
  if (!mouth) return flank(k, f, mansard, a, b, holes, paint)
  // One wall with a gap to the ground for the passage.
  const base = footOf(k, f, a, b)
  k.at(a[0], f.lift, a[1], yawOf(a, b), () => {
    const line: Pt[] = [
      [0, base],
      [out - half, base],
      [out - half, head],
      [out + half, head],
      [out + half, base],
      [w, base],
      [w, rise(mansard, q)],
      [0, rise(mansard, p)],
    ]
    const rings = holes
      .filter((h) => h.low > step + 0.1)
      .map((h): Pt[] => [
        [h.x - h.w / 2, h.low],
        [h.x + h.w / 2, h.low],
        [h.x + h.w / 2, h.high],
        [h.x - h.w / 2, h.high],
      ])
    const gap = holes.find((h) => h.low <= step + 0.1)
    if (gap) {
      const at = line.findIndex(([x, y]) => y === base && x > gap.x)
      line.splice(
        at,
        0,
        [gap.x - gap.w / 2, base],
        [gap.x - gap.w / 2, gap.high],
        [gap.x + gap.w / 2, gap.high],
        [gap.x + gap.w / 2, base]
      )
    }
    plate(k, line, rings, 0, manorBrick)
    coping(k, [
      [0, rise(mansard, p)],
      [w, rise(mansard, q)],
    ])
    paint(w)
  })
}

/** Windows round the angle of the tower, seen from the front or from the flank. */
export function corner(k: Kit, face: 'front' | 'flank', w: number, base: number) {
  const front = face === 'front',
    [l, r] = front ? [0, 2.7] : [w - 1.9, w],
    [low, high] = [3.05, 5.12]
  // A metal box stands a little before the brickwork.
  glazing(k, l, r, low, high, 0.03, front ? 3 : 2, 0.36, front ? 2 : -1, 0.09)
  const jamb = front ? r - 0.03 : l + 0.03
  k.box(jamb, (low + high) / 2, 0, 0.07, high - low, 0.17, frame)
  for (const y of [low - 0.02, high + 0.02]) k.box((l + r) / 2, y, 0.01, r - l + 0.06, 0.06, 0.2, cap)
  if (front) {
    k.box(0.005, (low + high) / 2, -0.005, 0.13, high - low + 0.06, 0.13, frame)
    return
  }
  const a = w - 1.4,
    b = w - 0.12
  sheet(k, [a, base, -0.12], [b, base, -0.12], [b, sill, -0.12], [a, sill, -0.12], manorBrick)
  k.box(a - 0.004, (base + head) / 2, -0.06, 0.016, head - base, 0.12, reveal)
  glazing(k, a, b, sill, head, -0.15, 1, undefined, -1, 0.075)
  k.box((a + b) / 2, sill - 0.025, -0.12, b - a, 0.07, 0.16, frame)
  k.box((a + w) / 2 - 0.03, (head + edge) / 2, -0.08, 1.52, edge - head, 0.2, concrete)
}
