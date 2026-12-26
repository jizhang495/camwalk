import { rigid, type Kit } from '../../kit'
import { paintStores } from '../cromwellStores'
import { blocks } from '../claraFronts'
import { road } from '../kerbside'
import type { Place } from '../placePainters'
import { houseDoor, pave } from '../placeParts'
import { strip as band } from '../ruralParts'
import { paintYard } from '../yardParts'
import { kerb, stores, strip, tarmac, yard } from './plans/cromwellWest'

/**
 * The front door of 83 in the strip of its end wall beside the step to 83A: white with a glazed upper half,
 * under a slate lean-to on white timber, a narrow window above and a meter box beside it, as in
 * https://www.rightmove.co.uk/properties/142036913 (July 2024). The house is in streets/w1014648364.ts.
 */
function sideDoor(k: Kit) {
  const [x, z] = [1978.76, 38.27],
    white = '#efede7'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 2.765, () => {
      houseDoor(k, 0, 0.08, white, '#f4f2ec')
      k.box(0.98, 1.05, 0.06, 0.42, 0.6, 0.12, '#e8e6df')
      const [out, low, high] = [0.95, 2.32, 2.98],
        turn = Math.atan2(high - low, out),
        run = Math.hypot(high - low, out)
      k.box(0, (low + high) / 2, out / 2, 1.9, 0.07, run + 0.1, 'slate:#5b5d60', turn)
      k.box(0, low - 0.05, out - 0.02, 1.86, 0.15, 0.05, white)
      for (const s of [-0.86, 0.86]) {
        k.box(s, low - 0.05, out / 2, 0.07, 0.09, out, white)
        k.box(s, (low + high) / 2 - 0.08, out / 2, 0.05, 0.12, run, white, turn)
        k.rod(s, 1.45, 0.05, s, low - 0.08, out - 0.12, 0.035, white, 6)
        k.box(s, 1.86, 0.035, 0.07, 1, 0.07, white)
      }
      // Sash over the porch
      k.box(0, 4.3, 0.012, 0.62, 1.12, 0.04, white)
      for (const y of [4.03, 4.56]) k.box(0, y, 0.035, 0.48, 0.45, 0.012, 'glass:#4a5865')
      k.box(0, 3.7, 0.05, 0.78, 0.07, 0.12, '#b9ad97')
      k.box(0, 4.98, 0.012, 0.8, 0.22, 0.03, 'gault:#c9ae84')
    })
  )
}

// Stores, sheds, boards and shrubs behind the odd side of Cromwell Road. The plan names the sources.
export default {
  ribbon: (k, _, __, section) => band(k, section, -section.half, section.half, road, -0.009),
  *paint(k) {
    pave(k, tarmac, -0.012, road)
    pave(k, strip, -0.004, blocks)
    pave(k, kerb, -0.006, 'pavement:#a49b8e')
    yield
    yield* paintYard(k, yard)
    yield* paintStores(k, stores)
    sideDoor(k)
  },
} satisfies Place
