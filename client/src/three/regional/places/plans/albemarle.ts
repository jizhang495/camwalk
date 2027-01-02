import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Local metres from corner 33 of w881965827. Keep the approaches along
// w881965820 and the cross paths at each stair open. The garden on the
// right of 7–12 ends short of the garages and the corner of the next path.
export const at = ruler([
  [425, -2794],
  [416.8, -2777.8],
]).at
export const screens = [
  [-19.1, -9.66, 5.56, -0.24, 2.819],
  [1.09, 8.36, 5.61, 0.03, 0.03],
  [10.57, 18.62, 5.91, 0.03, 2.832],
  [30.76, 37.64, 6.37, 0.254, 0.254],
].map(([x, y, z, a, b]) => [at(x, a), at(x, z), at(y, z), at(y, b)])
export const hedge = [at(-9.43, 5.12), at(-8.38, 5.19), at(-6.89, 5.1)]

export default {
  bounds: [400, -2816, 436, -2758],
  walls: [
    ...screens.map((line, i): [string, typeof line, number, number] => ['screen-' + i, line, 0.228, 1.806]),
    ['privet', hedge, 0.835, 1.18],
  ],
  trees: [[...at(13.96, 9.37), 10.47, 10.15]],
} satisfies PlacePlan
