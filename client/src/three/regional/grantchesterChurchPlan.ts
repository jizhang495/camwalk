import type { Vec2 } from '../../geo'
import type { OpenFloor } from './homePlan'
import { frameAt } from './solidSpans'

// w34617230, St Andrew and St Mary. X runs towards the altar, Z towards
// the south aisle, from the east face of the tower. The 1 m EA composite
// (TL4055) puts the tower north-east of the narrow map projection and
// also resolves the north porch, which is missing from the OSM outline.
export const origin: Vec2 = [-1524.85, 2802.73]
export const yaw = -0.035
export const churchAt = frameAt(origin, yaw)
export const tower = 5.58
export const nave = 19.08
export const east = 29.47
export const half = 3.82
export const aisle = 7.62
export const choir = 3.07
export const porch = 1.36
export const door = 1.62
export const entry = -6.22
export const arcade = 3.38
export const piers = [0.4, 4.97, 9.54, 14.11, 18.68]

// Furniture shares the churchyard plan's low solids. A walk through
// the porch turns into the main aisle clear of the organ and the pews.
export const pews = Array.from({ length: 12 }, (_, i) => 5.12 + i * 0.94)
export const stalls = [20.74, 23.45]
export const path: Vec2[] = [
  [-1529.8, 2757.8],
  [-1527.5, 2767.5],
  [-1531.1, 2776.4],
  [-1531.1, 2780.6],
  [-1529.6, 2786.3],
  [-1523.3, 2794.9],
  churchAt(porch, entry),
]

const rect = (l: number, r: number, back: number, front: number) => [
  churchAt(l, back),
  churchAt(l, front),
  churchAt(r, front),
  churchAt(r, back),
]

export const grantchesterChurchGround: OpenFloor = {
  solid: [
    rect(-tower, 0.34, -tower / 2, tower / 2),
    rect(0, 0.46, -half, aisle),
    rect(0, porch - door / 2, -half, -half + 0.54),
    rect(porch + door / 2, nave, -half, -half + 0.54),
    rect(porch - 1.23, porch - door / 2, entry, -half),
    rect(porch + door / 2, porch + 1.23, entry, -half),
    rect(0, nave, aisle - 0.52, aisle),
    rect(nave - 0.5, nave, 1.96, aisle),
    rect(nave - 0.5, nave, -half, -1.96),
    rect(nave, east, -choir, -choir + 0.5),
    rect(nave, east, choir - 0.5, choir),
    rect(east - 0.5, east, -choir, choir),
    ...piers.slice(1, -1).map((x) => rect(x - 0.29, x + 0.29, arcade - 0.29, arcade + 0.29)),
    ...[-1, 1].flatMap((side) => [
      ...[-tower + 0.32, -0.32].map((x) => rect(x - 0.34, x + 0.34, side * 3.25 - 0.48, side * 3.25 + 0.48)),
      rect(-tower - 0.96, -tower, side * 2.47 - 0.34, side * 2.47 + 0.34),
      ...[nave + 3.19, nave + 6.85, east - 0.3].map((x) =>
        rect(x - 0.28, x + 0.28, side * 3.42 - 0.35, side * 3.42 + 0.35)
      ),
    ]),
    ...piers.map((x) => rect(x - 0.28, x + 0.28, aisle, aisle + 0.53)),
  ],
  walks: [
    [...path, churchAt(porch, 0), churchAt(26.15, 0)],
    [churchAt(3.66, 0), churchAt(3.66, 4.62), churchAt(17.24, 4.62), churchAt(17.24, 0)],
  ],
  ceilings: [],
}
