import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { onGround } from '../brickWalls'
import { cottage } from '../orchardCranesbillParts'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { garden, row, shade, uprights, yaw } from './plans/orchardCranesbillGreen'

function house(k: Kit, site: Feature) {
  const timber = site.id === 'w868696702' ? 'matte:#76675b' : undefined
  cottage(k, site, { ...row[site.id], timber })
}
export default {
  homes: {
    w552133306: house,
    w868696704: house,
    w868696703: house,
    w868696702: house,
    w868696701: house,
    w868696700: house,
    w868696699: house,
    w868696698: house,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    onGround(k, shade, yaw, () => {
      const wood = 'matte:#8a7057'
      for (const [x, z] of uprights) k.box(x, 1.056, z, 0.088, 2.371, 0.088, wood)
      for (const s of [-1, 1]) k.box(0, 2.194, s * 1.295, 3.677, 0.145, 0.09, wood)
      for (let i = -4; i <= 4; i++) k.box(i * 0.417, 2.308, 0, 0.082, 0.116, 3.032, wood)
      for (let i = -2; i <= 2; i++) k.box(0, 2.378, i * 0.557, 3.618, 0.048, 0.074, 'matte:#ad916a')
    })
  },
} satisfies Place
