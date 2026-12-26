import type { Vec2 } from '../../geo'

// Plan of the Fisher Building of St John's College, for its model, its grounds
// and the walkers. U runs west from the edge of the cloister lawn and V runs
// north from the round-windowed octagon at its south end, both in metres.
// Outline: OpenStreetMap w158913929. Lines inside it follow the breaks in the
// Environment Agency 1 m surface, which stands 2 m west of the map here.
export const fisherId = 'w158913929'
const corner: Vec2 = [-194.3, -573.8]
const [c, s] = [0.97076, 0.24004]
export const toMap = ([u, v]: Vec2): Vec2 => [corner[0] - c * u + s * v, corner[1] - s * u - c * v]
/** Map position and rotation of a frame with X = -U and Z = -V. */
export const frame = { x: corner[0], z: corner[1], yaw: Math.atan2(-s, c) }
/** Metres between the levels here, above sea level, and the ground of the walk on the lawn. */
export const datum = 5.5

/** Outside corner of each pair of piers, from the south. */
export const pairs = [4.75, 11.1, 17.45, 23.8]
export const pierHalf = 1.05
export const pierCentre = 0.95

/** Octagon beside the entrance. It stands apart from the rest. */
export const lodge: Vec2[] = [
  [1.61, -2.25],
  [-1.15, -4.66],
  [-2.9, -4.64],
  [-2.86, -2.38],
  [0, 0],
]
/** Inner wall of the cloister from the doors northwards. One long face of each bay turns to the lawn. */
export const cloisterWall: Vec2[] = [
  [6.85, -4.7],
  [6.94, -2.33],
  [5.65, -2.3],
  [4.7, -0.55],
  [4.65, 1.5],
  ...pairs.slice(0, 3).flatMap((v): Vec2[] => [
    [5.15, v - 1.55],
    [4.25, v + 0.6],
    [5.15, v + 0.75],
  ]),
  [5.15, 22.04],
]
/** Way through below the link to New Court, between these values of V. */
export const passage = { south: -8.5, north: -6.2, east: 8.1, west: 15.35 }

/** Walls at the ground: the cloister, the entrance and the way below the link stay open. */
export const lowerRing: Vec2[] = [
  ...cloisterWall,
  [7.51, 22.04],
  [7.54, 20.9],
  [12.22, 21.08],
  [12.14, 22.03],
  [22.47, 22.15],
  [31.59, 14.03],
  [31.49, 6.53],
  [33, 5.13],
  [33.05, 3.26],
  [34.09, 2.49],
  [36.45, 2.42],
  [39.71, -1.06],
  [40.04, -6.81],
  [37.3, -8.71],
  [33.78, -8.77],
  [31.72, -6.71],
  [30.6, -5.9],
  [29.9, -6.67],
  [26.9, -6.67],
  [26.2, -5.8],
  [26.2, -1.8],
  [25.2, -1.8],
  [22.71, -4.38],
  [15.24, -4.59],
  [15.3, passage.north],
  [passage.east, passage.north],
  [8.02, -5.6],
]
/**
 * What stands on the ground, and the two ways through: past the entrance along the cloister, and
 * below the link. The ceilings are higher than those of the flats, so they have their own list.
 */
export const fisherGround = {
  solid: [lowerRing, lodge].map((ring) => ring.map((p) => toMap(p))),
  ceilings: [],
  walks: [
    [
      [4.4, -6.4],
      [3.2, -3.6],
      [3.2, 27.9],
    ],
    [
      [5.4, -7.6],
      [18, -7.3],
    ],
  ].map((line) => line.map((p) => toMap(p as Vec2))),
}

type Quad = [Vec2, Vec2, Vec2, Vec2]
const slab = (a: Vec2, b: Vec2, thick: number): Quad => {
  // From a to b with the thickness on the left of that direction in U and V.
  const d = Math.hypot(b[0] - a[0], b[1] - a[1])
  const n: Vec2 = [(-(b[1] - a[1]) / d) * thick, ((b[0] - a[0]) / d) * thick]
  return [a, b, [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]]
}
/** Two broad piers of one pair, on both outer sides of a square that stands on its corner. */
export function piers(v: number): [Quad, Quad] {
  const p = pierHalf,
    u = pierCentre
  const on = (side: -1 | 1, t: number): Vec2 => [u - p * t, v + side * p * (1 - t)]
  return [slab(on(-1, 0.76), on(-1, 0), 0.42), slab(on(1, 0), on(1, 0.76), 0.42)]
}
/** The last two posts, where the walk meets the piers of the Cripps Building. */
export const posts: Quad[] = [27.05, 27.75].map((v) => [
  [0.1, v],
  [0.42, v],
  [0.42, v + 0.32],
  [0.1, v + 0.32],
])

/** Seats of hardwood boards along the rough wall, one on each long face between the windows. */
export const bench = { long: 3.3, deep: 0.44, end: 0.35 }
export const rough = cloisterWall.slice(4)
/** Whether the face that ends at point i of the rough wall has the narrow window. */
export const windowFace = (i: number) => i % 3 === 2 && i < 10
/** Length of the seat on that face, or nothing. */
export const benchOn = (i: number) => {
  const [a, b] = [rough[i - 1], rough[i]],
    w = Math.hypot(b[0] - a[0], b[1] - a[1])
  return !windowFace(i) && w > 1.5 ? Math.min(bench.long, w - bench.end) : undefined
}
const benches: [string, Quad, number][] = rough.slice(1).flatMap((b, i): [string, Quad, number][] => {
  const a = rough[i],
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    long = benchOn(i + 1)
  if (!long) return []
  const on = (s: number): Vec2 => {
    const t = 0.5 + (s * long) / (2 * w)
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
  }
  return [['bench-' + i, slab(on(-1), on(1), bench.deep).map(toMap) as Quad, 0.8]]
})

const world = (q: Quad) => q.map(toMap) as Quad
/** What walkers go round in the open parts, each a convex outline. */
export const fisherSolids: [name: string, outline: Quad, height: number][] = [
  ...pairs.flatMap((v, i) => piers(v).map((q, j): [string, Quad, number] => [`pier-${i}-${j}`, world(q), 3])),
  ...posts.map((q, i): [string, Quad, number] => ['post-' + i, world(q), 3]),
  ...benches,
]

/** Ceilings over the open parts, in metres above the ground of the walk. */
export const fisherCeilings: { roof: Vec2[]; low: number; high: number }[] = [
  {
    roof: [
      [-0.4, 0],
      [5.1, 0],
      [4.4, 28.4],
      [-0.4, 28.4],
    ],
    low: 10.04,
    high: 10.6,
  },
  {
    roof: [
      [0, -4.7],
      [7, -4.7],
      [5.1, 0],
      [0, 0],
    ],
    low: 10.02,
    high: 10.6,
  },
  {
    roof: [
      [passage.east, passage.south],
      [passage.west, passage.south],
      [passage.west, passage.north],
      [passage.east, passage.north],
    ],
    low: 10.1,
    high: 14.4,
  },
].map(({ roof, low, high }) => ({
  roof: roof.map((p) => toMap(p as Vec2)),
  low: low - datum,
  high: high - datum,
}))
