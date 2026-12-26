import type { Vec2 } from '../../../../geo'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// North side of Round Church Street, outside Nos 13 and 14 and across the mouth of the lane.
// Read from https://www.geograph.org.uk/photo/7865624 (28 July 2023), posts and bicycle, and
// https://www.geograph.org.uk/photo/6864775 (11 June 2021), flags up to the fronts.
// The distances of the posts are estimates.

/** Metres along the street from the churchyard, then towards the fronts of the north side. */
export const place = (s: number, out: number): Vec2 => [
  85.2 + 0.711 * s - 0.703 * out,
  -509.8 - 0.703 * s - 0.711 * out,
]
export const yaw = Math.atan2(0.703, 0.711)
export const posts = [15.5, 19.2, 22.6, 25.8].map((s) => place(s, 3.45))
export const bicycle = place(28.4, 4.6)
/** Between the kerbed pavement and the hotel, and along its side to the lane. */
export const flags: Vec2[][] = [
  [
    [112, -546.7],
    [134, -562.1],
    [136.2, -558.9],
    [114.2, -543.5],
  ],
  [
    [113.2, -542],
    [110.3, -545.4],
    [101.2, -557.1],
    [103.1, -558.5],
    [112, -546.7],
    [114.2, -543.5],
  ],
]

export default {
  bounds: [93, -563, 137, -522],
  solids: [
    ...posts.map((p, i): [string, ReturnType<typeof boxAt>, number] => [
      'post-' + i,
      boxAt(p, 0, 0.18, 0.18),
      1.05,
    ]),
    ['bicycle', boxAt(bicycle, yaw, 1.7, 0.4), 1],
  ],
} satisfies PlacePlan
