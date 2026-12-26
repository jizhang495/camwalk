import { garage13, yardWall } from '../regional/stPeters13'
import { onFront } from '../regional/gwydirParts'
import type { BuildingDetail } from './types'

// Timber doors, a tiled roof and the garden wall beside. See stPeters13.ts.
export default {
  id: 'w146202984',
  name: "Garage of 13 St Peter's Street",
  view: [-323.0, -854.0, -318.1, -860.4, 1.8],
  mass: (k, b) => {
    if (b.points.length !== 6) return false
    onFront(k, b, 5, (s) => garage13(k, s))
    if (k.scope === 'district') yardWall(k)
    return true
  },
} satisfies BuildingDetail
