import { lowBlock } from '../regional/bagnallCourt'
import type { BuildingDetail } from './types'

// 50 to 61 Ruth Bagnall Court, with boarded bays over the ground floor.
//   https://www.geograph.org.uk/photo/7127214 (John Sutton, 24 March 2022, CC BY-SA 2.0)
export default {
  id: 'w132703004',
  name: 'Ruth Bagnall Court, 50 to 61',
  partOf: 'w132702991',
  view: [2081, 836.9, 2093.6, 841.6, 4],
  wall: '#c4ab7c',
  roof: '#a2a8a8',
  roofRise: 1.65,
  eaves: 8.1,
  mass: lowBlock,
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
