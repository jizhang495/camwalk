import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Metres SE from the NW end of w777140734, then NE towards w501347214.
// This is the reverse of the stored way. The street study owns the homes.
export function at(s: number, r: number): Vec2 {
  return [-2122.7 + 0.789912 * s + 0.613221 * r, -1983.5 + 0.613221 * s - 0.789912 * r]
}

// Three young trees between Huxley Row and Stickfast Place. Estimate
// the first two from both directions and the third from the SE view.
// Leave the path w906215672 through the grass at 63.3 m clear.
// John Sutton, 10 May 2023, https://www.geograph.org.uk/photo/7479068
// Hugh Venables, 2 June 2023, https://www.geograph.org.uk/photo/7642592
export default {
  bounds: [-2079, -1962, -2043, -1926],
  trees: [
    [...at(61.05, 5.42), 5.95, 3.1],
    [...at(69.97, 4.99), 5.45, 3.05],
    [...at(81.8, 5.05), 5.26, 2.85],
  ],
} satisfies PlacePlan
