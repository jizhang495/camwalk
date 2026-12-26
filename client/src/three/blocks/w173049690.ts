import { davyFlats, eaves, ridge } from '../regional/davyFlats'
import type { BuildingDetail } from './types'

// Middle of the long north block. It also draws the service road, the parked
// cars, the flowers and the eastern trees of the green. The other six models share this approach.
export default {
  id: 'w173049690',
  name: 'Davy Road Flats',
  view: [1868, 1159.3, 1866.4, 1145.9, 3.5],
  wall: '#efebdf',
  roof: '#64534a',
  eaves,
  roofRise: ridge - eaves,
  mass: davyFlats,
} satisfies BuildingDetail
