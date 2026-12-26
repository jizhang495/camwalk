import { paintSalisburyHall } from '../regional/salisburyClub'
import type { BuildingDetail } from './types'

// Hall in the yard behind the Salisbury Club. No photograph shows it. Its roof is measured in the
// survey of the Environment Agency of December 2019, its brick, windows and door are estimates.
export default {
  id: 'w225925619',
  name: 'Hall behind the Salisbury Club',
  partOf: 'w225925620',
  view: [2036.2, 750.6, 2039.6, 766.2, 3.8],
  eaves: 5.5,
  mass: paintSalisburyHall,
} satisfies BuildingDetail
