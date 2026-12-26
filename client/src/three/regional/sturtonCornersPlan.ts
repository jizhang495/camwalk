import type { Feature, Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'
import { bayRing, solidQuad } from './solidSpans'

// Everything solid outside the mapped outlines of the six corner buildings of
// Sturton Street: the wall and gates of Hanley House, the yard gate of the Old
// Bakehouse, the garden wall of 102, the railings of 152 to 156 and the stair
// of 182. Map metres, so that the walk can use them without the models.
type Front = readonly [Vec2, Vec2]
/** Fronts from left to right as seen from the street, as in the map. */
export const fronts = {
  hanley: [
    [1515.8, -178.9],
    [1513.2, -189],
  ],
  bakehouse: [
    [1560.7, 15],
    [1559.8, 11.1],
  ],
  shop: [
    [1577.2, 46.8],
    [1578.9, 54.1],
  ],
  flats: [
    [1547.6, -88.6],
    [1551.3, -72.9],
  ],
  end: [
    [1532.2, -151.8],
    [1533.6, -145.9],
  ],
} as const satisfies Record<string, Front>
/** Map position of a point X metres along a front and Z metres before it. */
export function before([a, b]: Front, [x, z]: Vec2): Vec2 {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]),
    [c, s] = [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  return [a[0] + x * c - z * s, a[1] + x * s + z * c]
}

export type Piece = { from: Vec2; to: Vec2; high: number; deep: number }
const piece = (from: Vec2, to: Vec2, high: number, deep: number): Piece => ({ from, to, high, deep })
const chain = (points: Vec2[], high: number, deep: number) =>
  points.slice(1).map((to, i) => piece(points[i], to, high, deep))

/** The tall wall turns the corner of Geldart Street, the low one crosses the front. */
export const hanley = {
  tall: [
    piece([24.8, 1.98], [24.67, 2.95], 1.92, 0.24),
    ...chain(
      [
        [24.55, 3.8],
        [24.42, 4.2],
        [24.08, 4.5],
        [23.6, 4.6],
        [17.2, 4.3],
      ],
      1.92,
      0.24
    ),
  ],
  door: piece([24.67, 2.95], [24.55, 3.8], 1.86, 0.06),
  low: [piece([17.2, 4.3], [10.72, 4.08], 0.55, 0.24), piece([9.5, 4.04], [-0.2, 3.75], 0.55, 0.24)],
  gate: piece([10.62, 4.08], [9.6, 4.04], 1.15, 0.05),
}
/** Canted bays of Hanley House: their middles, half the width at the wall and in front, and the depth. */
export const hanleyBays = { at: [1.9, 8.5], half: 1.32, front: 0.72, out: 0.8 }
/** Its garden: a yew by root, height and radius, shrubs by root, width and height, and the rambler on the wall. */
export const hanleyGarden = {
  yew: [12.9, 1.6, 6.4, 1.65],
  shrubs: [
    [16.2, 2.6, 2.4, 2.9],
    [19.2, 2.7, 2.6, 2.7],
    [22, 2.9, 2.2, 2.5],
  ],
  rambler: [
    [23.6, 3.6, 1.7, 4],
    [21.6, 3.9, 2.4, 9],
    [19.2, 3.8, 2.2, 13],
  ],
} as const
/** Leaves stand out all round, so a plant is solid over seven tenths of its width. */
const plant = (x: number, z: number, wide: number, high: number) =>
  piece([x - 0.35 * wide, z], [x + 0.35 * wide, z], high, 0.7 * wide)
export const bakehouse = {
  gate: piece([4.1, -0.05], [4.95, 0.1], 1.95, 0.05),
  wall: piece([4.95, 0.1], [6.6, 0.42], 1.9, 0.24),
  fence: piece([6.6, 0.42], [9.3, 0.9], 1.75, 0.06),
}
export const shopWall = piece([7.52, -7.9], [7.62, -20.3], 2.2, 0.24)
export const railings = [
  piece([2.15, 0.6], [5.3, 0.6], 1.15, 0.24),
  piece([7.15, 0.6], [10.1, 0.6], 1.15, 0.24),
  piece([11.95, 0.6], [15.95, 0.6], 1.15, 0.24),
]
/** Steel stair against the north gable of 182. `foot` and `head` are metres behind the front. */
export const stair = { x: -0.62, wide: 0.95, foot: 1.5, head: 5.9, landing: 7.4, floor: 2.72 }
/** Where its strings leave 2 m to walk under. */
const under = stair.foot + ((stair.head - stair.foot) * 2.17) / stair.floor

const solids: [string, Front, Piece[]][] = [
  ['hanley', fronts.hanley, [...hanley.tall, hanley.door, ...hanley.low, hanley.gate]],
  ['bakehouse', fronts.bakehouse, Object.values(bakehouse)],
  ['shop', fronts.shop, [shopWall]],
  ['flats', fronts.flats, railings],
  ['stair', fronts.end, [piece([stair.x, -stair.foot], [stair.x, -under], 3, stair.wide)]],
  [
    'hanley-garden',
    fronts.hanley,
    [
      plant(hanleyGarden.yew[0], hanleyGarden.yew[1], 2 * hanleyGarden.yew[3], hanleyGarden.yew[2]),
      ...hanleyGarden.shrubs.map(([x, z, wide, high]) => plant(x, z, wide, high)),
      ...hanleyGarden.rambler.map(([x, z, wide]) =>
        piece([x - 0.4 * wide, z + 0.3], [x + 0.4 * wide, z + 0.3], 2.4, 0.5)
      ),
    ],
  ],
]
export const cornerEdges: (Feature & { height: number })[] = solids.flatMap(([name, front, pieces]) =>
  pieces.map(({ from, to, high, deep }, i) => ({
    ...boundarySpan(before(front, from), before(front, to), deep),
    id: `sturton-${name}-${i}`,
    height: high,
  }))
)
cornerEdges.push(
  ...hanleyBays.at.map((x, i) => {
    const [a, b, c, d] = bayRing(x, hanleyBays).map(([u, v]) => before(fronts.hanley, [u, -v]))
    return solidQuad(`sturton-hanley-bay-${i}`, [a, b, c, d], 3.9)
  })
)
