import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The east fronts of 1 Barton Close and 38 Barton Road respectively.
export const close = ruler([
  [-1041.4, 691.8],
  [-1038.4, 678.5],
])
export const corner = ruler([
  [-1040.2, 742.7],
  [-1038.3, 724.4],
])

export default {
  bounds: [-1054, 676, -1026, 756],
  homes: ['w175664020'],
  // The two young trees visible behind the southern hedge at No. 38.
  trees: [
    [...corner.at(-2.51, -6.73), 8.94, 3.68],
    [...corner.at(-3.17, 0.63), 8.41, 3.45],
  ],
} satisfies PlacePlan
