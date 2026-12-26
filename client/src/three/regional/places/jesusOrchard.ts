import type { Place } from '../placePainters'
import { tree, type Species } from '../sidgwickPlanting'
import { cedar, cypress } from './plans/jesusOrchard'

// The two evergreens of the Orchard. Sources stand with the plan.
/** Long level tiers with sky between them, the lowest just over the grass. */
const layered: Species = {
  height: cedar[2],
  clear: 0.9,
  radius: cedar[3],
  profile: (t) => (1 - t) ** 0.78 * Math.min(1, 0.72 + 2.4 * t) + 0.03,
  leaves: 2300,
  size: 0.62,
  tints: ['#8fa98a', '#7d997a', '#9db596', '#718d70'],
  bark: 'matte:#6b5a4c',
  girth: 0.2,
  limbs: { count: 58, rise: -0.16, pad: 'grass:#5c7858' },
}
/** Even dark cover to the ground. */
const dense: Species = {
  height: cypress[2],
  clear: 0.1,
  radius: cypress[3],
  profile: (t) => Math.min(1, 0.8 + t * 1.6) * Math.sqrt(Math.max(0, 1 - t ** 1.7)),
  leaves: 2900,
  size: 0.72,
  tints: ['#7ba070', '#6d9364', '#88ab7a', '#5f8558'],
  bark: 'matte:#5d4c3f',
  girth: 0.24,
  core: 'grass:#66865a',
}

export default {
  *paint(k) {
    tree(k, cedar[0], cedar[1], layered)
    yield
    tree(k, cypress[0], cypress[1], dense)
  },
} satisfies Place
