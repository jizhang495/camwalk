import { bistro } from '../../blocks/displayJoinery'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { stand } from '../parkerFurniture'
import { pave } from '../placeParts'
import type { Place } from '../placePainters'
import { at, ends, uprights, hedge, lamp, tables, tubs, yaw } from './plans/newmarketDining'

const steel = '#8a4831',
  red = '#ad3d32'

// Raised cedar chevrons and steel edging, visible on the visitor's close-up.
// https://www.rateyournandos.com/restaurant/cambridge-retail-park
function planter(k: Kit, seed: number) {
  k.box(0, 0.389, 0, 1.593, 0.812, 0.401, '#93583a')
  for (const s of [-1, 1]) {
    k.box(0, 0.433 + s * 0.394, 0, 1.631, 0.044, 0.439, red)
    k.box(s * 0.799, 0.431, 0, 0.039, 0.782, 0.436, red)
  }
  const timber = ['#cc9662', '#a56844', '#b17c4e', '#d09b68', '#c3895a']
  for (let j = 0; j < 4; j++)
    for (let row = -1; row < 5; row++) {
      const x = 0.392 * (j - 2),
        yn = 0.058 + row * 0.149
      const a = yn + (j % 2 ? 0 : 0.141),
        b = yn + (j % 2 ? 0.141 : 0)
      const tint = timber[(7 * j + row + seed + 5) % timber.length]
      const low0 = Math.max(a, 0.057),
        low1 = Math.max(b, 0.057)
      const high0 = Math.min(a + 0.146, 0.798),
        high1 = Math.min(b + 0.146, 0.798)
      k.tri([x, low0, 0.209], [x + 0.392, low1, 0.209], [x + 0.392, high1, 0.209], tint)
      k.tri([x, low0, 0.209], [x + 0.392, high1, 0.209], [x, high0, 0.209], tint)
    }
  for (let i = 0; i < 4; i++) {
    const look = foliage(['#798341', '#597446', '#758353', '#456236'][(i + seed) % 4])
    leafyShrub(k, [0.385 * (i - 1.5), 0.807, 0], 0.446, 0.328 + 0.104 * ((i + seed) % 3), look, {
      seed: i + seed,
      cards: 24,
    })
  }
}

// The posts share one level head while the ground falls to the car park.
function pergola(k: Kit) {
  const x = (ends[0] + ends[1]) / 2,
    w = ends[1] - ends[0]
  stand(k, at(0, 0), yaw, () => {
    for (const u of ends)
      for (const v of uprights) {
        k.box(u, 1.621, v, 0.129, 4.168, 0.129, steel)
      }
    for (const u of ends) k.box(u, 3.721, 2.189, 0.146, 0.218, 4.166, steel)
    for (const [i, z] of uprights.entries()) {
      k.box(x, 3.721, z, w + 0.141, 0.234, 0.146, steel)
      if (i !== 3) k.box(x, 3.798, z + 0.671, w, 0.025, 1.296, 'plateGlass:#9eaeb3')
    }
    for (let i = 1; i < 10; i++)
      k.box(ends[0] + (w * i) / 10, 3.773, 2.19, 0.048, 0.052, 4.033, 'metal:#615f5c')
  })
}

export default {
  *paint(k) {
    pave(
      k,
      [at(-3.47, -0.056), at(10.87, -0.056), at(10.87, 4.39), at(3.76, 4.39), at(2.261, 6.32), at(-3.5, 4.97)],
      -0.027,
      'asphalt:#695f55'
    )
    for (const s of [-1, 1])
      for (let i = 0; i < 3; i++) {
        const z = 0.137 + 1.198 * i,
          x = 4.467
        pave(
          k,
          [at(x, z + 0.66), at(x + 1.613 * s, z), at(x + 1.613 * s, z + 0.535), at(x, z + 1.196)],
          -0.018,
          'matte:#d9cfad'
        )
      }
    pergola(k)
    for (const x of tables) stand(k, at(x, 1.823), yaw, () => bistro(k, '#996343', '#564943'))
    for (const [i, [x, z, a]] of tubs.entries()) stand(k, at(x, z), yaw + a, () => planter(k, i))
    yield
    stand(k, hedge, yaw, () => {
      k.box(0, 0.143, 0, 7.817, 0.738, 0.898, 'foliage:#4d6639')
      for (let j = 0; j < 10; j++)
        leafyShrub(
          k,
          [0.791 * (j - 4.5), 0.137, j % 2 ? 0.089 : -0.075],
          1.367,
          0.972 + (j % 3) * 0.081,
          foliage(j % 2 ? '#687848' : '#53683c'),
          { seed: j, cards: 56 }
        )
    })
    stand(k, lamp, yaw, () => {
      k.cyl(0, 4.402, 0, 0.046, 0.071, 8.962, 'metal:#979690', 9)
      k.cyl(0, 8.875, 0, 0.267, 0.376, 0.095, 'metal:#62676c', 12)
      k.cyl(0, 8.819, 0, 0.319, 0.254, 0.032, 'light:#e6dac0', 12)
    })
  },
} satisfies Place
