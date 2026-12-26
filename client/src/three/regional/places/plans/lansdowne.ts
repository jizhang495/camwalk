import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Station and right offset on the long straight of w4195875, starting
// beyond the bend. The hedges stand back from both 1.48 m footways.
export const lane = (s: number, r: number): Vec2 => [
  -2089.3 + (78 * s + 131.2 * r) / Math.hypot(78, 131.2),
  -1064.2 + (78 * r - 131.2 * s) / Math.hypot(78, 131.2),
]
export default {
  bounds: [-2106, -1237, -1965, -1068],
  homes: [
    'w176205059',
    'w176205060',
    'w176205061',
    'w176205062',
    'w176205063',
    'w176205064',
    'w176205065',
    'w176205066',
    'w176205067',
    'w176205068',
    'w176206705',
  ],
  // Positions and species are estimates. The group of horse chestnuts at
  // the far end is described in C/02/0949 (February 2003), §1.3 and §8.12.
  trees: [
    [...lane(24, -10), 9.2, 7, 'Acer'],
    [...lane(40, 8.4), 6.5, 5, 'Malus'],
    [...lane(41, -8.6), 11, 8],
    [...lane(58, -9.5), 8.5, 6],
    [...lane(70, 8.2), 8.1, 6],
    [...lane(82, -11), 10.8, 8.4, 'Betula'],
    [...lane(108, -10.6), 11, 8.3],
    [...lane(119, 8.5), 8.5, 6.6],
    [...lane(122, -10), 10.2, 7.4],
    [...lane(137, 8.2), 7, 5, 'Prunus'],
    [-1996, -1267, 16.2, 12.4, 'Aesculus'],
    [-1984, -1268, 14.3, 12, 'Aesculus'],
    [-1974, -1266, 17, 12.7, 'Aesculus'],
    [-1961, -1266, 15.5, 11.8, 'Aesculus'],
    [-1952, -1269, 16, 12, 'Aesculus'],
  ],
  walls: [
    ['west-bend', [lane(3, -6.2), lane(4.2, -5.9)], 0.9, 1.44],
    ['west-garden', [lane(22, -6.3), lane(41, -6.3)], 1.2, 1.68],
    ['west-copper', [lane(57, -6.5), lane(67, -6.1)], 1, 1.29],
    ['west-beech', [lane(75, -6), lane(86, -6)], 1.1, 1.56],
    ['west-privet', [lane(97, -6.6), lane(109, -6.6)], 1, 1.21],
    ['west-drive', [lane(120, -5.9), lane(121.5, -5.9)], 0.92, 1.74],
    ['east-garden', [lane(12, 5.82), lane(24, 5.82)], 0.8, 1.23],
    ['east-beech', [lane(34, 6.33), lane(49, 6.22)], 1, 1.64],
    ['east-privet', [lane(68, 6), lane(69, 6)], 0.74, 1.09],
    ['east-copper', [lane(79, 6.3), lane(85, 6.3)], 0.86, 1.32],
    ['east-far', [lane(91, 6.1), lane(106, 5.67)], 0.84, 1.51],
    ['east-return', [lane(128.6, 6.34), lane(131, 6.34)], 1, 1.32],
  ],
} satisfies PlacePlan
