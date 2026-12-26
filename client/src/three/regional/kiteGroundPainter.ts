import type { Ground } from './kiteNorthBacks'
import { boardGate } from './kiteFurniture'
import type { Place } from './placePainters'
import { paintYard } from './yardParts'

/** Painter of one of the grounds in kiteNorthBacks.ts. */
export const groundPlace = ({ yard, gates }: Ground): Place => ({
  *paint(k) {
    yield* paintYard(k, yard)
    for (const gate of gates) boardGate(k, gate)
  },
})
