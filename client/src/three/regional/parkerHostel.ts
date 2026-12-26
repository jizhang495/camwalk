import type { Kit } from '../kit'
import { panel, sheet, type Point } from '../blocks/botolphMasonry'
import { archRing, flatArch, roundHead } from './jesusLaneHouses'
import {
  brick,
  brickFace,
  casement,
  course,
  darkLead,
  downpipe,
  glass,
  groove,
  hole,
  lead,
  ledge,
  lining,
  moulded,
  rim,
  rubbed,
  surround,
  tiles,
  vault,
  white,
  type Hole,
  type UV,
} from './parkerBrick'
import { cover } from './wallFrame'

// Fronts of the Hostel, in wall space with X from the left end of each wall.
// The storeys of the wings and of the middle block line up.
export const ground: UV = [1.85, 3.65],
  first: UV = [5.16, 6.76],
  attic: UV = [8.28, 9.44]
/** Tops of the lead-covered courses: first floor, frieze and eaves of the wings. */
export const string1 = 4.66,
  string2 = 7.4,
  eaves = 8.06,
  /** Where the steep lower slope of the wings ends, and how far back. */
  knee = 9.98,
  kneeBack = 1.2,
  wingRidge = 12.15,
  /** Eaves and ridge of the middle block. */
  high = 10.28,
  ridge = 14.35
const both = [-1, 1]

/** Recessed joints that turn the ground floor into broad bands of brick. */
export function grooves(k: Kit, x0: number, x1: number, y0: number, y1: number, holes: Hole[]) {
  const n = Math.round((y1 - y0) / 0.3)
  for (let i = 0; i <= n; i++) {
    const y = y0 + ((y1 - y0) * i) / n
    let left = x0
    const line = (right: number) => {
      if (right - left > 0.05) panel(k, (left + right) / 2, y, 0.004, right - left, 0.022, groove)
    }
    for (const o of holes.filter((o) => o.sill - 0.3 < y && o.head + 0.13 > y).sort((a, b) => a.x - b.x)) {
      line(o.x - o.w / 2 - 0.13)
      left = o.x + o.w / 2 + 0.13
    }
    line(x1)
  }
}

/** Pilaster in six bands with a carved cap, between the first-floor windows. */
export function pilaster(k: Kit, x: number, w = 0.5) {
  const [y0, y1] = [string1 + 0.02, string2 - 0.6],
    n = 6,
    h = (y1 - y0) / n
  k.box(x, (y0 + y1) / 2, 0.03, w - 0.04, y1 - y0, 0.09, moulded)
  for (let i = 0; i < n; i++) k.box(x, y0 + (i + 0.5) * h, 0.045, w, h - 0.035, 0.12, brick)
  k.box(x, y1 + 0.17, 0.05, w + 0.02, 0.34, 0.15, moulded)
  k.box(x, y1 + 0.02, 0.06, w + 0.07, 0.05, 0.18, moulded)
  k.box(x, y1 + 0.33, 0.06, w + 0.09, 0.06, 0.2, moulded)
  // A shell between two scrolls. The carving itself is simplified.
  for (const s of both) k.cyl(x + s * 0.15, y1 + 0.2, 0.13, 0.075, 0.075, 0.07, carved, 10, Math.PI / 2)
  k.box(x, y1 + 0.18, 0.125, w - 0.04, 0.24, 0.02, shade)
  for (const t of [-1, 0, 1]) k.box(x + t * 0.05, y1 + 0.15, 0.14, 0.035, 0.17, 0.05, carved, 0, 0, -t * 0.3)
}

/** Smooth terracotta of the carved and moulded panels. */
export const carved = '#8f5240',
  shade = '#54332a'
/** Raised strapwork in the frieze: squares and lozenges in turn, linked by a band. */
function strapwork(k: Kit, x0: number, x1: number) {
  const y = (string2 + eaves) / 2 - 0.1,
    n = 2 * Math.max(1, Math.round((x1 - x0) / 1.04 - 0.5)) + 1,
    p = (x1 - x0) / n
  // Dark ground, so that the raised work reads from across the street.
  panel(k, (x0 + x1) / 2, y, 0.005, x1 - x0, 0.42, shade)
  for (const s of both) k.box((x0 + x1) / 2, y + s * 0.205, 0.01, x1 - x0, 0.03, 0.05, carved)
  for (let i = 0; i < n; i++) {
    const x = x0 + (i + 0.5) * p
    if (i % 2) {
      for (const s of both)
        for (const t of both)
          k.box(x + s * 0.078, y + t * 0.078, 0.02, 0.24, 0.05, 0.05, carved, 0, 0, (-s * t * Math.PI) / 4)
      k.cyl(x, y, 0.02, 0.045, 0.055, 0.05, carved, 8, Math.PI / 2)
    } else {
      for (const s of both) {
        k.box(x, y + s * 0.135, 0.018, 0.36, 0.05, 0.05, carved)
        k.box(x + s * 0.155, y, 0.018, 0.05, 0.22, 0.05, carved)
      }
      k.box(x, y, 0.018, 0.17, 0.09, 0.05, carved)
    }
    if (i) k.box(x - p / 2, y, 0.012, p - 0.36 > 0.02 ? p - 0.33 : 0.1, 0.05, 0.04, carved)
  }
}

/** Blocks with three flutes each, under the lead of the first-floor course. */
function fluted(k: Kit, x0: number, x1: number, skip: UV) {
  const n = Math.round((x1 - x0) / 0.62)
  for (let i = 0; i < n; i++) {
    const x = x0 + ((x1 - x0) * (i + 0.5)) / n
    if (x > skip[0] && x < skip[1]) continue
    k.box(x, string1 - 0.42, 0.02, 0.3, 0.26, 0.07, rubbed)
    for (const t of [-0.075, 0, 0.075]) panel(k, x + t, string1 - 0.42, 0.057, 0.03, 0.2, groove)
  }
}

export type Head = 'peak' | 'arch'
/** Brick dormer standing on the wall face, with lead cheeks and a shaped head. */
export function dormer(k: Kit, x: number, w: number, lights: number, head: Head) {
  const b = w + 0.66,
    o = hole(x, w, ...attic, 0.12),
    shoulder = 10.06
  brickFace(k, x - b / 2, x + b / 2, eaves - 0.02, shoulder - 0.1, brick, [o])
  casement(k, o, lights, 2, 2)
  surround(k, o, 0.22, moulded, 0.1)
  const line: UV[] = [
    [-b / 2 - 0.02, shoulder],
    [-b / 2 + 0.14, shoulder],
  ]
  if (head === 'peak') line.push([0, 10.66])
  else
    // A short hollow at each shoulder, then one broad curve over the crown.
    for (const [t, rise] of [
      [-1, 0],
      [-0.92, 0.07],
      [-0.84, 0.24],
      [-0.7, 0.54],
      [-0.5, 0.81],
      [-0.25, 0.95],
      [0, 1],
      [0.25, 0.95],
      [0.5, 0.81],
      [0.7, 0.54],
      [0.84, 0.24],
      [0.92, 0.07],
      [1, 0],
    ])
      line.push([t * (b / 2 - 0.16), shoulder + 0.02 + 0.48 * rise])
  line.push([b / 2 - 0.14, shoulder], [b / 2 + 0.02, shoulder])
  vault(k, x, line, shoulder - 0.12, -2.2, brick, lead)
  rim(k, x, line, 0.1, 0.09, 0.26, moulded)
  rim(
    k,
    x,
    line.map(([u, y]): UV => [u, y + 0.06]),
    0.03,
    0.12,
    0.4,
    lead
  )
  k.box(x, shoulder - 0.3, 0.03, b + 0.04, 0.07, 0.12, moulded)
  for (const s of both) {
    k.box(x + s * (b / 2 - 0.07), (eaves + shoulder) / 2, 0.02, 0.14, shoulder - eaves, 0.07, moulded)
    k.box(x + s * (b / 2 + 0.01), shoulder - 0.07, 0.05, 0.16, 0.16, 0.18, moulded)
    // Cheeks reach back to the upper slope of the roof, and end just under the lead.
    k.box(
      x + s * (b / 2 - 0.03),
      (eaves + shoulder) / 2 - 0.006,
      -0.8,
      0.06,
      shoulder - eaves - 0.012,
      1.6,
      darkLead
    )
    // Lead dressed over the edge of the brickwork.
    k.box(x + s * (b / 2 + 0.01), (eaves + shoulder) / 2, -0.12, 0.03, shoulder - eaves - 0.16, 0.12, lead)
  }
}

export type Bay = { x: number; w: number; lights: number; head: Head; ground?: false | [number, number] }
/** Two storeys and a row of dormers. The street side carries the ornament. */
export function wing(
  k: Kit,
  w: number,
  base: number,
  bays: Bay[],
  {
    street = false,
    pilasters = [],
    extra = [],
    skip = [0, 0],
    from = 0,
  }: { street?: boolean; pilasters?: number[]; extra?: Hole[]; skip?: UV; from?: number } = {}
) {
  // Bays without a first-floor window here stand in front of another wall.
  const low = bays.flatMap(({ x, w: v, ground: g }) =>
    g === false ? [] : [hole(g ? g[0] : x, g ? g[1] : v, ...ground)]
  )
  const up = bays.filter((b) => b.x > from).map((b) => hole(b.x, b.w, ...first))
  brickFace(k, from, w, base, eaves - 0.02, brick, [...low, ...up, ...extra])
  grooves(k, from, w, 0.92, string1 - 0.66, [...low, ...extra])
  const lightsAt = (x: number) => bays.reduce((a, b) => (Math.abs(b.x - x) < Math.abs(a.x - x) ? b : a)).lights
  for (const o of low) {
    casement(k, o, o.w < 1.2 ? 2 : lightsAt(o.x), 2, 4)
    surround(k, o)
    ledge(k, o.x, o.w, o.sill)
  }
  for (const o of up) {
    casement(k, o, lightsAt(o.x))
    surround(k, o, street ? 0.4 : 0.24)
    ledge(k, o.x, o.w, o.sill, street)
  }
  for (const x of pilasters) pilaster(k, x)
  if (street) {
    fluted(k, from + 0.1, w - 0.1, skip)
    course(k, from, w, string1 - 0.62, 0.08, undefined)
    const ends = [from + 0.3, ...bays.slice(1).map((b, i) => (b.x + bays[i].x) / 2), w - 0.3]
    for (let i = 1; i < ends.length; i++) strapwork(k, ends[i - 1] + 0.14, ends[i] - 0.14)
  }
  course(k, from, w, string1, street ? 0.24 : 0.14)
  course(k, from, w, string2, street ? 0.22 : 0.14)
  course(k, 0, w, eaves, 0.16)
  for (const b of bays) dormer(k, b.x, b.lights > 2 ? Math.min(b.w, 1.5) : Math.min(b.w, 1), b.lights, b.head)
  roofFront(k, 0, w)
}

/** Steep tiles behind the dormers, then the flatter slope up to the ridge. */
function roofFront(k: Kit, x0: number, x1: number) {
  const back = -4.12
  cover(
    k,
    [
      [x0, eaves - 0.02, -0.06],
      [x1, eaves - 0.02, -0.06],
      [x1, knee, -kneeBack],
      [x0, knee, -kneeBack],
    ],
    tiles
  )
  k.box((x0 + x1) / 2, knee + 0.01, -kneeBack - 0.02, x1 - x0, 0.09, 0.2, lead)
  cover(
    k,
    [
      [x0, knee, -kneeBack],
      [x1, knee, -kneeBack],
      [x1, wingRidge, back],
      [x0, wingRidge, back],
    ],
    tiles
  )
}

/** The doorway in the east wing: a glazed arch under a heavy entablature with three square openings. */
export const archDoor = { x: 9.83, w: 0.76, floor: 0.6, spring: 2.5 }
export const archHole = () =>
  hole(archDoor.x, archDoor.w, archDoor.floor, archDoor.spring + archDoor.w / 2, 0.24)
export function streetDoor(k: Kit) {
  const { x, w, floor, spring } = archDoor,
    r = w / 2,
    z = -0.23
  roundHead(k, x, spring, r, r, 0.23, brick, lining)
  archRing(k, x, spring, r, r, 0.13, 0.03, moulded)
  archRing(k, x, spring, r + 0.13, r + 0.13, 0.05, 0.05, rubbed)
  for (const s of both)
    k.box(x + s * (r + 0.09), (floor + spring) / 2, 0.01, 0.18, spring - floor, 0.08, moulded)
  glazedArch(k, x, w, floor, spring, z)
  k.box(x, spring + r + 0.13, 0.05, 0.15, 0.24, 0.14, moulded)
  // Entablature. Its cornice breaks forward below the first-floor course.
  const [l, m] = [8.42, 11.04],
    c = (l + m) / 2
  k.box(c, 3.95, 0.05, m - l, 1.0, 0.24, brick)
  course(k, l - 0.05, m + 0.05, 3.5, 0.3, darkLead)
  course(k, l - 0.05, m + 0.05, string1, 0.36)
  for (const t of [8.97, 9.73, 10.49]) {
    k.box(t, 3.78, 0.175, 0.36, 0.36, 0.03, moulded)
    panel(k, t, 3.78, 0.196, 0.25, 0.26, '#1d1614')
    k.box(t + 0.38, 3.78, 0.18, 0.18, 0.34, 0.05, rubbed)
  }
  for (const s of [l + 0.16, m - 0.16]) {
    k.box(s, 1.95, 0.05, 0.3, 2.6, 0.14, brick)
    for (const y of [0.72, 3.16]) k.box(s, y, 0.06, 0.38, 0.12, 0.2, moulded)
  }
}
/** Dark door with white glazing in its upper half and round head. */
export function glazedArch(k: Kit, x: number, w: number, floor: number, spring: number, z: number) {
  const r = w / 2,
    mid = floor + 1.12
  k.box(x, (floor + mid) / 2, z, w, mid - floor, 0.07, '#3c3a35')
  for (const s of both)
    k.box(x + s * w * 0.23, (floor + mid) / 2, z + 0.04, w * 0.32, mid - floor - 0.3, 0.02, '#4a4841')
  panel(k, x, (mid + spring) / 2, z + 0.02, w, spring - mid, glass, 0.95, 0.7)
  const n = 10
  for (let i = 0; i < n; i++) {
    const at = (j: number, q = r): Point => [
      x + q * Math.cos((j * Math.PI) / n),
      spring + q * Math.sin((j * Math.PI) / n),
      z + 0.02,
    ]
    k.tri([x, spring, z + 0.02], at(i), at(i + 1), glass)
    const [a, b, c, d] = [at(i, r - 0.07), at(i), at(i + 1), at(i + 1, r - 0.07)]
    for (const p of [a, b, c, d]) p[2] = z + 0.07
    sheet(k, a, b, c, d, white)
  }
  for (const s of both)
    k.box(x + s * (r - 0.035), (mid + spring) / 2, z + 0.05, 0.07, spring - mid, 0.05, white)
  for (const y of [mid + 0.03, spring - 0.32, spring]) k.box(x, y, z + 0.045, w - 0.06, 0.045, 0.04, white)
  for (const t of [-1, 1])
    k.box(x + (t * w) / 7, (mid + spring + r) / 2 - 0.03, z + 0.045, 0.026, spring + r - mid - 0.1, 0.03, white)
}

/** Windows of the middle block, by storey. The heads are flat arches of rubbed brick. */
const storeys: { at: UV; rows: UV; arch: number }[] = [
  { at: [1.62, 3.54], rows: [2, 4], arch: 0.34 },
  { at: [5.16, 6.64], rows: [2, 3], arch: 0.2 },
  { at: [7.94, 9.5], rows: [2, 3], arch: 0.2 },
]
/** Courses round the middle block. Each has a brick band under its lead. */
export function bands(k: Kit, x0: number, x1: number) {
  course(k, x0, x1, string1, 0.16)
  course(k, x0, x1, string2, 0.18)
  course(k, x0, x1, 5.02, 0.07, undefined)
  course(k, x0, x1, 7.84, 0.07, undefined)
  course(k, x0, x1, 6.98, 0.05, undefined)
  course(k, x0, x1, 9.86, 0.08, undefined)
}
export function cornice(k: Kit, x0: number, x1: number, dentils = true) {
  course(k, x0, x1, high - 0.02, 0.3, '#33312f', moulded, 1.2)
  if (!dentils) return
  const n = Math.round((x1 - x0) / 0.34)
  for (let i = 0; i < n; i++)
    k.box(x0 + ((x1 - x0) * (i + 0.5)) / n, high - 0.36, 0.05, 0.13, 0.12, 0.12, moulded)
}
export function tallFront(
  k: Kit,
  x0: number,
  x1: number,
  base: number,
  bays: { x: number; w: number; lights: number; door?: boolean }[]
) {
  const holes = bays.flatMap((b) =>
    storeys.flatMap(({ at: [sill, head], rows, arch }, i) =>
      i === 0 && b.door ? [] : [{ o: hole(b.x, b.w, sill, head), lights: b.lights, rows, arch }]
    )
  )
  const doors = bays.filter((b) => b.door).map((b) => hole(b.x, b.w, 0.36, 3.3, 0.22))
  brickFace(k, x0, x1, base, high, brick, [...holes.map((h) => h.o), ...doors])
  for (const { o, lights, rows, arch } of holes) {
    casement(k, o, lights, ...rows)
    flatArch(k, o, arch, arch * 0.32, rubbed)
    // Brighter bricks at the jambs.
    for (const s of both)
      panel(k, o.x + s * (o.w / 2 + 0.09), (o.sill + o.head) / 2, 0.004, 0.18, o.head - o.sill, rubbed)
    k.box(o.x, o.sill - 0.04, 0.03, o.w + 0.24, 0.08, 0.16, moulded)
  }
  bands(k, x0, x1)
  cornice(k, x0, x1)
}

/** White timber dormer under a small hipped roof, half way up the tall slope. */
export function whiteDormer(k: Kit, x: number, w: number, slope: (y: number) => number) {
  const [y0, y1] = [10.86, 12.62],
    z = slope(y0) + 0.05,
    o = hole(x, w - 0.2, y0 + 0.14, y1 - 0.12, 0)
  k.box(x, (y0 + y1) / 2, z - 0.05, w, y1 - y0, 0.1, white)
  k.at(0, 0, z + 0.012, 0, () => casement(k, o, 2, 2, 3))
  k.box(x, y0 - 0.02, z + 0.05, w + 0.12, 0.07, 0.24, lead)
  const back = slope(y1) - 0.1
  for (const s of both)
    k.box(x + s * (w / 2 - 0.05), (y0 + y1) / 2, (z + back) / 2 - 0.05, 0.08, y1 - y0, z - back - 0.1, darkLead)
  const e = w / 2 + 0.2,
    top = 13.12,
    front = z + 0.22,
    peak = z - 0.42,
    [near, far] = [slope(y1) - 0.2, slope(top) - 0.1]
  k.box(x, y1 + 0.01, (front + near) / 2, 2 * e, 0.06, front - near, white)
  const [a, b, c]: Point[] = [
    [x - e, y1 + 0.04, front],
    [x + e, y1 + 0.04, front],
    [x, top, peak],
  ]
  cover(k, [a, b, c], tiles)
  for (const s of both)
    cover(k, [[x + s * e, y1 + 0.04, near], [x + s * e, y1 + 0.04, front], c, [x, top, far]], tiles)
}

/** Brick gable with a round head over the projecting bay in the middle. */
export function roundGable(k: Kit, x: number, slope: (y: number) => number) {
  const w = 2.6,
    r = w / 2,
    spring = 12.36,
    o = hole(x, 1.16, 11.02, 12.32, 0.14)
  brickFace(k, x - r, x + r, high - 0.1, spring, brick, [o])
  const line: UV[] = []
  for (let i = 0; i <= 14; i++) {
    const t = Math.PI * (1 - i / 14)
    line.push([r * Math.cos(t), spring + r * Math.sin(t)])
  }
  vault(k, x, line, spring - 0.02, slope(spring + r) - 0.2, brick, lead)
  casement(k, o, 2)
  surround(k, o, 0.5)
  ledge(k, x, o.w, o.sill, false)
  rim(k, x, line, 0.16, 0.14, 0.42, moulded)
  rim(
    k,
    x,
    line.map(([u, y]): UV => [u * 1.07, spring + (y - spring) * 1.07]),
    0.04,
    0.18,
    0.5,
    lead
  )
  k.box(x, spring, 0.05, w + 0.16, 0.1, 0.16, moulded)
  for (const s of both) {
    k.box(x + s * (r - 0.13), (high + spring) / 2, 0.03, 0.26, spring - high, 0.1, moulded)
    const back = slope(spring) - 0.2
    k.box(
      x + s * (r - 0.03),
      (high + spring) / 2 - 0.006,
      back / 2 - 0.02,
      0.06,
      spring - high - 0.012,
      -back,
      darkLead
    )
    // Low scrolls ease the gable into the cornice.
    k.box(x + s * (r + 0.16), high + 0.22, -0.05, 0.32, 0.42, 0.24, moulded)
    k.cyl(x + s * (r + 0.2), high + 0.44, -0.05, 0.16, 0.16, 0.26, moulded, 10, Math.PI / 2)
  }
}

/** Raised brick wall between two roofs, or at the end of one, with a coping along its outline. */
export function parapet(k: Kit, line: UV[], floor: number, thick: number, cap: string) {
  for (let i = 1; i < line.length; i++) {
    const [a, y] = line[i - 1],
      [b, Y] = line[i]
    if (b - a < 0.001) continue
    sheet(k, [a, floor, 0], [b, floor, 0], [b, Y, 0], [a, y, 0], brick)
    sheet(k, [b, floor, -thick], [a, floor, -thick], [a, y, -thick], [b, Y, -thick], brick)
  }
  const [a, z] = [line[0], line[line.length - 1]]
  sheet(k, [a[0], floor, -thick], [a[0], floor, 0], [a[0], a[1], 0], [a[0], a[1], -thick], brick)
  sheet(k, [z[0], floor, 0], [z[0], floor, -thick], [z[0], z[1], -thick], [z[0], z[1], 0], brick)
  rim(k, 0, line, 0.11, 0.06, thick + 0.12, cap)
}
/** Small round window near the top of a gable. */
export function bullseye(k: Kit, x: number, y: number, r = 0.24) {
  k.cyl(x, y, 0.02, r + 0.13, r + 0.13, 0.08, moulded, 16, Math.PI / 2)
  k.cyl(x, y, 0.05, r, r, 0.05, white, 16, Math.PI / 2)
  k.cyl(x, y, 0.062, r - 0.06, r - 0.06, 0.04, '#2b323d', 16, Math.PI / 2)
  k.box(x, y, 0.085, 2 * r - 0.1, 0.03, 0.02, white)
  k.box(x, y, 0.085, 0.03, 2 * r - 0.1, 0.02, white)
}
export { downpipe }
