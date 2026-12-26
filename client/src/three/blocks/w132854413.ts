import { paintRomseyHouse } from '../regional/romseyHouses'
import type { BuildingDetail } from './types'

// Romsey House at 274 Mill Road, which stands behind trees beside the Salisbury Club.
//
// The text on the Mill Road conservation area describes red brick with timber frames, steep tiled
// roofs, tall stacks and leaded windows with mullions. No photograph of it was found.
// Measured: all ridges and eaves, in the survey of the Environment Agency of December 2019.
// Estimates: every window and door, the pattern of the timbers and the places of the stacks.
export default {
  id: 'w132854413',
  name: 'Romsey House, 274 Mill Road',
  view: [2070.2, 762, 2066.6, 784.4, 4],
  eaves: 5.5,
  mass: paintRomseyHouse,
} satisfies BuildingDetail
