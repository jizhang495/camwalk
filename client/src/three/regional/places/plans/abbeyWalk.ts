import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, kerbCars, wayFrame, type Edge } from '../../sturtonEdges'
import { rosaPoint } from '../../yorkMarksPlan'

// Abbey Walk before Rosa Terrace: cars along the east kerb, wheeled bins, and a planted bed at
// the south end. The road keeps its mapped line, which runs too near the fronts, so the bed is
// narrower than the forecourt in the photo. Photographs are in ../abbeyWalk.ts.
const line = wayFrame([
  [1542.3, -241.4],
  [1560.3, -184.6],
])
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
  bounds: [1550, -219, 1566, -181],
  walls: [['bed', bed, 0.24, 0.5]],
  solids: [
    ...carSolids(cars),
    ...bins.map(([at], i): [string, ReturnType<typeof box>, number] => ['bin-' + i, box(at, 0.27), 1.05]),
  ],
} satisfies PlacePlan
