import { namaste, shopTubs } from '../regional/castleRowShops'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// 45 to 47 Castle Street, a restaurant at the corner of Castle Row. The name on its
// board is that of the photograph of 27 April 2024. See castleRowShops.ts.
export default {
  id: 'w127764634',
  name: 'Namaste Village',
  view: [-290.8, -912.5, -302.9, -906.8, 3.2],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    onFront(k, b, 3, (s) => namaste(k, s))
    if (k.scope === 'district') shopTubs(k)
    return true
  },
} satisfies BuildingDetail
