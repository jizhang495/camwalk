import { paintBrookHouse } from '../regional/brookHouse'
import type { BuildingDetail } from './types'

// Brook House, the care home at 45 Seymour Street.
//
// Seen: the south gable, the flat day rooms with their veranda, the garden side of the east wing and
// its canted bay, 8 February 2026, https://www.geograph.org.uk/photo/8248790
// Places and sizes of these windows are read from that view with the camera fitted to the plan.
// Measured: ridges, eaves, the stack and the flat roofs, in the survey of the Environment Agency of
// 11 December 2019.
// Estimates: all doors, the west and north sides, the end of the east wing and the south windows of
// the day rooms, which the hedge hides.
export default {
  id: 'w133619933',
  name: 'Brook House, Seymour Street',
  view: [2577.4, 609.4, 2558.2, 592.6, 3.4],
  eaves: 5.55,
  mass: paintBrookHouse,
} satisfies BuildingDetail
