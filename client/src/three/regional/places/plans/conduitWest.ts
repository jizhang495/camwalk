import type { PlacePlan } from '../../places'

// Detached houses west of Conduit Head Road. Only the garden at Shawms
// adds a boundary. Follow the south verge clear of the 3.6 m drive w207613965.
export default {
  homes: ['w176206691', 'w334571165', 'w176206717', 'w176206707', 'w176206721'],
  bounds: [-1956, -1319, -1938, -1310],
  walls: [
    [
      'shawms-hedge',
      [
        [-1939.6, -1311.2],
        [-1947.05, -1313.56],
      ],
      1.04,
      1.94,
    ],
  ],
  // EA 1 m first returns at the east and west ends. Trunks and spreads estimated.
  trees: [
    [-1944.9, -1306.3, 7.8, 5.5],
    [-1971.6, -1316.1, 13.9, 10.5],
  ],
} satisfies PlacePlan
