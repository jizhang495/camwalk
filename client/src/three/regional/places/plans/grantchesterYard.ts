import type { Vec2 } from '../../../../geo'
import { churchAt, pews, stalls, yaw } from '../../grantchesterChurchPlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D04 B810 w56315563 around St Andrew and St Mary. Align the gate to
// w56315561, leave the west fork w1130696317 open, and follow the wall
// seen above Mill Way in November 2025. Its eastern return stands back
// from the OSM land-use edge to keep the High Street footway clear.
type Guard = NonNullable<PlacePlan['solids']>[number]
export const lodgeCentre: Vec2 = [-1488.64, 2814.71]
export const lodgeYaw = Math.atan2(7.55, 5.33)
const lodgeAt = frameAt(lodgeCentre, lodgeYaw)
export const board: Vec2 = [-1526.03, 2770.79]
export const boardYaw = 2.48

// Place the benches in banks. The 43 cm gap between them is narrower
// than a walker. Both aisles and the crossing beneath the gallery stay free.
function fitting(name: string, x: number, z: number, w: number, d: number, h: number): Guard {
  return [name, plot(churchAt(x, z), yaw, w, d), h]
}
const first = pews[0],
  last = pews[pews.length - 1]
const fittings: Guard[] = [
  fitting('south-pews', (first + last) / 2, 6.12, last - first + 0.51, 1.63, 1),
  fitting('pulpit', 17.98, -2.17, 2.03, 1.12, 2.09),
  fitting('altar', 27.91, 0, 1.29, 2.87, 1.345),
  fitting('font', 2.69, 4.38, 0.85, 0.85, 1.07),
]
for (const s of [-1, 1]) {
  fittings.push(
    fitting('gallery-' + s, 2.59, 2.1 * s, 0.39, 2.4, 2.49),
    fitting('nave-pews-' + s, (first + last) / 2, s * 1.92, last - first + 0.52, 2.24, 1),
    fitting('candles-' + s, 27.13, s * 1.94, 0.45, 0.51, 2)
  )
  for (const x of stalls) fittings.push(fitting('stall-' + x + '-' + s, x, s * 1.88, 2.35, 1, 1.27))
}

// Anonymous groups, not a burial register. The square pedestal on the
// near lawn is triangulated from 7512497 and 8343096. Other positions,
// profiles and wear are estimated from these and the view from the east.
type Kind = 'pedestal' | 'chest' | 'cross' | 'round' | 'tablet'
export type Stone = [x: number, z: number, kind: Kind, height: number]
export const stones: Stone[] = [
  [-1535.33, 2785.47, 'pedestal', 1.71],
  [-1538.79, 2785.88, 'round', 1.02],
  [-1539.09, 2792.29, 'round', 1.33],
  [-1540.36, 2794.05, 'tablet', 1.16],
  [-1531.24, 2796.19, 'round', 1.16],
  [-1536.83, 2797.83, 'cross', 1.94],
  [-1540.28, 2800.06, 'cross', 2.56],
  [-1538.07, 2803.09, 'chest', 1.21],
  [-1536.81, 2806.62, 'round', 0.86],
  [-1536.99, 2808.84, 'tablet', 1.13],
  [-1537.09, 2811.16, 'round', 1.04],
  [-1541.83, 2808.97, 'tablet', 1.19],
  [-1542.04, 2810.83, 'round', 1.34],
  [-1542.25, 2813.19, 'round', 1.07],
  [-1529.39, 2789.51, 'round', 0.84],
  [-1528.73, 2790.34, 'tablet', 0.83],
  [-1519.36, 2790.31, 'chest', 1.84],
  [-1517.31, 2789.23, 'round', 0.86],
  [-1516.96, 2787.6, 'tablet', 1.17],
  [-1513.66, 2787.92, 'round', 1.06],
  [-1514.27, 2789.51, 'round', 1.22],
  [-1514.48, 2791.58, 'tablet', 1.09],
  [-1516.83, 2794.61, 'round', 0.93],
  [-1512.21, 2794.85, 'round', 1.03],
  [-1507.11, 2794.16, 'chest', 1.23],
  [-1493.67, 2800.98, 'round', 1.04],
  [-1493.84, 2804.37, 'round', 1.29],
  [-1493.32, 2806.68, 'chest', 1.34],
  [-1496.12, 2812.27, 'tablet', 1.19],
  [-1496.19, 2814.02, 'round', 1.04],
  [-1496.27, 2815.71, 'round', 1.08],
  [-1504.41, 2812.48, 'cross', 1.64],
  [-1508.54, 2818.9, 'round', 1.12],
  [-1508.73, 2820.6, 'tablet', 1.01],
  [-1514.03, 2819.39, 'chest', 1.12],
  [-1520.85, 2819.53, 'round', 1.07],
  [-1526.94, 2814.65, 'tablet', 1.23],
  [-1527.04, 2816.64, 'round', 1.29],
  [-1532.36, 2816.43, 'cross', 1.88],
]
export function base(kind: Kind): Vec2 {
  if (kind === 'pedestal') return [1.13, 1.13]
  if (kind === 'chest') return [1.84, 1.01]
  if (kind === 'cross') return [0.8, 0.8]
  return [0.203, 0.62]
}

const yard = {
  bounds: [-1556, 2767, -1477, 2832],
  ways: ['w56315561'],
  // TL4055 first returns trace a second low crown by the west yew and
  // taller branches reaching over the south wall. Keep the established
  // tree by the gate in the district survey. The two lawn trees stand
  // on opposite sides of the path in Geograph 7512497 and 8343096.
  trees: [
    [-1543.8, 2803.6, 9.1, 5.27, 'Taxus'],
    [-1541.1, 2816.9, 8.13, 5.16, 'Taxus'],
    [-1537.61, 2818.79, 8.26, 5.48, 'Taxus'],
    [-1545.63, 2818.75, 14.2, 11.3],
    // Beyond the tower, dense low crowns straddle the south wall.
    // The taller one stands in the field beyond it (Geograph 8188434).
    [-1533.8, 2823.8, 6.3, 4.7, 'Taxus'],
    [-1530.92, 2826.89, 7.16, 4.58, 'Taxus'],
    [-1534.1, 2833.8, 16.6, 10.2],
    [-1513.46, 2785.95, 9.48, 7.47],
    [-1494.8, 2797.25, 8.79, 6.72, 'Taxus'],
    [-1521.3, 2792.6, 4.46, 3.24],
    [-1531.08, 2794.71, 3.68, 2.17],
  ],
  walls: [
    [
      'north-wall',
      [
        [-1526.33, 2769.13],
        [-1516.14, 2779.57],
        [-1491.14, 2797.62],
      ],
      0.42,
      0.97,
    ],
    [
      'east-wall',
      [
        [-1491.14, 2797.62],
        [-1486.69, 2805.32],
        [-1487.43, 2808.18],
        lodgeAt(2.95, -3.96),
        [-1497.08, 2819.18],
      ],
      0.42,
      1.31,
    ],
    [
      'south-wall',
      [
        [-1497.08, 2819.18],
        [-1507.48, 2830.77],
        [-1549.51, 2820.76],
      ],
      0.39,
      1.26,
    ],
    [
      'west-hedge',
      [
        [-1529.5, 2768.33],
        [-1531.9, 2767.87],
        [-1535.94, 2773.57],
        [-1555.42, 2773.1],
      ],
      0.69,
      1.21,
    ],
    // The drive-side end lines up in Geograph 5002367 and 6197941.
    // The next two points follow the 1 m height survey. The wall and
    // the lodge stand on opposite sides of w47439904.
    [
      'field-wall',
      [
        [-1478.19, 2815.6],
        [-1483.59, 2821.76],
        [-1488.94, 2828.37],
      ],
      0.34,
      1.56,
    ],
  ],
  solids: [
    ...fittings,
    ['lodge-porch', plot(lodgeAt(1.95, 2.665), lodgeYaw, 1.55, 0.77), 2.97],
    ['lodge-return', plot(lodgeAt(0.97, -2.96), lodgeYaw, 3.85, 1.39), 2.32],
    ['noticeboard', plot(board, boardYaw, 1.86, 0.17), 2.1],
    ...stones.map(([x, z, kind, h], i): Guard => ['memorial-' + i, plot([x, z], yaw, ...base(kind)), h]),
  ],
} satisfies PlacePlan
export default yard
