import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { stone, leaded, iron } from './garretWindows'
import { plainSash, sashWindow } from './sashWindow'
import { climber, coping, downpipe, lead, leaves, roundel, slate } from './trinityHall'

const pale = 'stock:#eee2c7',
  bath = 'stone:#dec394'

function parapet(k: Kit, w: number, h: number) {
  k.box(0, h - 0.032, 0.04, w + 0.041, 0.122, 0.207, coping)
  k.box(0, h + 0.052, 0.067, w + 0.093, 0.073, 0.252, stone)
}

function bayFace(k: Kit, w: number, h: number, n: number) {
  parapet(k, w, h)
  k.box(0, 0.151, 0.062, w + 0.072, 0.28, 0.153, bath)
  for (const y of [1.697, 4.99, 8.285]) {
    leaded(k, 0, y, w - 0.456, 2.102, n, bath)
    k.box(0, y + 1.226, 0.08, w + 0.092, 0.152, 0.204, coping)
  }
}

function door(k: Kit, letter: string) {
  roundel(k, 0, 2.161, 0.082, 0.865, bath, true)
  roundel(k, 0, 2.161, 0.105, 0.677, 'glass:#373739', true)
  for (const s of [-1, 1]) k.box(s * 0.777, 1.087, 0.074, 0.184, 2.193, 0.186, bath)
  leaves(k, 0, 1.269, 2.137, '#9a6034')
  k.box(0, 2.178, 0.131, 1.397, 0.088, 0.108, '#57321d')
  k.box(0, 2.979, 0.233, 1.831, 0.117, 0.628, stone)
  k.box(0, 3.066, 0.231, 1.879, 0.077, 0.699, lead)
  k.sign(0, 2.516, 0.126, 0.216, 0.199, letter, '#e3dabc', '#252527')
}

export default {
  id: 'w165737338',
  name: 'Trinity Hall · Avery Court west range',
  view: [-118.348, -163.07, -131.873, -163.711, 4.361],
  wall: pale,
  roof: slate,
  // The survey eave follows the lower rear edge. Three storeys rise to
  // the straight parapet on the court side and a shallow roof behind it.
  eaves: 10.334,
  roofRise: 0,
  facade(k, { w, h, x, z }) {
    if (x > -130) {
      bayFace(k, w, h, 4)
    } else if (x > -133 && w < 2) {
      parapet(k, w, h)
      door(k, 'I')
      for (const y of [4.991, 8.212]) plainSash(k, 0, y, 0.045, 0.992, 1.863)
    } else if (x > -133 && w > 10) {
      parapet(k, w, h)
      // Ground plan of the WongAvery project shows two sashes to each
      // side of staircase H. White bars and dark sills on pale stock.
      for (const u of [-5.276, -2.652, 0, 2.675, 5.293]) {
        for (const y of [1.965, 5.106, 8.247]) {
          if (!u && y < 3) continue
          k.box(u, y, 0.014, 1.386, 2.162, 0.077, 'stone:#b5a386')
          sashWindow(k, u, y, 0.065, 1.303, 2.046, 3)
          k.box(u, y - 1.078, 0.097, 1.497, 0.108, 0.221, 'stone:#797064')
          k.box(u, y + 1.142, 0.027, 1.514, 0.167, 0.088, 'stock:#e5d6b6')
        }
      }
      door(k, 'H')
      for (const u of [-6.731, 6.87]) downpipe(k, u, h)
      climber(k, -1.513, 1.069, 2.837)
      climber(k, 1.489, 0.893, 2.503)
    } else if (z > -154) {
      parapet(k, w, h)
      downpipe(k, 2.95, h)
      for (const u of [-1.706, 1.482]) {
        for (const y of [5.267, 8.268]) {
          plainSash(k, u, y, 0.057, 1.011, 1.642)
          k.box(u, y - 0.853, 0.078, 1.249, 0.112, 0.189, stone)
        }
      }
    } else if (x < -138 && w > 10) {
      // The white rear wall above the yard roof is clear in Clare's
      // 2020–21 north-range photograph, looking east over the Lodge.
      parapet(k, w, h)
      const yardRoof = 7.1
      k.box(0, (h + yardRoof) / 2, 0.011, w, h - yardRoof - 0.108, 0.084, 'plaster:#f4f1e9')
      k.box(0, yardRoof + 0.063, 0.053, w - 0.076, 0.192, 0.139, lead)
    } else if (x < -138 && w < 4) {
      parapet(k, w, h)
      downpipe(k, w / 2 - 0.262, h)
      for (const y of [2.283, 5.311, 8.342]) plainSash(k, -0.217, y, 0.062, 0.946, 1.308)
    }
    return true
  },
  extra(k, _, h) {
    // The two 1.6 m splays are below the ordinary facade threshold.
    for (const [x, z, dx, dz] of [
      [-129.71, -167.675, 1.2, -1.11],
      [-129.75, -171.675, -1.28, -0.99],
    ]) {
      k.at(x, 0, z, Math.atan2(-dz, dx), () => bayFace(k, Math.hypot(dx, dz), h, 2))
    }
    k.at(-135.597, h, -160.093, 1.525, () => {
      for (const s of [-1, 1]) k.box(0, 0.325, s * 1.659, 13.72, 0.116, 3.399, slate, s * 0.209)
      k.box(0, 0.706, 0, 13.748, 0.09, 0.219, lead)
      for (const u of [-5.516, 6.396]) {
        k.box(u, 1.24, -0.614, 0.531, 2.776, 1.163, 'brick:#b59378')
        k.box(u, 2.667, -0.614, 0.658, 0.116, 1.328, iron)
      }
    })
  },
} satisfies BuildingDetail
