import { garbett } from '../regional/stPeters13'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// The north-west half of Keith Garbett's pair of 1979. See stPeters13.ts.
export default {
  id: 'w192234623',
  name: "13a St Peter's Street",
  view: [-331.5, -857.1, -323.4, -864.5, 3.6],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    onFront(k, b, 3, (s) => garbett(k, s, true))
    return true
  },
} satisfies BuildingDetail
