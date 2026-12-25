import { davyFlats, eaves, ridge } from '../regional/davyFlats'
import type { BuildingDetail } from './types'

// South end of the west block, close to Davy Road.
// 20 April 2020, https://www.geograph.org.uk/photo/6448334
export default {
  id: 'w173049688',
  name: 'Davy Road Flats West Block South Wing',
  partOf: 'w173049690',
  view: [1817, 1170.1, 1806.5, 1163.3, 3.5],
  wall: '#efebdf',
  roof: '#64534a',
  eaves,
  roofRise: ridge - eaves,
  mass: davyFlats,
} satisfies BuildingDetail
