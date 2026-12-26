import type { Feature } from '../../geo'
import { elevation, masonry } from '../blocks/botolphMasonry'
import { terrain, type Kit } from '../kit'
import { depthAt, frontAt, rows, wings } from './victoriaPlan'
import {
  atticDormer,
  balcony,
  both,
  doorCase,
  doorHole,
  downpipe,
  flags,
  flank,
  flight,
  floralEaves,
  front,
  leaf,
  opening,
  pipe,
  rakedRail,
  rearWall,
  roundDoor,
  saddle,
  shutters,
  slates,
  spears,
  squareDoor,
  threshold,
  white,
  type Dress,
  type Light,
  type RoundDoor,
  type Section,
} from './victoriaParts'
import { flatArch } from './jesusLaneHouses'
import { slope } from './wesleyCourt'

// One house of a terrace on Victoria Street from its own table of figures.
// X runs from the left end of its front, heights stand on the pavement there.
export type Doorway =
  | ({ kind: 'round' } & Omit<RoundDoor, 'floor'> & { floor?: number })
  | {
      kind: 'square'
      x: number
      w: number
      head: number
      light: number
      tint: string
      dress?: Dress
      leaf?: 'six' | 'four'
      floor?: number
    }
export type House = {
  from: number
  to: number
  /** Station of the front where its heights start. A run of houses under one roof shares it. */
  datum: number
  /** Front wall, metres behind the mapped line. */
  set?: number
  /** Front wall, ridge and rear wall, each in metres behind the mapped line and above the pavement. */
  roof: Section
  wall: string
  lights: Light[]
  doors?: Doorway[]
  rear?: Light[]
  back?: string
  left?: string
  right?: string
  /** Downpipes on the front. */
  pipes?: number[]
}
export type Row = { w: number; base: number; grade: (u: number) => number }
/** Inside `more`: z = 0 is the front wall, x its middle. `line` is the mapped line. */
export type Fitting = { w: number; base: number; line: number; foot: (x: number) => number }

export function terrace(k: Kit, site: Feature, edge: number, paint: (row: Row) => void) {
  const { a, b } = frontAt(site.id, edge)
  elevation(k, site, a, b, (w, base, grade) => {
    if (k.scope === 'district') footing(k, w)
    paint({ w, base, grade })
  })
}

/** Flags from the wall to the mapped footway, which leaves a strip of ground bare. */
export function footing(k: Kit, w: number) {
  const n = Math.ceil(w / 6)
  terrain(k, () => {
    for (let i = 0; i < n; i++) {
      const [l, r] = [i, i + 1].map((j) => (j / n - 0.5) * w)
      k.tri([l, 0.03, 0.75], [r, 0.03, 0.75], [r, 0.03, -0.05], flags)
      k.tri([l, 0.03, 0.75], [r, 0.03, -0.05], [l, 0.03, -0.05], flags)
    }
  })
}

export function paintHouse(k: Kit, row: Row, h: House, more?: (fit: Fitting) => void) {
  const w = h.to - h.from,
    mid = (h.from + h.to) / 2 - row.w / 2,
    line = h.set ?? 0,
    lift = row.grade(h.datum - row.w / 2),
    base = row.base - lift - 0.1
  const foot = (x: number) => row.grade(mid + x) - lift
  const [[, fy], , [e, ey]] = h.roof
  const place = <T extends { x: number }>(o: T): T => ({ ...o, x: o.x - w / 2 })
  k.at(mid, lift, 0, 0, () => {
    k.at(0, 0, -line, 0, () => {
      const doors = (h.doors ?? []).map(place).map((d) => ({ ...d, floor: d.floor ?? foot(d.x) + 0.11 }))
      const holes = doors.map((d) =>
        d.kind === 'round' ? doorHole(d, base) : opening(d.x, d.w, base, d.head, 0.14)
      )
      front(k, w, base, fy, h.wall, h.lights.map(place), holes)
      doors.forEach((d, i) => {
        if (d.kind === 'round') return roundDoor(k, d, h.wall, base)
        squareDoor(k, holes[i], d.floor, d.light, d.tint, base, d.leaf)
        if (d.dress === 'splay') flatArch(k, holes[i], 0.3, 0.17, white, 0.012)
        else if (!d.dress || d.dress === 'arch') flatArch(k, holes[i], 0.23, 0.08, 'stock:#dcd6c6')
      })
      for (const x of h.pipes ?? []) downpipe(k, x - w / 2, 0, foot(x - w / 2), fy - 0.05)
      more?.({ w, base, line, foot })
    })
    rearWall(k, -w / 2, w / 2, e, e, base, ey, h.back ?? h.wall, h.rear ?? [])
    flank(k, 'l', -w / 2, base, h.roof, h.left ?? h.wall)
    flank(k, 'r', w / 2, base, h.roof, h.right ?? h.wall)
    saddle(k, -w / 2, w / 2, h.roof)
  })
}

/** The lower wings over the yards, one roof slope each. */
export function paintWings(k: Kit, row: Row, name: keyof typeof rows, edge: number) {
  for (const g of wings) {
    if (g.row !== name || g.edge !== edge) continue
    const w = g.to - g.from,
      station = (g.from + g.to) / 2,
      d = Math.min(depthAt(name, edge, g.from), depthAt(name, edge, g.to)) - 0.3,
      end = d + g.deep + 0.3,
      lift = row.grade(station - row.w / 2),
      base = row.base - lift - 0.2
    const side = g.tall === 'r' ? 1 : -1
    k.at(station - row.w / 2, lift, 0, 0, () => {
      for (const s of both) {
        const y = s === side ? g.high : g.low
        flank(
          k,
          s < 0 ? 'l' : 'r',
          (s * w) / 2,
          base,
          [
            [d, y],
            [end, y],
          ],
          g.tint
        )
      }
      k.at(0, 0, -end, Math.PI, () => {
        const x = side * 0.16
        front(k, w, base, g.low, g.tint, [
          { x, w: 0.95, sill: g.low - 1.55, head: g.low - 0.2, far: true },
          { x, w: 0.95, sill: 0.95, head: 2.2, far: true },
        ])
        k.tri([w / 2, g.low, 0], [(-side * w) / 2, g.high, 0], [-w / 2, g.low, 0], g.tint)
      })
      const l = (-side * w) / 2 - side * 0.13,
        r = (side * w) / 2
      const y = g.low - (0.13 * (g.high - g.low)) / w + 0.05
      slope(k, slates, [l, y, -d], [l, y, -end - 0.06], [r, g.high + 0.05, -end - 0.06], [r, g.high + 0.05, -d])
      k.box(r - side * 0.1, g.high + 0.08, -(d + end) / 2, 0.24, 0.12, end - d + 0.1, 'stone:#a39a88')
      k.box(l, y - 0.05, -(d + end) / 2, 0.12, 0.1, end - d, pipe)
    })
  }
}

/** Level paving between the mapped line and a front wall that stands back. */
export function forecourt(k: Kit, { w, line, foot }: Fitting, l = -w / 2, r = w / 2, tint = flags) {
  const top = Math.max(foot(l), foot(r)) + 0.03
  if (k.scope === 'district') k.box((l + r) / 2, top - 0.2, line / 2, r - l, 0.4, line, tint)
  return top
}

/** Painted brickwork at the foot of a wall, cut round the same openings. */
export function splash(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  tint: string,
  holes: { x: number; w: number; sill: number; head: number }[] = []
) {
  k.at((l + r) / 2, 0, 0.014, 0, () =>
    masonry(
      k,
      r - l,
      low,
      high,
      tint,
      holes.map((o) => opening(o.x - (l + r) / 2, o.w, o.sill, o.head, 0.02)),
      tint
    )
  )
}

export type Grand = {
  house: Omit<House, 'lights' | 'doors'>
  ironwork: string
  door: string
  steps: string
  /** Louvred shutters beside the ground-floor windows. */
  shutter?: string
  /** Heights and widths against No 24, which was measured. */
  scale: number
  railings: string
}
/** Nos 8 and 24, twins across the street: three storeys over a basement, with an attic. */
export function grandHouse(k: Kit, row: Row, g: Grand, more?: (fit: Fitting & { case: number }) => void) {
  const { house, scale: q } = g
  const w = house.to - house.from
  const columns = [0.18, 0.518, 0.845].map((f) => f * w),
    door = 0.855 * w,
    floor = 1.15 * q
  const lights: Light[] = [
    ...columns
      .slice(0, 2)
      .map((x): Light => ({ x, w: 1.06 * q, sill: 1.76 * q, head: 3.62 * q, glaze: 'two', dress: 'lintel' })),
    ...columns.map(
      (x): Light => ({ x, w: 1.02 * q, sill: 4.52 * q, head: 6.62 * q, glaze: 'two', dress: 'lintel' })
    ),
    ...columns.map(
      (x): Light => ({ x, w: 1.02 * q, sill: 7.98 * q, head: 9.58 * q, glaze: 'two', dress: 'lintel' })
    ),
    ...columns
      .slice(0, 2)
      .map((x): Light => ({ x, w: 0.95 * q, sill: 0.12, head: 0.56, dress: 'none', glass: 'glass:#30363a' })),
  ]
  paintHouse(k, row, { ...house, lights, doors: [] }, (fit) => {
    const { base, line, foot } = fit
    const eaves = house.roof[0][1]
    const x = door - w / 2
    // The door stands on the wall with its panelled reveal in a wide case.
    const o = opening(x, 0.98 * q, floor, 3.72 * q, 0.1)
    k.box(x, (floor + o.head) / 2, 0.01, o.w, o.head - floor, 0.02, '#1d1c1a')
    doorCase(k, o, floor, 0.33 * q, 0.16)
    k.at(0, 0, 0.09, 0, () => {
      k.box(x, 3.28 * q, 0, o.w, 0.09, 0.1, white)
      k.box(x, 3.5 * q, -0.03, o.w - 0.08, 0.36 * q, 0.03, 'glass:#33393b')
      for (const s of both)
        k.box(x + s * (o.w / 2 - 0.03), (floor + o.head) / 2, 0, 0.07, o.head - floor, 0.1, white)
      leaf(k, x, floor + 0.03, o.w - 0.13, 3.22 * q - floor, -0.02, g.door)
    })
    threshold(k, x, o.w + 0.5, floor, base)
    floralEaves(k, w, eaves - 0.02, house.wall)
    const top = forecourt(k, fit)
    const left = x - 0.86 * q
    k.at(0, 0, line, 0, () => {
      flight(k, x, 1.66 * q, floor, line, 4, Math.min(foot(x), 0) - 0.1, g.steps)
      for (const s of both)
        rakedRail(k, x + s * 0.8 * q, [0, floor, -line + 0.12], [0, foot(x) + 0.16, -0.12], g.railings)
      k.box((left - w / 2) / 2, top + 0.02, -0.09, left + w / 2, 0.16, 0.2, 'stone:#a59c8b')
      spears(k, -w / 2 + 0.06, left, -0.09, top + 0.1, 0.98, g.railings)
    })
    const holes = columns.slice(0, 2).map((u) => ({ x: u - w / 2, w: 0.95 * q, sill: 0.12, head: 0.56 }))
    splash(k, -w / 2, left + 0.04, base, 0.82, 'paintedStock:#e7e2d8', holes)
    for (const h of holes) k.box(h.x, 0.67, 0.03, h.w + 0.44, 0.2, 0.05, white)
    downpipe(k, 0.685 * w - w / 2, 0, top, eaves - 0.1)
    const u = (f: number) => (f - 0.5) * w
    balcony(k, -w / 2 - 0.02, w / 2 + 0.02, 4.42 * q, 0.76, g.ironwork, [
      [u(0.055), 0.5],
      [u(0.18), 0.62],
      [u(0.32), 0.58],
      [u(0.51), 0.9],
      [u(0.7), 0.5],
      [u(0.83), 0.62],
      [u(0.945), 0.5],
    ])
    if (g.shutter)
      for (const c of columns.slice(0, 2))
        shutters(k, opening(c - w / 2, 1.06 * q, 1.76 * q, 3.6 * q), g.shutter, 0.42)
    // The attic light looks over the gutter from the front slope.
    const rise = (house.roof[1][1] - eaves) / (house.roof[1][0] - house.roof[0][0])
    atticDormer(k, 0, -0.75, 1.2 * q, eaves + 0.75 * rise - 0.1, eaves + 0.75 * rise + 1.32, 1.75)
    more?.({ ...fit, case: 3.9 * q })
  })
}
