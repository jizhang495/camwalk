import { paintWest } from '../regional/lichfieldWest'
import type { BuildingDetail } from './types'

// Stair side to the lawn east of the garages, in one line with 110–120. The site
// plan has the store at the back on the south side. No photograph found.
const model: BuildingDetail = {
  id: 'w173047006',
  name: '122–132 Lichfield Road',
  partOf: 'w173044319',
  view: [2287.8, 1750.9, 2281.6, 1745.8, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: (k, site) => paintWest(k, site, { numbers: [122, 132] }),
}
export default model
