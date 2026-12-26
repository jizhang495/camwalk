import { miltonPair } from './miltonRoadPairs'
import type { BuildingDetail } from './types'

// The 2017 library location plan shows the paired projections just south
// of the corner. Two transverse ridges are visible in the EA roof grid.
const fabric = { wall: 'stock:#d5bc91', roof: 'slate:#7b8185', eaves: 6.4, roofRise: 2.3 }
export default {
  id: 'w166364369',
  name: 'Milton Road bays opposite Ascham Road',
  view: [772.57, -1508.944, 776.985, -1502.851, 2.88],
  ...fabric,
  mass(k, site) {
    return miltonPair(k, site, { ...fabric, paint: ['#3d5149', '#653936'], rear: 'parallel' })
  },
} satisfies BuildingDetail
