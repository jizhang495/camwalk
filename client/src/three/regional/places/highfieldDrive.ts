import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { at, rear, yard, yaw } from './plans/highfieldDrive'

// The near hedge is broken by three narrow yellow-green shrubs.
// The main shrubs and their guards are part of the yard plan.
function shrubs(k: Kit) {
  const tint = foliage('#a7b82c')
  for (const [x, z, h] of [
    [3.498, 6.107, 1.098],
    [4.564, 6.562, 1.363],
    [5.533, 6.494, 1.581],
  ]) {
    leafyShrub(k, [x, h * 0.553, z], 0.518, h, tint, { seed: 1.811 * x, cards: 27, size: 0.187 })
  }
}

export default {
  *paint(k) {
    const [ten] = homePlans.get('w170756175')!
    const [x, z] = at(0, 0)
    k.at(x, ten.datum, z, yaw, () => {
      k.box(2.198, 1.429, 0.057, 0.277, 0.152, 0.103, 'weatheredOak:#5f3829')
      shrubs(k)
    })
    const [a, b] = rear(0, 0)
    k.at(a, ten.datum, b, Math.atan2(4.3, 5.3), () => {
      k.box(4.721, 0.362, 2.211, 3.796, 0.886, 0.116, masonry('brick:#91543c'))
      k.box(4.701, 0.823, 2.353, 0.963, 0.053, 0.048, 'metal:#40453b', 0, 0, -0.47)
      k.box(4.292, 0.895, 2.338, 0.046, 0.352, 0.059, 'metal:#584438')
      k.rod(4.292, 1.042, 2.291, 4.292, 1.042, 2.504, 0.029, 'metal:#976c36')
    })
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
