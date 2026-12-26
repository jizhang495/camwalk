import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameOf, solidPost, type Solid } from './solidSpans'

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
/** Slated hood beside the brick tower at Napier Street. */
export const hood: Vec2[] = [
  [1146.1, -374.2],
  [1140.9, -373.85],
  [1140.75, -370.5],
]

/** The outline as a walker meets it. */
export const graftonRing: Vec2[] = !graftonMapped
  ? []
  : [
      ...squareShop.slice(2),
      point(1),
      point(2),
      ...chapel,
      ...outline.slice(6, 25),
      ...outline.slice(27, 66),
      north.east,
      north.west,
      ...hood,
      ...outline.slice(72, 100),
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

export const graftonEdges: Solid[] = !graftonMapped
  ? []
  : [
      ...[...square.columns, ...lane.columns].map((p, i) => solidPost('grafton-column-' + i, p, 0.62, 3.5)),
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
].map(([ring, corner]) => ({
  roof: [...(ring as Vec2[]), corner as Vec2],
  low: terrainHeight(...(corner as Vec2)) + 3.6,
  high: terrainHeight(...(corner as Vec2)) + 8,
}))
