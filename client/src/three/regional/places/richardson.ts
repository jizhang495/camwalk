import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { bollard, stakes } from '../libraryParts'
import type { Place } from '../placePainters'
import { along, gravelUV, pave } from '../placeParts'
import { bench } from '../wychfieldParts'
import { benches, lights, origin, picnic, rails, trees, turn } from './plans/richardson'

const steel = 'metal:#878984',
  wood = 'wood:#a06c50'

// Paired timber seats on folded metal supports.
// https://www.sdc.co.uk/wp-content/uploads/2024/11/B1836_N99_medium.jpg
function seating(k: Kit) {
  for (const [x, z] of picnic)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, 0, () => {
        for (let j = -2; j <= 2; j++) k.box(0, 0.739, 0.151 * j, 2.126, 0.062, 0.142, wood)
        for (const s of [-1, 1]) {
          for (const a of [0.562, 0.728]) k.box(0, 0.427, s * a, 2.126, 0.064, 0.155, wood)
          k.box(0.764 * s, 0.331, 0, 0.09, 0.082, 1.54, steel)
          for (const d of [-1, 1]) {
            k.box(0.764 * s, 0.341, 0.247 * d, 0.091, 0.753, 0.087, steel)
            k.box(0.764 * s, 0.158, 0.653 * d, 0.091, 0.493, 0.089, steel)
          }
        }
      })
    )
  for (const [x, z] of benches) rigid(k, k.ground(x, z), () => k.at(x, 0, z, 0, () => bench(k, 1.94, wood)))
}

function approach(k: Kit) {
  // Flush flags along the entrances and the café. Keep the mapped path
  // from w1431534772 through to the glass link at the foot of the tower.
  pave(
    k,
    [
      [-8.05, -18.09],
      [-0.14, -18.09],
      [0, 0],
      [58.29, 0],
      [58.19, -2.02],
      [63.44, -2.01],
      [63, -0.95],
      [68.32, 1.38],
      [68.32, 4.94],
      [-8.05, 5.04],
    ],
    0.021,
    'flags:#c5c4bc'
  )
  pave(
    k,
    [
      [-7.88, 5.04],
      [11.83, 5.04],
      [11.83, 6.98],
      [-7.88, 7.09],
    ],
    0.024,
    'looseGravel:#d2cfc4',
    gravelUV
  )
  for (const line of rails)
    along(k, line, 1.84, (w, _, last) => {
      const dark = 'metal:#292e30'
      k.box(-w / 2, 0.416, 0, 0.071, 1.112, 0.071, dark)
      if (last) k.box(w / 2, 0.416, 0, 0.071, 1.112, 0.071, dark)
      for (const y of [0.242, 0.52, 0.858]) k.box(0, y, 0, w, 0.033, 0.034, dark)
    })
  for (const [x, z] of lights) bollard(k, x, z)
}

// Young staked trees line the wide walk. Estimate growth since the
// contractor's photograph in May 2019. Trunks and crowns use the plan.
function planting(k: Kit) {
  for (const [x, z] of trees) {
    stakes(k, x, z, 0)
    pave(
      k,
      [
        [x - 0.85, z - 0.59],
        [x + 0.85, z - 0.59],
        [x + 0.85, z + 0.59],
        [x - 0.85, z + 0.59],
      ],
      0.026,
      'looseGravel:#806848',
      gravelUV
    )
    for (const s of [-1, 1]) {
      const a = x + s * 0.716
      rigid(k, k.ground(a, z), () =>
        leafyShrub(k, [a, 0.013, z], 1.11, 0.622, foliage('#668344'), { seed: a, size: 0.203, cards: 28 })
      )
    }
  }
  for (const line of rails)
    along(k, line, 1.14, (w, i) => {
      rigid(k, k.ground(0, 0), () =>
        leafyShrub(k, [0, 0.01, -0.09], w + 0.336, 0.664 + Math.sin(i * 2.31) * 0.104, foliage('#75924a'), {
          seed: i,
          size: 0.202,
          cards: 43,
        })
      )
    })
}

export default {
  *paint(k) {
    for (const part of [approach, seating, planting]) {
      k.at(origin[0], 0, origin[1], turn, () => part(k))
      yield
    }
  },
} satisfies Place
