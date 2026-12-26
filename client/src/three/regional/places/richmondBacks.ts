import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { court, gravel } from './plans/richmondBacks'

// The sources stand in plans/richmondBacks.ts. The mapped paths lie a few millimetres higher.
export default {
  *paint(k) {
    for (const ring of gravel) {
      pave(k, ring, -0.026, 'aggregate:#baa382')
      yield
    }
    pave(k, court, -0.027, 'asphalt:#c6c1b7')
  },
} satisfies Place
