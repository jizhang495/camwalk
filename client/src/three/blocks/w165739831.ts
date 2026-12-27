import type { BuildingDetail } from './types'
import { gilbertWalls, rearDormer } from './gilbertJoinery'
import { between, crossGable, lean, ridgeRoof, stack } from './gilbertRoofs'

// Keep the narrow tail at the southeast corner low. The high roof
// return ends well before it, level with the start of the garden wing.
const fabric = { wall: 'brick:#a8684e', upper: 'plaster:#f0ebdf', roof: 'slate:#9b6d56', eaves: 5.91 }
const rise = 3.09
export default {
  id: 'w165739831',
  name: 'Gilbert Road stepped roofs towards Milton Road',
  partOf: 'w165739819',
  view: [490.5, -1515.9, 467.7, -1496.4, 3.45],
  ...fabric,
  roofRise: rise,
  mass(k, { points: [a, b, c, d, e, f, g, h, i, j] }) {
    const m = between(i, j, 0.692),
      n = between(c, b, 0.065),
      q = between(e, f, 0.562)
    const wall = gilbertWalls(k, fabric)
    wall(
      h,
      i,
      [
        [-4.69, 2.98, 'bay'],
        [-1.57, 1.64, 'porch', 0.082, '#714130'],
        [1.49, 1.74, 'entry', 0.144, '#375550'],
        [4.79, 2.72, 4],
      ],
      [
        [-4.69, 2.46, 3],
        [-1.57, 1.41],
        [1.49, 1.5],
        [4.79, 2.41, 3],
      ],
      fabric.eaves,
      0.03
    )
    wall(
      i,
      m,
      [[1.84, 1.38]],
      [
        [0.72, 0.84],
        [3.33, 1.04],
      ],
      fabric.eaves,
      4.95
    )
    wall(
      m,
      n,
      [
        [2.39, 3.46, 'glazed', 0.038],
        [5.32, 1.71],
      ],
      [
        [-4.47, 2.11],
        [-1.49, 1.47],
        [1.66, 1.44],
        [4.69, 2.18],
      ]
    )
    wall(g, h, [], [[0, 0.61]])
    ridgeRoof(k, [h, i, m, n], fabric.eaves, rise, fabric.roof, fabric.upper, 0.5, 0, 3.97)
    crossGable(k, h, i, -4.69, 4.24, fabric.eaves, 1.49, 4.64, fabric.upper, fabric.roof)
    crossGable(k, h, i, 4.79, 3.94, fabric.eaves, 1.41, 4.52, fabric.upper, fabric.roof)
    stack(k, h, i, 0.025, 5.39, 9.35, fabric.wall)
    rearDormer(k, m, n, 3.41, 5.34, 1.77, 8.78)

    // The side steps out twice. The second projection is barely 1.6 m wide.
    wall(f, g, [[0, 1.26]], [[0, 1.03]])
    wall(
      q,
      f,
      [
        [-1.64, 1.66],
        [1.81, 1.04],
      ],
      [[0.32, 1.13]],
      fabric.eaves,
      4.17
    )
    wall(n, q, [], [[0.04, 0.92]])
    lean(k, [q, f, g, n], fabric.eaves, 1.43, fabric.upper, fabric.roof, true)
    wall(e, q, [], [], 2.24, -5.42)
    wall(c, d, [], [], 2.24)
    wall(d, e, [], [], 2.24)
    lean(k, [d, e, q, c], 2.24, 0.26, fabric.wall, 'metal:#746f64')

    wall(m, j, [[0.64, 1.46]], [], 2.56)
    wall(
      j,
      a,
      [
        [-1.79, 1.77],
        [1.11, 3.38, 'glazed', 0.124],
      ],
      [],
      2.56,
      -3.13
    )
    wall(a, b, [[-0.33, 1.52]], [], 2.56)
    lean(k, [j, a, b, m], 2.56, 1.09, fabric.wall, 'slate:#8e7162')
    return true
  },
} satisfies BuildingDetail
