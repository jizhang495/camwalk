import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, yaw, yard } from './plans/highfieldBirches'

// The brick cheeks come forward of the box windows. Short slopes
// return from their corners to the white aprons between the floors.
function cheeks(k: Kit, x: number, brick: string, roof: string) {
  const tile = coat(roof).tint
  for (const sign of [-1, 1]) {
    const u = x + sign * 1.528
    k.box(u, 1.116, 0.319, 0.274, 2.657, 0.638, coat(brick).tint)
    k.box(u, 2.652, 0.418, 0.409, 0.111, 0.971, tile, Math.atan2(0.423, 0.836))
    k.box(u, 2.445, 0.848, 0.399, 0.081, 0.088, '#40312a')
  }
  k.box(x, 2.544, 0.674, 2.734, 0.102, 0.438, tile, Math.atan2(0.221, 0.426))
  k.box(x, 2.441, 0.857, 2.74, 0.083, 0.083, '#453227')
}

export default {
  *paint(k) {
    const [house] = homePlans.get('w170739131')!
    const [x, z] = at(0, 0)
    k.at(x, house.datum, z, yaw, () => {
      cheeks(k, 5.428, 'brick:#905640', 'plain:#905639')
      cheeks(k, 9.127, 'brick:#936343', 'plain:#956146')
    })
    const [u, v] = at(6.426, 5.281)
    leafyShrub(k, [u, k.ground(u, v) + 1.198, v], 1.244, 0.559, foliage('#e4d698'), {
      seed: 132,
      cards: 18,
      size: 0.119,
    })
    yield* paintYard(k, yard)
  },
} satisfies Place
