import { paintHouse } from '../regional/matthewsSouthWest'
import type { BuildingDetail } from './types'

// The house against the east side of 213 to 221. Measures and estimates are in
// regional/matthewsSouthWest.ts and in the site record.
export default {
  id: 'w884149371',
  name: '211 St Matthew’s Gardens',
  partOf: 'w884149370',
  view: [1678.5, -220.5, 1673.4, -212.7, 2.6],
  wall: 'gault:#cbb483',
  roof: 'slate:#6b6a68',
  eaves: 5.36,
  roofRise: 2.7,
  mass: paintHouse,
} satisfies BuildingDetail
