import type { Place } from '../placePainters'
import { strip } from '../ruralParts'

export default {
  ribbon(k, _, __, section) {
    const { half } = section
    strip(k, section, -half, half, 'asphalt:#8d8c8a', -0.009)
    for (const side of [-1, 1])
      strip(k, section, side * (half - 0.14), side * half, 'stone:#c3beb2', -0.002)
  },
} satisfies Place
