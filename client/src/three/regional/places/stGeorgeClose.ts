import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'
import { at, front, notice, yaw } from './plans/stGeorgeClose'

// The hall has a flush threshold with a hatched transfer space
// immediately opposite. The church sign stands on the neighbouring
// lawn. REACH Ely, St George's, Chesterton, pp. 5 and 8.
const yellow = '#ebbd46'

function parking(k: Kit) {
  const strip = (x: number, z: number, w: number, d: number) =>
    pave(k, [at(x, z), at(x + w, z), at(x + w, z + d), at(x, z + d)], 0.022, yellow)
  strip(-0.37, 2.645, 5.493, 0.086)
  strip(-0.37, 3.769, 5.493, 0.086)
  strip(5.043, 2.645, 0.083, 4.532)
  for (let i = 0; i < 5; i++) {
    const x = -0.37 + 1.093 * i
    pave(k, [at(x, 3.801), at(x + 0.122, 3.801), at(x + 1.09, 2.712), at(x + 0.967, 2.712)], 0.023, yellow)
  }
  // A wheelchair symbol in the accessible bay.
  const [x, z] = at(2.414, 5.424)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0.026, z, yaw, () => {
      const stroke = (u: number, v: number, a: number, b: number) => {
        k.box(
          (u + a) / 2,
          0.001,
          (v + b) / 2,
          Math.hypot(a - u, b - v),
          0.006,
          0.078,
          yellow,
          0,
          Math.atan2(v - b, a - u)
        )
      }
      k.cyl(-0.127, 0, -0.509, 0.104, 0.104, 0.007, yellow, 8)
      stroke(-0.12, -0.379, -0.061, 0.109)
      stroke(-0.115, -0.208, 0.25, -0.208)
      stroke(-0.061, 0.109, 0.342, 0.109)
      stroke(0.342, 0.109, 0.465, 0.401)
      stroke(0.465, 0.401, 0.554, 0.401)
      for (let i = 0; i < 11; i++) {
        const t = 3.96 - i * 0.285
        stroke(
          -0.083 + 0.32 * Math.cos(t),
          0.193 + 0.32 * Math.sin(t),
          -0.083 + 0.32 * Math.cos(t - 0.285),
          0.193 + 0.32 * Math.sin(t - 0.285)
        )
      }
    })
  )
}

function churchBoard(k: Kit) {
  const [x, z] = notice
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, front, () => {
      for (const s of [-1, 1]) k.box(s * 0.691, 0.923, 0, 0.071, 2.014, 0.079, '#d0cdbd')
      k.box(0, 1.406, 0, 1.678, 1.105, 0.086, '#af2725')
      k.box(-0.151, 1.818, 0.053, 0.029, 0.186, 0.021, '#eee6cf')
      k.box(-0.151, 1.855, 0.054, 0.121, 0.034, 0.022, '#eee6cf')
      k.sign(0.149, 1.865, 0.057, 0.456, 0.076, 'The Parish Church of', 'transparent', '#eee8dd')
      k.sign(0.202, 1.739, 0.057, 0.64, 0.118, 'St George', 'transparent', '#eee8dd')
      k.sign(-0.394, 1.439, 0.056, 0.595, 0.103, 'Services', 'transparent', '#eee8dd')
      for (const y of [1.264, 1.177, 1.09]) k.box(-0.396, y, 0.051, 0.593, 0.023, 0.013, '#e4c4ab')
      k.box(0.471, 1.229, 0.067, 0.485, 0.564, 0.029, '#ede6d8')
      for (let i = 0; i < 5; i++) k.box(0.466, 1.43 - i * 0.068, 0.087, 0.37, 0.018, 0.017, '#8a8475')
    })
  )
}

export default {
  *paint(k) {
    pave(
      k,
      [at(-0.69, -0.21), at(4.306, -0.21), at(4.698, 2.642), at(-0.697, 2.642)],
      0.015,
      'aggregate:#c9b391'
    )
    pave(
      k,
      [at(-0.694, 2.641), at(5.123, 2.641), at(5.326, 8.127), at(-0.694, 8.127)],
      0.013,
      'aggregate:#686466'
    )
    pave(
      k,
      [at(4.293, 0), at(10.995, 0), at(11.094, 7.443), at(5.326, 8.127), at(5.123, 2.641), at(4.698, 2.641)],
      0.012,
      'aggregate:#a59283'
    )
    parking(k)
    yield
    pave(
      k,
      [
        [1695.32, -2235.602],
        [1697.252, -2235.265],
        [1696.695, -2231.379],
        [1709.187, -2229.381],
        [1709.699, -2233.368],
        [1711.47, -2233.13],
        [1710.664, -2227.436],
        [1694.68, -2229.965],
      ],
      0.014,
      'aggregate:#cabb9f'
    )
    churchBoard(k)
    for (const [x, z] of [
      [1698.656, -2233.926],
      [1699.298, -2233.521],
      [1705.701, -2232.188],
      [1706.804, -2232.06],
    ])
      shrub(k, x, z, 0.956, '#627942')
  },
} satisfies Place
