import type { PlacePlan } from '../../places'

// The street study carries the outer posts. These two narrower supports
// flank the walk to the central door under the full-width roof at 35.
export const porchPosts: [number, number][] = [
  [875.889, -1812.836],
  [874.541, -1814.502],
]

export default {
  bounds: [772, -1892, 968, -1741],
  // Principal crowns around the entrance and rear bungalow, positioned
  // from two oblique sale views. Heights and spread are approximate.
  // https://www.onthemarket.com/details/15853540/
  trees: [
    [845.7, -1850.085, 4.591, 3.029],
    [839.258, -1855.806, 7.309, 4.137],
    [835.048, -1831.387, 11.354, 10.249],
    [828.388, -1829.36, 7.267, 7.652],
    [833.152, -1837.955, 4.394, 3.473],
    [824.013, -1847.789, 8.771, 7.19],
    [813.483, -1825.117, 7.297, 9.323],
    [812.699, -1839.151, 8.227, 7.727],
    [813.861, -1845.811, 7.362, 6.311],
    [806.856, -1841.702, 12.23, 6.845],
    [797.933, -1824.957, 5.746, 5.827],
    // Small tree left of the entrance at 46, March 2025 sale listing.
    // https://www.rightmove.co.uk/house-prices/details/fdc541b3-4cf3-4441-a245-369acef2a5df
    [846.672, -1885.381, 3.076, 1.717],
  ],
  solids: porchPosts.map(([x, z], i): NonNullable<PlacePlan['solids']>[number] => [
    'porch-' + i,
    [
      [x - 0.061, z - 0.061],
      [x - 0.061, z + 0.061],
      [x + 0.061, z + 0.061],
      [x + 0.061, z - 0.061],
    ],
    2.319,
  ]),
} satisfies PlacePlan
