import type { PlacePlan } from '../../places'

// D08 G003. The two woody cores stand on the dry side of The Reach.
// Keep the gap between them and the whole width of w147142347 open.
export default {
  bounds: [2813, -1825, 2878, -1805],
  walls: [
    [
      'west',
      [
        [2834.8, -1811.7],
        [2839.9, -1812.5],
        [2844, -1812.92],
      ],
      0.88,
      1.42,
    ],
    [
      'east',
      [
        [2856, -1816.49],
        [2862.4, -1818.2],
        [2865.6, -1819.2],
      ],
      1.1,
      1.67,
    ],
  ],
} satisfies PlacePlan
