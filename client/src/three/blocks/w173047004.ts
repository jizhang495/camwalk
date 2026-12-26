import { paintWest } from '../regional/lichfieldWest'
import type { BuildingDetail } from './types'

// Stair side to the gardens of Neville Road. The end unit carries on the row of
// 98–108. An estate agent’s undated photograph shows that side of it, the bridge
// and the back of the bar with its teal store doors. The council’s site plan of
// 2023 has the paths on both sides.
// https://www.guildproperty.co.uk/property-for-sale/cambridge/cb1-3tr/4439122
const model: BuildingDetail = {
  id: 'w173047004',
  name: '110–120 Lichfield Road',
  partOf: 'w173044319',
  view: [2274.4, 1732.4, 2281.2, 1723.6, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: (k, site) => paintWest(k, site, { numbers: [110, 120] }),
}
export default model
