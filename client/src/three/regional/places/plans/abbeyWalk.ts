import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'
import { rosaPoint } from '../../yorkMarksPlan'

// Abbey Walk before Rosa Terrace: cars along the east kerb, wheeled bins, and a planted bed at
// the south end. The road keeps its mapped line, which runs too near the fronts, so the bed is
// narrower than the forecourt in the photo. Photographs are in ../abbeyWalk.ts.
export const axis: Vec2[] = [
  [1542.3, -241.4],
  [1560.3, -184.6],
]
const line = wayFrame(axis)
/**
 * West side: a tall hedge, and south of it paved standing for cars. The hedge is in the photo and in the
 * Environment Agency height survey of 11 December 2019, which shows it from 14 to 43 m, up to 2.6 m high.
 */
export const hedge: Vec2[] = [line(14, 5.5).at, line(29, 5.6).at, line(43.4, 5.5).at]
export const standing: Vec2[] = [line(45, 4).at, line(57, 4).at, line(57, 9.2).at, line(45, 9.2).at]
/** The drawn kerb is as far from the line as the map has it. */
const kerb: Edge = [
  [0, 2.95, 4],
  [60, 2.95, 4],
]
/** Going south, the terrace is on the left. */
export const cars = kerbCars(line, { [-1]: kerb, 1: kerb }, [
  [-1, 27.4, 4],
  [-1, 32.6, 1],
  [-1, 37.9, 0],
  [-1, 43.3, 5],
  [-1, 48.6, 2],
])
const {
  at: guestAt,
  along: [ax, az],
} = line(50.6, 6.7)
/** Nose to the road. */
export const guest = {
  centre: guestAt,
  along: [az, -ax] as Vec2,
  yaw: Math.atan2(az, -ax),
  paint: 6,
  scale: 0.94,
  height: 0.982,
}
export const bed: Vec2[] = [rosaPoint(34.95, -0.62), rosaPoint(37.45, -0.62)]
export const grasses: Vec2[] = [35.25, 35.9, 36.5, 37.1].map((u) => rosaPoint(u, -0.32))
/** Along the front, and the colour of the lid. */
export const bins: [at: Vec2, lid: string][] = [
  [rosaPoint(26.6, -0.42), '#24272b'],
  [rosaPoint(27.3, -0.42), '#2b4f8f'],
  [rosaPoint(33.6, -0.42), '#24272b'],
]
const box = ([x, z]: Vec2, r: number): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - r],
  [x + r, z - r],
  [x + r, z + r],
  [x - r, z + r],
]
export default {
  bounds: [1540, -236, 1567, -180],
  walls: [
    ['bed', bed, 0.24, 0.5],
    ['hedge', hedge, 0.9, 2.2],
  ],
  solids: [
    ...carSolids([...cars, guest]),
    ...bins.map(([at], i): [string, ReturnType<typeof box>, number] => ['bin-' + i, box(at, 0.27), 1.05]),
  ],
} satisfies PlacePlan
