import type { PlacePlan } from '../../places'

// The street study carries the outer posts. These two narrower supports
// flank the walk to the central door under the full-width roof at 35.
export const porchPosts: [number, number][] = [
  [875.889, -1812.836],
  [874.541, -1814.502],
]

export default {
  bounds: [833, -1865, 968, -1741],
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
