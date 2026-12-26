import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The tarmac yard of Ainsworth Court. ../ainsworthCourt.ts draws it. The houses are in
// ../../streets/w3987061.ts.

type Quad = [Vec2, Vec2, Vec2, Vec2]
/** From the pavement of Ainsworth Street to the paths of 4 to 7. */
export const yard: Vec2[] = [
  [1681.6, 143.4],
  [1675.6, 143.2],
  [1666.2, 142.1],
  [1657.4, 141],
  [1656.6, 144.5],
  [1655.3, 150.2],
  [1653.1, 150],
  [1654.8, 133.6],
  [1656.4, 130.6],
  [1668.4, 131.6],
  [1669.3, 136.4],
  [1682.3, 138.2],
]
/** Low shrubs along the end of Rivar Place and beside the way in. */
export const bed: Vec2[] = [
  [1669.6, 135.2],
  [1678.9, 136.4],
  [1678.7, 137.6],
  [1669.4, 136.5],
]
/** Boards behind the south-west corner. */
export const boards: Vec2[] = [
  [1651.6, 150.7],
  [1655.6, 151.2],
  [1658, 151.5],
  [1658.3, 148.4],
]
const parked: [x: number, z: number, turn: number, paint: number][] = [
  [1660.2, 137.3, 97, 5],
  [1667.3, 135.1, 187, 2],
]
export const cars = parked.map(([x, z, turn, paint]) => ({
  centre: [x, z] as Vec2,
  yaw: Math.PI - (turn * Math.PI) / 180,
  scale: 1 - (paint % 3) * 0.058,
  height: paint % 2 ? 1.05 : 0.982,
  paint,
}))
const carSolid = ({ centre: [x, z], yaw, scale }: (typeof cars)[number]): Quad => {
  const [s, c] = [Math.sin(yaw), Math.cos(yaw)]
  const at = (u: number, v: number): Vec2 => [x + u * c + v * s, z - u * s + v * c]
  const long = 2.2 * scale
  return [at(-0.9, -long), at(0.9, -long), at(0.9, long), at(-0.9, long)]
}

export default {
  bounds: [1651, 130, 1683, 152],
  ways: ['w3987061'],
  unraised: ['w3987061'],
  walls: [
    ['bed', [[1670, 135.9], [1678.4, 137]], 0.8, 0.6], // prettier-ignore
    ['boards', boards, 0.12, 1.7],
  ],
  solids: cars.map((car, i): [string, Quad, number] => ['car-' + i, carSolid(car), 1.4]),
} satisfies PlacePlan
