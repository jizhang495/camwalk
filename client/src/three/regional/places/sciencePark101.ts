import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { cycleStand, pave } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { bollardX, intercom, lamps, oneZeroOne, totem } from './plans/sciencePark101'

const metal = 'metal:#474c51'
function approach(k: Kit) {
  // The stone walk stops at w4013855. Leave the original surface
  // through the gate and both service routes intact.
  pave(
    k,
    [
      [-2, -35.85],
      [-6.524, -35.85],
      [-8.811, -34.426],
      [-8.811, -28.597],
      [-7.288, -27.47],
      [-2, -27.47],
    ],
    0.051,
    'flags:#cdc4b5'
  )
  for (const [b, f, l] of [
    [-55.43, -35.85, -4.64],
    [-27.47, -6.21, -2.03],
  ]) {
    pave(
      k,
      [
        [l, b],
        [-8.923, b],
        [-9.448, f],
        [l, f],
      ],
      0.021,
      'flags:#968a78'
    )
  }
  pave(
    k,
    [
      [-2.03, -6.211],
      [49.917, -6.211],
      [49.917, 0.06],
      [-2.03, 0.06],
    ],
    0.028,
    'flags:#aaa69c'
  )
  rigid(k, k.ground(totem[0], totem[1]), () => {
    // The old letting particulars show several occupants. Leave the
    // panel neutral during the AVEVA refurbishment.
    k.at(totem[0], 0, totem[1], totem[2], () => {
      k.box(0, 1.672, 0, 0.636, 3.445, 0.229, metal)
      k.box(0, 2.668, 0.121, 0.584, 1.363, 0.025, 'glass:#555b5d')
      k.sign(0, 1.849, 0.129, 0.537, 0.293, '101', 'transparent', '#f4f0e1', 0, { raised: true })
      k.sign(0, 0.413, 0.129, 0.548, 0.124, 'SCIENCE PARK', 'transparent', '#d9d9d4')
    })
  })
  terrain(k, () => {
    for (let i = 0; i < 14; i++) {
      const x = 0.791 + 1.099 * i
      if (Math.abs(x - 8.09) > 0.55) cycleStand(k, x, -1.183)
      if ([0, 1, 3, 4, 9, 11].includes(i)) {
        rigid(k, k.ground(x, -1.183), () =>
          k.at(x + 0.165, 0.037, -1.195, Math.PI * (i % 2 ? -0.47 : 0.51), () => lightBicycle(k, i + 2))
        )
      }
    }
    for (const z of lamps) {
      k.box(bollardX, 0.106, z, 0.223, 0.176, 0.213, 'castConcrete:#aaa396')
      k.box(bollardX, 0.627, z, 0.122, 0.936, 0.122, metal)
      k.box(bollardX, 1.001, z, 0.126, 0.097, 0.125, 'light:#e7e8d9')
    }
    const [x, z] = intercom
    k.box(x, 0.59, z, 0.154, 1.112, 0.158, 'metal:#a3acaa')
    k.box(x - 0.084, 1.024, z, 0.022, 0.103, 0.091, metal)
  })
  for (let i = 0; i < 11; i++) {
    const x = i * 0.697 - 3.446
    rigid(k, k.ground(x, 1.138), () => {
      leafyShrub(k, [x, 0.013, 1.138], 1.292, 0.614, foliage(i % 2 ? '#4f6236' : '#657045'), {
        seed: 1.56 + i,
        cards: 16,
      })
    })
  }
}

export default {
  *paint(k) {
    k.at(...oneZeroOne, () => approach(k))
    yield
  },
} satisfies Place
