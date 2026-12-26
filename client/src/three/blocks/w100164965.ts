import { paintToilets } from '../regional/vineryToilets'
import type { BuildingDetail } from './types'

// Public toilets and changing rooms of Vinery Park, beside the path through the recreation ground.
//
// Seen: the front to the park, figure 19 on page 24 of Allan Brigham's history of the recreation ground
// of 17 March 2018,
// https://capturingcambridge.org/wp-content/uploads/2018/03/Romsey-Recreation-Ground-A-History.-Final-Edit.17.3.2018.Allan-Brigham.pdf
// Measured: the fall of the roof from the front to the back corner, in the height survey of the
// Environment Agency of December 2019.
// Estimates: the two walls to the houses, and the lettering on the signs over the outer doors.
export default {
  id: 'w100164965',
  name: 'Vinery Park Conveniences',
  view: [2240.5, 440.5, 2232.9, 445.6, 2.3],
  mass: (k, b) => {
    paintToilets(k, b)
    return true
  },
} satisfies BuildingDetail
