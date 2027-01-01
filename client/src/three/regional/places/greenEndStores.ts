import { bicycle } from '../../furniture'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { apron, cycle, cycleYaw, face, yaw } from './plans/greenEndStores'

// The shop parapet comes up to the base of the blue fascia. The door
// opens onto the private store, behind the bicycle in the later view.
function store(k: Kit) {
  const white = 'render:#e4e1d8'
  k.box(9.085, 1.192, -5.621, 3.153, 2.987, 11.247, white)
  k.box(9.085, 2.671, -5.621, 3.169, 0.086, 11.281, '#575553')
  k.box(9.085, 3.041, -0.086, 3.154, 0.922, 0.199, white)
  k.box(9.085, 3.521, -0.075, 3.206, 0.093, 0.224, 'stone:#c6c1af')
  k.box(9.066, 1.041, 0.035, 2.918, 2.473, 0.065, 'matte:#282327')
  k.box(9.066, 1.114, 0.091, 0.037, 2.286, 0.052, 'matte:#332d32')
  k.box(8.075, 2.762, 0.109, 0.237, 0.227, 0.164, '#383437')
  k.box(8.075, 2.727, 0.152, 0.278, 0.109, 0.155, 'light:#f0dab7')
  k.box(8.421, 2.908, 0.091, 0.256, 0.245, 0.158, '#e5e2db')
  k.box(8.421, 2.855, 0.187, 0.154, 0.066, 0.051, '#36516a')
}

export default {
  *paint(k) {
    yield* paintYard(k, apron)
    onGround(k, face(0, 0), yaw, () => store(k))
    onGround(k, cycle, cycleYaw, () => bicycle(k, '#53544e', false))
    onGround(k, face(9.715, 7.583), yaw, () => {
      k.box(0, 0.336, 0, 0.501, 0.758, 0.512, '#282825')
      for (const side of [-1, 1]) k.box(0.227 * side, 0.787, 0, 0.05, 0.206, 0.452, '#252725')
      k.box(0, 0.902, 0, 0.521, 0.078, 0.523, '#292929')
      k.sign(0, 0.548, 0.264, 0.297, 0.073, 'LITTER', 'transparent', '#edece4')
    })
    yield
  },
} satisfies Place
