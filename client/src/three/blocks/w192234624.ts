import { redHouse } from '../regional/castleRowOld'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// The half of the red brick house that faces Castle Row. See castleRowOld.ts.
export default {
  id: 'w192234624',
  name: '9 Castle Row',
  view: [-331.4, -902.8, -327.2, -894.8, 3.2],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    onFront(k, b, 2, (s) => redHouse(k, s, true))
    return true
  },
} satisfies BuildingDetail
