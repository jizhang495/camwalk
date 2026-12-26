import type { Place } from '../placePainters'
import { strip } from '../ruralParts'

// Gravel paths of the college garden, in the finish of those round the Hall
// and the library. The gravel of the forecourts lies half a centimetre higher.
export default {
  ribbon(k, _way, _i, s) {
    strip(k, s, -s.half, s.half, 'aggregate:#baa382', -0.021)
  },
} satisfies Place
