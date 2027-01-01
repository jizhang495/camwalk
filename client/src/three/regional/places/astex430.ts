import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import { paintYard, stripe } from '../yardParts'
import { gate, hedge as border, lamp, office430, poles, walls, yard } from './plans/astex430'

const trim = 'metal:#747778'
function gates(k: Kit) {
  // The two safety panels can be seen from the junction. Their small
  // lettering is illegible. Keep only the contrasting symbols.
  for (const [i, [l, r]] of walls.entries()) {
    terrain(k, () => {
      k.box(gate, 0.924, (l + r) / 2, 0.286, 2.047, r - l, 'stock:#d4b375')
      k.box(gate, 1.945, (l + r) / 2, 0.337, 0.067, r - l, 'castConcrete:#afa08a')
      for (const z of [l + 0.181, r - 0.181]) k.box(gate, 0.941, z, 0.364, 2.078, 0.359, 'stock:#dbba7e')
    })
    const z = i ? l + 0.336 : r - 0.336
    rigid(k, k.ground(gate, z), () =>
      k.at(gate + 0.19, 0, z, Math.PI / 2, () => {
        const white = 'enamel:#e8ecea',
          red = 'enamel:#a14f4b'
        k.box(0, 1.265, 0.021, 0.394, 1.358, 0.044, white)
        k.cyl(0, 1.702, 0.053, 0.169, 0.169, 0.016, red, 12, Math.PI / 2)
        k.cyl(0, 1.702, 0.065, 0.134, 0.134, 0.013, white, 12, Math.PI / 2)
        for (const y of [0.824, 1.18]) {
          k.tri([-0.164, y - 0.117, 0.052], [0.164, y - 0.117, 0.052], [0, y + 0.154, 0.052], red)
          k.tri([-0.111, y - 0.086, 0.056], [0.111, y - 0.086, 0.056], [0, y + 0.096, 0.056], white)
          k.box(0, y - 0.147, 0.054, 0.326, 0.029, 0.012, trim)
        }
      })
    )
  }
  for (const [x, z] of poles)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 0.495, z, 0.072, 0.077, 1.152, trim, 7)
      k.cyl(x, 0.982, z, 0.075, 0.075, 0.074, 'matte:#dcd8cb', 7)
    })
  const [x, z] = lamp
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 1.972, z, 0.048, 0.066, 4.162, trim, 7)
    k.box(x, 4.068, z + 0.147, 0.157, 0.118, 0.439, trim)
    k.box(x, 4.004, z + 0.208, 0.134, 0.032, 0.289, 'light:#f2ead9')
  })
}

function apron(k: Kit) {
  pave(
    k,
    [
      [23.05, -0.015],
      [50.82, -0.015],
      [50.82, 7.389],
      [23.05, 6.443],
    ],
    0.018,
    'asphalt:#807e7a'
  )
  for (let j = 0; j <= 10; j++) {
    const x = 23.05 + 2.692 * j
    stripe(
      k,
      [
        [x, 0.858],
        [x, 5.41],
      ],
      [0, 4.552],
      0,
      { wide: 0.081, y: 0.032 }
    )
  }
  pave(
    k,
    [
      [50.949, -0.072],
      [66.431, -0.072],
      [66.431, 3.396],
      [75.192, 3.396],
      [75.192, 7.242],
      [50.949, 7.5],
    ],
    0.028,
    'flags:#b8ab9d'
  )
  hedge(
    k,
    [
      [border[0], border[2]],
      [border[1], border[2]],
    ],
    0.707,
    0.904,
    '#677139'
  )
}

function planting(k: Kit) {
  // Let the low shrubs overlap. A few silver leaves catch the light
  // between dense mounds of green under the birches.
  const colours = ['#566c32', '#687639', '#6a794b', '#405327', '#516838']
  pave(
    k,
    [
      [52.427, 13.447],
      [76.531, 13.134],
      [76.024, 20.987],
      [72.841, 21.044],
      [67.104, 19.388],
      [52.442, 18.173],
    ],
    0.027,
    'aggregate:#644e3f'
  )
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i <= 17; i++) {
      const x = 53.393 + i * 1.259 + 0.249 * Math.sin(i * 3.742 + row)
      const z = 14.759 + row * (x > 70 ? 2.262 : 1.394) + 0.359 * Math.cos(i * 4.114 - row)
      const seed = i + row * 19
      rigid(k, k.ground(x, z), () =>
        leafyShrub(
          k,
          [x, 0.025, z],
          2.658 + 0.373 * Math.cos(seed * 1.277),
          0.904 + 0.186 * Math.sin(2 * seed + row),
          foliage(colours[seed % 5]),
          { seed: seed + 12, cards: 45, size: 0.461 }
        )
      )
    }
  }
}

export default {
  *paint(k) {
    k.at(...office430, () => {
      gates(k)
      apron(k)
    })
    yield
    k.at(...office430, () => planting(k))
    yield* paintYard(k, yard)
  },
} satisfies Place
