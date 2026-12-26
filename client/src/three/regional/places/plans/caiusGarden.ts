import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { cornerFence } from './maltingLane'

// The fellows' garden of Gonville and Caius College, between Ridley Hall Road and the drive
// of Newnham House. The public sees only its fence and what stands above it.
//   783150 (Mr Addlepated, 14 April 2008) and 6451583 (John Sutton, 23 April 2020), both
//   CC BY-SA 2.0 on Geograph: a dark close-boarded fence behind the east pavement, yews that
//   hang over it and tall bare trees behind them
// Trees stand where the 1 m laser survey has crowns, moved clear of the drive and the paths.
// Heights and widths come from the survey. Only the yews can be named from the views, and
// which crowns are yews is judged from their dark tone there. The survey was flown before 2020,
// so the garden may have changed.

/** Fence behind the pavement, from the bend of Malting Lane to Sidgwick Avenue. */
export const fence: Vec2[] = [cornerFence[cornerFence.length - 1], [-388.62, 402.2]]
export const fenceHigh = 1.85

export default {
  bounds: [-393, 401, -385, 490],
  ways: [],
  trees: [
    [-365, 462, 26, 15],
    [-318, 396, 24, 17],
    [-375, 453, 19.6, 12.4],
    [-318, 444, 19.9, 14],
    [-312.5, 414, 17.5, 15],
    [-376, 494, 17, 11],
    [-369, 503.4, 13.8, 12],
    [-355, 503.6, 18.5, 13, 'Taxus'],
    [-364.6, 494, 15.6, 8.8],
    [-347.5, 489, 15.2, 10],
    [-317, 426, 18.1, 9.4],
    [-359, 401.5, 14.7, 11.6],
    [-374, 409, 13.3, 12.2],
    [-386, 435, 16.7, 7.6],
    [-344, 407, 12.2, 11.3],
    [-336, 396, 14, 10.8],
    [-368, 474, 15, 7.1],
    [-363.5, 413, 10.7, 9],
    [-348, 451, 11, 10.5],
    [-331, 404, 10.5, 9.2],
    [-386.2, 413, 11.3, 10.5, 'Taxus'],
    [-386.8, 485, 10.9, 10.5, 'Taxus'],
    [-386.4, 452, 11.4, 9.6, 'Taxus'],
    [-384.8, 473, 7.5, 9.6, 'Taxus'],
    [-336, 447, 10.4, 9.5],
    [-318.6, 465.4, 9.5, 8.6],
    [-327, 445, 9.9, 9.7],
    [-340.5, 466.6, 7.1, 7.3],
    [-381, 464, 9.8, 6.1],
    [-379.6, 503.6, 8.4, 4.7],
    [-386.4, 497, 5.6, 4.6, 'Taxus'],
    [-386.6, 424, 5.4, 4.6, 'Taxus'],
    [-386.7, 443, 5, 4.2, 'Taxus'],
  ],
  walls: [['fence', fence, 0.1, fenceHigh]],
} satisfies PlacePlan
