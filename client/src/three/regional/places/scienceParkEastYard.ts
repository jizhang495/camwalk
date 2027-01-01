import { terrain, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { bollards, carPark, unit163, yard } from './plans/scienceParkEastYard'

const paint = 'marking:#d6cfc1',
  asphalt = 'asphalt:#9e9389',
  edge = 'castConcrete:#968776'
const dark = 'metal:#424344'

function parking(k: Kit) {
  // The original service ribbon continues below this wider parking apron.
  pave(
    k,
    [
      [-16.467, -69.506],
      [-11.897, -70.336],
      [0.961, -70.224],
      [0.927, -5.469],
      [-5.88, -5.442],
      [-12.89, -1.908],
      [-16.476, -4.311],
    ],
    0.012,
    asphalt
  )
  terrain(k, () => {
    for (const [x, start, n] of [
      [-13.528, -64.494, 22],
      [-1.667, -64.494, 7],
      [-1.667, -39.859, 14],
    ]) {
      for (let i = 0; i <= n; i++) {
        const z = start + 2.464 * i
        k.box(x, 0.024, z, 4.808, 0.013, 0.071, paint)
        // The short marks across the heads of bays are worn and broken.
        if (i < n) k.box(x + (x < -7 ? 2.362 : -2.364), 0.025, z + 0.327, 0.078, 0.012, 0.657, paint)
      }
    }
    for (const a of [-69.222, -53.742, -38.262, -22.782]) {
      k.box(-7.927, 0.024, a + 7.74, 0.211, 0.013, 15.476, edge)
      k.box(-7.927, 0.032, a + 7.74, 0.088, 0.009, 15.476, dark)
    }
    for (const z of [-57.535, -39.844, -17.369]) {
      k.box(-7.927, 0.039, z, 0.493, 0.015, 0.382, dark)
      for (let i = 0; i < 9; i++) k.box(-8.12 + i * 0.048, 0.048, z, 0.019, 0.008, 0.343, 'metal:#898480')
    }
    // Leave the drain clear between the two halves of the rubber hump.
    for (const s of [-1, 1])
      for (let i = 0; i < 6; i++) {
        const x = -7.927 + s * (0.522 + 0.498 * i)
        const finish = i % 2 ? '#342f2d' : '#dbb342'
        k.box(x, 0.046, -39.855, 0.491, 0.074, 0.291, finish)
        for (const side of [-1, 1])
          k.box(x, 0.041, -39.855 + side * 0.219, 0.49, 0.046, 0.167, finish, 0.246 * side)
      }
  })
}

function forecourt(k: Kit) {
  pave(
    k,
    [
      [-3.921, -45.685],
      [6.885, -45.685],
      [6.885, -42.158],
      [-3.921, -42.158],
    ],
    0.045,
    'flags:#c4b9a0'
  )
  for (const [a, b] of [
    [-47.203, -45.692],
    [-42.133, -39.988],
  ]) {
    pave(
      k,
      [
        [-3.909, a],
        [1.422, a],
        [1.422, b],
        [-3.909, b],
      ],
      0.041,
      'looseGravel:#766045'
    )
    terrain(k, () => {
      k.box(-3.895, 0.087, (a + b) / 2, 0.137, 0.164, b - a, edge)
      for (const z of [a, b]) k.box(-1.173, 0.087, z, 5.391, 0.164, 0.124, edge)
    })
  }
  terrain(k, () => {
    for (const z of bollards) {
      k.cyl(-3.355, 0.474, z, 0.053, 0.058, 0.901, 'metal:#c3c2b9', 8)
      k.cyl(-3.355, 0.863, z, 0.057, 0.057, 0.041, dark, 8)
    }
  })
}

export default {
  *paint(k) {
    k.at(...unit163, () => parking(k))
    yield
    k.at(...unit163, () => forecourt(k))
    // Carry the paving of w543015666 up to the barrier and the stair.
    k.at(...carPark, () =>
      pave(
        k,
        [
          [2.764, -0.104],
          [11.295, -0.104],
          [10.321, 4.445],
          [6.907, 4.445],
          [2.764, 1.07],
        ],
        0.018,
        'flags:#a1988a'
      )
    )
    yield* paintYard(k, yard)
  },
} satisfies Place
