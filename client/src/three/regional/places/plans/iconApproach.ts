import type { Vec2 } from '../../../../geo'
import { boxAt, type Corners } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// John Sutton, 30 May 2025, looking north at Lot M3 from Burkitt Walk.
// https://www.geograph.org.uk/photo/8060549
// Fit the slim columns against the mapped kerbs. The first stands at the
// front of the flags, the others at the back, leaving over a metre clear.
export const lamps: { at: Vec2; yaw: number; height: number }[] = [
  { at: [-2001.71, -1460.42], yaw: -0.86, height: 5.4 },
  { at: [-2012.61, -1470.3], yaw: 1.65, height: 5.9 },
  { at: [-2004.83, -1475.6], yaw: -1.49, height: 5.4 },
]

export default {
  ways: ['w1388502765', 'w1177264262', 'w1177264263'],
  bounds: [-2018, -1492, -1996, -1444],
  solids: lamps.map(({ at, yaw, height }, i): [string, Corners, number] => [
    'lamp-' + i,
    boxAt(at, yaw, 0.18, 0.18),
    height,
  ]),
  // The earlier EA surface predates the south front. Estimate the young
  // crowns from the photograph and keep the grass east of w524939383
  // open across the later footbridges w1461942766 and w1461942769.
  trees: [
    [-1997.88, -1470.25, 6.5, 6.3],
    [-1999.62, -1474.9, 5.7, 6.2],
    [-2000.55, -1479.9, 5, 5.4],
    [-2001.1, -1488.8, 5.3, 5.7],
    [-2001.58, -1494.7, 5, 5.3],
    [-2001.84, -1505, 5.1, 5.2],
  ],
} satisfies PlacePlan
