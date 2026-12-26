import type { BuildingDetail } from './types'
import { gilbertWalls, rearDormer } from './gilbertJoinery'
import { ridgeRoof } from './gilbertRoofs'

// Two slightly raised patches at the road edge and a broad high area
// behind the ridge, unlike the outer cross-gables up the slope.
const fabric = { wall: 'brick:#b47458', upper: 'plaster:#e5deca', roof: 'slate:#936852', eaves: 5.89 }
const rise = 2.61
export default {
  id: 'w165739820',
  name: 'Gilbert Road broad bays below the bend',
  partOf: 'w165739819',
  view: [476.8, -1528.8, 460.7, -1515.4, 3.45],
  ...fabric,
  roofRise: rise,
  mass(k, { points: [a, b, c, d] }) {
    const wall = gilbertWalls(k, fabric)
    wall(
      b,
      c,
      [
        [-5.39, 1.74, 'entry', 0.019, '#494742'],
        [-2.07, 3.09, 'bay'],
        [2.2, 3.19, 'bay'],
        [5.54, 1.81, 'porch', 0.187, '#35515c'],
      ],
      [
        [-5.39, 1.48],
        [-2.07, 3.09, 'bay'],
        [2.2, 3.19, 'bay'],
        [5.54, 1.36],
      ],
      fabric.eaves,
      0.079
    )
    wall(c, d, [[1.46, 0.85]], [[0.07, 1.08]], fabric.eaves, 4.09)
    wall(
      d,
      a,
      [
        [-4.71, 2.24],
        [-1.92, 2.08, 'glazed', 0.11],
        [1.9, 2.73, 'glazed', 0.02],
        [5.28, 1.59],
      ],
      [
        [-5.2, 1.52],
        [-2.12, 2.22],
        [2.14, 2.05],
        [5.32, 1.4],
      ],
      fabric.eaves,
      6.98
    )
    wall(a, b, [[-1.93, 1.48]], [[0.48, 1.02]])
    ridgeRoof(k, [b, c, d, a], fabric.eaves, rise, fabric.roof, fabric.upper, 0.5, 0, 0)
    rearDormer(k, d, a, -3.37, 5.35, 1.12, 8.28)
    rearDormer(k, d, a, 2.42, 2.59, 1.33, 8.15)
    return true
  },
} satisfies BuildingDetail
