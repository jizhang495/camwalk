import type { Kit } from '../../kit'
import { walkHeight } from '../../walkHeight'
import type { Place } from '../placePainters'
import { along } from '../placeParts'
import { paintYard } from '../yardParts'
import { fence, gatePosts, yard } from './plans/newmarketNorth'

const oak = 'wood:#85725a',
  black = 'enamel:#202324'

/** Posts with three rails, as beside the orchard. */
function railFence(k: Kit) {
  along(k, fence, 1.9, (size, _, last) => {
    for (const y of [0.35, 0.68, 1]) k.box(0, y, 0.05, size + 0.02, 0.09, 0.045, oak)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.6, 0, 0.11, 1.25, 0.11, oak)
  })
}
/** Black iron gate of the orchard, standing open against the fence. */
function orchardGate(k: Kit) {
  for (const [i, [x, z]] of gatePosts.entries())
    k.at(x, walkHeight(x, z), z, 0.3, () => {
      k.box(0, 0.62, 0, 0.15, 1.25, 0.15, black)
      k.ball(0, 1.32, 0, 0.09, 0.09, 0.09, black)
      if (i) return
      // The open leaf points into the orchard.
      k.at(0, 0, 0, 1.92, () => {
        for (const y of [0.25, 0.5, 0.75, 1.05]) k.box(1.35, y, 0, 2.5, 0.05, 0.04, black)
        for (const u of [0.12, 2.6]) k.box(u, 0.65, 0, 0.05, 0.9, 0.05, black)
        k.box(1.3, 0.66, 0.02, 2.6, 0.05, 0.03, black, 0, 0, 0.32)
      })
    })
}

export default {
  paint: (k: Kit) => {
    paintYard(k, yard)
    railFence(k)
    orchardGate(k)
  },
} satisfies Place
