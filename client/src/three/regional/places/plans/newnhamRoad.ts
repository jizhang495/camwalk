import type { Vec2 } from '../../../../geo'
import { gardenWall } from '../../maltingPlan'
import { frameOf } from '../../solidSpans'
import { boxAt, ruler, type Corners } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Newnham Road from Sidgwick Avenue to the mill: lines on the road, the crossing with its
// signals, lamps, and the ground between the road and the mill pit. Views, all CC BY-SA 2.0
// on Geograph:
//   2972578 (Stephen McKay, 27 May 2012), 6627540 (5 October 2020) and 7272814 (4 September
//   2022, both John Sutton): the signals on the east side and the zigzag lines
//   6740730 (28 January 2021) and 6767172 (2 March 2021): the signal by the garden door, the
//   street cabinet, the lamp by the garden wall, the cycle hoops and the black rail by the water
//   6703305 (13 December 2020): cobbles under the hoops
//   7418712 (27 February 2023, all John Sutton): the timber fence along the mill pit
//   783153 (Mr Addlepated, 14 April 2008) and 5525588 (N Chadwick, 20 May 2017): the loading
//   bay before The Granta, and 6438338 (10 April 2020): yellow lines opposite
// Distances along the road are scaled by eye between the mapped corners, to about 1 m.

/** Along the mapped line from Sidgwick Avenue. West is on the right. */
export const street = ruler([
  [-303.3, 374.9],
  [-297, 406.6],
  [-269, 478.7],
  [-262.2, 497.5],
  [-261.1, 501.9],
  [-260.4, 509.8],
  [-260.8, 518.9],
  [-263, 526.5],
  [-267, 536.6],
  [-288.8, 565.6],
  [-311.4, 592.5],
])
export const half = 4
/** Middle of the crossing and half its width between the rows of studs. */
export const crossing = { s: 166.6, half: 1.35 }
/** Zigzag lines on both sides of it, from and to. */
export const zigzags: Vec2[] = [
  [147.2, 163.2],
  [170, 184],
]
/** Double yellow lines: side, from, to. They stop at the drives, the lane and the crossing. */
export const yellow: [side: -1 | 1, from: number, to: number][] = [
  [1, 79, 129.4],
  [1, 184.5, 206],
  [-1, 184.5, 206],
  [-1, 131, 146.5],
]
/** The bay before The Granta. */
export const bay = { from: 117.6, to: 130, wide: 1.95 }

type Post = { at: Vec2; yaw: number }
/** Signals: primary and secondary on the east side, one by the garden wall. Each has a head both ways. */
export const signals: Post[] = ([[164.4, -4.42], [169.2, -4.42], [168.7, 4.13]] as const).map(([s, r]) => ({ at: street.at(s, r), yaw: street.yaw(s) - Math.PI / 2 })) // prettier-ignore

const lampAt = (s: number, r: number): Post => ({
  at: street.at(s, r),
  yaw: street.yaw(s) + (r > 0 ? Math.PI : 0),
})
/** Tall columns at the kerb of the terrace, and one by the wall of the Malting House garden. */
export const lamps: Post[] = [lampAt(38, -4.3), lampAt(77.6, -4.3), lampAt(156.6, 5.5), lampAt(182, -4.35)]

const wall = frameOf(...gardenWall),
  wallYaw = Math.atan2(gardenWall[0][1] - gardenWall[1][1], gardenWall[1][0] - gardenWall[0][0])
/** Dark cabinet against that wall, a few metres south of the gable. */
export const cabinet = { at: wall(3.7, 0.24), yaw: wallYaw, wide: 0.86, deep: 0.4, high: 1.28 }

/** Flags between the pavement and the foot of the wall. */
export const wallFoot: Vec2[] = [
  ...[147.3, 149, 150.5, 152, 153.5, 155, 158, 161, 162.4].map((s) => street.at(s, 5.7)),
  wall(-3.17, -0.05),
  wall(9.9, -0.05),
]
/** Shrubs that show above the wall in 5466175 (25 March 2017) and 5396671 (17 February 2017). */
export const overWall: [x: number, z: number, wide: number, high: number][] = [
  [...wall(7, -1.15), 2.1, 2.75],
  [...wall(3.4, -1.25), 2.4, 3],
  [...wall(-3.6, -1.2), 2, 2.65],
]

/** Cycle hoops on the cobbles, across the row, and the number of bicycles at each. */
export const hoops: (Post & { bikes: number })[] = [2, 1, 0, 2, 1, 1, 0].map((bikes, i) => {
  const s = 141.2 + i * 1.18
  return { at: street.at(s, -7.05), yaw: street.yaw(s) + Math.PI / 2 - 0.3, bikes }
})
export const cobbles: Vec2[] = [
  ...[138.6, 142, 146, 149.4].map((s) => street.at(s, -5.8)),
  ...[149.8, 146, 142, 138.6].map((s) => street.at(s, -8.35)),
]
/** Black rail on posts between the cobbles and the water. */
export const rail: Vec2[] = [
  [-248.35, 505.6],
  [-248.5, 508.4],
  [-249.95, 517.3],
]
export const railHigh = 1.05
/** Timber fence between the lane to the mill and the pit. */
export const fence: Vec2[] = [
  [-249.05, 518.75],
  [-240.95, 525.95],
  [-236.6, 527.85],
  [-228.6, 531.05],
]
export const fenceHigh = 1.12
/** Low growth on the bank behind the rail: place, width and height. */
export const growth: [x: number, z: number, wide: number, high: number][] = [
  [-247.7, 508, 1.3, 0.8],
  [-248.2, 511.2, 1.1, 0.7],
  [-248.6, 513.8, 1.4, 0.95],
  [-248.9, 516, 1, 0.75],
]

export default {
  bounds: [-293, 409, -228, 569],
  // Crowns of the laser survey in the garden between the terrace and the river. The tall one
  // stands a few metres nearer to the houses than its crown, which leans over the water.
  trees: [
    [-235.2, 444.5, 12.7, 11],
    [-238.6, 421.5, 19, 10],
    [-242.5, 432, 7, 7],
    [-249, 462.5, 6.6, 5.2],
    [-243, 398, 7.7, 5.3],
  ],
  walls: [
    ['rail', rail, 0.08, railHigh],
    ['fence', fence, 0.12, fenceHigh],
  ],
  solids: [
    // The third signal stands at the kerb of a pavement 0.9 m wide. It is thin and has no solid.
    ...signals.slice(0, 2).map(({ at, yaw }, i) => ['signal-' + i, boxAt(at, yaw, 0.16, 0.16), 3.4]),
    ...lamps.map(({ at, yaw }, i) => ['lamp-' + i, boxAt(at, yaw, 0.18, 0.18), 7]),
    ['cabinet', boxAt(cabinet.at, cabinet.yaw, cabinet.wide, cabinet.deep), cabinet.high],
    ...overWall.map(([x, z, wide, high], i) => [
      'shrub-' + i,
      boxAt([x, z], wallYaw, 0.7 * wide, 0.7 * wide),
      high,
    ]),
    ...hoops.map(({ at, yaw, bikes }, i) => ['hoop-' + i, boxAt(at, yaw, bikes ? 1.7 : 0.78, bikes ? 0.7 : 0.1), bikes ? 1.05 : 0.8]), // prettier-ignore
  ] as [string, Corners, number][],
} satisfies PlacePlan
