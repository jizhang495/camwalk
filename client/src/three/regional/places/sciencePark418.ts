import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import type { Place } from '../placePainters'
import { hedge, pave } from '../placeParts'
import { marker, picnic } from '../scienceParkParts'
import { beds, east, lamps, board, office418, tables } from './plans/sciencePark418'

const grey = 'flags:#c5b8a4'
function walks(k: Kit) {
  // Carry the short mapped spur into the setback. The revolving door
  // itself is closed. Keep the longer curving path round the grass.
  pave(
    k,
    [
      [45.204, -35.433],
      [45.141, -33.872],
      [43.857, -33.791],
      [33.326, -33.012],
      [30.894, -42.27],
      [33.616, -42.531],
      [36.572, -39.819],
    ],
    0.024,
    grey
  )
  pave(
    k,
    [
      [13.498, -0.026],
      [25.966, -0.026],
      [34.196, -0.029],
      [34.427, -7.711],
      [37.432, -7.931],
      [37.421, -2.307],
      [35.686, 1.127],
      [31.636, 4.899],
      [21.329, 4.97],
      [13.527, 6.195],
    ],
    0.027,
    grey
  )
  pave(
    k,
    [
      [20.091, 4.953],
      [21.734, 4.953],
      [21.837, 10.635],
      [20.077, 10.654],
    ],
    0.023,
    'aggregate:#c9b89c'
  )
  const [x, z] = east
  pave(
    k,
    [
      [x - 1.851, z - 1.181],
      [x + 0.934, z - 1.331],
      [x + 2.429, z + 0.463],
      [x + 0.221, z + 4.316],
      [x - 1.406, z + 2.373],
    ],
    0.021,
    'aggregate:#ae9d89'
  )
  for (const [x, z] of tables) picnic(k, x, z)
  marker(k, board, '418')
  for (const [x, z] of lamps)
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 2.594, z, 0.043, 0.072, 5.412, 'metal:#383939', 7)
      k.cyl(x, 5.239, z, 0.312, 0.084, 0.211, 'light:#f4ebd8', 8)
      k.cyl(x, 5.387, z, 0.062, 0.344, 0.139, 'metal:#c3c4c2', 8)
    })
}

function plantedCourt(k: Kit) {
  for (const line of beds) hedge(k, line, 0.938, 0.907, '#687039')
  for (const [x, z, w, tint] of [
    // The surveyed roof steps back above this planted corner while
    // the original footprint keeps the garden edge closed to walkers.
    [26.317, -0.734, 7.76, '#68804a'],
    [32.881, -2.193, 1.53, '#607849'],
    [36.645, 2.477, 6.44, '#687631'],
    [37.339, 0.802, 6.34, '#8fa342'],
    [38.426, -0.924, 5.623, '#94a83d'],
    [48.175, -3.486, 4.183, '#5a6c3e'],
  ] as const) {
    for (let i = 0; i < w; i++) {
      const u = x + i,
        v = z + 0.629 * Math.sin(i * 2.382)
      rigid(k, k.ground(u, v), () =>
        leafyShrub(k, [u, 0.036, v], 2.789, 0.968 + 0.117 * Math.cos(i * 2), foliage(tint), {
          seed: 100 * i + x,
          cards: 58,
          size: 0.446,
        })
      )
    }
  }
}

export default {
  *paint(k) {
    k.at(...office418, () => walks(k))
    yield
    k.at(...office418, () => plantedCourt(k))
  },
} satisfies Place
