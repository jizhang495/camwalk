import { southBlock } from '../regional/bagnallCourt'
import type { BuildingDetail } from './types'

// 62 to 73 Ruth Bagnall Court and the south gable with its boarded screens.
//   https://www.geograph.org.uk/photo/7127214 (John Sutton, 24 March 2022, CC BY-SA 2.0)
export default {
  id: 'w132703012',
  name: 'Ruth Bagnall Court, 62 to 73',
  partOf: 'w132702991',
  view: [2071.6, 862.6, 2088.6, 857.4, 4],
  wall: '#c4ab7c',
  roof: '#a2a8a8',
  roofRise: 1.65,
  eaves: 8.1,
  mass: southBlock,
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
