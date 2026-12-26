import type { Vec2 } from '../../geo'
import type { Tree } from './castleEndTrees'
import { fanshawe, look, rec } from './coleridgeRoadPlan'
import { boxAt, solids, type ParkedCar } from './laidStreet'
import type { PlacePlan } from './places'
import { offset, type Edge } from './yardPlan'

// What stands between the homes where Fanshawe Road and Ashbury Close join Coleridge Road, and in
// the gardens to the south. Photographs by John Sutton, CC BY-SA 2.0, geograph.org.uk/photo/:
// - 4761960 (10 December 2015): name plate, dark and crimson shrubs in the garden at the corner
// - 8333910 (4 June 2026): purple tree and cabinets on the east side
// - 5954367 (26 October 2018): cars before the pale pairs on the west side
// - 6725551 (N Chadwick, 29 November 2019): give-way lines
// Sizes are read from them. Places along the road are estimates to a few metres.

/** Name plate on short posts, on the edge of the garden at the corner. */
export const plate = { at: [1937.9, 1468.5] as Vec2, yaw: -0.213 }
export const shrubs: Edge[] = [
  {
    kind: 'leaves',
    line: [
      [1938.2, 1466.2],
      [1939.4, 1466.5],
    ],
    height: 1.5,
    depth: 1.1,
    tint: '#8a3a48',
  },
  {
    kind: 'leaves',
    line: [
      [1934.4, 1465.5],
      [1936.2, 1465.9],
    ],
    height: 2.3,
    depth: 1.2,
    tint: '#6d6a3a',
  },
]
export const purple: Tree = {
  at: [1960.1, 1456.4],
  h: 5,
  r: 2.2,
  clear: 1.5,
  girth: 0.12,
  tints: ['#84436f', '#74395f', '#8e4c6c', '#663452'],
  bark: '#574c47',
  limbs: 13,
  sprays: 40,
  size: 0.6,
  tight: 1,
  stems: 2,
}
/** Cabinets against the garden wall on the east side: place, height, colour. */
export const cabinets: [at: Vec2, high: number, tint: string][] = [
  [offset(rec, 2.4, 5.45), 1.25, '#c9ccc8'],
  [offset(rec, 3.7, 5.45), 0.95, '#3f5a48'],
]
export const cabinetYaw = look(rec, 3) + Math.PI / 2
export const cars: ParkedCar[] = [
  { at: [1907.5, 1583.1], yaw: -0.22, paint: 4 },
  { at: [1905, 1596.1], yaw: -0.22 + Math.PI, paint: 5 },
]
export const close: Vec2[] = [
  [1931.6, 1543.7],
  [1940.1, 1542.2],
]
/** Double broken lines at the mouths, over the half that leads out. */
export const giveWay: [line: Vec2[], s: number, span: Vec2][] = [
  [fanshawe, 104.9, [-2.6, -0.15]],
  [close, 3.3, [0.15, 2.4]],
]

export const guards = {
  walls: shrubs.map((edge, i): NonNullable<PlacePlan['walls']>[number] => [
    'shrub-' + i,
    edge.line,
    edge.depth!,
    edge.height,
  ]),
  solids: [
    ...solids.cars(cars),
    ...solids.posts('tree', [purple.at], 0.3, 3),
    ...cabinets.map(([at, high], i): NonNullable<PlacePlan['solids']>[number] => [
      'cabinet-' + i,
      boxAt(at, cabinetYaw, 0.76, 0.36),
      high,
    ]),
  ],
}
