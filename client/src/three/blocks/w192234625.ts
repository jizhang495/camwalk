import { kerbside } from '../regional/castleEndGround'
import { aprons } from '../regional/castleRowPlan'
import { stPeters14 } from '../regional/castleRowHomes'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// The upper half of a pair of about 1980. See castleRowHomes.ts.
export default {
  id: 'w192234625',
  name: "15 St Peter's Street",
  view: [-341.7, -867.6, -337.9, -877.5, 3],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    onFront(k, b, 5, (s) => stPeters14(k, s, false))
    if (k.scope === 'district') kerbside(k, aprons.pair.line, aprons.pair.roads)
    return true
  },
} satisfies BuildingDetail
