import { paintWest } from '../regional/lichfieldWest'
import type { BuildingDetail } from './types'

// South end of the row, with its stair side to the inner court. The site plan
// has the store at the back on the south side. No photograph found.
const model: BuildingDetail = {
  id: 'w173047005',
  name: '170–180 Lichfield Road',
  partOf: 'w173044319',
  view: [2272.6, 1812.9, 2265.3, 1808.2, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: (k, site) => paintWest(k, site, { numbers: [170, 180] }),
}
export default model
