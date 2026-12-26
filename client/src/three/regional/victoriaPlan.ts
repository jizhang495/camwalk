import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { yawOf } from '../roadPlan'
import type { OpenFloor } from './homePlan'
import { frameOf, solidLine, solidPost, solidQuad, solidShrub, type Frame, type Solid } from './solidSpans'

// Victoria Street in figures: party lines, yard wings, the way through
// Christ's Court and what a walker has to go round. No drawing code, because
// the route planner loads this first. The sources stand with the painters.
export const rows = { north: 'w145168161', south: 'w145168168' } as const
export const courtId = 'w145168171',
  houseId = 'w145168174'
const sites = new Map<string, Vec2[]>()
for (const { id, points } of region.buildings)
  if (id === rows.north || id === rows.south || id === courtId || id === houseId) sites.set(id, points)
const corners = (id: string) => sites.get(id)!

/** A wall of one outline, measured from its left end as seen from the street. */
export function frontAt(id: string, edge: number): { at: Frame; w: number; a: Vec2; b: Vec2 } {
  const p = corners(id),
    a = p[edge],
    b = p[(edge + 1) % p.length],
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const mid = frameOf(a, b)
  return { at: (u, v) => mid(u - w / 2, v), w, a, b }
}

// Party lines come from the 2022 height survey and the window spacing in the
// photographs. The survey runs about 1.3 m past the mapped ends of both rows,
// so the widths are fitted to the outlines in proportion.
/** Nos 2 to 7 on the first front, 8 to 18 on the second, each in metres from its left end. */
export const northLines = {
  west: [0, 6.3, 11.15, 16, 20.9, 25.75, 30.6],
  east: [0, 6, 11.3, 16.1, 20.9, 25.7, 30.4, 34.2, 38.05, 41.9, 45.9, 54.1],
}
/** No 9 stands back behind its canted bay, which reaches the mapped front: middle, width at the wall and in front, and depth. */
export const nine = { set: 0.66, u: 1.95, wide: 2.85, front: 1.62, out: 0.62 }
/** Outline of Nos 2 to 18 for walkers, with the open ground before the door of No 9. */
export const northRing = (): Vec2[] => {
  const [from, to] = northLines.east.slice(1, 3),
    { at } = frontAt(rows.north, 0),
    [first, ...rest] = corners(rows.north),
    x = from + nine.u
  return [
    first,
    at(x + nine.front / 2, 0),
    at(x + nine.wide / 2, -nine.set),
    at(to, -nine.set),
    at(to, 0),
    ...rest,
  ]
}
/** Nos 19A and 19B, then 20 to 25. East is on the left. */
export const southLines = [0, 12.6, 19.3, 24.5, 30.7, 39, 46.1, 51.4]

/** A lower wing behind a house: metres along the front, depth behind the main rear wall, high and low side. */
export type Wing = {
  row: keyof typeof rows
  edge: number
  from: number
  to: number
  deep: number
  high: number
  low: number
  /** Side of the higher wall, as seen from the street. */
  tall: 'l' | 'r'
  tint: string
}
const pale = 'paintedStock:#e6e2d6',
  gault = 'stock:#cbc6b8'
export const wings: Wing[] = [
  { row: 'north', edge: 5, from: 3.7, to: 6.2, deep: 4.8, high: 5.5, low: 4.4, tall: 'r', tint: pale },
  { row: 'north', edge: 5, from: 8.6, to: 11.1, deep: 4.7, high: 5.5, low: 4.4, tall: 'r', tint: pale },
  { row: 'north', edge: 5, from: 13.4, to: 15.95, deep: 4.9, high: 5.5, low: 4.4, tall: 'r', tint: gault },
  { row: 'north', edge: 5, from: 18.3, to: 20.85, deep: 5, high: 5.6, low: 4.4, tall: 'r', tint: gault },
  { row: 'north', edge: 5, from: 23.2, to: 25.7, deep: 4.9, high: 5.7, low: 4.6, tall: 'r', tint: gault },
  { row: 'north', edge: 5, from: 25.8, to: 28.4, deep: 4.9, high: 5.7, low: 4.6, tall: 'l', tint: gault },
  { row: 'north', edge: 0, from: 8.4, to: 11.2, deep: 6.2, high: 5.4, low: 4.4, tall: 'r', tint: gault },
  { row: 'north', edge: 0, from: 20.6, to: 23.2, deep: 6, high: 5.4, low: 4.4, tall: 'r', tint: gault },
  { row: 'north', edge: 0, from: 28.2, to: 31.4, deep: 6.4, high: 6.1, low: 5, tall: 'l', tint: gault },
  { row: 'north', edge: 0, from: 40, to: 45.6, deep: 4.2, high: 5.1, low: 4.4, tall: 'l', tint: gault },
  { row: 'south', edge: 1, from: 0.2, to: 3.2, deep: 6, high: 6.1, low: 5.4, tall: 'l', tint: gault },
  { row: 'south', edge: 1, from: 9.8, to: 12.5, deep: 6.6, high: 6.4, low: 5.4, tall: 'r', tint: gault },
  { row: 'south', edge: 1, from: 25, to: 30.4, deep: 4.6, high: 8.9, low: 7.6, tall: 'r', tint: gault },
  { row: 'south', edge: 1, from: 46.2, to: 49.6, deep: 5.6, high: 6.8, low: 5.6, tall: 'l', tint: pale },
]
/** Distance from the front to the rear of a row, at one station of its front. */
export function depthAt(row: keyof typeof rows, edge: number, s: number) {
  const p = corners(rows[row])
  const { a, b, w } = frontAt(rows[row], edge)
  const u: Vec2 = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  const x = a[0] + u[0] * s,
    z = a[1] + u[1] * s
  let best = Infinity
  for (const [i, [c, d]] of p.entries()) {
    if (i === edge) continue
    const [e, f] = p[(i + 1) % p.length]
    // Along the inward normal (-u.z, u.x), up to the wall opposite.
    const n: Vec2 = [-u[1], u[0]]
    const det = n[0] * (d - f) - n[1] * (c - e)
    if (Math.abs(det) < 1e-6) continue
    const t = ((c - x) * (d - f) - (d - z) * (c - e)) / det,
      v = (n[0] * (d - z) - n[1] * (c - x)) / det
    if (v >= -0.02 && v <= 1.02 && Math.abs(t) > 3) best = Math.min(best, Math.abs(t))
  }
  return best
}
// Nos 8 and 24 stand back from the pavement and run deeper than the map shows.
export const deeper = [
  { row: 'north', edge: 0, from: 0, to: 6, back: 9.5 },
  { row: 'south', edge: 1, from: 39, to: 46.1, back: 9 },
] as const
const deepSolids = deeper.map(({ row, edge, from, to, back }) => {
  const { at } = frontAt(rows[row], edge)
  return solidQuad(
    'victoria-deep-' + row,
    [at(from, -depthAt(row, edge, from)), at(to, -depthAt(row, edge, to)), at(to, -back), at(from, -back)],
    5
  )
})
const wingSolids = wings.flatMap(({ row, edge, from, to, deep }, i): Solid[] => {
  const { at } = frontAt(rows[row], edge)
  const [d, e] = [depthAt(row, edge, from), depthAt(row, edge, to)]
  return [
    solidQuad('victoria-wing-' + i, [at(from, -d), at(to, -e), at(to, -e - deep), at(from, -d - deep)], 5),
  ]
})

// The range behind Victoria House is missing from the map. Figures in the frame
// of its front: along from the left, then depth. Read from the 2022 survey and
// the views over the roofs of March 2025.
export const rear = {
  tall: { from: 4.35, to: 7.6, front: 6.05, back: 10.9 },
  low: { from: 4.35, to: 7.6, front: 10.9, back: 16.2 },
  studio: { from: 2.2, to: 7.6, front: 16.2, back: 20.2 },
}
const house = frontAt(houseId, 3)
/** Yard passage at the left end of Victoria House, then its door and the clipped trees in tubs beside it. */
export const houseFront = {
  passage: 1.28,
  door: 1.49 / 7.1,
  tubs: { apart: 1.22, out: 0.3, wide: 0.66, high: 1.35 },
}
const tubSolids = [-1, 1].flatMap((s, i) => {
  const { passage, door, tubs } = houseFront
  return solidShrub(
    'victoria-tub-' + i,
    house.at(passage + door * (house.w - passage) + s * tubs.apart, tubs.out),
    tubs.wide,
    tubs.high
  )
})
const rearSolids = Object.entries(rear).map(([name, { from, to, front, back }]) =>
  solidQuad(
    'victoria-house-' + name,
    [house.at(from, -front), house.at(to, -front), house.at(to, -back), house.at(from, -back)],
    5
  )
)

// Christ's Court. S runs along the front from the east, D runs in from it.
export const court = {
  /** Middle and half width of the carriage arch. */
  arch: { s: 8.05, half: 2.2 },
  /** Front range, open court and rear range follow each other. */
  front: 7.6,
  back: 11.7,
  /** The court has straight sides and rounded ends. */
  void: { s: 8.35, straight: 1.95, bow: 1.45 },
  /** Way out between the two rear wings. */
  gate: { from: 6.95, to: 10.4, d: 18.6 },
  /** Railings of the front areas, metres in front of the wall. */
  rail: 1.2,
}
const outer = frontAt(courtId, 5)
export const inCourt = (s: number, d: number): Vec2 => outer.at(s, -d)
/** One rounded end of the court from the front to the back, east or west. */
export function bow(side: -1 | 1, n = 5): Vec2[] {
  const { s, straight, bow: out } = court.void
  const mid = (court.front + court.back) / 2,
    half = (court.back - court.front) / 2
  return Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = (i / n) * Math.PI
    return [s + side * (straight + out * Math.sin(t)), mid - half * Math.cos(t)]
  })
}
const facing = (ring: Vec2[]) => {
  const area = ring.reduce((sum, [x, z], i) => {
    const [u, v] = ring[(i + 1) % ring.length]
    return sum + x * v - z * u
  }, 0)
  return area < 0 ? ring.slice().reverse() : ring
}
const p = corners(courtId)
const { arch, gate } = court
const solid = [
  [
    outer.a,
    inCourt(arch.s - arch.half, 0),
    inCourt(arch.s - arch.half, court.front),
    ...bow(-1).map(([s, d]) => inCourt(s, d)),
    inCourt(gate.from, court.back),
    p[2],
    p[3],
    p[4],
  ],
  [
    outer.b,
    p[7],
    p[0],
    p[1],
    inCourt(gate.to, court.back),
    ...bow(1)
      .reverse()
      .map(([s, d]) => inCourt(s, d)),
    inCourt(arch.s + arch.half, court.front),
    inCourt(arch.s + arch.half, 0),
  ],
].map(facing)
/** The open ground floor of Christ's Court, for walkers and for the camera. */
export const courtFloor: OpenFloor = {
  solid,
  ceilings: [
    [
      inCourt(arch.s - arch.half, 0),
      inCourt(arch.s + arch.half, 0),
      inCourt(arch.s + arch.half, court.front),
      inCourt(arch.s - arch.half, court.front),
    ],
    [
      inCourt(gate.from, court.back),
      inCourt(gate.to, court.back),
      inCourt(gate.to, gate.d),
      inCourt(gate.from, gate.d),
    ],
  ].map(facing),
  walks: [
    [
      inCourt(arch.s + 0.6, -1.6),
      inCourt(arch.s + 0.5, court.front),
      inCourt(8.68, court.back),
      inCourt(8.68, gate.d + 1.8),
    ],
  ],
}
/** Columns beside both openings of the court. */
export const courtColumns = [-1, 1].flatMap((side): Vec2[] => [
  [court.void.s + side * (court.void.straight - 0.02), court.front - 0.24],
  [court.void.s + side * (court.void.straight + 0.02), court.back + 0.24],
])
const columnSolids = courtColumns.map(([s, d], i) =>
  solidPost('victoria-column-' + i, inCourt(s, d), 0.5, 2.8, yawOf(outer.a, outer.b))
)
/** Railings of the two front areas, from the end wall round to the arch. */
export const courtRails: Vec2[][] = [
  [
    [0.25, 0.05],
    [0.25, court.rail],
    [arch.s - arch.half - 0.42, court.rail],
    [arch.s - arch.half - 0.42, 0.05],
  ],
  [
    [arch.s + arch.half + 0.42, 0.05],
    [arch.s + arch.half + 0.42, court.rail],
    [outer.w - 0.25, court.rail],
    [outer.w - 0.25, 0.05],
  ],
]
const railSolids = courtRails.flatMap((line, i) =>
  solidLine(
    'victoria-court-' + i,
    line.map(([s, v]) => outer.at(s, v)),
    0.1,
    1.15
  )
)
export const victoriaSolids: Solid[] = [
  ...deepSolids,
  ...wingSolids,
  ...rearSolids,
  ...tubSolids,
  ...columnSolids,
  ...railSolids,
]
