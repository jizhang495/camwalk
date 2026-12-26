import { zincGround, zincHouse } from '../regional/stPetersZinc'
import type { BuildingDetail } from './types'

// Flats and houses with a zinc top storey. See stPetersZinc.ts.
export default {
  id: 'w147549439',
  name: "18 to 24 St Peter's Street",
  view: [-351.1, -884.6, -362.4, -878.0, 3.6],
  mass: (k, b) => {
    if (b.points.length !== 7) return false
    zincHouse(k, b)
    zincGround(k)
    return true
  },
} satisfies BuildingDetail
