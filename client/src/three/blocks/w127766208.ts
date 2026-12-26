import { castleRowFlats, flatsGround } from '../regional/castleRowFlats'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Flats over car ports at the corner of Castle Street and Castle Row. See castleRowFlats.ts.
export default {
  id: 'w127766208',
  name: 'Castle Row flats',
  view: [-304.4, -919.5, -316, -923.5, 3.6],
  mass: (k, b) => {
    if (b.points.length !== 5) return false
    onFront(k, b, 0, (s) => castleRowFlats(k, s))
    if (k.scope === 'district') flatsGround(k)
    return true
  },
} satisfies BuildingDetail
