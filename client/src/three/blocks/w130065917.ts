import { cottages } from '../regional/shellyCottages'
import type { BuildingDetail } from './types'

// Three cottages of the old row, dated 1849. See shellyCottages.ts.
export default {
  id: 'w130065917',
  name: '8 to 10 Shelly Row',
  view: [-387.4, -935.6, -380.6, -941.4, 2.8],
  mass: (k, b) => {
    if (b.points.length !== 5) return false
    cottages(k, b)
    return true
  },
} satisfies BuildingDetail
