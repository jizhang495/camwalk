import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, post, type Yard } from '../../yardPlan'

// The drive of Jesus College between its gate on Jesus Lane and East House.
//   https://www.geograph.org.uk/photo/5503395 (17 August 2017, the drive from the gate)
//   https://www.geograph.org.uk/photo/5382243 (14 January 2017, hedge and bicycles)
//   https://www.geograph.org.uk/photo/528570 (6 October 2002, gravel court and lantern)
//   https://cambridge2000.com/cambridge2000/html/0008/P8292222.html (29 August 2000)
// The hedges, the trees and the rows of cars stand where the Environment Agency
// first return survey has them, moved 2 m to the west like all places here.
// Estimated: the surface of the car park beyond the setts, the kinds and
// colours of the cars, the number of bicycles and the exact line of the kerbs.

/** Middle of the mapped drive, from the lane to the bend by East House. */
export const drive: Vec2[] = [
  [544.9, -445.8],
  [552, -484.9],
]
/** Metres from the lane, then to the east of the middle. */
export const at = (s: number, r: number) => offset(drive, s, r)
export const half = 1.8

/** Clipped hedge from the library to the drive. It hides the bicycles from the court. */
export const clipped: Vec2[] = [
  [528.6, -468.75],
  [537.4, -467.1],
  [545.4, -465.35],
]
/** Looser hedge along the drive, as far as the path below the library. */
export const loose: Vec2[] = [
  [545.95, -465.5],
  [545.9, -472.2],
  [546.9, -483.4],
]
/** The bicycles lean on a rail in front of the hedge: from, to and their distance from it. */
export const cycles = { from: 3.1, to: 15.1, out: 1.35, n: 25 }
export const board = { at: [545.75, -464.15] as Vec2, w: 0.62 }
export const lamps: [x: number, z: number, height: number][] = [
  // South of the hedge, seen from the east in 2000 and 2002.
  [534.4, -466.2, 4.2],
  // West of the drive, on the way to East House.
  [550.1, -494, 4.6],
]
/** Square timber posts at both ends of the setts. */
export const bollards: Vec2[] = [at(15.4, 2.05), at(29.6, 2.05)]

const north = -485
/** Cars in three rows. Their places are those of the survey. */
export const cars: Yard['cars'] = [
  parked([554, -469.9], [554, north], 3),
  parked([558.4, -469.8], [558.4, north], 0),
  parked([562, -469.6], [562, -440], 2),
  parked([568, -469.8], [568, north], 5),
  parked([572.3, -470.6], [572.3, north], 1),
  parked([586, -468.7], [585.4, north], 4),
  parked([565.8, -478.3], [565.8, -440], 1),
  parked([570, -478.2], [570.1, north], 4),
  parked([574, -476.8], [574.4, -440], 0),
  parked([578.2, -476.9], [578.4, -440], 3),
  parked([560.2, -461], [560.8, north], 4),
  parked([570, -462.4], [569.6, north], 2),
]
const standing = guards({ cars })

export default {
  bounds: [525, -496, 590, -453],
  ways: ['w86332914'],
  trees: [
    // Its branches hang over the drive in the view of 2017.
    [556.9, -479.9, 7.7, 7],
    // Beside the south gable of East House.
    [547.8, -518.8, 7.2, 7],
    [532.4, -488.2, 6.8, 5.5],
    // Evergreens on both sides of the garages. They stand above the lane wall.
    // https://www.geograph.org.uk/photo/7807571 (16 July 2023)
    [524.9, -461.3, 7.2, 5.5],
    [542.1, -458.3, 7.4, 6],
  ],
  walls: [
    ['clipped', clipped, 0.8, 1.3],
    ['loose', loose, 0.95, 1.15],
    [
      'bicycles',
      [offset(clipped, cycles.from - 0.3, cycles.out), offset(clipped, cycles.to + 0.3, cycles.out)],
      1.7,
      1,
    ],
  ],
  solids: [
    ...standing.solids,
    ['board', plot(board.at, 0, board.w + 0.1, 0.12), 0.9],
    ...lamps.map(([x, z, h], i): [string, ReturnType<typeof plot>, number] => ['lamp-' + i, post([x, z], 0.24), h]),
    ...bollards.map((p, i): [string, ReturnType<typeof plot>, number] => ['bollard-' + i, post(p, 0.24), 1.02]),
  ],
} satisfies PlacePlan as PlacePlan
