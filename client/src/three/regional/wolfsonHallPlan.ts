import type { Vec2 } from '../../geo'
import { ruler } from './laidStreet'

// The map follows the upper Hall. At ground level the closed rooms
// stand behind the piers, leaving a walk round three sides. Keep both
// ends of the western annexe joined to the adjacent range.
// https://www.geograph.org.uk/photo/8138691
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3771-1024x683.jpg
export const hallFront = ruler([
  [-1137.8, 608.7],
  [-1120.5, 611.7],
])
const { long: w, at } = hallFront
export const recess = 2.26,
  landing = 0.18,
  soffit = 3.05,
  annexe = -29.4,
  pier = 0.64
export const piers: Vec2[] = [
  [1.2, -0.38],
  ...[1, 2, 3, 4].map((i): Vec2 => [(i * w) / 5, -0.38]),
  [w - 1.2, -0.38],
]
for (let i = 1; i <= 8; i++) {
  const z = -0.38 - 3.5 * i
  piers.push([0.38, z])
  if (i < 8) piers.push([w - 0.38, z])
}
const footprint = (x: number, X: number, z: number, Z: number) => [
  ...at(x, Z),
  ...at(X, Z),
  ...at(X, z),
  ...at(x, z),
]
const half = pier / 2
export const wolfsonHallWalls = {
  w24620505: {
    corners: 13,
    ring: [
      ...at(recess, -recess),
      ...at(w - recess, -recess),
      ...at(w - recess, annexe),
      ...at(w + 0.35, annexe),
      ...at(w + 0.35, -40.4),
      ...at(-0.2, -40.4),
      ...at(-0.2, -37.7),
      ...at(-9.2, -37.7),
      ...at(-9.2, -27.8),
      ...at(-0.2, -27.8),
      ...at(-0.2, annexe),
      ...at(recess, annexe),
    ],
    parts: piers.map(([x, z]) => footprint(x - half, x + half, z - half, z + half)),
    above: [[soffit, 7.55, footprint(0, w, annexe, 0)]] as [number, number, number[]][],
  },
}
