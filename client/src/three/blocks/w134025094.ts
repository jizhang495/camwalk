import { paintHouse119 } from '../regional/hemingfordHouse'
import type { BuildingDetail } from './types'

// 119 Hemingford Road, a detached house of yellow brick with an oriel over a slate hood and a bay.
//
// Seen: the front on a photograph of 2012, page 26 of Allan Brigham's house histories of the odd numbers,
// https://capturingcambridge.org/wp-content/uploads/2026/02/Hemingford-Road-House-Histories.1.-Odd-numbers.-1-129.pdf
// and the street with this house on 4 September 2022, https://www.geograph.org.uk/photo/7273462
// Measured: ridge, eaves, the box dormer behind and the slope of the back wing, in the height survey of
// the Environment Agency of December 2019.
// Estimates: the windows and doors of the sides and the back, and the depth of the bay and the oriel.
// A single-storey room behind the back wing is in the survey and not on the map. It is left out.
export default {
  id: 'w134025094',
  name: '119 Hemingford Road',
  view: [2216, 442.8, 2207.75, 441.95, 3.6],
  mass: (k, b) => {
    paintHouse119(k, b)
    return true
  },
} satisfies BuildingDetail
