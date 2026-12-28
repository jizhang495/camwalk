import type { PlacePlan } from '../../places'

// Donkey’s Common side of w52614856, segments 4 and 5. Positions sampled
// from the fitted roadSection, 23 cm behind the kerb and 9 cm beyond the
// back of the walk. The ends are estimates from the views cited in
// streets/w52614856. Stop both rails short of the w1069011492 bend.
export default {
  bounds: [896, 190, 929, 241],
  walls: [
    // Begin 6 m northeast of the dropped crossing w3986795.
    [
      'guard',
      [
        [903.98, 224.19],
        [906.26, 220.54],
        [914.8, 207.02],
        [925.15, 190.48],
      ],
      0.06,
      1.08,
    ],
    // The slab path w484357364 leaves the walk at an angle. Allow
    // room on both sides of its turn towards Parkside Pools.
    [
      'common-south',
      [
        [897, 240.46],
        [903.05, 230.78],
        [907.86, 223.04],
      ],
      0.12,
      1.12,
    ],
    [
      'common-north',
      [
        [910.21, 219.42],
        [917.4, 208.59],
        [928.28, 192.34],
      ],
      0.12,
      1.12,
    ],
  ],
} satisfies PlacePlan
