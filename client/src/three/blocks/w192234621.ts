import { stPeters14 } from '../regional/castleRowHomes'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// The lower half of a pair of about 1980. See castleRowHomes.ts.
export default {
  id: 'w192234621',
  name: "14 St Peter's Street",
  view: [-340.1, -866.2, -331.0, -871.6, 3],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    onFront(k, b, 5, (s) => stPeters14(k, s, true))
    return true
  },
} satisfies BuildingDetail
