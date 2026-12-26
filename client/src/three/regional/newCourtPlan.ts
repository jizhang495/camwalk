import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import type { OpenFloor } from './homePlan'
import type { Floor } from './placeFloors'

// The plan of New Court at St John’s College, for its painters and for the
// people who walk through its cloister. Nothing here draws. U runs east along
// the south front and V runs south, out onto the lawn of the Backs.
export const origin: Vec2 = [-175.7, -508.8]
export const yaw = -Math.PI / 12
const [cos, sin] = [Math.cos(yaw), Math.sin(yaw)]
export const toMap = ([u, v]: Vec2): Vec2 => [origin[0] + u * cos + v * sin, origin[1] - u * sin + v * cos]
export const toPlan = ([x, z]: Vec2): Vec2 => [
  (x - origin[0]) * cos - (z - origin[1]) * sin,
  (x - origin[0]) * sin + (z - origin[1]) * cos,
]
/** Map height of zero on the measured heights of both buildings. */
export const datum = 2.15

/** The walk runs from the west pavilion to the east one, with the gatehouse across it. */
export const cloister = {
  west: -36.05,
  east: 34.95,
  /** Outer faces of the south wall and of the piers beside the court, and their thickness. */
  south: 2,
  north: -2.8,
  thick: 0.6,
  bays: 7,
  /** Clear half width of the court arches and of the windows in the south wall. */
  arch: 1.5,
  window: 0.92,
}
export const gatehouse = {
  west: -4.7,
  east: 4.6,
  middle: -0.05,
  south: 3.62,
  north: -4.2,
  /** Clear half widths of the arch to the Backs, to the court and across the walk. */
  front: 1.97,
  back: 1.75,
  side: 1.62,
}

/** The square block in the middle of the ranges, with the way through it from the gate to the garden. */
export const tower = {
  axis: -0.2,
  west: -10.1,
  east: 9.67,
  south: -19.42,
  north: -38.2,
  /** Where the way comes out, and its clear half width. */
  walk: -0.2,
  half: 0.93,
}

/** Floor of the walk above the datum. It falls a little from the gate to both ends. */
export const paved = (u: number) =>
  0.21 - 0.12 * Math.max(0, Math.min(1, -(u - gatehouse.west) / 31)) - 0.02 * Math.max(0, (u - 4.6) / 30)

/** The middle of each pier, from the gatehouse to the pavilion. Both ends are half piers. */
export function piers(side: -1 | 1): number[] {
  const [from, to] = side < 0 ? [cloister.west, gatehouse.west] : [gatehouse.east, cloister.east]
  return Array.from({ length: cloister.bays + 1 }, (_, i) => from + ((to - from) * i) / cloister.bays)
}

const rect = (w: number, e: number, n: number, s: number): Vec2[] =>
  [
    [w, n],
    [w, s],
    [e, s],
    [e, n],
  ].map((p) => toMap(p as Vec2))

/** Everything in the cloister and the gatehouse that stands on the ground. */
const solid: Vec2[][] = []
for (const side of [-1, 1] as const) {
  const [from, to] = side < 0 ? [cloister.west, gatehouse.west] : [gatehouse.east, cloister.east]
  solid.push(rect(from, to, cloister.south - cloister.thick, cloister.south + 0.5))
  const middles = piers(side),
    bay = middles[1] - middles[0]
  middles.forEach((u, i) => {
    const l = i ? u - bay / 2 + cloister.arch : u,
      r = i < cloister.bays ? u + bay / 2 - cloister.arch : u
    solid.push(rect(l, r, cloister.north - 0.55, cloister.north + cloister.thick))
  })
  const g = gatehouse,
    out = side < 0 ? g.west - 0.2 : g.east + 0.2,
    edges = (half: number): Vec2 => (side < 0 ? [out, g.middle - half] : [g.middle + half, out])
  const walk = (cloister.north + cloister.thick + cloister.south - cloister.thick) / 2
  solid.push(rect(...edges(g.front), walk + g.side, g.south + 0.75))
  solid.push(rect(...edges(g.back), g.north - 0.6, walk - g.side))
}
const middle = (cloister.north + cloister.thick + cloister.south - cloister.thick) / 2
/** The ways through the walls: along the walk, through the gate and on through the tower. */
const line = (...points: Vec2[]) => points.map(toMap)
const along = line([cloister.west + 0.7, middle], [gatehouse.middle, middle], [cloister.east - 0.7, middle]),
  gateWay = line([gatehouse.middle, 7.4], [gatehouse.middle, middle], [gatehouse.middle, -9]),
  towerWay = line([tower.walk, tower.south + 1.9], [tower.walk, tower.north - 1.6])

/** What is left of an outline on one side of a line that runs north and south. */
function beside(outline: Vec2[], u: number, side: -1 | 1): Vec2[] {
  const out = (p: Vec2) => (p[0] - u) * side
  return outline.flatMap((a, i) => {
    const b = outline[(i + 1) % outline.length],
      [d, e] = [out(a), out(b)],
      t = d / (d - e)
    const cut: Vec2[] = d > 0 !== e > 0 ? [[u, a[1] + t * (b[1] - a[1])]] : []
    return d > 0 ? [a, ...cut] : cut
  })
}
const ranges = (region.buildings.find((b) => b.id === 'w158913912')?.points ?? []).map(toPlan)
/**
 * Garden side of the link east of the tower, with the corner of the river end. Between these
 * points newCourtRanges.ts draws straight walls where the map has a step, so the outline of
 * the walkers takes the drawn corners.
 */
export const eastLink: Vec2[] = [
  [36, -44.1],
  [37, -38.6],
  [37, -37.45],
  [11.51, -37.45],
]
if (ranges.length) ranges.splice(35, 5, ...eastLink)

/** Walkers can pass through both buildings. Each entry lists the parts of its outline that stay solid. */
export const newCourtOpen: Record<string, OpenFloor> = {
  w158913917: { solid, ceilings: [], walks: [along, gateWay] },
  w158913912: {
    solid: ([-1, 1] as const).map((s) => beside(ranges, tower.walk + s * tower.half, s).map(toMap)),
    ceilings: [],
    walks: [towerWay],
  },
}

/** Treads in front of the gate, from the gravel up to the hall. */
export const steps = { half: 2.25, foot: 6.35, tread: 0.62, count: 3, top: gatehouse.south + 0.55 }
const lawn = -0.17

/** Paving of the walk and the gate hall, with the flight up to it from the Backs. */
export const cloisterFloors: Floor[] = [
  // Anticlockwise from above, with the open court side as the edge c–d.
  ...(
    [
      [cloister.west + 0.05, gatehouse.west],
      [gatehouse.west, gatehouse.east],
      [gatehouse.east, cloister.east - 0.05],
    ] as Vec2[]
  ).map(([w, e], i): Floor => {
    const hall = i === 1,
      s = hall ? steps.top : cloister.south - cloister.thick,
      n = hall ? gatehouse.north - 0.35 : cloister.north - 0.1
    return { way: 'w158913917-floor', corners: plate(w, e, s, n, (u) => paved(u)), rails: 0 }
  }),
  {
    way: 'w158913917-steps',
    corners: plate(
      gatehouse.middle - steps.half,
      gatehouse.middle + steps.half,
      steps.foot,
      steps.top,
      (_, v) => (v > steps.top + 0.01 ? lawn : paved(0))
    ),
    rails: 0,
  },
]
function plate(
  w: number,
  e: number,
  s: number,
  n: number,
  height: (u: number, v: number) => number
): Floor['corners'] {
  return [
    [w, s],
    [e, s],
    [e, n],
    [w, n],
  ].map(([u, v]) => {
    const [x, z] = toMap([u, v])
    return [x, datum + height(u, v), z]
  }) as Floor['corners']
}

/**
 * What closes the ways through both buildings from above, as ceilings for the camera, in map
 * metres. Each stands a little below the crown of the vault that is drawn there.
 */
export const newCourtCeilings = (
  [
    [[tower.walk - tower.half, tower.walk + tower.half], [tower.north, tower.south + 0.45], 2.75, 17],
    [[gatehouse.west, gatehouse.east], [gatehouse.north, gatehouse.south], 6.5, 12],
    [[cloister.west, gatehouse.west], [cloister.north, cloister.south], 4.8, 6.6],
    [[gatehouse.east, cloister.east], [cloister.north, cloister.south], 4.8, 6.6],
  ] as [Vec2, Vec2, number, number][]
).map(([[w, e], [n, s], low, high]) => ({
  roof: [[w, s] as Vec2, [e, s] as Vec2, [e, n] as Vec2, [w, n] as Vec2].map(toMap),
  low: datum + low,
  high: datum + high,
}))
