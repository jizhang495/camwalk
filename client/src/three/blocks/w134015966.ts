import { paintOffice } from '../regional/arthurRank'
import type { BuildingDetail } from './types'

// Slim office block behind Brookfields Hospital. Its roof follows the survey of the Environment
// Agency of 11 December 2019. No photograph was found. Gault brick, slates and tall windows follow
// the old wards beside it, 1 May 2010, https://www.geograph.org.uk/photo/1866674
export default {
  id: 'w134015966',
  name: 'Office block, Brookfields Hospital',
  view: [2496.4, 742.4, 2485, 739.6, 2.6],
  eaves: 4.3,
  mass: paintOffice,
} satisfies BuildingDetail
