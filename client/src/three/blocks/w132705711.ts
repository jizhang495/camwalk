import { redmondCourt } from '../regional/denhamPlace'
import type { BuildingDetail } from './types'

// Redmond Court, flats behind Denham Place. No photograph shows it, so its fronts are estimates.
//   https://www.geograph.org.uk/photo/6318883 (John Sutton, 12 November 2019, CC BY-SA 2.0)
export default {
  id: 'w132705711',
  name: 'Redmond Court',
  view: [2058.6, 842.2, 2053.6, 835.2, 2.8],
  wall: '#82604f',
  roof: '#66605a',
  roofRise: 1.5,
  eaves: 5.2,
  mass: redmondCourt,
  facade: () => true,
  extra: () => {},
} satisfies BuildingDetail
