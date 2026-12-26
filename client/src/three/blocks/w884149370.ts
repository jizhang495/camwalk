import { paintFlats } from '../regional/matthewsSouthWest'
import type { BuildingDetail } from './types'

// Flats at the south-west corner of St Matthew's Gardens. Measures and estimates are in
// regional/matthewsSouthWest.ts and in the site record.
export default {
  id: 'w884149370',
  name: '213 to 221 St Matthew’s Gardens',
  view: [1674.5, -222.5, 1666.3, -214.5, 3],
  wall: 'gault:#cbb483',
  roof: 'slate:#6b6a68',
  eaves: 7.72,
  roofRise: 3,
  mass: paintFlats,
} satisfies BuildingDetail
