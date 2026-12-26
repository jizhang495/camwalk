import { denhamPlace } from '../regional/denhamPlace'
import type { BuildingDetail } from './types'

// Denham Place, a block of flats behind a beech hedge. Only its south end shows in a photograph.
//   https://www.geograph.org.uk/photo/6318883 (John Sutton, 12 November 2019, CC BY-SA 2.0)
export default {
  id: 'w132705710',
  name: 'Denham Place',
  view: [2083.4, 816, 2077.4, 817.7, 2.8],
  wall: '#82604f',
  roof: '#66605a',
  roofRise: 2.35,
  eaves: 5.3,
  mass: denhamPlace,
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
