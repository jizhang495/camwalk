import { davyFlats, eaves, ridge } from '../regional/davyFlats'
import type { BuildingDetail } from './types'

// North end of the east block, the closest view of the design.
// 9 April 2020, https://www.geograph.org.uk/photo/6437540
export default {
  id: 'w173049697',
  name: 'Davy Road Flats East Block North Wing',
  partOf: 'w173049690',
  view: [1896.6, 1169.4, 1909.75, 1164.5, 3.5],
  wall: '#efebdf',
  roof: '#64534a',
  eaves,
  roofRise: ridge - eaves,
  mass: davyFlats,
} satisfies BuildingDetail
