import type { Kit } from '../../kit'
import { homePlans } from '../homePlan'
import type { Place } from '../placePainters'
import { masonry, paintYard } from '../yardParts'
import { at, yaw, yard } from './plans/highfieldPassage'

function porch(k: Kit) {
  const door = 'enamel:#38271f'
  // Both leaves are set behind the brick ring.
  for (const sign of [-1, 1]) {
    const x = 13.066 + sign * 0.28
    k.box(x, 0.924, -1.356, 0.538, 1.735, 0.049, door)
    k.box(x, 1.394, -1.324, 0.401, 0.725, 0.025, 'glass:#434038')
    k.box(x, 0.474, -1.323, 0.407, 0.611, 0.034, 'enamel:#352721')
    k.box(13.066 + sign * 0.061, 0.943, -1.293, 0.029, 0.211, 0.037, 'metal:#b2a68c')
  }
  k.box(13.066, 1.249, -1.312, 0.065, 2.374, 0.058, door)
  k.box(13.369, 0.896, -1.282, 0.277, 0.065, 0.033, 'metal:#9c8d79')
}

function supports(k: Kit) {
  const brick = masonry('brick:#9c5938')
  k.box(14.105, 1.232, -1.269, 0.305, 2.754, 0.468, brick)
  k.box(14.104, 1.232, -7.967, 0.304, 2.754, 0.354, brick)
  k.box(16.924, 1.232, -4.599, 0.287, 2.754, 7.101, masonry('gault:#ab9263'))
  k.box(16.921, 1.236, -1.051, 0.307, 2.754, 0.051, brick)
  // Alternating courses return around the corner of the upper room.
  for (let i = 0; i < 13; i++) {
    const w = i % 2 ? 0.317 : 0.427
    k.box(17.073 - w / 2, 2.698 + i * 0.212, -1.061, w, 0.215, 0.044, brick)
  }
  k.box(15.516, 2.593, -4.606, 2.534, 0.047, 7.063, masonry('dash:#b4ac91'))
}

export default {
  *paint(k) {
    const [house] = homePlans.get('w170756153')!
    const [x, z] = at(0, 0)
    k.at(x, house.datum, z, yaw, () => {
      supports(k)
      porch(k)
    })
    const [a, b] = at(15.014, -17.983)
    k.at(a, k.ground(a, b), b, yaw, () => {
      for (const sign of [-1, 1]) {
        k.box(sign * 0.704, 1.044, 2.154, 1.397, 2.115, 0.074, 'enamel:#d5c9af')
        k.box(sign * 0.076, 1.114, 2.201, 0.034, 0.193, 0.032, 'metal:#47463d')
      }
    })
    yield* paintYard(k, yard)
  },
} satisfies Place
