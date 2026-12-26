import { paintLaundry } from '../regional/hemingfordLaundry'
import type { BuildingDetail } from './types'

// Former laundry in the yard of 121 Hemingford Road, a dwelling today: two storeys of yellow brick under
// slate, with the wide openings of its south side closed in newer brick.
//
// Seen: the south side and the west gable on two photographs of 2012, page 27 of Allan Brigham's house
// histories of the odd numbers,
// https://capturingcambridge.org/wp-content/uploads/2026/02/Hemingford-Road-House-Histories.1.-Odd-numbers.-1-129.pdf
// Measured: ridge and eaves, in the height survey of the Environment Agency of December 2019.
// Estimates: the east gable and the north side, which no photograph shows.
export default {
  id: 'w256225582',
  name: 'Former laundry, 121A Hemingford Road',
  view: [2212.7, 440.4, 2195.6, 430.2, 2.8],
  mass: (k, b) => {
    paintLaundry(k, b)
    return true
  },
} satisfies BuildingDetail
