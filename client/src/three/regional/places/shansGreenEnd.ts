import type { Place } from '../placePainters'
import { onGround } from '../brickWalls'
import { paintYard } from '../yardParts'
import { face, forecourt, rails, yaw } from './plans/shansGreenEnd'

const silver = 'metal:#a7abb0'

export default {
  *paint(k) {
    yield* paintYard(k, forecourt)
    // Five uprights along the drive. Shorter three-post sections protect
    // each window and leave the shop door and customer aisle clear.
    for (const [x, z, u, v] of rails) {
      const length = Math.hypot(u - x, v - z)
      const count = length > 5 ? 4 : 2
      onGround(k, face(x, z), yaw + Math.atan2(z - v, u - x), () => {
        k.box(length / 2, 0.683, 0, length + 0.068, 0.058, 0.068, silver)
        for (let i = 0; i <= count; i++) {
          const at = (i * length) / count
          k.box(at, 0.288, 0, 0.068, 0.798, 0.068, silver)
          k.box(at, 0.021, 0, 0.103, 0.066, 0.112, 'metal:#888276')
        }
      })
    }
    // Small waste bin and a single clipped plant beside the door.
    onGround(k, face(9.071, 0.291), yaw, () => {
      k.box(0, 0.361, 0, 0.278, 0.591, 0.249, '#b98c27')
      k.box(0, 0.69, 0, 0.314, 0.101, 0.277, '#3d4143')
      k.box(0, 0.602, 0.134, 0.203, 0.073, 0.014, '#3d4143')
    })
    onGround(k, face(6.41, 0.316), yaw, () => {
      k.cyl(0, 0.125, 0, 0.198, 0.143, 0.313, '#333033', 8)
      k.cyl(0, 0.438, 0, 0.021, 0.029, 0.42, '#554733', 6)
      k.cyl(0, 0.729, 0, 0.254, 0.126, 0.299, '#38542b', 8)
      k.cyl(0, 0.95, 0, 0.115, 0.254, 0.149, '#416031', 8)
    })
    yield
  },
} satisfies Place
