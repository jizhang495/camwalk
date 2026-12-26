import { yawOf } from '../roadPlan'
import { boardDoor, slateHip, workshopLight, yardWall } from './greenYards'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

const paint = 'enamel:#e2d9be'
const jade = 'enamel:#455e5b'

export default {
  id: 'w1288648588',
  name: 'Green Street south yard',
  view: [151.724, -284.586, 147.557, -292.473, 3.34],
  eaves: 6.8,
  wall: 'stock:#d8c8a8',
  roof: 'metal:#827d74',
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (z > -293) {
      // The wide face into the court. A tall separate stair light breaks
      // the line of the upper windows at the east end.
      yardWall(k, w, h, -w / 2 + 0.212)
      boardDoor(k, -2.651, true, jade)
      workshopLight(k, 0.605, 1.937, 1.704, 1.333, jade)
      for (const u of [-2.651, 0.605]) workshopLight(k, u, 4.985, 2.159, 1.671, paint)
      k.box(2.423, 3.52, 0.047, 0.398, 6.237, 0.175, 'stock:#cdbb97')
      k.box(2.423, 3.462, 0.111, 0.453, 0.157, 0.128, 'brick:#b5755e')
      k.box(3.76, 3.429, 0.028, 1.189, 2.425, 0.094, '#51483c')
      sashWindow(k, 3.76, 3.429, 0.075, 1.012, 2.263, 2, '#e0d7bc')
      k.box(3.76, 2.179, 0.083, 1.349, 0.105, 0.203, 'portland:#cfbfa3')
      k.box(3.76, 4.738, 0.026, 1.41, 0.221, 0.124, 'brick:#b5755e')
    } else if (x > 149) {
      // The first two metres are against the Market Passage return.
      k.at(1.02, 0, 0, 0, () => {
        yardWall(k, w - 2.04, h, 2.565)
        workshopLight(k, -1.354, 4.916, 1.155, 1.215, paint)
        workshopLight(k, 0.825, 4.916, 1.155, 1.215, paint)
        workshopLight(k, 0.825, 2.194, 1.155, 0.962, jade)
      })
    } else if (z < -299) {
      // The small yard off Green Street ends at the back of No. 36.
      k.at(-1.774, 0, 0, 0, () => {
        yardWall(k, 6.684, h, -3.079)
        boardDoor(k, -1.946, false, jade)
        workshopLight(k, 0.992, 1.923, 2.322, 1.382, paint)
        for (const u of [-1.596, 1.261]) workshopLight(k, u, 5.034, 1.819, 1.612, paint)
      })
    }
    return true
  },
  extra(k, { points }, h) {
    // Two unequal pitches and a narrow valley. The larger hip dies out
    // above the stair, short of the neighbouring return.
    const sw = points[5]
    k.at(sw[0], h, sw[1], yawOf(sw, points[0]), () => {
      slateHip(
        k,
        [
          [0, 0],
          [9.62, 0],
          [9.62, -5.52],
          [-0.066, -5.52],
        ],
        [0.62, -2.611],
        [6.421, -2.611],
        1.5,
        'slate:#888881'
      )
      slateHip(
        k,
        [
          [-0.069, -5.68],
          [9.62, -5.68],
          [9.62, -7.775],
          [-0.098, -7.73],
        ],
        [3.367, -6.95],
        [5.851, -6.95],
        1.006,
        'slate:#898e91'
      )
      k.box(9.925, 0.078, -3.91, 0.359, 0.195, 7.657, 'metal:#747572')
    })
  },
} satisfies BuildingDetail
