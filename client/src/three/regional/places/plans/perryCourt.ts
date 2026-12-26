import type { PlacePlan } from '../../places'

// The green screen along the west of Clerk Maxwell Road is documented
// in the July 2025 MRRC application. Trunk positions and heights estimated.
// https://docs.planning.org.uk/20250724/179/SZG7XDDXHAN00/py7hg0voxope8kdu.pdf
export default {
  bounds: [-1580, -627, -1484, -467],
  trees: [
    [-1587.6, -572, 9.2, 6.1],
    [-1584, -564, 8.6, 6.1],
    [-1590, -559, 10.2, 7.3],
    [-1586.6, -552, 10.6, 7.6],
    [-1590.5, -544, 11.1, 7],
    [-1587.3, -535.7, 8.9, 7.3],
    [-1594, -530, 10.6, 7],
    [-1591.7, -521, 10.4, 6.7],
    [-1596.4, -515.2, 9.7, 6.8],
  ],
} satisfies PlacePlan
