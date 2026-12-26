import type { Vec2 } from '../../../geo'
import { between, front, type Rect } from '../frontIvy'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { surveyShrubs } from '../surveyShrubs'
import { wallIvy } from '../wallIvy'
import { shrubs } from './plans/ainsworthGardensEast'

// Shrubs of the back gardens, and the climber on Florence Villa, 110 Ainsworth Street. The plan
// says where the shrubs were read. A photograph of 110 on https://capturingcambridge.org (online
// by 2021) shows a thorny climber over the lower half of the front, thin branches up to the eaves
// and a patch of red brick to the right of the upper windows.
const patchBrick = coat('brick:#b58a68').tint

export default {
  *paint(k) {
    yield* surveyShrubs(k, shrubs)
    front(k, 'w37800285', 0, ({ wide, eaves }, holes) => {
      const patch: Rect = [0.73 * wide, 0.88 * wide, 2.9, eaves - 0.42]
      k.box(
        (patch[0] + patch[1]) / 2,
        (patch[2] + patch[3]) / 2,
        0,
        patch[1] - patch[0],
        patch[3] - patch[2],
        0.05,
        patchBrick
      )
      between(k, holes, [0.15, wide - 0.3, 0.05, 2.7], '#6b7440', { size: 0.26, each: 7, close: false })
      between(k, holes, [0.9, wide - 0.5, 2.7, 3.7], '#78793f', { size: 0.24, each: 3, close: false })
      // Bare stems from the ground, spreading like a fan
      const root: Vec2 = [0.47 * wide, 0]
      for (const [x, y] of [
        [0.06, 3.1],
        [0.3, 3.5],
        [0.42, 5.6],
        [0.5, 6.1],
        [0.72, 4.7],
        [0.95, 3.6],
      ] as Vec2[]) {
        const m: Vec2 = [root[0] + (x * wide - root[0]) * 0.35, y * 0.55]
        k.rod(root[0], root[1], 0.1, m[0], m[1], 0.12, 0.022, '#6b5a48', 5)
        k.rod(m[0], m[1], 0.12, x * wide, y, 0.07, 0.013, '#6b5a48', 5)
      }
      wallIvy(k, 41, [[0.4 * wide, 3.7], [0.5 * wide, 3.7], [0.52 * wide, 5.2], [0.44 * wide, 5.2]], '#7d7a46', { size: 0.2, each: 1, close: false }) // prettier-ignore
    })
  },
} satisfies Place
