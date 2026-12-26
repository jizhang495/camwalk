import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// The sports pavilion has a gravel approach and its own changing
// room doors (AccessAble, checked 26 Dec 2026).
// https://www.accessable.co.uk/girton-college/access-guides/sports-pavilion
// Estimated width and alignment. Join the mapped permissive path
// w26801452 at the bend and keep the aggregate under its finish.
export default {
  *paint(k) {
    const gravel = 'aggregate:#c8b89f'
    pave(
      k,
      [
        [-2219.3, -2862.64],
        [-2202.5, -2863.54],
        [-2202.36, -2860.86],
        [-2219.16, -2859.96],
      ],
      -0.029,
      gravel
    )
    yield
    pave(
      k,
      [
        [-2211.63, -2860.36],
        [-2210.03, -2860.45],
        [-2209.4, -2837.12],
        [-2211, -2837.1],
      ],
      -0.029,
      gravel
    )
  },
} satisfies Place
