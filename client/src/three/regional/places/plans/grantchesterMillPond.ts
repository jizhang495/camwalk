import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// w5235326, looking from Mill Way. The west willow's 1 m first-return
// maximum lies over water. Estimate the stem on the grass below the crown.
// John Sutton, 14 March 2026, https://www.geograph.org.uk/photo/8270647
export const willow = { at: [-1357.1, 3143.25] as Vec2, h: 10.4, r: 5.6, girth: 0.38 }

// The clipped garden edge turns with w24992680. Stop short of the drive
// to w201277396. The path remains outside the hedge for its whole length.
export const hedge: Vec2[] = [
  [-1367.3, 3149.2],
  [-1366.3, 3143.4],
  [-1362.7, 3134.7],
  [-1359.36, 3131.33],
  [-1358.81, 3130.44],
  [-1357.6, 3127.6],
  [-1352.8, 3123.5],
]

export default {
  bounds: [-1368, 3123, -1325, 3161],
  homes: ['w108883409'],
  walls: [['garden', hedge, 0.64, 2.48]],
  solids: [['willow', plot(willow.at, 0, 0.7, 0.7), 3]],
  trees: [
    // The other weeping willow and its neighbours replace n11697797711,
    // n11697797713 and n11697797714 at their mapped positions.
    [-1333.1, 3125.8, 8.65, 12.8, 'Salix'],
    [-1329.4, 3119.7, 6.3, 5.9],
    [-1317.2, 3115.3, 8.2, 6.8],
    // Behind the Mill Way garage. Height from the survey, profile from
    // https://www.geograph.org.uk/photo/7174370 (John Sutton, May 2022).
    [-1397.2, 3149.8, 19.5, 12, 'Pinus'],
    [-1381.2, 3146.4, 9.2, 6.6],
    [-1368.3, 3151.7, 5.9, 4.8, 'Taxus'],
  ],
} satisfies PlacePlan
