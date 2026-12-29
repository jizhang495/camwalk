import { box, posts, ranges, type Cover } from '../../churchillCollegeGrids'
import type { PlacePlan } from '../../places'

/** Covered way between East Court and South Court. */
export const link: Cover = { from: [17.9, 116.2], to: [40.3, 116.2], level: 7.68 }

export default {
  bounds: [-1028, -881, -968, -847],
  // John Sutton, Geograph 6706912 (17 December 2020), looking west over
  // the East Court lawn. EA 1 m first returns locate the broad crowns.
  // The three slender young trees at the foot of the bank are estimates
  // from the photograph. The survey shows only the middle one clearly.
  trees: [
    // Opposite South Court, then just left of its corner.
    [-1017.9, -866.3, 7.1, 5.8],
    [-1015.6, -857.3, 8.7, 7.7],
    // Staggered crowns behind the crest.
    [-1028.9, -842.3, 7, 6.6],
    [-1017.1, -843.9, 8.6, 7.4],
    [-1007.6, -844.2, 7, 5.6],
    [-1001.5, -841.9, 9.1, 8.3],
    [-1009.2, -837.1, 10.2, 8.1],
    // Young stems on the open slope.
    [-989.8, -845.6, 3.9, 1.65],
    [-993.1, -850.1, 4.3, 1.85],
    [-984.5, -848.5, 4.8, 2.05],
  ],
  solids: posts(link).map(([u, v]) => [
    'post of the covered way',
    box(ranges, u - 0.16, v - 0.16, u + 0.16, v + 0.16),
    2.5,
  ]),
} satisfies PlacePlan
