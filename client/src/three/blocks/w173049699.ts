import { davyFlats, eaves, ridge } from '../regional/davyFlats'
import type { BuildingDetail } from './types'

// North end of the west block. It also draws the western trees of the green.
// 27 March 2022, https://www.geograph.org.uk/photo/7129695
export default {
  id: 'w173049699',
  name: 'Davy Road Flats West Block North Wing',
  partOf: 'w173049690',
  view: [1829, 1156.6, 1820.3, 1145.8, 3.5],
  wall: '#efebdf',
  roof: '#64534a',
  eaves,
  roofRise: ridge - eaves,
  mass: davyFlats,
} satisfies BuildingDetail
