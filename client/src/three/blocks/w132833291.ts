import { paintBrookfieldsCentre } from '../regional/brookfieldsCentre'
import type { BuildingDetail } from './types'

// Brookfields Health Centre on Seymour Street.
//
// Seen: the front of the medical practice and of the dental department round the turning place,
// 27 April 2017, https://www.geograph.org.uk/photo/5366784
// The side to Seymour Street in October 2021 and October 2024,
// https://www.geograph.org.uk/photo/6994180 https://www.geograph.org.uk/photo/7896769
// The words “Dental Department” are those of 2017. Other boards stay without words.
// Measured: the slopes and the flat roofs, in the survey of the Environment Agency of 2019.
// Estimates: the south and west sides and the outer sides of the north pavilion.
export default {
  id: 'w132833291',
  name: 'Brookfields Health Centre',
  view: [2562.6, 746.4, 2545.4, 752, 1.8],
  eaves: 2.55,
  mass: paintBrookfieldsCentre,
} satisfies BuildingDetail
