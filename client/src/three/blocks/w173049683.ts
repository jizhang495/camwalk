import { davyFlats, eaves, ridge } from '../regional/davyFlats'
import type { BuildingDetail } from './types'

// West end of the north block, with the brick wall that closes the gap to the
// west block. The gable repeats the two that are photographed.
export default {
  id: 'w173049683',
  name: 'Davy Road Flats North Block West Wing',
  partOf: 'w173049690',
  view: [1846, 1154.9, 1844.9, 1141.3, 3.5],
  wall: '#efebdf',
  roof: '#64534a',
  eaves,
  roofRise: ridge - eaves,
  mass: davyFlats,
} satisfies BuildingDetail
