import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameOf, solidPost, solidQuad, type Solid } from './solidSpans'

// Plan of the Grafton Centre, in the numbering of its mapped outline. Point i
// starts edge i, and every edge runs from left to right seen from outside. The
// drawing and the walls that a walker meets come from the same figures.
export const graftonId = 'w172147515'
const outline = region.buildings.find((b) => b.id === graftonId)?.points ?? []
/** Whether the map still has the outline which these figures describe. */
export const graftonMapped = outline.length === 103

/** A point s metres along an edge and `out` metres in front of it. */
export function along(edge: number, s: number, out = 0): Vec2 {
  const [x, z] = outline[edge],
    [u, v] = outline[(edge + 1) % outline.length]
  const l = Math.hypot(u - x, v - z)
  const [dx, dz] = [(u - x) / l, (v - z) / l]
  return [x + dx * s - dz * out, z + dz * s + dx * out]
}
export const point = (i: number): Vec2 => outline[i]

/** Move an open line sideways by `out`, keeping its corners sharp. */
export function shifted(path: Vec2[], out: number, closed = false): Vec2[] {
  const n = path.length
  const normal = (i: number): Vec2 => {
    const [a, b] = [path[(i + n) % n], path[(i + 1 + n) % n]]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(a[1] - b[1]) / l, (b[0] - a[0]) / l]
  }
  return path.map((p, i) => {
    const before = i || closed ? normal(i - 1) : normal(0),
      after = i < n - 1 || closed ? normal(i) : normal(n - 2)
    const f = out / (1 + before[0] * after[0] + before[1] * after[1])
    return [p[0] + (before[0] + after[0]) * f, p[1] + (before[1] + after[1]) * f]
  })
}

/** Shop windows set back behind the columns at Fitzroy Street, and at the corner of Fitzroy Lane. */
const deep = 2
export const square = {
  from: 26,
  to: 10.2,
  columns: [along(102, 30.4, -0.6), along(0, 3, -0.6), along(0, 7.4, -0.6)],
}
export const lane = { from: 0.7, to: 4.1, columns: [along(100, 2.6, -0.55), along(101, 0.4, -0.55)] }
const inner = (edges: [number, number], from: number, to: number): Vec2[] => [
  along(edges[0], from),
  along(edges[0], from, -deep),
  shifted([point(edges[0]), point(edges[1]), point(edges[1] + 1)], -deep)[1],
  along(edges[1], to, -deep),
  along(edges[1], to),
]
export const squareShop = graftonMapped ? inner([102, 0], square.from, square.to) : []
export const laneShop = graftonMapped ? inner([100, 101], lane.from, lane.to) : []

/** The front of the chapel-like café: a canted bay before a gable 1.5 m behind the outline. */
export const chapel: Vec2[] = graftonMapped
  ? [along(3, 0, -1.5), along(3, 3), along(3, 10.1), along(3, 13.1, -1.5)]
  : []
/** The ranges north of the car park stand in front of the mapped line. */
export const north = { east: [1204.7, -377.6] as Vec2, west: [1163.4, -375.2] as Vec2 }
/** The car park east of the centre. Its ramp is a circle where the map has seven sides. */
export const carParkId = 'r546315'
/** The shops below the car park in Wellington Street stand back behind columns, between two piers. */
const eastShops: Vec2[] = [
  [1234.75, -341.75],
  [1232.9, -373.6],
]
const eastColumns: Vec2[] = [
  [1234.42, -369.73],
  [1234.7, -365.75],
  [1234.9, -361.8],
  [1235.15, -357.8],
  [1235.4, -353.8],
  [1235.6, -349.8],
  [1235.87, -345.8],
]
export const drum = { x: 1218.05, z: -382.9, r: 11.05 }
export function rampLine(p: Vec2[]): Vec2[] {
  const angle = ([x, z]: Vec2) => Math.atan2(z - drum.z, x - drum.x)
  const from = angle(p[8]),
    to = angle(p[14]),
    n = 18
  const sweep = ((from - to) % (2 * Math.PI)) + (from < to ? 2 * Math.PI : 0)
  const round = Array.from({ length: n - 1 }, (_, i): Vec2 => {
    const t = from - (sweep * (i + 1)) / n
    return [drum.x + drum.r * Math.cos(t), drum.z + drum.r * Math.sin(t)]
  })
  return [p[7], p[8], ...round, p[14], p[15]]
}
const carPark = region.buildings.find((b) => b.id === carParkId)?.points ?? []
/** Its outline as a walker meets it, or none if the map has changed. */
export const carParkRing: Vec2[] =
  carPark.length === 18
    ? [...carPark.slice(0, 5), ...eastShops, ...rampLine(carPark), ...carPark.slice(16)]
    : []
/** Slated hood beside the brick tower at Napier Street. */
export const hood: Vec2[] = [
  [1146.1, -374.2],
  [1140.9, -373.85],
  [1140.75, -370.5],
]

/**
 * The low brick store beside the lane behind the flats, and the footbridge from their first floor to the
 * stair at its wall. The map joins all three in one outline, but the lane runs on below the bridge:
 * https://www.geograph.org.uk/photo/5630974 (1 August 2017) and /8142781 (22 July 2025).
 */
export const storeRing: Vec2[] = graftonMapped ? [...outline.slice(81, 89), [1083.1, -350.9]] : []
export const bridge = { west: 1083.4, east: 1086.7, front: -343.9, back: -350.7, deck: 3.35, foot: 1077.9, stair: [-349.35, -350.35] as Vec2 } // prettier-ignore
const stairCorner: Vec2 = [1086.95, -344.05]

/** The outline as a walker meets it. */
export const graftonRing: Vec2[] = !graftonMapped
  ? []
  : [
      ...squareShop.slice(2),
      point(1),
      point(2),
      ...chapel,
      ...outline.slice(6, 25),
      ...outline.slice(27, 56),
      [1237.35, -341.75],
      ...eastShops,
      ...outline.slice(58, 66),
      north.east,
      north.west,
      ...hood,
      ...outline.slice(72, 81),
      stairCorner,
      ...outline.slice(94, 100),
      point(100),
      ...laneShop,
      point(102),
      ...squareShop.slice(0, 2),
    ]

/** Deck-access flats over the shops: the whole front, with its bays and the roofs over the doors. */
export const flats = {
  from: [1110.2, -345.6] as Vec2,
  to: [1042.6, -341] as Vec2,
  bays: 13,
  hoods: [0.9, 6.2, 11.5, 28.6, 36.4, 44.2, 52, 59.8],
  hood: 3.4,
  reach: 1.7,
}
export const flatsFrame = frameOf(flats.from, flats.to)
export const flatsLong = Math.hypot(flats.to[0] - flats.from[0], flats.to[1] - flats.from[1])

const middle = ([a, b]: Vec2, [c, d]: Vec2): Vec2 => [(a + c) / 2, (b + d) / 2]
/** The store in convex pieces, the stair and the posts of the bridge. */
const storeSolids = ([a, b, c, d, e, f, g, h, i]: Vec2[]): Solid[] => [
  solidQuad('grafton-store-0', [b, c, d, e], 2.6),
  solidQuad('grafton-store-1', [e, f, g, h], 2.6),
  solidQuad('grafton-store-2', [h, i, a, b], 2.6),
  solidQuad('grafton-store-3', [b, e, h, middle(h, b)], 2.6),
  solidQuad('grafton-stair', [[bridge.foot - 0.3, bridge.stair[0]], [bridge.west, bridge.stair[0]], [bridge.west, bridge.stair[1]], [bridge.foot - 0.3, bridge.stair[1]]], 3.3), // prettier-ignore
  solidPost('grafton-bridge-west', [bridge.west + 0.1, bridge.back + 0.1], 0.26, 3),
  solidPost('grafton-bridge-east', [bridge.east - 0.1, bridge.back + 0.1], 0.26, 3),
]
export const graftonEdges: Solid[] = !graftonMapped
  ? []
  : [
      ...storeSolids(storeRing),
      ...[...square.columns, ...lane.columns].map((p, i) => solidPost('grafton-column-' + i, p, 0.62, 3.5)),
      ...eastColumns.map((p, i) => solidPost('grafton-east-column-' + i, p, 0.65, 4)),
      solidQuad('grafton-east-pier-north', [[1233.7, -373.7], [1235.6, -373.85], [1235.75, -371.4], [1234.3, -371.3]], 4), // prettier-ignore
      solidQuad('grafton-east-pier-south', [[1235.6, -341.8], [1237.4, -341.9], [1237.35, -344.35], [1235.9, -344.2]], 4), // prettier-ignore
      ...flats.hoods.flatMap((s, i) =>
        [0.12, flats.hood - 0.12].map((d, j) =>
          solidPost(`grafton-hood-${i}-${j}`, flatsFrame(s + d - flatsLong / 2, flats.reach - 0.12), 0.2, 2.4)
        )
      ),
    ]
/** First floor over the set-back shop windows. */
export const graftonCeilings = [
  ...(graftonMapped
    ? [
        [squareShop, point(0)],
        [laneShop, point(101)],
      ]
    : []),
]
  .map(([ring, corner]) => ({
    roof: [...(ring as Vec2[]), corner as Vec2],
    low: terrainHeight(...(corner as Vec2)) + 3.6,
    high: terrainHeight(...(corner as Vec2)) + 8,
  }))
  // The car park over the columns in Wellington Street
  .concat({
    roof: [...eastShops, [1235.5, -373.75], [1237.35, -341.75]],
    low: terrainHeight(...eastColumns[3]) + 3.6,
    high: terrainHeight(...eastColumns[3]) + 8,
  })
  // The footbridge over the lane
  .concat({
    roof: [[bridge.west, bridge.front], [bridge.east, bridge.front], [bridge.east, bridge.back], [bridge.west, bridge.back]], // prettier-ignore
    low: terrainHeight(bridge.west, -347) + 3,
    high: terrainHeight(bridge.west, -347) + 6.4,
  })
