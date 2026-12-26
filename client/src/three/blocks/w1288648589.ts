import { yawOf } from '../roadPlan'
import { panel } from '../wallPanel'
import { boardDoor, slateHip, workshopLight, yardWall } from './greenYards'
import { plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

const claret = 'enamel:#733f39'
const cream = '#e9e0cf'
const sill = 'portland:#d7c7aa'

export default {
  id: 'w1288648589',
  name: 'Market Passage rear ranges',
  view: [169.672, -296.834, 160.406, -292.474, 3.17],
  eaves: 6.6,
  wall: 'stock:#ddc9a7',
  roof: 'metal:#88837a',
  roofRise: 0,
  facade(k, { x, z, w, h }) {
    if (w > 18) {
      // Allow for the short shared edge and the slight kink at the
      // neighbouring workshop. The yard broadens north of the theatre.
      k.at(1.02, 0, -0.025, -0.0027, () => {
        yardWall(k, w - 2.04, h, 0.922)
        boardDoor(k, -3.831, true, claret)
        for (const u of [-6.619, -3.831, -1.068]) {
          workshopLight(k, u, 4.941, 1.731, 1.658, cream)
          if (u !== -3.831) workshopLight(k, u, 1.831, 1.32, 1.374, claret)
        }
        panel(k, -3.844, 3.237, 0.072, 9.42, 0.154, 'brick:#b47561')
        for (const u of [2.663, 5.981]) {
          workshopLight(k, u, 4.739, 1.151, 1.184, cream)
          workshopLight(k, u, 2.207, 1.151, 0.822, cream)
        }
      })
    } else if (z > -284) {
      // Narrow slot behind the theatre.
      yardWall(k, w, h, 4.701)
      for (const u of [-4.67, -1.776, 1.101]) {
        k.box(u, 4.964, 0.026, 1.284, 1.667, 0.089, '#4c4236')
        plainSash(k, u, 4.964, 0.074, 1.14, 1.543)
        k.box(u, 4.09, 0.082, 1.392, 0.106, 0.204, sill)
      }
      boardDoor(k, 2.711, false, claret)
      workshopLight(k, -2.968, 2.212, 2.418, 0.886, claret)
    } else if (x > 164 && x < 167) {
      // Short side of the eastern court, beneath the crossing ridge.
      yardWall(k, w, h, -2.977)
      for (const u of [-1.657, 1.394]) workshopLight(k, u, 4.894, 1.739, 1.508, cream)
      boardDoor(k, 1.394, false, claret)
      workshopLight(k, -1.657, 1.816, 1.739, 1.487, cream)
    } else if (w > 10) {
      yardWall(k, w, h, 4.687)
      // A pair of relieved piers, high clerestory glazing and a broad
      // boarded opening on the inner return.
      for (const s of [-1, 1]) {
        const pier = s * 1.957
        k.box(pier, 3.295, 0.039, 0.376, 6.567, 0.143, 'stock:#d0b995')
        for (const y of [0.477, 3.188, 6.13]) k.box(pier, y, 0.062, 0.476, 0.145, 0.183, 'brick:#af6a52')
        workshopLight(k, s * 3.247, 4.85, 1.202, 1.723, cream)
        workshopLight(k, s * 3.247, 2.165, 1.202, 1.061, claret)
      }
      boardDoor(k, 0, true, claret)
      workshopLight(k, 0, 4.85, 2.461, 1.723, cream)
      k.box(0, 3.173, 0.107, 3.296, 0.101, 0.363, 'metal:#77736a', 0.114)
      for (const s of [-1, 1]) k.rod(s * 1.39, 3.471, 0.073, s * 1.39, 3.177, 0.283, 0.026, 'enamel:#443a34')
    } else if (z < -297 && w > 6) {
      yardWall(k, w, h, 2.206)
      workshopLight(k, -0.736, 4.875, 2.197, 1.465, cream)
      workshopLight(k, -0.736, 2.195, 2.197, 0.84, claret)
    }
    return true
  },
  extra(k, { points }, h) {
    // The long roof turns towards Sidney Street at its south end.
    // A second, higher cross ridge marks the Green Street end.
    const nw = points[0]
    k.at(nw[0], h, nw[1], yawOf(nw, points[2]), () => {
      const tile = 'slate:#9b9689'
      slateHip(
        k,
        [
          [0.12, -6.4],
          [0.042, -0.019],
          [5.733, -0.047],
          [5.733, -6.546],
        ],
        [3.752, -5.67],
        [3.752, -0.722],
        1.4,
        tile
      )
      slateHip(
        k,
        [
          [5.821, -0.04],
          [19.21, 0],
          [19.52, -6.338],
          [5.821, -6.541],
        ],
        [6.499, -3.071],
        [18.895, -3.071],
        1.021,
        'slate:#898683'
      )
      slateHip(
        k,
        [
          [13.325, -13.109],
          [12.92, -6.422],
          [19.529, -6.423],
          [19.858, -13.563],
        ],
        [16.976, -12.848],
        [16.799, -6.995],
        1.343,
        tile
      )
    })
  },
} satisfies BuildingDetail
