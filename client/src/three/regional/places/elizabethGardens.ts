import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'

function shrub(k: Kit, x: number, z: number, w: number, h: number, tint: string) {
  rigid(k, k.ground(x, z), () => {
    leafyShrub(k, [x, 0, z], w, h, foliage(tint), { seed: x + z })
    clump(k, [x - 0.237, 0.01, z + 0.23], h * 0.29, 0.664, '#94924c', { seed: x, cards: 16, spikes: true })
  })
}

// From the photograph at w430319566. The climber runs up the party
// wall to the eaves. The gate, pole and passage to Maple Close are clear.
function north(k: Kit) {
  shrub(k, -0.36, 1.73, 1.53, 2.81, '#91ab6b')
  for (let i = 0; i < 4; i++)
    shrub(k, 6.28 + i * 1.07, 4.13 + 0.28 * Math.sin(i * 2.61), 1.74, 2.63 + 0.19 * Math.cos(i), '#7f9e3e')
  rigid(k, k.ground(6.37, 0.25), () => {
    for (let i = 0; i < 8; i++) {
      const x = 6.22 + 0.13 * Math.sin(i * 2.63)
      leafyShrub(k, [x, i * 0.599, 0.191], 1.016, 1.146, foliage('#789e40'), {
        seed: i,
        size: 0.315,
        cards: 72,
      })
    }
    for (let i = 0; i < 5; i++)
      leafyShrub(k, [5.54 + i * 0.413, 4.69 - 0.076 * i, 0.162], 0.837, 0.728, foliage('#94ae4b'), {
        seed: 2 * i,
        size: 0.275,
        cards: 43,
      })
  })
}

// The garden at w430319524 has taller shrubs just inside the pickets
// and smaller clumps against the house. Allow for the measured 0.91 m
// shift of the front wall. Both sets of colours and sizes are estimates.
function south(k: Kit) {
  shrub(k, 1.28, 3.63, 1.47, 1.76, '#9e7b46')
  shrub(k, 2.8, 4.39, 1.52, 1.49, '#97b34b')
  shrub(k, 4.08, 4.66, 1.38, 2.28, '#9ab041')
  shrub(k, 4.37, 3.18, 1.13, 1.95, '#66783a')
  shrub(k, 6.73, 2.05, 0.91, 1.75, '#5d7535')
  shrub(k, 10.19, 4.81, 1.43, 2.11, '#667947')
  shrub(k, 11.61, 3.59, 1.79, 2.56, '#4c672f')
  for (let i = 0; i < 6; i++)
    shrub(
      k,
      0.67 + i * 0.69,
      1.63 + 0.24 * Math.cos(i * 2.74),
      0.79,
      0.66 + 0.21 * Math.sin(i * 2.92),
      '#657643'
    )
}

export default {
  *paint(k) {
    k.at(1057, 0, -1632, -0.86389, () => north(k))
    yield
    k.at(1115.9, 0, -1562.8, -0.85459, () => south(k))
  },
} satisfies Place
