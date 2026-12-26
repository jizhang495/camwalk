import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Street lamps of Gwydir Street: four against the walls of the west side, one on
// the east side and three at its north end, and a garden wall. ../gwydirWest.ts
// draws them with the yellow lines.
//
// The map leaves a pavement of 1.4 m here, so the columns touch the walls as
// they do in the photographs. `posts` in a street file stand behind the kerb.
export type Lamp = {
  at: Vec2
  /** Towards the road, as a direction on the map. */
  out: Vec2
  /** Slanting arm below the lantern. Without one it sits right on the column. */
  arm?: number
  /** Round sign of the 20 mph zone. */
  limit?: true
  /** Height of the column. The others are 5.3 m, or 5 m below an arm. */
  tall?: number
  /** No solid of its own. */
  free?: true
}
export const lamps: Lamp[] = [
  // Between the door and the window of No. 61: https://www.geograph.org.uk/photo/4829543
  { at: [1490.11, 120.65], out: [1, -0.026] },
  // Between Nos. 75 and 77: https://www.geograph.org.uk/photo/5252330
  { at: [1489.89, 157.22], out: [0.993, 0.121], limit: true },
  // Between Nos. 87 and 89: https://www.geograph.org.uk/photo/854154
  { at: [1486.16, 191.35], out: [0.993, 0.117] },
  // Between the door and the window of No. 103, in the same view. The wall alone keeps walkers off it.
  // With a guard here the checks would look for a way through the shut gate beside it.
  { at: [1482.77, 220.26], out: [0.993, 0.118], arm: 0.42, free: true },
  // At the south end of No. 50, before its rendered gable: https://www.geograph.org.uk/photo/4829543
  { at: [1497.86, 82.6], out: [-0.989, 0.147] },
  // By the hedge of No. 12: https://www.geograph.org.uk/photo/1606598
  { at: [1476.3, -26], out: [-0.978, 0.207], arm: 0.42 },
  // Beside the former shop on the corner of Norfolk Street: https://www.geograph.org.uk/photo/5293470
  { at: [1469.93, -57], out: [-0.995, -0.1] },
  // The tall one behind the bed of the closure: https://www.geograph.org.uk/photo/8292949
  { at: [1477.5, 12.2], out: [0.983, -0.186], tall: 6.9 },
]

/**
 * Low yellow wall in front of Nos. 71 and 73, open at both doors:
 * https://www.geograph.org.uk/photo/5252330 and https://www.geograph.org.uk/photo/5369307
 */
export const wall = { deep: 0.23, high: 0.68 }
export const walls: [Vec2, Vec2][] = [
  [
    [1490.3, 153.22],
    [1490.32, 150.65],
  ],
  [
    [1490.27, 147.5],
    [1490.2, 144.55],
  ],
]

const square = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1463, -58, 1499, 293],
  walls: walls.map((line, i) => ['wall-' + i, line, wall.deep, wall.high]),
  solids: lamps.flatMap(({ at, free }, i) =>
    free ? [] : [['lamp-' + i, square(at, 0.08), 3] as [string, ReturnType<typeof square>, number]]
  ),
} satisfies PlacePlan
