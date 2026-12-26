import { terrace14 } from '../regional/castleRowHomes'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Four brick houses of about 1980 behind the court. See castleRowHomes.ts.
export default {
  id: 'w127812947',
  name: '14 to 17 Castle Row',
  view: [-351.2, -913.6, -343.8, -923.8, 3.4],
  mass: (k, b) => {
    if (b.points.length !== 10) return false
    onFront(k, b, 9, (s) => terrace14(k, s))
    return true
  },
} satisfies BuildingDetail
