import { store } from '../regional/denhamPlace'
import type { BuildingDetail } from './types'

// Low store between Denham Place and Redmond Court. No photograph shows it.
export default {
  id: 'w132705702',
  name: 'Store of Denham Place',
  view: [2060.6, 829.4, 2061.2, 821.6, 1.5],
  wall: '#82604f',
  roof: '#66605a',
  roofRise: 1.1,
  eaves: 2.5,
  mass: store,
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
