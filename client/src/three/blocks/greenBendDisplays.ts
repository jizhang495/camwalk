import type { Kit } from '../kit'
import { ivory } from '../GreenBend'
import { bistro, counter, lining } from './displayJoinery'
import { pendant, taperedRoom } from './greenStreetFittings'

const brass = 'metal:#bd9567'
const gold = 'metal:#cfb291'

export function browStudio(k: Kit) {
  const blush = '#c69989'
  const steel = 'metal:#b6afaa'
  lining(k, 3.811, 2.397, 4.862, 'plaster:#eee0d1', '#b8aa9a')
  // Tilted treatment chair on a pedestal, footrest and small wheeled stool.
  k.at(-0.415, 0, -1.866, 0.589, () => {
    k.cyl(0, 0.046, 0, 0.281, 0.317, 0.092, steel, 10)
    k.cyl(0, 0.334, 0, 0.085, 0.085, 0.539, steel, 8)
    k.box(0, 0.648, 0, 0.601, 0.127, 0.558, blush)
    k.box(0, 0.982, -0.445, 0.608, 0.816, 0.136, blush, -0.507)
    k.box(0, 1.341, -0.665, 0.426, 0.243, 0.161, ivory, -0.507)
    k.box(0, 0.482, 0.486, 0.562, 0.124, 0.552, blush, 0.671)
    for (const side of [-1, 1]) {
      k.box(side * 0.322, 0.744, 0, 0.043, 0.203, 0.046, steel)
      k.box(side * 0.322, 0.856, 0, 0.085, 0.064, 0.509, blush)
    }
    k.cyl(-0.696, 0.276, 0.08, 0.032, 0.036, 0.552, steel, 8)
    k.cyl(-0.696, 0.042, 0.08, 0.146, 0.204, 0.084, steel, 10)
    k.cyl(-0.696, 0.574, 0.08, 0.177, 0.177, 0.089, blush, 10)
  })

  // Illuminated vanity and the brow artist's product colours.
  k.at(-0.644, 0, -4.502, 0, () => {
    k.box(0, 0.473, 0, 1.676, 0.946, 0.513, '#d3ae93')
    k.box(0, 0.959, 0, 1.721, 0.049, 0.6, ivory)
    k.box(0, 1.613, -0.261, 1.403, 1.179, 0.057, brass)
    k.box(0, 1.613, -0.224, 1.322, 1.086, 0.034, 'glass:#9a9c94')
    for (const s of [-1, 1]) {
      k.box(s * 0.437, 0.658, 0.273, 0.137, 0.026, 0.033, gold)
      for (let j = 0; j < 4; j++)
        k.ball(s * 0.604, 1.189 + j * 0.283, -0.175, 0.044, 0.044, 0.044, 'light:#ffedcc')
    }
  })
  k.at(-1.731, 0, -2.983, Math.PI / 2, () => {
    for (let j = 0; j < 3; j++) {
      const y = 0.946 + j * 0.342
      k.box(0, y, 0, 1.478, 0.037, 0.223, gold)
      for (let i = 0; i < 9; i++) {
        const x = (i - 4) * 0.151
        k.cyl(x, y + 0.086, 0.026, 0.04, 0.043, 0.134, [blush, '#804a36', '#bd7160', ivory][(i + j) % 4], 8)
        k.cyl(x, y + 0.184, 0.026, 0.028, 0.028, 0.062, '#3b3025', 6)
      }
    }
  })
  k.at(1.046, 0, -3.542, -0.227, () => counter(k, 1.264, ivory, '#997762'))
  // The little display table was visible in the original three-bay window.
  k.box(-0.488, 0.817, -0.557, 0.786, 0.043, 0.437, '#907964')
  k.cyl(-0.488, 0.398, -0.557, 0.024, 0.027, 0.796, brass, 8)
  k.cyl(-0.488, 0.018, -0.557, 0.162, 0.176, 0.036, brass, 10)
  for (const x of [-0.701, -0.556, -0.411]) {
    k.cyl(x, 0.899, -0.557, 0.047, 0.049, 0.121, ivory, 8)
    k.cyl(x, 0.976, -0.557, 0.046, 0.046, 0.033, gold, 8)
  }
  k.sign(-0.245, 0.945, -0.491, 0.201, 0.212, 'CSL', '#ddc2a9', '#594234')
}

function wineShelf(k: Kit) {
  for (let j = 0; j < 3; j++) {
    const y = 0.919 + j * 0.473
    k.box(0, y, 0, 2.184, 0.045, 0.344, '#633926')
    k.box(0, y - 0.029, 0.114, 2.046, 0.021, 0.038, 'light:#ffd9a2')
    for (let i = -5; i <= 5; i++) {
      const x = 0.181 * i
      const tint = ['#473328', '#363c29', '#a96b3d'][(i + 6 + j) % 3]
      k.cyl(x, y + 0.144, 0, 0.059, 0.061, 0.244, tint, 7)
      k.cyl(x, y + 0.322, 0, 0.018, 0.026, 0.121, tint, 7)
      k.box(x, y + 0.139, 0.057, 0.08, 0.101, 0.009, i % 2 ? ivory : '#c5a674')
    }
  }
}

export function mercado(k: Kit) {
  const oak = 'weatheredOak:#9e5d37'
  const h = 2.642
  taperedRoom(k, [-3.089, 3.117], [-3.089, 2.112], 6.732, h, 'plaster:#b88153', 'weatheredOak:#835334')
  k.at(-1.769, 0, -6.46, 0, () => wineShelf(k))
  k.at(-1.012, 0, -5.247, 0, () => counter(k, 3.852, oak, '#3f3731'))
  for (let i = 0; i < 3; i++) {
    const x = -2.289 + i * 1.194
    pendant(k, x, -5.096, h, 1.641, brass)
    k.cyl(x, 0.389, -4.529, 0.048, 0.051, 0.778, brass, 8)
    k.cyl(x, 0.027, -4.529, 0.183, 0.197, 0.054, brass, 10)
    k.cyl(x, 0.802, -4.529, 0.189, 0.189, 0.078, '#5d3b30', 10)
  }
  for (const [x, z] of [
    [-2.044, -0.894],
    [1.957, -0.894],
    [-1.939, -2.863],
    [1.638, -2.863],
  ]) {
    k.at(x, 0, z, x * 0.133, () => {
      bistro(k, oak, '#673330')
      for (const side of [-1, 1]) {
        k.cyl(side * 0.213, 0.761, -0.081, 0.109, 0.086, 0.023, ivory, 12)
        k.box(side * 0.211, 0.779, -0.08, 0.103, 0.014, 0.131, '#b68760')
      }
      k.cyl(0, 0.819, -0.169, 0.048, 0.047, 0.138, brass, 8)
      k.ball(0, 0.915, -0.169, 0.017, 0.04, 0.017, 'light:#ffdeb7')
    })
    pendant(k, x, z, h, 1.698, '#b36e36')
  }
}
