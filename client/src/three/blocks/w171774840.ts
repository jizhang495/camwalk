import { paintNeville } from '../regional/nevilleFlats'
import type { BuildingDetail } from './types'

// The corner block. Its stair side looks to the green on Lichfield Road, an
// estimate which the survey leaves open. The end unit carries on the row of houses from No. 44 at one height,
// as the listing of September 2024 shows from the front of that house. See
// w171774847.ts for the evidence.
const model: BuildingDetail = {
  id: 'w171774840',
  name: '46–56 Neville Road',
  partOf: 'w171774847',
  view: [2252.6, 1609.4, 2248.2, 1619.9, 3],
  eaves: 5.4,
  roofRise: 1.5,
  mass: paintNeville,
}
export default model
