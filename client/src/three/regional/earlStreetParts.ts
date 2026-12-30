import type { Feature, Vec2 } from '../../geo'
import { opening, panel, sheet, type Opening, type Point } from '../blocks/botolphMasonry'
import { region } from '../../geo/region'
import { terrain, type Kit } from '../kit'
import { nearest, roadWidth, yawOf } from '../streetPlan'
import { blindWindow, cellarLight, roundDoor, shutter } from './emmanuelRoadParts'
import { flatArch, houseSash, paint } from './jesusLaneHouses'
import { depthOf, wings, type RowName } from './earlStreetPlan'
import { both, brick, door, gable, groove, pipe, wing } from './parkerParts'
import { slope } from './wesleyCourt'

// One table of openings per house and a cross-section per roof draw the small
// houses of about 1825 to 1850 in Earl Street, Orchard Street and New Square.
// Tints are matched by eye to photographs taken between 2009 and 2024.
export const gault = 'stock:#b3bdc0',
  clean = 'stock:#dedbc4',
  mixed = 'stock:#dcd6c8',
  gauged = 'stock:#c4ccc8',
  slates = 'slate:#8b8c90',
  lead = 'matte:#706e69',
  iron = 'metal:#272722',
  stone = '#cbc5b5',
  chalk = '#eeebe2',
  red = '#a05b45',
  buff = '#c2a57f',
  smoke = '#8f8b82'
const interiors = ['glass:#354153', 'glass:#3b444c', 'glass:#2f3a47', 'glass:#4a5359']

/** An opening given by its place alone, or with whatever differs from the row. */
export type Light = {
  at: number
  w?: number
  sill?: number
  head?: number
  /** Finish of the flat arch or lintel. `none` leaves the wall plain. */
  cap?: string
  shut?: string
  /** A sunk panel in place of glass. */
  blind?: string
  columns?: number
}
export type Entry = {
  at: number
  tint: string
  /** Round head unless the arch has gone. Then a small light stands over the door. */
  square?: boolean
  light?: number
  cap?: string
  ring?: string
  impost?: string
  ribs?: number
  /** A painted board closes the round head, or a glazed fan is cut in the door. */
  board?: boolean
  w?: number
  rows?: [number, number][]
}
export type House = {
  w: number
  wall: string
  upper: (number | Light)[]
  lower: (number | Light)[]
  doors: Entry[]
  /** Openings filled by the house’s own ground-floor joinery. */
  shopWindows?: Opening[]
  cellar?: number[]
  arch?: string
  scraper?: boolean
}
export type Look = {
  top: number
  upper: [sill: number, head: number, w: number]
  lower: [sill: number, head: number, w: number]
  /** Spring of the round heads above the pavement and half the width of a door. */
  spring: number
  half: number
  step: number
  sill?: string
}
type Cut = Opening & { i: number }
const four: [number, number][] = [
  [0.07, 0.42],
  [0.52, 0.94],
]
const halfGlazed: [number, number][] = [
  [0.07, 0.36],
  [0.44, 0.72],
]

/** Dark hoop of a boot scraper let into the wall beside a door. */
function scraper(k: Kit, x: number, y: number) {
  panel(k, x, y + 0.17, 0.006, 0.2, 0.3, '#1b1a19')
  for (const s of both) k.box(x + s * 0.11, y + 0.16, 0.02, 0.035, 0.34, 0.04, iron)
  k.box(x, y + 0.34, 0.02, 0.2, 0.04, 0.04, iron)
  k.box(x, y + 0.13, 0.03, 0.2, 0.025, 0.05, iron)
}

/** Small half round light cut into the top of a panelled door. */
function doorFan(k: Kit, x: number, y: number, r: number, z: number) {
  for (let i = 0; i < 8; i++) {
    const [t, u] = [i, i + 1].map((j) => (j * Math.PI) / 8)
    k.tri(
      [x, y, z],
      [x + r * Math.cos(t), y + r * 0.85 * Math.sin(t), z],
      [x + r * Math.cos(u), y + r * 0.85 * Math.sin(u), z],
      'glass:#22282b'
    )
  }
}

/** The street wall of one house with everything in it. `z` is the wall line. */
export function front(
  k: Kit,
  l: number,
  z: number,
  house: House,
  look: Look,
  base: number,
  foot: (x: number) => number
) {
  const { w, wall, doors } = house,
    arch = house.arch ?? gauged,
    sill = look.sill ?? chalk
  const lights = [
    ...house.upper.map((v) => ({ v, of: look.upper })),
    ...house.lower.map((v) => ({ v, of: look.lower })),
  ].map(({ v, of }) => {
    const o: Light = typeof v === 'number' ? { at: v } : v
    return { ...o, w: o.w ?? of[2], sill: o.sill ?? of[0], head: o.head ?? of[1] }
  })
  const holes: Cut[] = [
    ...lights.map((o, i) => ({ ...opening(o.at, o.w, o.sill, o.head, o.blind ? 0.1 : 0.13), i })),
    ...doors.map((d, i) => {
      const a = (d.w ?? 2 * look.half) / 2,
        low = foot(l + d.at),
        head = look.spring + (d.square ? (d.light ?? 0) + 0.04 : a)
      return { ...opening(d.at, 2 * a, low, head, 0.17), i: -1 - i }
    }),
  ]
  brick(
    k,
    [l, z],
    [l + w, z],
    base,
    look.top,
    wall,
    house.shopWindows ? [...holes, ...house.shopWindows] : holes,
    (cut) => {
      if (!('i' in cut)) return
      const { i, ...o } = cut as Cut
      if (i >= 0) {
        const { cap = arch, shut, blind, columns = 3 } = lights[i]
        if (blind) blindWindow(k, o, blind, sill)
        else houseSash(k, o, { columns, rows: 2, sill, glass: interiors[(i + Math.round(l)) % 4] })
        if (cap !== 'none') flatArch(k, o, 0.27, 0.13, cap, 0.008)
        if (shut)
          for (const s of both) shutter(k, o.x + s * (o.w / 2 + 0.24), o.sill, o.head, 0.44, shut, false)
        return
      }
      const d = doors[-1 - i],
        floor = o.sill
      if (house.scraper !== false) scraper(k, o.x + (o.x > 0 ? -1 : 1) * (o.w / 2 + 0.3), floor - look.step)
      if (d.square) {
        door(k, { ...o, sill: floor }, d.tint, { light: d.light ?? 0.02, bars: 1 })
        if (d.cap) flatArch(k, o, 0.27, 0.13, d.cap, 0.008)
        k.box(o.x, floor - 0.05, 0.03, o.w + 0.16, 0.14, 0.26, 'stone:#b3a78f')
        return
      }
      const a = o.w / 2
      roundDoor(k, o.x, floor, {
        a,
        spring: look.spring,
        depth: o.depth,
        wall,
        ring: d.ring ?? (arch === 'none' ? undefined : arch),
        wide: d.ring ? 0.2 : 0.23,
        relief: d.ring ? 0.016 : 0.006,
        tint: d.tint,
        ribs: d.ribs ?? 0,
        impost: d.impost,
        rows: d.rows ?? (d.board ? halfGlazed : four),
        groove: groove(d.tint),
      })
      if (!d.board) return
      // The fan has moved from the arch into the door.
      for (let j = 0; j < 16; j++) {
        const [t, u] = [j, j + 1].map((n) => (n * Math.PI) / 16),
          r = a - 0.012,
          y = look.spring + 0.02,
          m = 0.055 - o.depth
        k.tri(
          [o.x, y, m],
          [o.x + r * Math.cos(t), y + r * Math.sin(t), m],
          [o.x + r * Math.cos(u), y + r * Math.sin(u), m],
          paint
        )
      }
      doorFan(k, o.x, floor + (look.spring - floor) * 0.76, a - 0.17, 0.05 - o.depth)
    },
    wall.startsWith('stock') || wall.startsWith('painted') ? paint : wall
  )
  for (const x of house.cellar ?? [])
    k.at(l + x, foot(l + x) - look.step, z, 0, () => cellarLight(k, 0, -0.14, arch === 'none' ? wall : arch))
}

/** Heights of a roof from the street to the yard, as [metres back, height]. */
export type Section = [back: number, y: number, finish?: string][]
/** Plan of one house: its front corners, then the rear ones. */
export type Plan = { l: number; r: number; L: number; R: number; dl: number; dr: number }

/** Slates over one house, and its two party walls up to them. */
export function roof(
  k: Kit,
  { l, r, L, R, dl, dr }: Plan,
  section: Section,
  brickwork: string | [left: string, right: string],
  { near = 0.16, rear = 0.14, from = 4.4, ends = [from, from] as Vec2 } = {}
) {
  const [west, east] = typeof brickwork === 'string' ? [brickwork, brickwork] : brickwork
  const last = section.length - 1,
    end = section[last][0]
  // The rear eaves follow the mapped wall, which is not quite parallel to the street.
  const deep = (d: number, side: 'l' | 'r') => (d === end ? (side === 'l' ? dl : dr) : d)
  const at = (d: number, y: number, side: 'l' | 'r'): Point => {
    const [a, b, w] = side === 'l' ? [l, L, dl] : [r, R, dr],
      e = deep(d, side)
    return [a + ((b - a) * e) / w, y, -e]
  }
  for (let i = 1; i <= last; i++) {
    const [d, y, finish = slates] = section[i - 1],
      [e, v] = section[i]
    const fall = (v - y) / (e - d)
    let [p, q, s, t] = [at(d, y, 'l'), at(d, y, 'r'), at(e, v, 'r'), at(e, v, 'l')]
    if (i === 1 && near) {
      p = [p[0], y - fall * near, p[2] + near]
      q = [q[0], y - fall * near, q[2] + near]
    }
    if (i === last && rear) {
      s = [s[0], v + fall * rear, s[2] - rear]
      t = [t[0], v + fall * rear, t[2] - rear]
    }
    slope(k, finish, p, q, s, t)
  }
  // The slates lie a little above the brickwork below them.
  const line = section.map(([d, y]): Vec2 => [d, y - 0.04])
  const right = line.map(([d, y]): Vec2 => [deep(d, 'r'), y]),
    left = line.map(([d, y]): Vec2 => [dl - deep(d, 'l'), y]).reverse()
  gable(k, [r, -line[0][0]], [R, -dr], ends[1], shift(right), east)
  gable(k, [L, -dl], [l, -line[0][0]], ends[0], left, west)
}
const shift = (line: Vec2[]) => line.map(([d, y]): Vec2 => [d - line[0][0], y])

/** Rounded tiles along a ridge at a given distance back. */
export function ridgeTiles(k: Kit, l: number, r: number, back: number, y: number, tint = 'slate:#77767a') {
  k.box((l + r) / 2, y + 0.02, -back, r - l, 0.09, 0.19, tint)
}

/** Party-wall stack with two oversailing courses. Each entry of `row` is one pot. */
export function chimney(
  k: Kit,
  x: number,
  back: number,
  [w, d]: Vec2,
  low: number,
  top: number,
  row: string[],
  brickwork = gault,
  tall = 0.55
) {
  k.box(x, (low + top) / 2, -back, w, top - low, d, brickwork)
  k.box(x, top - 0.24, -back, w + 0.09, 0.08, d + 0.09, brickwork)
  k.box(x, top - 0.05, -back, w + 0.13, 0.12, d + 0.13, brickwork)
  const long = d >= w,
    run = (long ? d : w) - 0.12
  row.forEach((tint, i) => {
    const s = ((i + 0.5) / row.length - 0.5) * run,
      h = tall * (1 + 0.16 * ((i * 7) % 3) - 0.12),
      [u, v] = long ? [x, s - back] : [x + s, -back]
    k.cyl(u, top + h / 2, v, 0.1, 0.135, h, tint, 6)
    k.cyl(u, top + h - 0.03, v, 0.125, 0.125, 0.07, tint, 6)
    k.box(u, top + h + 0.008, v, 0.12, 0.01, 0.12, '#262220')
  })
}

/** Gutter along the eaves on a painted board. */
export function gutter(k: Kit, l: number, r: number, z: number, y: number, tint = pipe, board = '#3a3835') {
  const x = (l + r) / 2,
    w = r - l
  k.box(x, y - 0.05, z + 0.06, w, 0.1, 0.13, board)
  k.box(x, y + 0.01, z + 0.16, w, 0.1, 0.11, tint)
}

/** Sash of single sheets for the walls towards the yards. */
export function plainLight(k: Kit, o: Opening) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    z = 0.02 - depth
  panel(k, x, (sill + head) / 2, z, w, h, paint, 0.9, 0.7)
  for (const s of both) {
    const y = (sill + head) / 2 + s * (h / 4 - 0.01)
    panel(k, x, y, z + 0.012, w - 0.15, h / 2 - 0.09, 'glass:#39434b', 1, 0.75)
    for (const u of both) panel(k, x + (u * (w - 0.15)) / 6, y, z + 0.02, 0.026, h / 2 - 0.09, paint)
    panel(k, x, y, z + 0.019, w - 0.15, 0.026, paint)
  }
  k.box(x, sill - 0.04, 0.03 - depth / 2, w + 0.14, 0.09, 0.14 + depth, chalk)
}
function yardDoor(k: Kit, o: Opening) {
  const { x, w, sill, head, depth } = o
  k.box(x, (sill + head) / 2, -depth, w, head - sill, 0.05, '#4d564f')
  for (const s of both)
    panel(k, x + s * (w / 2 - 0.035), (sill + head) / 2, 0.03 - depth, 0.07, head - sill, paint)
  panel(k, x, head - 0.035, 0.031 - depth, w, 0.07, paint)
  panel(k, x, head - 0.45, 0.03 - depth, w - 0.3, 0.55, 'glass:#39434b')
}

/** Wall towards the yard, with two sashes over a sash and a door. */
export function yardWall(
  k: Kit,
  { L, R, dl, dr }: Plan,
  base: number,
  top: number,
  ground: number,
  tint = gault,
  floors: [upper: Vec2 | undefined, lower: Vec2] = [
    [3.6, 5.1],
    [0.9, 2.4],
  ],
  row?: RowName
) {
  const w = Math.hypot(R - L, dr - dl),
    [upper, lower] = floors
  const holes = [
    ...(upper ? [0.24, 0.76].map((f) => opening(f * w, 0.9, upper[0], upper[1], 0.1)) : []),
    opening(0.27 * w, 0.95, lower[0], lower[1], 0.1),
    opening(0.78 * w, 0.88, ground, ground + 2.02, 0.1),
  ]
  // Leave out what a rear wing covers.
  const open = holes.filter((o) => {
    const u = R - (o.x / w) * (R - L)
    return !wings.some(
      (v) => v.row === row && u + o.w / 2 > v.l - 0.12 && u - o.w / 2 < v.r + 0.12 && o.sill < v.eaves + 0.15
    )
  })
  brick(k, [R, -dr], [L, -dl], base, top, tint, open, (o) => (o.sill === ground ? yardDoor : plainLight)(k, o))
}

/** Rear rooms that the map leaves out. */
export function rearWings(k: Kit, row: RowName, base: number, tint = gault) {
  const depth = depthOf(row)
  for (const { row: owner, l, r, from, to, eaves, ridge } of wings) {
    if (owner !== row) continue
    const near = 0.12 - (from ?? depth((l + r) / 2)),
      wide = r - l,
      n = Math.max(1, Math.round(wide / 4))
    const holes = Array.from({ length: n }, (_, i) => {
      const x = ((i + 0.5) / n) * wide
      return [opening(x, 0.85, 1, 2.05, 0.1), ...(eaves > 4 ? [opening(x, 0.85, 3.3, 4.4, 0.1)] : [])]
    }).flat()
    if (ridge) wing(k, [l, r, near, -to], base, [eaves, ridge, eaves], tint, { rear: holes })
    else {
      brick(k, [r, near], [r, -to], base, eaves, tint)
      brick(k, [r, -to], [l, -to], base, eaves, tint, holes, (o) => plainLight(k, o))
      brick(k, [l, -to], [l, near], base, eaves, tint)
      const o = 0.08
      slope(
        k,
        'matte:#6b6d70',
        [l - o, eaves + 0.03, -to - o],
        [r + o, eaves + 0.03, -to - o],
        [r + o, eaves + 0.16, near],
        [l - o, eaves + 0.16, near]
      )
      k.box((l + r) / 2, eaves + 0.01, -to - o, wide + 0.16, 0.12, 0.06, '#4a4a48')
      for (const x of [l - 0.06, r + 0.06])
        k.box(x, eaves + 0.06, (near - to) / 2, 0.05, 0.16, near + to, '#4a4a48')
    }
  }
}

/** Oval light in a white ring, beside the door of No. 26. */
export function oval(k: Kit, x: number, y: number, z: number, a: number, b: number) {
  const n = 16
  const at = (r: number, i: number, d: number): Point => {
    const t = (i * 2 * Math.PI) / n
    return [x + a * r * Math.cos(t), y + b * r * Math.sin(t), z + d]
  }
  for (let i = 0; i < n; i++) {
    k.tri([x, y, z + 0.012], at(0.7, i, 0.012), at(0.7, i + 1, 0.012), 'glass:#262e33')
    sheet(k, at(0.68, i, 0.02), at(1, i, 0.02), at(1, i + 1, 0.02), at(0.68, i + 1, 0.02), chalk)
  }
}

/** Black lantern on a bracket. */
export function lantern(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.14, z + 0.09, 0.03, 0.03, 0.18, iron)
  k.box(x, y, z + 0.16, 0.13, 0.2, 0.13, '#b9b5a4')
  k.cyl(x, y + 0.14, z + 0.16, 0.02, 0.12, 0.09, iron, 6)
  for (const s of both) k.box(x + s * 0.06, y, z + 0.225, 0.016, 0.22, 0.016, iron)
}

let near: Map<string, Feature> | undefined
/** Flags from a wall to the kerb of the streets named, which the map often leaves as grass. */
export function flagged(k: Kit, a: Vec2, b: Vec2, ways: string[], ends: Vec2 = [0, 0], limit = 6) {
  if (k.scope === 'building') return
  near ??= new Map(region.roads.map((f) => [f.id, f]))
  const roads = ways.map((id) => near!.get(id)!),
    yaw = yawOf(a, b),
    out: Vec2 = [Math.sin(yaw), Math.cos(yaw)],
    [u, v] = [Math.cos(yaw), -Math.sin(yaw)],
    long = Math.hypot(b[0] - a[0], b[1] - a[1]) + ends[0] + ends[1],
    n = Math.ceil(long / 0.8)
  const gap = (x: number, z: number) =>
    Math.min(
      ...roads.flatMap((f) =>
        f.points.slice(1).map((q, i) => Math.sqrt(nearest(x, z, f.points[i], q)) - roadWidth(f) / 2)
      )
    )
  const line = Array.from({ length: n + 1 }, (_, i) => {
    const s = (i / n) * long - ends[0],
      [x, z] = [a[0] + s * u, a[1] + s * v]
    let d = 0
    while (d < limit && gap(x + d * out[0], z + d * out[1]) > 0.08) d += 0.08
    return { x, z, d: d < limit ? d : 0 }
  })
  const tint = 'pavement:#cbc5b9',
    y = -0.041
  terrain(k, () => {
    for (let i = 1; i <= n; i++) {
      const [p, q] = [line[i - 1], line[i]]
      if (!p.d || !q.d) continue
      const c: Point = [q.x + q.d * out[0], y, q.z + q.d * out[1]]
      // Courses along the front, like those of the raised pavement beside them
      const [s, t] = [i - 1, i].map((j) => (j / n) * long)
      k.tri([p.x, y, p.z], [p.x + p.d * out[0], y, p.z + p.d * out[1]], c, tint, [
        [s, 0],
        [s, -p.d],
        [t, -q.d],
      ])
      k.tri([p.x, y, p.z], c, [q.x, y, q.z], tint, [
        [s, 0],
        [t, -q.d],
        [t, 0],
      ])
    }
  })
}

/** Plain iron bars between two rails, with a stouter post at each end. */
export function bars(k: Kit, a: Vec2, b: Vec2, foot: number, high: number, step = 0.13) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(w / step))
    for (const y of [0.09, high - 0.09]) k.box(0, foot + y, 0, w, 0.03, 0.034, iron)
    for (let i = 0; i <= n; i++) {
      const post = i % n === 0
      k.box(
        (i / n - 0.5) * w,
        foot + high / 2 + (post ? 0.05 : 0.02),
        0,
        post ? 0.045 : 0.018,
        high + 0.04,
        post ? 0.045 : 0.018,
        iron
      )
    }
  })
}

/** Hoop-topped railings: each pair of bars turns over into the next. */
export function hoops(k: Kit, a: Vec2, b: Vec2, foot: number, high: number) {
  k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
    const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
      n = Math.max(1, Math.round(w / 0.25)),
      s = w / n
    for (const y of [0.1, high * 0.62]) k.box(0, foot + y, 0, w, 0.03, 0.034, iron)
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * s - w / 2
      for (const u of both) k.box(x + (u * s) / 4, foot + (high - 0.06) / 2, 0, 0.018, high - 0.06, 0.018, iron)
      k.box(x, foot + high - 0.03, 0, s / 2 - 0.03, 0.02, 0.018, iron)
      for (const u of both)
        k.box(x + (u * s) / 5, foot + high - 0.05, 0, 0.05, 0.018, 0.018, iron, 0, 0, -u * 0.8)
    }
    for (const u of both) k.box((u * w) / 2, foot + high / 2, 0, 0.034, high + 0.06, 0.034, iron)
  })
}
