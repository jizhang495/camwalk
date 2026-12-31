import type { Vec2 } from '../../geo'
import type { OpenFloor } from './homePlan'
import { frameAt } from './solidSpans'

// D06 B641, w33167535. Work from the Lensfield Road corner. As in
// w33167535, X runs towards the apse and V towards Hills Road (local -Z).
const at = frameAt([653.9, 569.6], -1.035841253)
export const churchAt = (x: number, v: number): Vec2 => at(x, -v)
export const centre = 12.95
export const porch = 3.95
export const screen = 8.2
export const arcade = [8.2, 12.3, 16.4, 20.5, 24.6, 28.7]
export const pews = Array.from({ length: 18 }, (_, i) => 10.02 + i * 0.94)
export const sideChairs = [11.82, 12.79, 13.76, 14.73, 15.7, 16.67, 17.64, 18.61, 19.58, 20.55, 21.52]
export const gates = [
  [5.18, 5.8],
  [7.35, 11.96],
  [13.94, 18.9],
  [20.4, 21.57],
]
export const rails = [porch - 1.47, porch, porch + 1.47]

export function rect(l: number, r: number, a: number, b: number): [Vec2, Vec2, Vec2, Vec2] {
  return [churchAt(l, a), churchAt(r, a), churchAt(r, b), churchAt(l, b)]
}

// The tower entrance has two separate arches and two inward-opening leaves.
// The tower stairs, baptistery, sanctuary and the ceremonial doors on
// Lensfield Road are not part of the public route.
export const routes: Vec2[][] = [-1, 1].flatMap((s) => {
  const x = porch + s * 0.78
  const aisle = s > 0 ? 19.65 : 6.57
  return [
    [churchAt(x, 33), churchAt(x, 23.65), churchAt(porch, 22), churchAt(porch, centre), churchAt(28.8, centre)],
    [
      churchAt(porch, centre),
      churchAt(porch, aisle),
      churchAt(9, aisle),
      churchAt(10, aisle + s * 0.15),
      churchAt(27.65, aisle + s * 0.15),
    ],
  ]
})

export function olemGround(ring: Vec2[]): OpenFloor {
  // Keep the hand-surveyed perimeter (including every projecting buttress)
  // except for the two old jambs. Continue along the inside of the walls.
  const jamb = ring.findIndex(([x, z]) => x === 679.88 && z === 559.86)
  const wall = [
    ...ring.slice(jamb + 2),
    ...ring.slice(0, jamb),
    churchAt(5.99, 28.12),
    churchAt(5.27, 27.16),
    churchAt(5.27, 26.02),
    churchAt(6.91, 26.02),
    churchAt(6.91, 21.56),
    churchAt(28.7, 21.56),
    churchAt(28.7, 17.48),
    churchAt(29.58, 17.48),
    churchAt(29.58, 8.42),
    churchAt(28.7, 8.42),
    churchAt(28.7, 5.2),
    churchAt(screen, 5.2),
    churchAt(screen, 0.98),
    churchAt(1.16, 0.98),
    churchAt(1.16, 20.84),
    churchAt(2.63, 20.84),
    churchAt(2.63, 27.16),
    churchAt(1.91, 28.12),
  ]
  return {
    solid: [
      wall,
      rect(porch - 0.22, porch + 0.22, 27.03, 27.47),
      ...arcade.flatMap((x) => [8.47, 17.43].map((v) => rect(x - 0.39, x + 0.39, v - 0.39, v + 0.39))),
      ...gates.map(([a, b]) => rect(screen - 0.08, screen + 0.08, a, b)),
    ],
    walks: routes,
    ceilings: [],
  }
}
