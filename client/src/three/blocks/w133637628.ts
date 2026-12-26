import { paintUnityCourt } from '../regional/unityCourt'
import type { BuildingDetail } from './types'

// Unity Court on Mill Road at the corner of Catharine Street, with the Co-op and the Well pharmacy.
//
// Seen: the front on 23 April 2020 and 4 September 2020,
// https://www.geograph.org.uk/photo/6451609 https://www.geograph.org.uk/photo/6591786
// The side on Catharine Street in two views, https://www.geograph.org.uk/photo/5999612
// https://www.geograph.org.uk/photo/6927590
// Measured: ridges, eaves and the flat roofs behind, in the survey of the Environment Agency of 2019.
// Estimates: the west part of the front behind the trees, the yard side, the sizes of the planters.
export default {
  id: 'w133637628',
  name: 'Unity Court, Mill Road',
  aliases: ['Co-op, Mill Road', 'Well Pharmacy, Mill Road'],
  view: [1909.7, 730.8, 1908.6, 719.1, 3.4],
  eaves: 5.7,
  mass: paintUnityCourt,
} satisfies BuildingDetail
