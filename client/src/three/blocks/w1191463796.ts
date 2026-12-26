import { paintFinchamHouse } from '../regional/romseyHouses'
import type { BuildingDetail } from './types'

// Fincham House at the north end of Romsey Terrace.
//
// Seen: the gable to the street and the side to the yard on 3 February 2022,
// https://www.geograph.org.uk/photo/7086332
// Measured: the ridges and the low range behind, in the survey of the Environment Agency of 2019.
// Estimates: the walls to the south and west and the low range, whose windows no picture shows.
export default {
  id: 'w1191463796',
  name: 'Fincham House, Romsey Terrace',
  view: [2010.5, 794, 2001.2, 806.8, 3.4],
  eaves: 5.1,
  mass: paintFinchamHouse,
} satisfies BuildingDetail
