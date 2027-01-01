import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Metres north along the long range, then east into the court.
export const west = ruler([
  [-1168.2, 618],
  [-1160.8, 576.2],
])

// The guide photos show large trees here. The December 2019 first
// returns are below 1.2 m on the open lawn. The May 2023 survey shows
// a cluster of young crowns in the north-west corner. Heights estimated.
// https://www.wolfson.cam.ac.uk/sites/default/files/2024-05/2669-p10-03-a-proposed_site_plan.pdf
export const grove: NonNullable<PlacePlan['trees']> = [
  [-1155.9, 582, 5.4, 4],
  [-1152.6, 583.3, 4.3, 3.2],
  [-1152.2, 585.8, 5.6, 4.2],
  [-1153, 588.3, 4.1, 3.1],
  [-1157, 588.1, 5.1, 4],
  [-1158.3, 584.9, 4.2, 3.2],
]

export default {
  bounds: [-1179, 560, -1143, 589],
  trees: [
    ...grove,
    // Taller crowns on the other side match both surveys. Trunks are
    // offset to clear the two cycle shelters and the paved walk.
    [-1183.8, 612, 17.4, 10.9],
    [-1185, 602.2, 15.9, 9.1],
    [-1183.7, 593.6, 17, 10.7],
    [-1181.7, 582.3, 20.4, 11.4],
  ],
} satisfies PlacePlan
