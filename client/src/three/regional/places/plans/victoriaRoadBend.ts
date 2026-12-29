import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// Looking towards Clare Street, John Sutton, 19 April 2021 (CC BY-SA 2.0).
// https://commons.wikimedia.org/wiki/File:-2021-04-19_Victoria_Road,_Cambridge.jpg
// The three short arms point into Victoria Road. Estimate the hidden feet
// from the heads and cottage eaves, 1.3 m behind the north kerb.
export const lamps: [at: Vec2, yaw: number, height: number][] = [
  [[-309.95, -1276.77], 0.444, 9.8],
  [[-280.6, -1289.57], 0.367, 9.9],
  [[-247.01, -1299.45], 0.263, 10],
]

export default {
  bounds: [-345, -1301, -238, -1253],
  solids: lamps.map(([at, , height], i) => ['lamp-' + i, post(at, 0.18), height]),
  // EA 1 m first returns, December 2019. Between the hipped pairs,
  // then two adjoining crowns behind the mansard flats. Their peaks
  // reach 22.75 m and 16.95 m, well above the last returns. Estimate
  // stems and spreads. Taxus denotes the dense evergreen shape west of
  // the track, visible in leaf in April. The species is uncertain.
  trees: [
    [-283.15, -1289.7, 9.3, 6.6],
    [-262.1, -1306.2, 22.7, 12.3],
    [-254.1, -1304.4, 17, 12.5],
    [-240.6, -1305.5, 9.6, 9.8, 'Taxus'],
  ],
} satisfies PlacePlan
