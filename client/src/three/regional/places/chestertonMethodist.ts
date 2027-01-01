import { rigid } from '../../kit'
import type { Place } from '../placePainters'
import { alongParts, pave } from '../placeParts'
import { at, origin, posts, rail, yaw } from './plans/chestertonMethodist'

// Methodist District photograph and the contractor's close-up show a
// level path under the canopy. The glazed foyer is set back between
// the old octagon and the small hall. Distances beyond the posts are
// estimates. https://www.eangliamethodist.org.uk/chesterton
const steel = 'metal:#343538'

export default {
  *paint(k) {
    pave(
      k,
      [at(-8.68, -5.529), at(-4.089, -5.529), at(-4.089, -3.911), at(-8.68, -3.911)],
      0.014,
      'aggregate:#bfb6a3'
    )
    pave(
      k,
      [at(-7.46, -4.248), at(-5.327, -4.248), at(-5.318, 10.76), at(-7.443, 10.76)],
      0.018,
      'aggregate:#bcb4ac'
    )
    yield
    const [x, z] = origin
    const [a, b] = at(-6.427, -3)
    rigid(k, k.ground(a, b), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(-6.427, 2.696, -1.904, 2.377, 0.169, 7.296, steel)
        k.box(-6.427, 2.61, -1.904, 2.143, 0.027, 7.223, '#d3d1ba')
        for (const v of posts) {
          for (const s of [-1, 1]) k.box(-6.427 + s * 1.04, 1.271, v, 0.092, 2.806, 0.092, steel)
          k.cyl(-6.427, 2.581, v, 0.078, 0.078, 0.027, '#e8dba6', 7)
        }
      })
    )
    yield* alongParts(k, rail, 1.85, (w) => {
      k.box(0, 0.622, 0, w + 0.006, 0.143, 0.093, 'weatheredOak:#927047')
      k.box(-w / 2, 0.261, -0.058, 0.115, 0.784, 0.111, 'weatheredOak:#866447')
      k.box(-w / 2, 0.613, 0.057, 0.081, 0.161, 0.031, 'metal:#b9bec2')
    })
  },
} satisfies Place
