import { no4 } from '../regional/castleRowHomes'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// A brick house of about 1980 with its gable and garage to the court. See castleRowHomes.ts.
export default {
  id: 'w127766204',
  name: '4 Castle Row',
  view: [-318.9, -901.2, -325.9, -910.1, 3.2],
  mass: (k, b) => {
    if (b.points.length !== 4) return false
    onFront(k, b, 0, (s) => no4(k, s))
    return true
  },
} satisfies BuildingDetail
