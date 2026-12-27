import { homePlans, toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// Carry the red tiles in to the party wall, level with the beds in homeGarden.
// The gates, divider and September 2020 view are in streets/w53195541.ts.
export default {
  paint(k) {
    const row = homePlans.get('w134020935')!
    const path = (i: number) => row[i].garden!.paving[0].map((p) => toWorld(row[i].frame, p))
    const left = path(2),
      right = path(3)
    pave(k, [left[1], right[0], right[3], left[2]], -0.014, '#6d4034')
  },
} satisfies Place
