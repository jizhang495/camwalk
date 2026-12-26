import { no13 } from '../regional/castleRowOld'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// An old brick cottage with a new top storey. See castleRowOld.ts.
export default {
  id: 'w192234622',
  name: '13 Castle Row',
  view: [-329.7, -904.5, -322.2, -900.1, 4],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    onFront(k, b, 2, (s) => no13(k, s))
    return true
  },
} satisfies BuildingDetail
