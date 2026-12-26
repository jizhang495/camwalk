import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { terrainHeight } from '@camwalk/shared'
import type { OpenFloor } from './homePlan'
import { solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Walls of the buildings round the Young Street campus of Anglia Ruskin University, where
// they leave their outlines on the map: the range on New Street with its passage, the lecture
// theatre on columns, the old school with an open corner, the nursery, Albert House and
// 78 Young Street. The painters in blocks/ use the same figures. This file holds no drawing
// code, because the route planner loads it.
//
// Measured in the 1 m height survey of the Environment Agency, flown on 11 December 2019.
// The places of the chimneys and the ends of the wings are good to about 0.3 m.

export const rangeId = 'w1000536331',
  theatreId = 'w1000536329',
  schoolId = 'w134635221',
  nurseryId = 'w134635220',
  albertId = 'w52528294',
  cornerId = 'w48519467'

const far = (a: Vec2, b: Vec2) => Math.hypot(b[0] - a[0], b[1] - a[1])
export const between = (a: Vec2, b: Vec2, t: number): Vec2 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
]
/** Point `s` metres along the wall from A to B, seen from outside, and `d` metres in behind it. */
export const inWall = (a: Vec2, b: Vec2, s: number, d = 0): Vec2 => {
  const w = far(a, b),
    [u, v] = [(b[0] - a[0]) / w, (b[1] - a[1]) / w]
  return [a[0] + s * u + d * v, a[1] + s * v - d * u]
}
/** The corner B between A and C as an arc of radius r, in chords of about a metre. */
export function arc(a: Vec2, b: Vec2, c: Vec2, r: number, chord = 0.95): Vec2[] {
  const [ux, uz] = between(b, a, 1 / far(a, b)).map((v, i) => v - b[i]),
    [vx, vz] = between(b, c, 1 / far(b, c)).map((v, i) => v - b[i])
  const half = Math.acos(ux * vx + uz * vz) / 2,
    reach = r / Math.tan(half),
    span = Math.PI - 2 * half,
    long = Math.hypot(ux + vx, uz + vz),
    mid: Vec2 = [
      b[0] + ((ux + vx) / long) * (r / Math.sin(half)),
      b[1] + ((uz + vz) / long) * (r / Math.sin(half)),
    ]
  const from: Vec2 = [b[0] + ux * reach, b[1] + uz * reach],
    turn = Math.sign(ux * vz - uz * vx) * -1,
    start = Math.atan2(from[1] - mid[1], from[0] - mid[0]),
    n = Math.max(2, Math.round((r * span) / chord))
  return Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = start + (turn * span * i) / n
    return [mid[0] + r * Math.cos(t), mid[1] + r * Math.sin(t)]
  })
}
/** Arcs in one line, without the ends that nearly meet. */
const join = (...parts: Vec2[][]) =>
  parts.reduce((line, part) => {
    const [p, q] = [line[line.length - 1], part[0]]
    return [...line, ...(far(p, q) < 0.4 ? part.slice(1) : part)]
  })
/** The open line moved `d` metres in behind the walls along it, with mitred corners. */
export function inset(line: Vec2[], d: number): Vec2[] {
  const normal = (a: Vec2, b: Vec2): Vec2 => [(b[1] - a[1]) / far(a, b), -(b[0] - a[0]) / far(a, b)]
  return line.map((p, i) => {
    const m = normal(line[i && i - 1], line[i || 1]),
      n = i < line.length - 1 ? normal(p, line[i + 1]) : m,
      // A sharp corner is cut short.
      f = d / Math.max(0.6, 1 + m[0] * n[0] + m[1] * n[1])
    return [p[0] + (m[0] + n[0]) * f, p[1] + (m[1] + n[1]) * f]
  })
}
const points = (id: string) => region.buildings.find((b) => b.id === id)?.points ?? []
const solids: Solid[] = [],
  rings: [string, Vec2[]][] = []
type Ceiling = { roof: Vec2[]; low: number; high: number }
export const youngCampusCeilings: Ceiling[] = []
/** A storey over open ground, in quarters of its outline: four corners each. */
const cover = (roof: [Vec2, Vec2, Vec2, Vec2], low: number, high: number) => {
  const floor = terrainHeight(...roof[0])
  youngCampusCeilings.push({ roof, low: floor + low, high: floor + high })
}

// The range on New Street ---------------------------------------------------------------

/** Tall chimneys, in metres along edges 13, 14 and 15 from their east ends. A lower one leans on the west side of each. */
export const chimneys: [edge: number, at: number][] = [
  [13, 4.2],
  [13, 11.6],
  [13, 19.1],
  [13, 26.7],
  [13, 34.3],
  [13, 41.7],
  [14, 1.6],
  [14, 9.2],
  [14, 17.4],
  [14, 25.7],
  [15, 3.9],
  [15, 12],
  [15, 19.3],
]
/** The walls between the chimneys stand this far behind them. */
export const niche = 0.42
/** Plan of a pair of shafts: along the wall from the middle of the tall one, and out from the wall. */
export const shaft: Vec2[] = [
  [-0.66, 0],
  [-0.3, niche],
  [0.3, niche],
  [0.62, 0.1],
]
export const lowShaft: Vec2[] = [
  [0.62, 0.1],
  [0.8, 0.3],
  [1.14, 0.3],
  [1.42, 0],
]
/** Passage from New Street to the court, in metres along edge 14. It is narrower at its south end. */
export const passage = { from: 3.05, to: 8, south: 3.7, high: 5.9 }

function rangePlan() {
  const p = points(rangeId)
  if (p.length !== 18) return
  const front = inset([p[13], p[14], p[15], p[16]], niche)
  // The outline draws the round ends with a few corners.
  const court = arc(p[2], p[3], p[4], 2.2),
    step = arc(p[4], p[5], p[6], 1.8),
    south = arc(p[8], p[9], p[10], 3),
    southEnd = arc(p[9], p[10], p[11], 2.1)
  const lobby: Vec2[] = [inWall(p[10], p[11], 5.1, 0), [1449.2, -356.3], inWall(p[11], p[12], 1.7)]
  const north = arc(p[11], p[12], front[0], 3.2),
    northEnd = arc(p[12], front[0], front[1], 4.3)
  const at = (s: number) => inWall(front[1], front[2], s)
  const mouth: [Vec2, Vec2] = [inWall(p[4], p[5], 0), inWall(p[4], p[5], passage.south)]
  const point = arc(front[2], front[3], p[17], 8),
    west = arc(p[17], p[0], p[1], 3.9),
    // The two arcs of the west side meet.
    nose = arc(front[3], p[17], p[0], 3.9).slice(0, -1)
  return {
    p,
    front,
    west,
    court,
    step,
    south,
    southEnd,
    lobby,
    north,
    northEnd,
    point,
    nose,
    /** Corners of the passage: New Street east and west, then the court west and east. */
    gate: [at(passage.from), at(passage.to), mouth[0], mouth[1]] as [Vec2, Vec2, Vec2, Vec2],
  }
}
export const range = rangePlan()
export const youngCampusOpen = new Map<Feature, OpenFloor>()
if (range) {
  const { p, front, gate } = range
  const site = region.buildings.find((b) => b.id === rangeId)!
  const eastPart = [
    gate[3],
    ...range.step,
    p[6],
    p[7],
    p[8],
    ...range.south,
    ...range.southEnd,
    ...range.lobby,
    ...range.north,
    ...range.northEnd,
    front[1],
    gate[0],
  ]
  const westPart = [
    gate[2],
    gate[1],
    front[2],
    ...range.point,
    ...range.nose,
    ...range.west,
    p[1],
    p[2],
    ...range.court,
  ]
  const [a, b, c, d] = gate
  const north = between(a, b, 0.5),
    south = between(c, d, 0.5),
    long = far(north, south)
  youngCampusOpen.set(site, {
    solid: [eastPart, westPart],
    ceilings: [],
    walks: [[inWall(south, north, -2.2), inWall(south, north, long + 1.9)]],
  })
  // The camera needs a ceiling, the walker only the walls.
  cover([a, d, c, b], passage.high, passage.high + 4)
  // The drum of the revolving door to the court.
  const [e, f] = [p[1], p[2]]
  solids.push(
    solidQuad(
      'young-drum',
      [inWall(e, f, 4.3, -1.05), inWall(e, f, 6.1, -1.05), inWall(e, f, 6.3), inWall(e, f, 4.1)],
      2.5
    )
  )
  for (const [i, [edge, s]] of chimneys.entries()) {
    const [from, to] = [p[edge], p[edge + 1]]
    solids.push(
      solidQuad(
        'young-chimney-' + i,
        [
          inWall(from, to, s - 0.55, 0.02),
          inWall(from, to, s + 1.3, 0.1),
          inWall(from, to, s + 1.42, niche + 0.05),
          inWall(from, to, s - 0.66, niche + 0.05),
        ],
        6
      )
    )
  }
}

// The lecture theatre --------------------------------------------------------------------

/** Metres along Young Street where the glass of the ground floor ends and the doors of the stores begin. */
export const stores = { from: 12.6, to: 25.4 }
/** The brick box beyond the east end of the outline, on columns. */
export const annexe = { wide: 4.8, back: 12.7, foot: { south: 1.4, east: 2.1, north: 2.4 } }
/** The glazed link to the range, in metres along the north wall from its east end. */
export const link = { from: 2.2, to: 7.8 }
function theatrePlan() {
  const p = points(theatreId)
  if (p.length !== 7) return
  const bow = join(
    arc(p[4], p[5], p[6], 6),
    arc(p[5], p[6], p[0], 4.15),
    arc(p[6], p[0], p[1], 4.15),
    arc(p[0], p[1], p[2], 4.15),
    arc(p[1], p[2], p[3], 4.15)
  )
  const back = [inWall(p[3], p[4], 0, -annexe.wide), inWall(p[3], p[4], annexe.back, -annexe.wide)],
    joint = inWall(p[3], p[4], annexe.back)
  // Behind the columns.
  const foot = inset(bow, 1.25)
  const under: Vec2[] = [
    ...foot,
    inWall(p[2], p[3], stores.from, 1.25),
    inWall(p[2], p[3], stores.from, 0.32),
    inWall(p[2], p[3], stores.to, 0.32),
    inWall(p[2], p[3], stores.to, annexe.foot.south),
    inWall(back[0], back[1], annexe.foot.south, annexe.foot.east),
    inWall(back[0], back[1], annexe.back - annexe.foot.north, annexe.foot.east),
    inWall(p[3], p[4], annexe.back - annexe.foot.north),
    p[4],
  ]
  const columns: Vec2[] = [
    ...[0.5, 3.4, 6.4, 9.4, 12.3].map((s) => inWall(p[2], p[3], s, 0.28)),
    inWall(p[2], p[3], 29.3, 0.3),
    ...[2, 7, 11, 15.5].map((i) =>
      between(inset(bow, 0.28)[Math.floor(i)], inset(bow, 0.28)[Math.ceil(i)], 0.5)
    ),
    ...[0.35, 4.4, 8.4, annexe.back - 0.35].map((s) => inWall(back[0], back[1], s, 0.3)),
    inWall(p[3], p[4], annexe.back - 0.35, -1),
  ]
  return { p, bow, back, joint, under, columns }
}
export const theatre = theatrePlan()
if (theatre) {
  const { p, back, joint, bow, under, columns } = theatre
  rings.push([theatreId, under])
  columns.forEach((at, i) => solids.push(solidPost('young-column-' + i, at, 0.36, 2.9)))
  cover([p[3], back[0], back[1], joint], 2.75, 6.3)
  cover([p[2], p[3], inWall(p[2], p[3], 29.7, 1.6), inWall(p[2], p[3], 0, 1.6)], 2.6, 9)
  const west = inset(bow, 1.4)
  for (let i = 3; i < bow.length - 1; i += 3) {
    const j = Math.min(i + 3, bow.length - 1)
    cover([bow[i], bow[j], west[j], west[i]], 2.6, 12)
  }
  if (range) {
    const [a, b] = [range.p[0], range.p[1]]
    const across = (s: number) => {
      const q = inWall(p[4], p[5], s)
      // Down to the wall of the range on the other side of the lane.
      const w = far(a, b),
        t = ((q[0] - a[0]) * (b[0] - a[0]) + (q[1] - a[1]) * (b[1] - a[1])) / w
      return [q, inWall(a, b, t)] as [Vec2, Vec2]
    }
    const [l, r] = [across(link.from), across(link.to)]
    cover([l[0], l[1], r[1], r[0]], 3.2, 10)
  }
}

// The school, the nursery, Albert House and 78 Young Street --------------------------------

/** U along the front from its left end, seen from the street, and v into the plot. */
const front = (id: string, edge: number, corners: number) => {
  const p = points(id)
  return p.length === corners
    ? (u: number, v: number) => inWall(p[edge], p[(edge + 1) % corners], u, v)
    : undefined
}
type At = (u: number, v: number) => Vec2
const map = (at: At, ring: Vec2[]) => ring.map(([u, v]) => at(u, v))

/** The old school: a range behind, and three wings towards the street. */
export const school = {
  range: { u: [0.3, 19.6] as Vec2, v: [10.2, 16.95] as Vec2, ridge: 13.6 },
  west: { u: [0.3, 6.3] as Vec2, ridge: 3.25, front: 5.8 },
  middle: { u: [6.3, 12.65] as Vec2, ridge: 9.45, front: 0.6 },
  east: { u: [12.65, 19.6] as Vec2, ridge: 16.05, front: 0.6 },
  annexe: { u: [19.6, 24.3] as Vec2, v: [1.35, 8.6] as Vec2, ridge: 5 },
}
export const schoolAt = front(schoolId, 0, 8)
if (schoolAt) {
  const { range: r, west, middle, annexe: a } = school
  rings.push([
    schoolId,
    map(schoolAt, [
      [middle.u[0], middle.front],
      [r.u[1], middle.front],
      [r.u[1], a.v[0]],
      [a.u[1], a.v[0]],
      [a.u[1], a.v[1]],
      [r.u[1], a.v[1]],
      [r.u[1], r.v[1]],
      [r.u[0], r.v[1]],
      [r.u[0], west.front],
      [middle.u[0], west.front],
    ]),
  ])
}

/** The nursery: a long range with its gable to Young Street, a flat part and an arm to the east. */
export const nursery = {
  hall: { u: [0.15, 8.95] as Vec2, v: [0, 22.4] as Vec2, ridge: 3.2, flat: 7.4 },
  flat: { u: 12.17, v: [6.95, 18.75] as Vec2 },
  arm: { to: 18.8, v: [18.75, 23.95] as Vec2, ridge: 21.1 },
}
export const nurseryAt = front(nurseryId, 0, 8)
if (nurseryAt) {
  const { hall, flat, arm } = nursery
  rings.push([
    nurseryId,
    map(nurseryAt, [
      [hall.u[0], 0],
      [hall.u[1], 0],
      [hall.u[1], flat.v[0]],
      [flat.u, flat.v[0]],
      [flat.u, arm.v[0]],
      [arm.to, arm.v[0]],
      [arm.to, arm.v[1]],
      [hall.u[0], arm.v[1]],
    ]),
  ])
}

/** Albert House on the corner, and a separate building behind its yard. */
export const albert = {
  house: { u: [0.35, 8.95] as Vec2, v: [1.05, 7.35] as Vec2, ridge: 4.6 },
  wing: { u: [5.2, 8.95] as Vec2, end: 12.35 },
  back: { u: [0.75, 8.5] as Vec2, v: [15.9, 23.4] as Vec2, ridge: 4.6 },
  wall: 0.3,
  high: 2.05,
}
export const albertAt = front(albertId, 0, 4)
export const youngCampusRings = rings
if (albertAt) {
  const { house, wing, back } = albert
  const site = region.buildings.find((b) => b.id === albertId)!
  const at = albertAt
  youngCampusOpen.set(site, {
    solid: [
      map(at, [
        [house.u[0], house.v[0]],
        [house.u[1], house.v[0]],
        [house.u[1], wing.end],
        [wing.u[0], wing.end],
        [wing.u[0], house.v[1]],
        [house.u[0], house.v[1]],
      ]),
      map(at, [
        [back.u[0], back.v[0]],
        [back.u[1], back.v[0]],
        [back.u[1], back.v[1]],
        [back.u[0], back.v[1]],
      ]),
    ],
    ceilings: [],
    walks: [],
  })
  solids.push(
    ...solidLine(
      'albert-yard-east',
      [at(wing.u[1] - 0.16, wing.end), at(wing.u[1] - 0.16, back.v[0] + 0.3)],
      albert.wall,
      albert.high
    ),
    ...solidLine(
      'albert-yard-corner',
      [at(wing.u[1], back.v[0] + 0.15), at(back.u[1], back.v[0] + 0.15)],
      0.3,
      albert.high
    ),
    ...solidLine('albert-yard-west', [at(0.5, house.v[1]), at(0.9, back.v[0] + 0.1)], albert.wall, albert.high)
  )
}

/** 78 Young Street. The wall to Sturton Street does not stand square to the front. */
export const corner = {
  front: 0.6,
  back: 8,
  party: 5.22,
  /** Start of the cut corner on the front, and its end on the side wall. */
  cut: [
    [0.45, 0.6],
    [-0.72, 1.76],
  ] as [Vec2, Vec2],
  /** Foot of the side wall at the back, and how far its back part stands behind the front part. */
  side: [1.955, 7.92] as Vec2,
  step: { at: 3.9, deep: 0.22 },
  wing: { u: [3.02, 5.22] as Vec2, end: 11.3 },
  /** The two stacks in the side wall: distance along it from the cut corner to the middle, and width. */
  stacks: [
    [1.35, 1.05],
    [4.6, 0.95],
  ] as Vec2[],
}
/** The two ends of the step in the side wall, on the front part and on the back part. */
export const cornerStep = [0, corner.step.deep].map((d) => {
  const [a, b] = [corner.cut[1], [1.75, 8] as Vec2]
  return inWall(a, b, corner.step.at, d)
}) as [Vec2, Vec2]
export const cornerAt = front(cornerId, 3, 5)
if (cornerAt) {
  const c = corner,
    at = cornerAt
  rings.push([
    cornerId,
    map(at, [
      [c.party, c.front],
      [c.party, c.wing.end],
      [c.wing.u[0], c.wing.end],
      [c.wing.u[0], c.back],
      c.side,
      cornerStep[1],
      cornerStep[0],
      c.cut[1],
      c.cut[0],
    ]),
  ])
}

export const youngCampusSolids = solids
