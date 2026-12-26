import { paintReissCentre } from '../regional/arthurRank'
import type { BuildingDetail } from './types'

// Bernard Reiss Centre, the extension of the former hospice: a ward of one storey and a range of two.
// Roofs and eaves follow the survey of the Environment Agency of 11 December 2019. No photograph was
// found, so the brick, doors and windows are estimates in the manner of the hospice.
export default {
  id: 'w134014616',
  name: 'Bernard Reiss Centre',
  partOf: 'w134014619',
  view: [2494.6, 716.4, 2489.6, 706.8, 3],
  eaves: 5,
  mass: paintReissCentre,
} satisfies BuildingDetail
