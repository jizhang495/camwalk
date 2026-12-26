import { paintWest } from '../regional/lichfieldWest'
import type { BuildingDetail } from './types'

// Stair side to the gardens of Neville Road. The end unit carries on the row of
// 146–156. The site plan of 2023 has the stair, the store and the paths. No
// photograph found.
const model: BuildingDetail = {
  id: 'w173047003',
  name: '158–168 Lichfield Road',
  partOf: 'w173044319',
  view: [2257.6, 1778.4, 2265.4, 1785.6, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: (k, site) => paintWest(k, site, { numbers: [158, 168] }),
}
export default model
