import { davyFlats, eaves, ridge } from '../regional/davyFlats'
import type { BuildingDetail } from './types'

// East end of the north block. Its gable and the pierced brick wall beside it are
// seen on 2 July 2025, https://www.geograph.org.uk/photo/8087346
export default {
  id: 'w173049702',
  name: 'Davy Road Flats North Block East Wing',
  partOf: 'w173049690',
  view: [1889, 1163.5, 1887.8, 1150.5, 3.5],
  wall: '#efebdf',
  roof: '#64534a',
  eaves,
  roofRise: ridge - eaves,
  mass: davyFlats,
} satisfies BuildingDetail
