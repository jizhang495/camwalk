import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Banks of w304067419 west of Abbey–Chesterton Bridge. The two Heatons
// show the cycle fingerpost on the river side of Cambridge FP 13. Keep
// its base and lower notice entirely outside the shared asphalt.
export const fork: Vec2 = [2594.37, -1795.28]

// The soil lies on the right along each line. Follow the bank as rendered,
// ending before the jetty crosses it and before the separate eastern reach.
export const north: Vec2[] = [
  [2684.6, -1816.31],
  [2670.2, -1814.4],
  [2658.4, -1812],
  [2633.2, -1807.8],
  [2593.6, -1791.6],
  [2578, -1785.64],
]
export const south: Vec2[] = [
  [2590, -1760.05],
  [2608.9, -1767],
  [2620.5, -1772.37],
]

export default {
  bounds: [2576, -1827, 2689, -1756],
  walls: [
    [
      'fingerpost',
      [
        [fork[0] - 0.043, fork[1]],
        [fork[0] + 0.043, fork[1]],
      ],
      0.086,
      2.67,
    ],
  ],
  // EA TL4560 first returns locate the crowns, not individual stems.
  // Estimate growth from the two August 2024 views. Keep the willow
  // skirt back from the asphalt, and the bank below the truss open.
  trees: [
    [2594.65, -1802.52, 6.2, 5.4, 'Salix'],
    [2600.5, -1806.5, 9.3, 6.7],
    [2612.5, -1808.65, 8, 6.2],
    [2620.5, -1811.9, 8.7, 7.2],
    [2630.5, -1813.9, 7.3, 5.4],
    [2637.6, -1815.9, 10.2, 8.4],
    [2641.9, -1817.1, 9.1, 7.1],
    [2650.4, -1819.6, 8.4, 6.8],
    [2654.5, -1822.5, 12.5, 10.7],
    [2658.55, -1821.7, 11.6, 8.4],
    // A thinner crown now stands just east of the railway. Sutton
    // 7989823 supersedes the large pre-construction tree in 4718444.
    [2677.45, -1823.35, 8, 5.1],
    [2641.3, -1777.85, 13.5, 10.3],
    [2638.15, -1778.1, 9.4, 5.1],
    [2645, -1779.35, 11.4, 5.5],
    [2602.5, -1759.5, 16, 10.8],
    [2610.5, -1765.5, 14.9, 10],
  ],
} satisfies PlacePlan
