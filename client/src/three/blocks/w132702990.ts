import { northBlock } from '../regional/bagnallCourt'
import type { BuildingDetail } from './types'

// 1 to 33 Ruth Bagnall Court: the north block with its corner balconies and the wing behind it.
//   https://www.geograph.org.uk/photo/7127214 (John Sutton, 24 March 2022, CC BY-SA 2.0)
export default {
  id: 'w132702990',
  name: 'Ruth Bagnall Court, 1 to 33',
  partOf: 'w132702991',
  view: [2092.6, 803.2, 2104.2, 812.6, 5.6],
  wall: '#c4ab7c',
  roof: '#a2a8a8',
  roofRise: 1.37,
  eaves: 10.93,
  mass: northBlock,
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
