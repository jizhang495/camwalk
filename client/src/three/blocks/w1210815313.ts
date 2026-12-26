import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { archedHead, cream, limestone, rainpipe, sash, sides } from './millLaneJoinery'
import { buff, cartEntrance, dormer, mansard, parapet, yardSash } from './millersYard'

// No 12 shares this polygon with the last two bays of the former mill.
// The adjacent jettied range is already drawn in MillLane.tsx.
// https://www.greatercambridgeplanning.org/media/fe1ii40k/mill-lane-historic-environment-analysis.pdf#page=46
// https://www.greatercambridgeplanning.org/media/1522/historic-core-appraisal-2016-mill-lane.pdf#page=2
// https://www.haworthtompkins.com/work/pembroke-college-cambridge
const level = 0.3099
const brick = 'brick:#c48265'

function ionicDoor(k: Kit, x: number) {
  const paint = '#1d3649'
  k.box(x, 1.071, 0.016, 1.48, 2.827, 0.082, '#44372c')
  k.box(x, 0.856, 0.078, 1.227, 2.376, 0.077, paint)
  for (const s of sides) {
    for (const [y, h] of [
      [0.23, 0.61],
      [1.023, 0.701],
      [1.675, 0.351],
    ]) {
      k.box(x + s * 0.284, y, 0.124, 0.473, h, 0.037, '#314458')
      k.box(x + s * 0.284, y, 0.144, 0.397, h - 0.092, 0.027, paint)
    }
    const u = x + s * 0.83
    k.box(u, 1.214, 0.082, 0.297, 3.238, 0.185, cream)
    k.box(u, -0.036, 0.108, 0.421, 0.658, 0.232, limestone)
    k.box(u, 2.649, 0.108, 0.42, 0.163, 0.232, cream)
    for (const v of [-0.139, 0.139]) k.cyl(u + v, 2.558, 0.184, 0.087, 0.087, 0.095, cream, 10, Math.PI / 2)
  }
  archedHead(k, x, 2.021, 1.334, 0.587, 0.116, cream, 'glass:#4d5154', 0.141, 9)
  k.box(x, 2.037, 0.104, 1.419, 0.113, 0.159, cream)
  k.box(x, 2.796, 0.117, 2.088, 0.193, 0.237, cream)
  k.box(x, 2.946, 0.097, 2.179, 0.117, 0.237, limestone)
  k.box(x, 0.843, 0.175, 0.324, 0.09, 0.051, 'metal:#c49f56')
}

function eastHouse(k: Kit, w: number) {
  k.box(0, 0.009, 0.034, w, 0.835, 0.116, 'brick:#a4644c')
  k.box(0, 2.963, 0.061, w, 0.156, 0.154, cream)
  k.box(0, 8.352, 0.056, w, 0.174, 0.178, cream)
  k.box(0, 8.465, 0.105, w, 0.087, 0.221, limestone)
  k.box(0, 8.884, 0.018, w, 0.103, 0.156, 'stone:#b49987')
  for (const x of [-3.759, -1.295, 1.169, 3.633]) {
    sash(k, x, 7.277, 1.307, 1.383, 3, 3)
    sash(k, x, 4.882, 1.318, 1.925)
    if (x < 3) sash(k, x, 1.523, 1.29, 1.974)
  }
  ionicDoor(k, 3.633)
  rainpipe(k, -4.833, 8.421)
  k.box(-0.662, 9.491, -3.288, w - 1.274, 0.131, 5.044, 'slate:#9b9490', 0.271)
  k.box(-0.668, 9.491, -8.139, w - 1.292, 0.132, 5.045, 'slate:#a09a94', -0.271)
  k.box(-0.661, 10.165, -5.71, w - 1.207, 0.167, 0.216, 'slate:#b0a29a')
  for (const s of sides) {
    const x = -0.662 + (s * (w - 1.295)) / 2
    k.tri([x, 8.858, -5.71 - 4.864 * s], [x, 10.164, -5.71], [x, 8.858, -5.71 + 4.864 * s], brick, [
      [0, 0],
      [4.864, 1.306],
      [9.728, 0],
    ])
  }
  k.box(-3.966, 10.037, -4.961, 1.441, 2.385, 0.863, brick)
  k.box(-3.966, 11.162, -4.961, 1.561, 0.157, 1.016, 'stock:#bf9d82')
  for (const x of [-4.391, -3.963, -3.535]) k.cyl(x, 11.454, -4.962, 0.138, 0.182, 0.593, '#ae7354', 8)
}

export default {
  id: 'w1210815313',
  name: 'East House and the Miller’s Yard gates',
  view: [-69.7, 260.54, -65.452, 269.442, 4.72],
  eaves: 8.57 + level,
  roofRise: 0,
  roof: 'slate:#878179',
  wall: brick,
  facade(k, { w, z }) {
    if (z < 270) {
      k.at(3.249, 0, 0, 0, () => eastHouse(k, w - 6.498))
      k.at(-5.095, level, 0, 0, () => {
        k.box(0, 4.028, 0.005, 6.498, 9.069, 0.047, buff)
        k.at(0, 0, 0.029, 0, () => {
          parapet(k, 6.498)
          cartEntrance(k, -1.166, 2.848, true)
          yardSash(k, -1.166, true)
          yardSash(k, 1.992, true)
          k.box(1.991, 1.112, 0.047, 1.167, 3.329, 0.09, '#39362c')
          k.box(1.991, 1.084, 0.113, 1.03, 3.271, 0.057, '#264841')
          for (const y of [0.17, 1.004, 1.931, 2.516]) k.box(1.991, y, 0.149, 0.907, 0.096, 0.05, '#426156')
          k.box(1.991, 0.93, 0.178, 0.273, 0.089, 0.047, 'metal:#c19b5d')
          rainpipe(k, 3.029, 7.819)
          dormer(k, -1.864, 1.983)
          dormer(k, 1.681, 1.983)
        })
      })
    } else if (z > 280) {
      for (const x of [-6.233, -3.822, -1.378, 0.995]) {
        sash(k, x, 7.113, 1.069, 1.291, 3, 3)
        sash(k, x, 4.803, 1.123, 1.783)
        if (x < 0) sash(k, x, 1.897, 1.123, 1.813)
      }
      k.box(0.881, 1.438, 0.055, 1.127, 2.499, 0.148, cream)
      k.box(0.881, 1.382, 0.144, 0.969, 2.414, 0.061, '#444b46')
      k.box(0.881, 1.899, 0.181, 0.748, 1.067, 0.035, 'glass:#737b81')
      k.box(1.297, 1.255, 0.202, 0.069, 0.164, 0.051, 'metal:#af965c')
      k.at(4.625, level, 0, 0, () => {
        k.box(0, 4.03, 0.01, 5.888, 9.073, 0.041, buff)
        k.at(0, 0, 0.034, 0, () => {
          for (const x of [-1.343, 1.346]) {
            yardSash(k, x, true)
            dormer(k, x, 1.899)
          }
          cartEntrance(k, 1.156, 2.596, true)
        })
      })
    }
    return true
  },
  extra(k, { points: p }) {
    mansard(k, [-62.482, 268.957], p[1], p[2], [-59.13, 280.613], level, true)
  },
} satisfies BuildingDetail
