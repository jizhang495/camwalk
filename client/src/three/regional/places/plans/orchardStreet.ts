import { behind, boxAt, facing, solids, type Thing } from '../../laidStreet'
import {
  bedSolids,
  clarendonNorth,
  cornerBed,
  cornerShrubs,
  gardenWall,
  kerbs,
  lamps,
  offsetAt,
  orchard,
} from '../../orchardPlan'
import { rowSolids } from '../../orchardRowPlan'
import type { PlacePlan } from '../../places'
import type { Vec2 } from '../../../../geo'

// Orchard Street from Emmanuel Road to Clarendon Street. The kerbs, beds and railings are
// in orchardPlan.ts and orchardRowPlan.ts. Seen in:
//   https://www.geograph.org.uk/photo/5777146 (10 February 2018), railings, lamps, bicycle
//   https://www.geograph.org.uk/photo/6955835 (2 September 2021), blue bins and the name plate
//   https://www.geograph.org.uk/photo/5365188 (21 April 2017), sign post before No. 17
const thing = (s: number, back: number, kind: number, turn = 0): Thing => ({
  at: behind(orchard, kerbs.south, s, back),
  yaw: facing(orchard, kerbs.south, s) + turn,
  kind,
})
export const bins = [thing(122.4, 0.93, 1), thing(121.6, 0.95, 1)]
export const bikes = [thing(118.6, 1.05, 4, 0.05), thing(88.2, 1.05, 6, -0.04)]
/** Post with the yellow plate before No. 17. */
export const post = { at: behind(orchard, kerbs.south, 131.2, 0.24), yaw: facing(orchard, kerbs.south, 131.2) }
/** Low name plate behind the railings of No. 13. */
export const plate = { at: orchard.at(133.6, -3.12), yaw: orchard.yaw(133.6) }
/** Bollard on the corner before the shop. */
export const bollard: Vec2 = [743.35, -160.35]
export { gardenWall, cornerBed, cornerShrubs, lamps, clarendonNorth, offsetAt }

export default {
  bounds: [627, -237, 754, -154],
  ways: ['w3986851'],
  unraised: ['w3986851'],
  walls: [
    ['garden', gardenWall.line, gardenWall.deep, gardenWall.high],
    ['corner-rail', cornerBed, 0.14, 1.1],
    // The wisteria stands out from the end wall of the cottages.
    [
      'wisteria',
      [
        [742.64, -169.83],
        [745.36, -173.65],
      ],
      0.6,
      2,
    ],
  ],
  solids: [
    ...bedSolids,
    ...rowSolids,
    ...cornerShrubs.flatMap(({ at, high, wide }, i) => solids.posts('shrub-' + i, [at], wide * 0.7, high)),
    ...solids.bins(bins),
    ...solids.bikes(bikes),
    ...solids.posts(
      'lamp',
      lamps.map(({ at }) => at),
      0.16,
      6
    ),
    ...solids.posts('post', [post.at], 0.1, 2.4),
    ...solids.posts('bollard', [bollard], 0.18, 1),
    ['plate', boxAt(plate.at, plate.yaw, 1.2, 0.1), 0.9],
  ],
} satisfies PlacePlan
