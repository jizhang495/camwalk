import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { hytheGarden } from '../../portugalPlan'

// Ground of Portugal Place: the private garden behind bow-topped railings on the
// north arm, and the low walls with a hedge in front of Hythe House.
// https://www.geograph.org.uk/photo/7373042 (28 December 2022)
// https://www.geograph.org.uk/photo/6224647 (30 July 2019)
// The tree and its height follow the 2022 lidar surface.
export const garden: Vec2[] = [
  [98.9, -639.8],
  [115.9, -638.9],
  [104.1, -647],
  [103.2, -647.2],
  [98.9, -639.8],
]
const walls: [string, Vec2[], number, number][] = [['railings', garden, 0.12, 1.2]]
/** Low walls of Hythe House between their gates. */
export const hytheWalls: Vec2[][] = []
/** The hedge runs behind them. */
export const hytheHedge: Vec2[][] = []
if (hytheGarden) {
  const { at, d, gates, corner } = hytheGarden,
    stops = [0, ...gates.flat(), d],
    [a, b] = [at(0), at(d)],
    // Towards the houses from the wall.
    u: Vec2 = [(a[1] - b[1]) / -d, (b[0] - a[0]) / -d]
  const back = ([x, z]: Vec2): Vec2 => [x + u[0] * -0.42, z + u[1] * -0.42]
  for (let i = 0; i < stops.length; i += 2) {
    const [p, q] = [at(stops[i]), at(stops[i + 1])]
    hytheWalls.push([p, q])
    if (stops[i + 1] - stops[i] > 2) hytheHedge.push([back(p), back(q)])
  }
  hytheWalls.push([b, corner])
  walls.push(
    ...hytheWalls.map((line, i): [string, Vec2[], number, number] => ['hythe-wall-' + i, line, 0.26, 0.7]),
    ...hytheHedge.map((line, i): [string, Vec2[], number, number] => ['hythe-hedge-' + i, line, 0.5, 1.3])
  )
}
/** Black lamp columns. */
export const lamps: Vec2[] = [
  [87.3, -638.75],
  [113, -638.55],
]
/** Cycle stands beside the bar of the Maypole. */
export const stands: Vec2[] = [-628.8, -630, -631.2, -632.4].map((z) => [132.3, z])
const post = ([x, z]: Vec2, r: number, s = r): [Vec2, Vec2, Vec2, Vec2] => [
  [x - r, z - s],
  [x + r, z - s],
  [x + r, z + s],
  [x - r, z + s],
]

export default {
  bounds: [60, -649, 140, -585],
  trees: [[111.2, -640.5, 8.5, 5, 'Ilex']],
  walls,
  solids: [
    ...lamps.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['lamp-' + i, post(p, 0.1), 3.6]),
    ...stands.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => ['stand-' + i, post(p, 0.06, 0.42), 0.85]),
  ],
} satisfies PlacePlan
