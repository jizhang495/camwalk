import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'
import { plot, post, type Quad } from './yardPlan'

// Shape of the car park of the Beehive Centre as plain data, and the parts of it that stop a walker.
export type Park = {
  /** Outline of the asphalt. It runs on under the pavements before the shops. */
  ground: Vec2[]
  /** Rows of bays: both corners on the aisle, their side of it, the depth and the number of bays. */
  rows: [Vec2, Vec2, side: number, deep: number, count: number][]
  /** Paved ends of the rows, with a low kerb. */
  islands: Vec2[][]
  hedges: [from: Vec2, to: Vec2, wide: number, high: number][]
  /** Small beds round the trees that the map has. */
  pits: Vec2[]
  /** Black posts with one or two globes, and the direction of the row they stand in. */
  lamps: [Vec2, yaw: number, globes: number][]
  cars: [Vec2, yaw: number, paint: number, scale: number][]
  /** Rows of cycle stands. */
  stands: [Vec2, Vec2, count: number][]
}

/** The stands of one row, with the yaw of the row. */
export function* standsIn([a, b, count]: Park['stands'][number]) {
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1)
    yield { at: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] as Vec2, yaw, i }
  }
}

export const parkWalls = ({ hedges }: Park): NonNullable<PlacePlan['walls']> =>
  // Leaves stand out a little from the part that stops a walker.
  hedges.map(([a, b, wide, high], i) => ['hedge-' + i, [a, b], wide - 0.1, high])

type Solids = NonNullable<PlacePlan['solids']>
export const parkSolids = ({ lamps, cars, stands }: Park): Solids => [
  ...lamps.map(([at], i): Solids[number] => ['lamp-' + i, post(at, 0.2), 4]),
  ...cars.map(([at, yaw, , scale], i): Solids[number] => ['car-' + i, plot(at, yaw, 1.8, 4.4 * scale), 1.45]),
  ...stands.flatMap((row, j) =>
    [...standsIn(row)].map(({ at, yaw, i }): Solids[number] => [
      `stand-${j}-${i}`,
      plot(at, yaw, 0.12, 0.8) as Quad,
      0.8,
    ])
  ),
]
