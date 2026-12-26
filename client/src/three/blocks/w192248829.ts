import { no18 } from '../regional/castleRowHomes'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// A low brick house at the head of Castle Row. See castleRowHomes.ts.
export default {
  id: 'w192248829',
  name: '18 Castle Row',
  view: [-351.6, -931.8, -354.5, -940.1, 2.6],
  mass: (k, b) => {
    if (b.points.length !== 8) return false
    onFront(k, b, 0, (s) => no18(k, s))
    return true
  },
} satisfies BuildingDetail
