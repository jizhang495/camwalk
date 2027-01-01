import { bicycle } from '../../furniture'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { oval } from '../millPanels'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { cycles, details, gable, gardens, yaw } from './plans/greenEndGardens'

// The small plaster triangle in the shared gable at 36–38 has a timber
// rail and seven upright boards. The brick faces continue under it.
// https://www.rightmove.co.uk/house-prices/details/867ce956-a266-4df6-ab0e-2abd9626eab0
function framing(k: Kit) {
  const wood = 'weatheredOak:#664c41'
  k.tri([-3.11, 4.245, 0.055], [3.11, 4.245, 0.055], [0, 5.748, 0.055], 'render:#e8d2bd')
  k.box(0, 4.233, 0.075, 6.27, 0.129, 0.099, wood)
  for (let i = -3; i <= 3; i++) {
    const h = 1.497 - 0.407 * Math.abs(i)
    k.box(i * 0.816, 4.249 + h / 2, 0.073, 0.137, h, 0.076, wood)
  }
  oval(k, 0.121, 3.858, 0.066, 0.499, 0.486, wood)
  oval(k, 0.121, 3.858, 0.074, 0.412, 0.402, '#e0c49a')
}

// A second, shallow brick surround follows the two gables at 56.
// https://www.rightmove.co.uk/house-prices/details/6e78be45-b2b2-42ce-90c7-b8449e1ea87e
function surround(k: Kit) {
  const brick = 'gault:#c9b088'
  for (const sign of [-1, 1]) {
    k.box(sign * 1.324, 2.911, 0.013, 0.123, 5.917, 0.119, brick)
    k.box(sign * 0.662, 6.412, 0.013, 1.767, 0.131, 0.119, brick, 0, 0, -sign * 0.689)
  }
}

function hood(k: Kit) {
  const trim = '#e8dfcb'
  k.box(0, 2.418, 0.398, 1.674, 0.109, 0.861, 'slate:#686359', 0.109)
  for (const x of [-0.673, 0.673]) {
    k.box(x, 2.333, 0.336, 0.071, 0.065, 0.721, trim)
    k.box(x, 2.068, 0.343, 0.071, 0.087, 0.758, trim, -0.662)
  }
}

export default {
  *paint(k) {
    yield* paintYard(k, gardens)
    onGround(k, gable(6.548, 0), yaw, () => framing(k))
    const { letterbox, gables, flatsYaw, pipes, gardenYaw, entrance } = details
    onGround(k, letterbox.at, letterbox.angle, () => {
      k.box(0, 1.358, 0.087, 0.323, 0.319, 0.125, '#46403c')
      k.box(0, 1.522, 0.106, 0.365, 0.044, 0.172, '#33302e')
      k.box(0, 1.452, 0.154, 0.243, 0.039, 0.012, '#221f1d')
    })
    for (const at of gables) onGround(k, at, flatsYaw, () => surround(k))
    for (const at of pipes)
      onGround(k, at, gardenYaw, () => k.box(0, 2.694, 0.037, 0.076, 5.416, 0.079, '#eeeae1'))
    onGround(k, entrance.at, entrance.angle, () => hood(k))
    yield
    for (const [i, { at, angle }] of cycles.entries()) {
      onGround(k, at, angle, () => bicycle(k, i === 0 ? '#33527b' : '#999288', false))
      yield
    }
  },
} satisfies Place
