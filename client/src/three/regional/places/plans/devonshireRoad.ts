import { boxAt, ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Segment 1 of w3217814. The east footway ends 4.43 m from the axis.
// Stop before w134667534's front walk and the turn into Angus Close.
const street = ruler([
  [1480.7, 575.3],
  [1422, 778.6],
])
export const column = street.at(152.05, -4.56)
export const yaw = street.yaw(152.05)
const verge = [street.at(130.7, -5.15), street.at(141, -5.17), street.at(151.6, -5.12)]

export default {
  bounds: [1428, 700, 1451, 754],
  // EA 1 m first-return peaks above the local DTM, with the stems
  // estimated from the last returns. Round the spread across the road
  // axis to include the low outer sprays, excluding the adjacent roofs.
  trees: [
    [1448.26, 714.65, 15.3, 9.2],
    [1445.05, 721.56, 16, 10.8],
  ],
  walls: [['hedge', verge, 1.06, 2.28]],
  solids: [['lamp', boxAt(column, yaw, 0.2, 0.2), 6.1]],
} satisfies PlacePlan
