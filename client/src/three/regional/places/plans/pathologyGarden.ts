import type { PlacePlan } from '../../places'

type Border = NonNullable<PlacePlan['walls']>[number]

// Ben Harris, 7 November 2008. The hedge tops run towards the pair of
// columns at D017-A (w28364196). Ends, heights and planting depths estimated.
// https://www.geograph.org.uk/photo/1037550
// Stop short of the private cross path w28342801 and leave the footway
// w131625113, the steps w131625086 and both column bases clear.
export const flanks: Border[] = [
  [
    'north',
    [
      [281.99, 304.62],
      [279.22, 305.78],
    ],
    0.8,
    1.18,
  ],
  [
    'south',
    [
      [283.49, 308.18],
      [280.8, 309.31],
    ],
    0.94,
    1.2,
  ],
]
export const recess: Border = [
  'recess',
  [
    [282.25, 303.03],
    [279.72, 297],
  ],
  1.16,
  2.32,
]
// Only the end of the mapped lawn w131625123 is visible beyond the tower.
export const lawn: Border = [
  'lawn',
  [
    [283.51, 308.68],
    [284.3, 310.55],
  ],
  1.26,
  2.06,
]

export default {
  bounds: [279, 296, 286, 311],
  walls: [...flanks, recess, lawn],
} satisfies PlacePlan
