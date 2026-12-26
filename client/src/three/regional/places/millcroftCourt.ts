import { terrain } from '../../kit'
import { bench } from '../girtonGarden'
import type { Place } from '../placePainters'
import { paintYard } from '../yardParts'
import { benches, yard } from './plans/millcroftCourt'

// Drive, parking bays, hedges and lawns round Millcroft Court. The plan says what is measured.
export default {
  *paint(k) {
    yield* paintYard(k, yard)
    for (const [[x, z], yaw] of benches) terrain(k, () => k.at(x, 0, z, yaw, () => bench(k, 'matte:#8a7257')))
  },
} satisfies Place
