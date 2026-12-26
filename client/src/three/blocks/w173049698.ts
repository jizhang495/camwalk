import { davyFlats, eaves, ridge } from '../regional/davyFlats'
import type { BuildingDetail } from './types'

// South end of the east block, with its gable, the low wall and the ivy hedge.
// 31 January 2022, https://www.geograph.org.uk/photo/7084449
export default {
  id: 'w173049698',
  name: 'Davy Road Flats East Block South Wing',
  partOf: 'w173049690',
  view: [1901.5, 1190, 1915.9, 1185.9, 3.5],
  wall: '#efebdf',
  roof: '#64534a',
  eaves,
  roofRise: ridge - eaves,
  mass: davyFlats,
} satisfies BuildingDetail
