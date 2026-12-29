import { canopy } from '../churchillCollegeCovers'
import { box } from '../churchillCollegeGrids'
import { eastCourt } from '../churchillCourtPlan'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'
import { link } from './plans/churchillCollegeSouth'

// Covered way between East Court and South Court, Churchill College, Cambridge. Its line
// comes from OpenStreetMap, and its form from those beside the central buildings: see
// churchillCollegeCovers.ts. No photograph shows this one, so it is an estimate.
export default {
  paint(k) {
    canopy(k, link)
    // Flush iron covers in the lawn. Sizes and centres estimated from
    // John Sutton, Geograph 6706912, 17 December 2020. Keep each rim and
    // grating on the same ground surface clear of the gravel at v = 0.67.
    for (const [u, v, half, tint] of [
      [38.77, 1.84, 0.29, '#725344'],
      [35.41, 4.25, 0.22, '#666867'],
      [29.12, 1.87, 0.29, '#79614b'],
      [21.78, 1.88, 0.28, '#5b6055'],
    ] as const) {
      const ring = (r: number) => box(eastCourt.grid, u - r, v - r, u + r, v + r)
      const rim = ring(half),
        lid = ring(half - 0.027)
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        pave(k, [rim[i], rim[j], lid[j], lid[i]], -0.025, 'metal:#473f37')
      }
      pave(k, lid, -0.025, 'grate:' + tint)
    }
  },
} satisfies Place
