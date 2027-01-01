import type { Kit } from '../../kit'
import { homePlans } from '../homePlan'
import { paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { yard } from './plans/hurst26'

// The broad centre lights have narrow opening returns. Only the returns
// have transoms. Keep the timberwork just inside the reveal.
function broadLight(k: Kit, x: number, z: number, head: number, wide: number, tall: number, upper = false) {
  const white = 'enamel:#e3e3db',
    y = head - tall / 2
  const opening = upper ? 0.56 : 0.876
  for (const side of [-1, 1]) {
    const edge = wide / 2 - (upper ? 0.566 : 0)
    if (upper) k.box(x + side * edge, y, z - 0.048, 0.069, tall - 0.063, 0.064, white)
    k.box(x + side * (edge - opening), y, z - 0.061, 0.076, tall - 0.069, 0.065, white)
    k.box(x + side * (edge - opening / 2), head - 0.299, z - 0.053, opening, 0.067, 0.06, white)
  }
  if (!upper) {
    const middle = wide - opening * 2
    for (let i = 1; i < 15; i++)
      k.box(
        x,
        head - 0.049 - ((tall - 0.076) * i) / 15,
        z - 0.076,
        middle - 0.04,
        0.023,
        0.014,
        'matte:#a8a898'
      )
  }
}
function porch(k: Kit) {
  const strip = 'enamel:#504737'
  const timber = 'weatheredOak:#958574'
  k.box(-0.815, 2.429, -3.247, 1.829, 0.129, 0.175, strip)
  k.box(-1.569, 2.429, -3.982, 0.126, 0.129, 1.502, strip)
  // The pale porch ends well before the barred gate. Frosted glass fills
  // just the upper panels of its door. A dark lantern hangs on the brick.
  for (const x of [-0.977, -0.628]) {
    k.box(x, 1.565, -3.345, 0.199, 0.748, 0.021, 'glass:#8a9b9d')
    k.box(x, 1.556, -3.331, 0.019, 0.701, 0.016, 'enamel:#d3d8d2')
  }
  k.box(-0.164, 2.029, -3.284, 0.035, 0.317, 0.132, 'enamel:#393632')
  k.box(-0.164, 2.061, -3.167, 0.103, 0.197, 0.114, 'glass:#cebf9e')
  for (const y of [1.954, 2.166]) k.box(-0.164, y, -3.167, 0.139, 0.041, 0.157, 'enamel:#31312e')
  // Light gate and lintel run across to the outbuilding.
  k.box(-1.005, 2.331, -7.658, 2.007, 0.164, 0.252, 'enamel:#e0dfd4')
  for (const x of [-1.955, -0.048]) k.box(x, 1.119, -7.658, 0.092, 2.305, 0.159, strip)
  k.box(-1.011, 1.819, -7.619, 1.903, 0.11, 0.081, 'enamel:#bcbeb7')
  for (let i = 0; i < 16; i++) k.box(-1.879 + i * 0.113, 1.197, -7.562, 0.039, 1.681, 0.046, 'enamel:#d8d9ca')
  k.box(-1.011, 1.064, -7.577, 1.894, 0.096, 0.078, 'enamel:#c8cabd')
  // The lattice above and to the rear of the small side casement.
  for (let i = 0; i < 6; i++) k.box(-0.046, 2.349 + i * 0.108, -1.189, 0.035, 0.039, 1.952, timber)
  for (let i = 0; i < 4; i++) k.box(-0.068, 2.619, -0.347 - i * 0.557, 0.031, 0.663, 0.036, timber)
}

export default {
  *paint(k) {
    const [home] = homePlans.get('w170739026')!
    const {
      frame: { x, z, dx, dz },
      datum,
    } = home
    k.at(x, datum, z, Math.atan2(-dz, dx), () => {
      paintStack(k, home, 1.51, 2.011, 6.35, 1)
      paintStack(k, home, 1.483, 5.633, 6.454, 1)
      broadLight(k, 3.783, 0, 4.818, 3.458, 1.123, true)
      broadLight(k, 4.571, 2.172, 2.175, 3.234, 1.469)
      broadLight(k, -4.445, -8.681, 2.517, 2.938, 1.524)
      k.box(4.571, 0.343, 2.182, 3.247, 0.714, 0.038, 'render:#e4e2d4')
      porch(k)
    })
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
