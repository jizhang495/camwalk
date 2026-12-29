import { rng } from '../../../art/pixel'
import type { Kit } from '../../kit'
import { foliage, leafyShrub, leafSprays } from '../../plants'
import { atHome } from '../lichfieldFronts'
import type { Place } from '../placePainters'

// Stretten Avenue, looking towards St Luke's. John Sutton, 19 April 2021.
// https://www.geograph.org.uk/photo/6811496
// The red new growth and darker shrubs are behind the front boundaries.
// Sizes are estimates against the windows and fence tops. Keep the gates
// and the path beside the gable free.
function planting(k: Kit, id: string, plants: [number, number, number, number, string][]) {
  atHome(k, id, ({ datum, seed, garden, wide }) => {
    const rand = rng(seed)
    for (const [x, z, width, height, colour] of plants) {
      const y = k.ground(x, z) - datum
      leafyShrub(k, [x, y, z], width, height, foliage(colour), {
        seed: rand(6),
        cards: height > 3 ? 110 : 62,
      })
      if (id === 'w175585105') {
        // Bright spring tips above the darker, older leaves.
        const red = foliage('#ed4a3c')
        leafSprays(k, [x, y + height - 0.48, z], width * 0.43, red, rand, 72)
        leafSprays(k, [x + 0.34, y + height - 0.79, z + 0.32], 0.42, red, rand, 36)
      }
    }
    // Short shoots along the clipped tops, stopping at each gate.
    const tips = foliage('#b5ca59')
    for (const { kind, a, b, height } of garden?.items ?? []) {
      if (kind !== 'hedge' || a[1] >= 0 || b[0] - a[0] < 0.65) continue
      for (let x = Math.max(0, a[0]) + 0.18; x < Math.min(wide, b[0]) - 0.12; x += 0.27) {
        const z = -a[1] - ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0])
        const y = k.ground(x, z) - datum + height
        leafSprays(k, [x, y, z], 0.17 + rand(0.09), tips, rand, 9)
      }
    }
  })
}

export default {
  *paint(k) {
    planting(k, 'w175585105', [
      [4.22, 1.8, 1.56, 3.47, '#a3342c'],
      [3.13, 1.58, 1.42, 3.04, '#803626'],
    ])
    // Narrow, dark ventilator set into the brickwork above the red band.
    atHome(k, 'w169444717', ({ wide }) => {
      const x = wide / 2
      k.box(x, 6.24, 0.014, 0.29, 0.59, 0.04, 'brick:#804e3d')
      k.box(x, 6.24, 0.038, 0.18, 0.43, 0.014, '#322b27')
      for (const y of [6.1, 6.21, 6.32, 6.43]) k.box(x, y, 0.05, 0.18, 0.038, 0.04, '#755445')
    })
    yield
    planting(k, 'w169444712', [[1.22, 1.18, 1.53, 2.05, '#78904a']])
    planting(k, 'w175585097', [[3.13, 1.27, 1.57, 2.37, '#78984a']])
    yield
    // The 2019 first returns reach 4.6 m towards the north end of the
    // flats' planting. Lower, wide heads show above the April hedge.
    planting(k, 'w169347581', [
      [5.34, 1.85, 2.12, 3.77, '#73933d'],
      [5.48, 3.2, 1.86, 2.36, '#89a541'],
      [1.47, 3.24, 2.06, 3.02, '#6a8a3a'],
      [1.36, 1.99, 1.84, 2.45, '#8aa84c'],
    ])
    planting(k, 'w175578500', [
      [1.64, 3.24, 1.9, 2.28, '#92a844'],
      [6.08, 1.76, 2.26, 3.47, '#647a34'],
      [6.28, 3.47, 1.95, 2.58, '#8fa948'],
    ])
  },
} satisfies Place
