import type { BuildingDetail } from './types'
import { gilbertWalls, rearDormer } from './gilbertJoinery'
import { crossGable, ridgeRoof } from './gilbertRoofs'

// The profile resembles the pair to the northwest, with a deeper
// setback of the main crest and a raised patch on the southeast rear.
const fabric = { wall: 'stock:#c8af88', upper: 'plaster:#e0d6bb', roof: 'slate:#956850', eaves: 5.84 }
const rise = 2.66
export default {
  id: 'w165739844',
  name: 'Gilbert Road paired gables above the bend',
  partOf: 'w165739819',
  view: [455.826, -1552.552, 448.007, -1544.958, 3.44],
  ...fabric,
  roofRise: rise,
  mass(k, { points: [a, b, c, d] }) {
    const wall = gilbertWalls(k, fabric)
    wall(
      b,
      c,
      [
        [-5.02, 2.62, 4],
        [-1.91, 1.78, 'porch', 0.046, '#4d3129'],
        [1.61, 1.71, 'porch', 0.08, '#263937'],
        [5.12, 2.83, 'bay'],
      ],
      [
        [-5.02, 2.37, 3],
        [-1.91, 1.31],
        [1.61, 1.16],
        [5.12, 2.41, 3],
      ],
      fabric.eaves,
      0.04
    )
    wall(c, d, [[2.68, 1.24]], [[0.99, 1.04]])
    wall(
      d,
      a,
      [
        [-5.48, 1.55],
        [-2.52, 2.47, 'glazed', 0.127],
        [2.14, 3.05, 'glazed', 0.059],
        [5.49, 1.42],
      ],
      [
        [-5.42, 1.36],
        [-2.46, 2.11],
        [1.72, 1.51],
        [4.67, 2.13],
      ],
      fabric.eaves,
      -6.93
    )
    wall(
      a,
      b,
      [
        [-2.57, 1.48],
        [-0.26, 0.83],
      ],
      [[0.34, 1.16]],
      fabric.eaves,
      5.46
    )
    ridgeRoof(k, [b, c, d, a], fabric.eaves, rise, fabric.roof, fabric.upper, 0.588, 2.76, 3.53)
    crossGable(k, b, c, -5.02, 4.14, fabric.eaves, 1.53, 6.68, fabric.upper, fabric.roof)
    crossGable(k, b, c, 5.12, 3.97, fabric.eaves, 1.51, 6.68, fabric.upper, fabric.roof)
    rearDormer(k, d, a, 2.98, 4.67, 1.36, 8.41)
    return true
  },
} satisfies BuildingDetail
