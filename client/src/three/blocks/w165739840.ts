import type { BuildingDetail } from './types'
import { gilbertWalls, rearDormer } from './gilbertJoinery'
import { between, lean, ridgeRoof, stack } from './gilbertRoofs'

// The high strip runs all the way to both gable ends. A much lower
// return projects southwest on just the southeast half of the plan.
const fabric = { wall: 'brick:#b4775e', upper: 'plaster:#e4dfcf', roof: 'slate:#a77459', eaves: 5.92 }
const rise = 3.08
export default {
  id: 'w165739840',
  name: 'Gilbert Road brick bays by the college drive',
  partOf: 'w165739819',
  view: [428.665, -1577.838, 420.206, -1569.959, 3.53],
  ...fabric,
  roofRise: rise,
  mass(k, { points: [a, b, c, d, e, f] }) {
    const side = between(c, d, 0.266)
    const wall = gilbertWalls(k, fabric)
    wall(
      d,
      e,
      [
        [-5.41, 1.65, 'porch', -0.016, '#344d45'],
        [-2.22, 3.09, 'bay'],
        [2.06, 3.01, 'bay'],
        [5.38, 1.71, 'entry', 0.063, '#68352d'],
      ],
      [
        [-5.48, 1.19],
        [-2.22, 3.09, 'bay'],
        [2.06, 3.01, 'bay'],
        [5.38, 1.42],
      ],
      fabric.eaves,
      0
    )
    wall(e, f, [[1.57, 1.26]], [[0.46, 0.98]], fabric.eaves, 4.78)
    wall(
      f,
      side,
      [
        [-4.87, 1.56],
        [-1.97, 2.46, 'glazed', 0.103],
      ],
      [
        [-4.86, 1.51],
        [-1.88, 2.04],
        [2.07, 2.17],
        [5.2, 1.17],
      ]
    )
    wall(side, d, [[-2.9, 1.58]], [[-0.44, 0.88]])
    ridgeRoof(k, [d, e, f, side], fabric.eaves, rise, fabric.roof, fabric.upper, 0.5, 0, 0)
    stack(k, d, e, 0, 4.72, 9.66, fabric.wall)
    rearDormer(k, f, side, 3.25, 4.31, 1.99, 8.67)
    wall(a, b, [[0.05, 1.44]], [], 2.91)
    wall(
      b,
      c,
      [
        [-1.79, 1.71],
        [0.95, 3.14, 'glazed', 0.034],
      ],
      [],
      2.91,
      2.99
    )
    wall(c, side, [[-0.6, 0.81]], [], 2.91)
    lean(k, [b, c, side, a], 2.91, 0.35, fabric.wall, 'metal:#79726c')
    return true
  },
} satisfies BuildingDetail
