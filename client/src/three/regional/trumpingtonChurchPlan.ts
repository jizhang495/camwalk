import type { Vec2 } from '../../geo'
import type { OpenFloor } from './homePlan'
import { frameAt } from './solidSpans'

// D05 B822, St Mary and St Michael w150907265. +X points to the altar.
// Compared with the 18-point OSM building the EA TL4050 composite puts
// the tower centre about 2.5 m east and 4.8 m south. The photos fit its
// 23 m crown, the lead nave and the much lower tiled chancel together.
export const origin: Vec2 = [-630.2, 3347.36]
export const yaw = -0.031
export const atChurch = frameAt(origin, yaw)
export const tower = 3.4
export const nave = 22.2
export const east = 34.9
export const half = 3.64
export const aisle = 7.33
export const chapel = 11.46
export const transept = 13.02
export const porch = 11.39
export const door = 1.79
export const arcade = Array.from({ length: 6 }, (_, i) => tower + (i * (nave - tower)) / 5)
export const banks = [
  [6.09, 6],
  [12.62, 9],
] as const
// The north-east bank ends before the outer arcade pier. Its other
// opening contains the canopied tomb, leaving this passage to the chapel.
export const aisleCount = (n: number, s: number) => (s < 0 && n === 9 ? 5 : n)
export const stride = 0.849
export const westPath: Vec2[] = [
  [-638.8, 3342.7],
  [-638.4, 3348],
  atChurch(-tower - 1.45, 0),
  atChurch(-tower, 0),
]
export const northPath: Vec2[] = [[-621.2, 3328.8], [-621.3, 3334.5], atChurch(porch, -9.1)]

function rect(a: number, b: number, c: number, d: number): Vec2[] {
  return [atChurch(a, c), atChurch(a, d), atChurch(b, d), atChurch(b, c)]
}

export const trumpingtonChurchGround: OpenFloor = {
  solid: [
    // North-west vestry, south-west stair turret and the screened
    // tower stairs remain shut. Access to the ground floor is via
    // the west door, under the organ. The north door awaits alterations.
    rect(-2.76, tower, -5.96, -tower),
    rect(-3.25, -1.12, tower, 5.18),
    ...[-1, 1].flatMap((s) => [
      rect(-tower, tower, s * 2.6, s * tower),
      rect(-tower, -tower + 0.71, (s * door) / 2, s * tower),
      rect(tower - 0.66, tower + 0.19, s * 1.87, s * aisle),
      rect(tower, transept, s * (aisle - 0.52), s * aisle),
      rect(transept, nave, s * (chapel - 0.52), s * chapel),
      rect(transept, transept + 0.52, s * aisle, s * chapel),
      rect(nave - 0.59, nave, s * 2.4, s * chapel),
      rect(nave, east, s * (half - 0.54), s * half),
      rect(porch - 1.63, transept, s * aisle, s * 9.2),
      ...arcade.slice(1, -1).map((x) => rect(x - 0.326, x + 0.326, s * 3.4 - 0.326, s * 3.4 + 0.326)),
      rect(17.27, 17.95, s * 7.19 - 0.35, s * 7.19 + 0.35),
      ...[-tower + 0.41, tower - 0.41].map((x) => rect(x - 0.415, x + 0.415, s * tower, s * 4.29)),
      rect(-tower - 0.98, -tower, s * 2.54, s * 3.41),
      // The projecting chapel and east buttresses are indexed separately
      // in trumpingtonChurchyard, beyond the mapped church outline.
      rect(7.11, 7.68, s * aisle, s * (aisle + 0.52)),
    ]),
    rect(east - 0.54, east, -half, half),
  ],
  walks: [
    [[-647.8, 3316.7], [-635, 3324.3], [-638.5, 3337.7], ...westPath, atChurch(31.07, 0)],
    ...[-1, 1].map((s) => [
      atChurch(4.88, 0),
      atChurch(4.88, s * 4.36),
      atChurch(11.84, s * 4.36),
      atChurch(11.84, 0),
    ]),
    [atChurch(20.16, 0), atChurch(20.16, 4.36), atChurch(11.84, 4.36)],
    [atChurch(11.84, -4.36), atChurch(16.76, -4.36), atChurch(16.76, -9.12)],
    [atChurch(20.16, 4.36), atChurch(20.16, 9.12)],
  ],
  ceilings: [],
}
