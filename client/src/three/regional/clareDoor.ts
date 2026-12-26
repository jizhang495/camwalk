import type { Kit } from '../kit'
import { door as leaf, type Leaf, type Opening } from './gwydirParts'

/** Door with a step that lies a centimetre above the foot of its opening, so that the two never share a plane.
 * The posts of the frame reach a centimetre into the wall for the same reason. */
export function door(k: Kit, o: Opening, look: Leaf) {
  const { step = '#a9a397' } = look
  leaf(k, { ...o, w: o.w + 0.02 }, { ...look, step: false })
  if (step) k.box(o.x, o.low - 0.068, 0.02 - o.deep / 2, o.w + 0.12, 0.16, o.deep + 0.22, step)
}
