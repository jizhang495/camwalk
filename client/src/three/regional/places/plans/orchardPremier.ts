import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Separate local axes through the restaurant, lift canopy, parking bays
// and ramp. The ramp rises along w490876678 to the upper customer deck.
export const westYaw = -Math.atan2(1.96, 10.03)
export const eastYaw = Math.atan2(10, 32.17)
export const lobbyYaw = Math.atan2(3.15, 14.02)
export const deckYaw = Math.atan2(4.38, 32.73)
export const west = frameAt([-90, -3418.69], westYaw)
export const east = frameAt([-73.32, -3434], eastYaw)
export const lobby = frameAt([-86.07, -3424.05], lobbyYaw)
export const deck = frameAt([-54.01, -3419.42], deckYaw)

// The triangular projections on the OSM outline are outside the hotel
// glazing. Follow their edges with the low, dark fence in the photographs.
export const garden: Vec2[] = [
  west(-17.93, -0.344),
  [-108.61, -3417.33],
  [-99.63, -3418.16],
  [-95.05, -3413.08],
  [-91.01, -3419.24],
]
export const bayPitch = 6.012
export const signs = Array.from({ length: 5 }, (_, i) => [2.222 + i * bayPitch, 5.816 + i * bayPitch]).flat()
export const lamp = east(18.72, 1.13)
export default {
  bounds: [-116, -3445, -38, -3412],
  walls: [
    ['court', garden, 0.087, 0.984],
    ['bed', [east(18.311, 0.737), east(31.149, 0.754)], 0.49, 0.384],
    ['deck-bed', [deck(15.216, -18.914), deck(15.614, -14.371)], 0.734, 0.491],
  ],
  solids: [
    ['restaurant-return', plot(west(-21.412, -0.871), westYaw, 7.11, 0.974), 12.813],
    ['canopy-post', plot(west(-24.563, 0.706), westYaw, 0.14, 0.14), 3.151],
    ['lamp', plot(lamp, eastYaw, 0.109, 0.111), 4.821],
    ...signs.map((u, i): [string, ReturnType<typeof plot>, number] => [
      'bay-' + i,
      plot(east(u, 1.272), eastYaw, 0.09, 0.092),
      1.42,
    ]),
  ],
  trees: [
    // The triangular fence follows the hotel outline. Keep the small
    // foreground tree on the lawn outside its western return.
    [...west(-8.211, 4.603), 3.842, 1.887],
    [...east(29.035, 0.783), 3.921, 1.89],
  ],
} satisfies PlacePlan
