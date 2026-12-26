import { redHouse } from '../regional/castleRowOld'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// The half of the red brick house round the bend. See castleRowOld.ts.
export default {
  id: 'w192234626',
  name: '8 Castle Row',
  view: [-334.6, -884.2, -326.5, -888.2, 3.2],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    onFront(k, b, 3, (s) => redHouse(k, s, false))
    return true
  },
} satisfies BuildingDetail
