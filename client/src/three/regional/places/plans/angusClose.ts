import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { carSolids, wayFrame } from '../../sturtonEdges'

// Geograph 6559268 (17 February 2019). The three cars face across
// the walk. Frame the standing on the back of the fitted pavement,
// which is at an angle to the road's centre line here. Occupancy,
// colours and the hidden edge of the bay are illustrative.
const bay = wayFrame([
  [1458.47, 735.55],
  [1467.4, 737.5],
])
export const apron = [bay(0, 0).at, bay(9.14, 0).at, bay(9.14, -5.1).at, bay(0, -5.1).at]
export const cars = [2, 7, 6].map((paint, i) => {
  const {
    at,
    along: [dx, dz],
  } = bay(1.65 + i * 2.85, -2.53)
  const along: Vec2 = [-dz, dx]
  return {
    centre: at,
    along,
    paint,
    yaw: Math.atan2(-dz, dx) + (i === 2 ? 0 : Math.PI),
    scale: [0.953, 0.9, 0.99][i],
    height: [1.016, 0.99, 0.973][i],
  }
})

// The 2019 views in streets/w4235444 show clipped hedges backing both
// footways. Estimate the widths from the mapped returns. Only 19 cm
// separates the north corner from the back of the tarmac.
export default {
  bounds: [1438, 728, 1489, 756],
  solids: carSolids(cars),
  // Canopy beyond the parking on the inside of the bend (Geograph
  // 6538112 and 6559268). Estimated positions, heights and spreads.
  trees: [
    [1462.1, 728.2, 9.6, 7.3],
    [1469.4, 736.3, 7.4, 4.7],
    [1476.6, 736.6, 10.4, 7.7],
    [1485.2, 742.3, 7.8, 5.9],
  ],
  walls: [
    ['screen', [bay(-0.1, -5.87).at, bay(9.8, -5.87).at, [1474.1, 739.2]], 1.4, 2.42],
    [
      'bend',
      [
        [1474.4, 739.35],
        [1481.2, 742.7],
        [1487, 747.9],
        [1486.7, 753.5],
      ],
      1.21,
      1.52,
    ],
    [
      'north',
      [
        [1445, 731.42],
        [1450.32, 733.07],
        [1451.23, 733.4],
      ],
      0.14,
      1.07,
    ],
    [
      'parking',
      [
        [1451.27, 733.28],
        [1454.38, 734.43],
        [1458.46, 735.32],
      ],
      0.36,
      1.06,
    ],
    [
      'south',
      [
        [1449.44, 740.3],
        [1448.05, 739.78],
        [1442.61, 738.09],
      ],
      0.46,
      0.98,
    ],
  ],
} satisfies PlacePlan
