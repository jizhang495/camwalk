import type { Kit } from '../../kit'
import { coat } from '../homeFinish'
import { casement } from '../homeFronts'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, yaw, yard } from './plans/highfieldGravel'

const white = 'enamel:#e7e7df'
const dark = 'metal:#393436'

// Oval in the gable and a round, leaded light in the red door.
function entrance(k: Kit) {
  k.box(1.514, 1.111, 0.042, 0.887, 2.046, 0.053, 'enamel:#783628')
  for (const x of [1.322, 1.711]) k.box(x, 0.565, 0.083, 0.288, 0.695, 0.036, 'enamel:#662d23')
  k.rod(1.514, 1.622, 0.06, 1.514, 1.622, 0.106, 0.283, 'metal:#9d7245', 20)
  k.rod(1.514, 1.622, 0.102, 1.514, 1.622, 0.122, 0.246, 'glass:#3e4140', 20)
  for (let i = -1; i <= 1; i++) {
    const len = i === 0 ? 0.494 : 0.389
    k.box(1.514 + i * 0.149, 1.622, 0.134, 0.017, len, 0.015, dark)
    k.box(1.514, 1.622 + i * 0.149, 0.139, len, 0.017, 0.015, dark)
  }
  k.box(1.514, 1.011, 0.105, 0.236, 0.053, 0.041, 'metal:#b78c57')
  for (const u of [0.706, 2.322]) {
    casement(k, u, 0.934, 0.674, 1.237, 0.006, 1, 'plain', '#eceae1', 3, 0.052, 'glass:#47494e')
    for (let i = 0; i < 3; i++) k.box(u + (i - 1) * 0.137, 1.559, 0.089, 0.016, 1.141, 0.016, dark)
    for (let i = 0; i < 7; i++) k.box(u, 1.108 + i * 0.148, 0.093, 0.569, 0.016, 0.017, dark)
  }
  casement(k, 1.514, 2.119, 2.308, 0.369, 0.018, 3, 'plain', '#ebece8', 5)
  k.rod(4.781, 5.875, 0.872, 4.781, 5.875, 1.002, 0.119, white, 14)
}

function canopy(k: Kit) {
  const tiles = coat('plain:#775848').tint
  const pitch = Math.atan2(0.858, 1.092)
  k.box(3.12, 3.097, 0.509, 6.347, 0.103, 1.389, tiles, pitch)
  k.tri([-0.045, 3.553, -0.036], [-2.406, 2.73, 1.068], [0.008, 2.73, 1.068], tiles)
  k.box(1.974, 2.637, 1.078, 8.784, 0.145, 0.122, 'enamel:#342f32')
  k.box(1.973, 2.558, 1.019, 8.79, 0.043, 0.156, dark)
  // Half-glazed double doors of the bicycle store.
  for (const sign of [-1, 1]) {
    const u = -1.332 + sign * 0.535
    k.box(u, 1.008, 0.284, 1.037, 1.989, 0.078, white)
    casement(k, u, 1.088, 0.884, 0.718, 0.329, 3, 'plain', '#eceee8', 1, 0.046, 'glass:#445157')
    k.box(u, 1.437, 0.411, 0.823, 0.028, 0.047, white)
    k.box(u + sign * 0.139, 1.924, 0.363, 0.714, 0.045, 0.041, dark)
    k.box(u + sign * 0.473, 1.903, 0.381, 0.046, 0.178, 0.044, dark)
  }
}

export default {
  *paint(k) {
    const [house] = homePlans.get('w170756166')!
    const [x, z] = at(0, 0)
    k.at(x, house.datum, z, yaw, () => {
      entrance(k)
      canopy(k)
      // Guard across the balcony doors above the conservatory.
      k.box(5.289, 2.99, -9.985, 2.312, 0.127, 0.707, 'matte:#9a8978')
      k.box(5.289, 3.981, -10.309, 2.309, 0.053, 0.066, dark)
      for (let i = 0; i <= 14; i++) k.box(4.165 + 0.161 * i, 3.502, -10.303, 0.029, 0.951, 0.037, dark)
      for (const end of [4.156, 6.413]) k.box(end, 3.981, -9.981, 0.048, 0.062, 0.702, dark)
    })
    yield* paintYard(k, yard)
  },
} satisfies Place
