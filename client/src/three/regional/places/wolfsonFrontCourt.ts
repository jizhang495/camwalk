import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { bikes, parked, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { cycleStand, pave, shrub } from '../placeParts'
import {
  bell,
  cars,
  cross,
  cycles,
  drive,
  drum,
  mirror,
  posts,
  pots,
  rails,
  seat,
  yaw,
} from './plans/wolfsonFrontCourt'

// The eleventh bell of Great St Mary's, on a square stone plinth in front
// of the stair lights. Dimensions estimated from the neighbouring brickwork.
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3875-1024x683.jpg
function congregationBell(k: Kit) {
  k.box(0, 0.461, 0, 1.417, 1.051, 1.417, 'portland:#b6a079')
  k.box(0, 1.024, 0, 1.551, 0.086, 1.551, 'portland:#c6b79f')
  const profile = [
    [1.066, 0.586],
    [1.142, 0.553],
    [1.216, 0.48],
    [1.293, 0.416],
    [1.402, 0.368],
    [1.573, 0.321],
    [1.778, 0.305],
    [1.929, 0.305],
    [1.974, 0.262],
    [1.999, 0.161],
  ]
  for (let i = 1; i < profile.length; i++) {
    const [y, r] = profile[i - 1],
      [Y, R] = profile[i]
    k.cyl(0, (y + Y) / 2, 0, R, r, Y - y, 'metal:#227c72', 20)
  }
  k.cyl(0, 2.024, 0, 0.141, 0.148, 0.061, 'metal:#445153', 14)
  for (const [r, y] of [
    [0.57, 1.124],
    [0.469, 1.236],
    [0.445, 1.257],
    [0.311, 1.804],
    [0.313, 1.858],
    [0.313, 1.885],
  ])
    k.cyl(0, y, 0, r, r, 0.013, 'metal:#2f726a', 20)
  // A small lectern on twin legs carries the explanatory label.
  for (const s of [-1, 1]) k.box(s * 0.119, 0.418, 0.861, 0.025, 0.864, 0.025, dark)
  k.at(0, 0.839, 0.871, 0, () => {
    k.box(0, 0, 0, 0.371, 0.273, 0.022, '#cac9be', -0.272)
    k.sign(0, 0.089, -0.007, 0.337, 0.029, 'The 11th Bell of Great St Mary’s', '#cac9be', '#57544e', 0, {
      border: false,
    })
    for (let i = 0; i < 8; i++)
      k.box(0, 0.047 - i * 0.019, 0.004 + i * 0.0054, 0.309 - (i % 3) * 0.032, 0.005, 0.006, '#9b9c97')
  })
}

const dark = 'metal:#34312f'

// Front Court. An octagon of pale flags is inset into coarser setts at
// the crossing of the two mapped paths w117300007 and w117300027.
// https://www.wolfson.cam.ac.uk/about/governance
function paving(k: Kit) {
  const ring = (r: number) =>
    Array.from({ length: 8 }, (_, i) => {
      const theta = ((2 * i + 1) * Math.PI) / 8
      return cross.at(13.68 + r * Math.cos(theta), r * Math.sin(theta))
    })
  const inner = ring(2.254),
    outer = ring(4.179)
  for (let i = 0; i < 8; i++) {
    const j = (i + 1) % 8
    const a = cross.yaw(0) + ((1 - i) * Math.PI) / 4,
      c = Math.cos(a),
      s = Math.sin(a)
    pave(k, [inner[i], inner[j], outer[j], outer[i]], 0.022, 'setts:#d2c8b2', ([x, z]) => [
      x * c - z * s,
      -x * s - z * c,
    ])
  }
  pave(k, inner, 0.022, 'flags:#f5f2ed')
}

// A carved pale seat against the wall beyond the curved glazing.
// https://www.wolfson.cam.ac.uk/sites/default/files/2019-01/wolfson-chancellors-centre-cropped.jpg
function bench(k: Kit) {
  const stone = 'portland:#d8d0c1'
  k.box(0, 0.445, 0, 1.713, 0.117, 0.547, stone)
  k.box(0, 0.683, -0.204, 1.607, 0.373, 0.109, stone, -0.15)
  k.box(0, 0.893, -0.232, 1.654, 0.081, 0.163, stone)
  for (const s of [-1, 1]) {
    const x = s * 0.636
    k.box(x, 0.182, 0, 0.131, 0.427, 0.318, stone)
    k.box(x, 0.051, 0, 0.232, 0.101, 0.422, stone)
    k.box(x, 0.373, 0, 0.223, 0.1, 0.457, stone)
    k.box(x, 0.557, 0, 0.093, 0.16, 0.414, stone)
    k.cyl(x, 0.694, 0, 0.066, 0.066, 0.423, stone, 9, Math.PI / 2)
    k.ball(x, 0.665, 0.231, 0.067, 0.081, 0.078, stone)
  }
}

function flowers(k: Kit) {
  k.cyl(0, 0.189, 0, 0.255, 0.19, 0.408, '#65574d', 9)
  k.cyl(0, 0.383, 0, 0.27, 0.261, 0.065, '#716558', 9)
  leafyShrub(k, [0, 0.322, 0], 0.774, 0.401, foliage('#466338'), { size: 0.129, cards: 62 })
  for (let i = 0; i < 14; i++) {
    const radius = 0.159 + 0.128 * Math.abs(Math.sin(i * 2.11))
    const x = radius * Math.cos(i * 2.4),
      z = radius * Math.sin(i * 2.4)
    const h = 0.761 - radius * 0.611 + 0.034 * Math.sin(i)
    k.cyl(x, h, z, 0.056, 0.035, 0.071, ['#a85881', '#845375', '#d1b3a7'][i % 3], 5)
  }
}

export default {
  *paint(k) {
    paving(k)
    yield
    pave(
      k,
      [drum.at(22.611, 0.21), drum.at(26.962, 0.21), drum.at(26.962, 1.679), drum.at(22.611, 1.679)],
      0.011,
      'flags:#d2c29d'
    )
    stand(k, seat, drum.yaw(0), () => bench(k))
    for (const p of pots) stand(k, p, drum.yaw(0), () => flowers(k))
    yield
    const { at } = drive
    const flags = 'flags:#c3b69e'
    pave(k, [at(4.41, 0), at(8.499, 0), at(8.499, 4.67), at(4.41, 4.67)], -0.016, flags)
    pave(k, [at(8.501, 1.83), at(12.48, 1.83), at(12.48, 2.32), at(8.501, 2.32)], -0.013, 'aggregate:#b09676')
    stand(k, bell, yaw, () => congregationBell(k))
    yield
    for (const point of posts)
      stand(k, point, 0, () => {
        k.cyl(0, 0.465, 0, 0.047, 0.052, 1.047, dark, 8)
        k.cyl(0, 0.91, 0, 0.049, 0.049, 0.061, '#d8ceb5', 8)
      })
    stand(k, mirror, yaw - 0.182, () => {
      k.cyl(0, 0.768, 0, 0.034, 0.034, 1.631, dark, 8)
      k.cyl(0, 1.498, 0.021, 0.296, 0.296, 0.069, '#83432b', 14, Math.PI / 2)
      k.ball(0, 1.498, 0.05, 0.253, 0.253, 0.066, 'metal:#8d9d98')
    })
    yield
    pave(
      k,
      [at(0.203, 18.04), at(3.834, 18.04), at(3.834, 20.49), at(0.203, 20.49)],
      -0.015,
      'aggregate:#968c7d'
    )
    for (const point of rails) stand(k, point, yaw, () => cycleStand(k, 0, 0))
    bikes(k, cycles)
    yield
    pave(
      k,
      [at(11.889, 10.173), at(18.829, 10.173), at(18.829, 17.26), at(11.889, 17.26)],
      -0.015,
      'setts:#9f9587'
    )
    parked(k, cars)
    yield
    // Cycle use and planting vary between the two reference photographs.
    pave(k, [at(3.931, 12.52), at(6.483, 12.52), at(6.483, 20.39), at(3.931, 20.39)], -0.017, 'soil:#605147')
    for (const [u, z, h] of [
      [4.65, 13.23, 1.29],
      [5.619, 13.428, 1.12],
      [4.753, 14.69, 1.62],
      [5.837, 15.307, 1.05],
      [5.07, 16.042, 1.213],
      [4.727, 17.427, 1.31],
      [5.867, 17.98, 1.073],
      [4.46, 18.83, 0.92],
      [5.356, 19.069, 1.144],
      [6.009, 19.875, 0.87],
      [4.695, 20.027, 0.77],
    ])
      shrub(k, ...at(u, z), h, h > 1.2 ? '#445531' : '#67754b')
  },
} satisfies Place
