import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { paintYard } from '../yardParts'
import { at, yard } from './plans/chartwellHouse'

// The pavement at the photograph’s right edge continues across the salon
// approach. Only the paved fingers within this site replace bare ground.
export default {
  *paint(k) {
    const bed = 'aggregate:#705740',
      flags = 'flags:#b9ae9c'
    const patch = (l: number, r: number, a: number, b: number, tint: string, y: number) =>
      pave(k, [at(l, a), at(r, a), at(r, b), at(l, b)], y, tint)
    patch(-5.914, 10.775, -0.12, 3.775, bed, -0.019)
    patch(10.59, 18.86, 2.249, 3.815, flags, -0.014)
    patch(18.842, 30.916, 0.709, 3.733, bed, -0.019)
    patch(27.778, 30.029, 0.655, 3.825, flags, -0.011)
    patch(-2.847, -1.624, -3.076, 3.925, flags, -0.011)
    patch(-2.847, -0.013, -3.015, 0.842, flags, -0.013)
    patch(-0.137, 30.97, -15.361, -11.073, 'asphalt:#a49f94', -0.02)
    yield
    yield* paintYard(k, yard)
  },
} satisfies Place
