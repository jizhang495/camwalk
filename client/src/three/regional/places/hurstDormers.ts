import type { Kit } from '../../kit'
import { casement } from '../homeFronts'
import { coat } from '../homeFinish'
import { homePlans } from '../homePlan'
import { paintStack } from '../homeRoof'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { at, yard, yaw } from './plans/hurstDormers'

const trim = 'enamel:#3c322c'

function gable(k: Kit, x: number, z: number, w: number) {
  k.box(x, 5.346, z, w - 0.111, 0.168, 0.085, trim)
  for (let i = -2; i <= 2; i++) {
    const h = 1.988 - 0.556 * Math.abs(i)
    k.box(x + i * 0.128 * w, 5.43 + h / 2, z, 0.139, h, 0.073, trim)
  }
}

// The tiled catslide over both front doors has two separate flat
// dormers. The low hoods hug the slope on either side of the party wall.
function porch(k: Kit) {
  const top = 5.183,
    low = 2.421,
    back = -2.214,
    front = 0.263
  k.box(
    7.739,
    (top + low) / 2,
    (front + back) / 2,
    4.376,
    0.098,
    Math.hypot(front - back, top - low),
    coat('plain:#8a6756').tint,
    Math.atan2(top - low, front - back)
  )
  k.box(7.742, 2.361, front, 4.378, 0.136, 0.119, trim)
  k.box(7.695, 1.132, 0.062, 0.29, 2.394, 0.305, masonry('brick:#96543c'))
  for (let i = 0; i < 2; i++) {
    const x = 6.571 + i * 2.257
    k.box(x, 4.101, -1.453, 1.549, 1.051, 1.366, masonry('render:#9f9389'))
    k.box(x, 4.696, -1.438, 1.774, 0.127, 1.594, trim)
    k.box(x, 3.583, -0.719, 1.621, 0.097, 0.176, 'enamel:#e6e1d7')
    casement(k, x, 3.632, 1.413, 0.969, -0.765, 2, 'plain', '#e4e2db', i + 4)
  }
}

export default {
  *paint(k) {
    const [left, right] = homePlans.get('w170756161')!
    const [x, z] = at(0, 0)
    k.at(x, left.datum, z, yaw, () => {
      gable(k, 2.766, 0.041, 5.506)
      gable(k, 12.463, -0.382, 5.051)
      porch(k)
      k.box(1.286, 0.482, 6.46, 0.129, 1.184, 0.123, 'weatheredOak:#978672')
      k.box(1.675, 0.814, 6.451, 0.733, 0.067, 0.086, 'weatheredOak:#998577')
    })
    k.at(left.frame.x, left.datum, left.frame.z, yaw, () => paintStack(k, left, 0.653, 1.553, 8.013, 1))
    k.at(right.frame.x, right.datum, right.frame.z, yaw, () => paintStack(k, right, 2.326, 3.787, 7.891, 2))
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
