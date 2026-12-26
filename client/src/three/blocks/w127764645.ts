import { garbett } from '../regional/stPeters13'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// The south-east half of Keith Garbett's pair of 1979. See stPeters13.ts.
export default {
  id: 'w127764645',
  name: "13 St Peter's Street",
  view: [-328.7, -853.9, -321.6, -862.5, 3.6],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    onFront(k, b, 3, (s) => garbett(k, s, false))
    return true
  },
} satisfies BuildingDetail
