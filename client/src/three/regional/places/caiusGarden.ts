import type { Vec2 } from '../../../geo'
import { rng } from '../../../art/pixel'
import type { Kit } from '../../kit'
import { evergreen, bush, laurel } from '../newnhamPlanting'
import type { Place } from '../placePainters'
import { along, boardFence } from '../placeParts'
import { fence, fenceHigh } from './plans/caiusGarden'

// The photographs stand in plans/caiusGarden.ts. The shrubs behind the fence are placed by eye.
const board = '#6c5f4f',
  joint = 'matte:#463d33'

function* paint(k: Kit) {
  boardFence(k, fence, fenceHigh, board)
  yield
  // Joints between the upright boards, on the side of the pavement.
  along(k, fence, 0.3, () => k.box(0, 0.98, -0.018, 0.016, 1.6, 0.012, joint))
  yield
  // Dark shrubs fill the ground between the trunks, as far as the fence.
  const r = rng(2008),
    [a, b] = fence
  for (let i = 0; i < 26; i++) {
    const t = (i + 0.3 + 0.4 * r()) / 26,
      at: Vec2 = [a[0] + (b[0] - a[0]) * t + 1.5 + r(), a[1] + (b[1] - a[1]) * t]
    bush(k, r, ...at, 1.9 + r(), 1.7 + 1.3 * r(), i % 3 ? evergreen : laurel)
  }
}
export default { paint } satisfies Place
