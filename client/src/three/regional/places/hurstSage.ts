import { terrainHeight } from '@camwalk/shared'
import type { Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { casement } from '../homeFronts'
import { homePlans } from '../homePlan'
import { paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { at, yard, yaw } from './plans/hurstSage'

// The broad green gable has pale vertical strips. Four dark diamonds
// pick out the shallower one next door above the three-light window.
function boards(k: Kit, x: number) {
  const trim = 'enamel:#dfdfcc'
  k.box(x, 5.713, 0.81, 4.581, 0.129, 0.082, trim)
  for (let i = -4; i <= 4; i++) {
    const h = 1.989 - Math.abs(i) * 0.409
    k.box(x + i * 0.454, 5.764 + h / 2, 0.798, 0.092, h, 0.068, trim)
  }
}

function blooms(k: Kit) {
  const cream = foliage('#ece4c6')
  for (let i = 0; i < 8; i++) {
    const turn = i * 2.38
    leafyShrub(
      k,
      [10.84 + Math.sin(turn) * 0.836, 1.969 + (i % 3) * 0.19, 4.895 + Math.cos(turn) * 0.688],
      0.432,
      0.39,
      cream,
      { seed: 1.165 * i, cards: 12, size: 0.137 }
    )
  }
}

export default {
  *paint(k) {
    const [sage] = homePlans.get('w170739101')!
    const [white] = homePlans.get('w430531658')!
    const [x, z] = at(0, 0)
    k.at(x, sage.datum, z, yaw, () => {
      boards(k, 0.699 * sage.wide)
      paintStack(k, sage, 8.031, 4.153, 9.187, 2)
      casement(k, -0.982, 1.498, 2.138, 0.428, -10.32, 6, 'plain', '#d9d1a8', 4)
      k.box(-0.982, 0.728, -10.302, 0.046, 1.453, 0.056, 'enamel:#988555')
    })
    k.at(white.frame.x, white.datum, white.frame.z, Math.atan2(6.9, -5.7), () => {
      for (const [u, h] of [
        [-0.172, 0],
        [0.172, 0],
        [0, 0.172],
        [0, -0.172],
      ]) {
        k.box(0.298 * white.wide + u, 6.317 + h, 0.666, 0.167, 0.167, 0.045, 'matte:#4b3c32', 0, 0, Math.PI / 4)
      }
    })
    yield
    yield* paintYard(k, yard)
    const [a, b] = at(10.84, 4.895)
    k.at(x, terrainHeight(a, b), z, yaw, () => blooms(k))
  },
} satisfies Place
