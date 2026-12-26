import { highBlock } from '../regional/bagnallCourt'
import type { BuildingDetail } from './types'

// 34 to 49 Ruth Bagnall Court, the higher block in the middle, which stands for the whole court on the map.
//   https://www.geograph.org.uk/photo/7127214 (John Sutton, 24 March 2022, CC BY-SA 2.0)
export default {
  id: 'w132702991',
  name: 'Ruth Bagnall Court',
  view: [2086.4, 819.2, 2097.9, 829.6, 5.4],
  wall: '#c4ab7c',
  roof: '#a2a8a8',
  roofRise: 1.47,
  eaves: 10.93,
  mass: highBlock,
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
