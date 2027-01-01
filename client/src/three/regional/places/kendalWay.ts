import type { Kit } from '../../kit'
import { pickets } from '../bramptonGarden'
import { trellis } from '../brunswickParts'
import { matureCrown } from '../cordyline'
import type { Place } from '../placePainters'
import { paintYard, stand } from '../yardParts'
import { even, evenYaw, odd, oddYaw, pales, palms, yard } from './plans/kendalWay'

// The gravel drive runs up to a pair of steps. The parcel box is on
// the render beside the recess, just below the house number.
function evenFront(k: Kit) {
  const stone = 'stone:#9b9a8f'
  k.box(4.48, 0.043, 0.32, 1.39, 0.117, 0.56, stone)
  k.box(4.48, 0.125, 0.19, 1.16, 0.094, 0.31, stone)
  k.box(5.4, 1.02, 0.086, 0.29, 0.38, 0.162, 'enamel:#767868')
  k.box(5.4, 1.19, 0.097, 0.32, 0.056, 0.198, '#aba797')
  k.sign(5.24, 1.66, 0.023, 0.23, 0.127, '178', '#dbd7c6', '#292c27', 0, { height: 0.87 })
  k.box(5.78, 2.1, 0.081, 0.14, 0.22, 0.119, 'metal:#4c4940')
  k.box(5.78, 2.1, 0.148, 0.11, 0.17, 0.037, 'glass:#ada593')
  k.box(5.78, 2.23, 0.099, 0.18, 0.042, 0.17, 'metal:#4c4940')
  for (const [x, z, h] of [
    [3.34, 0.72, 0.28],
    [3.63, 0.43, 0.24],
    [5.6, 0.42, 0.26],
  ]) {
    k.cyl(x, h / 2, z, h * 0.58, h * 0.38, h, 'matte:#a05d38', 9)
    k.cyl(x, h, z, h * 0.62, h * 0.62, 0.04, 'matte:#ba7751', 9)
    k.cyl(x, h + 0.023, z, h * 0.52, h * 0.52, 0.012, '#433725', 9)
  }
  for (const x of [8.79, 9.51, 10.23]) trellis(k, x, -0.9, 0.72, 0.3, 1.77, '#ab9272')
}

function oddFront(k: Kit) {
  // No. 173 has an open timber screen round the door. Keep the
  // passage from the gate between the two trellises unobstructed.
  for (const x of [0.39, 1.81])
    for (const z of [0.24, 0.72]) trellis(k, x, z, 0.48, 0.04, 2.35, '#54453c', true)
  k.box(1.1, 2.39, 0.48, 1.55, 0.084, 1.04, '#645449')
  const pipe = '#d7d1c4'
  k.cyl(-0.099, 2.53, -3.95, 0.06, 0.06, 5.22, pipe, 8)
  k.rod(-0.099, 5.14, -3.95, -0.64, 5.75, -3.95, 0.061, pipe, 8)
  k.cyl(-0.64, 5.98, -3.95, 0.06, 0.06, 0.49, pipe, 8)
  for (const z of [-2.4, -3.95]) k.box(-0.015, 3.62, z, 0.04, 0.14, 0.23, '#924833')
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    yield* pickets(k, pales)
    stand(k, even(0, 0), evenYaw, () => evenFront(k))
    yield
    stand(k, odd(0, 0), oddYaw, () => oddFront(k))
    yield
    for (const { at, high, scale } of palms) {
      stand(k, at, 0, () => {
        k.cyl(0, high / 2, 0, 0.074, 0.117, high, 'matte:#746049', 8)
        matureCrown(k, high, scale)
      })
      yield
    }
  },
} satisfies Place
