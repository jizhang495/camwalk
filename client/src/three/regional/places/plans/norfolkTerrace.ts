import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import type { Edge } from '../../sturtonEdges'
import { post } from '../../yardPlan'

// Norfolk Terrace from the corner of Blossom Street round to Norfolk Street. The usual road ran under
// 77 Norfolk Street and into the fronts south of it. Kerbs keep to the measured gaps between walls of
// 4.6 to 7.6 m and are estimates. Capturing Cambridge, 11 September 2020,
// shows the no-entry sign against the corner of 75 Norfolk Street.
export const noEntryPost: Vec2 = [1345.262, -61.7]
export const way = 'w4678118'
/** Metres from Blossom Street. The left side is the north, then the west with Alex Wood Hall. */
const left: Edge = [
  [0, 1.5, 2.35],
  [38, 1.3, 2.25],
  [40, 0.95, 2],
  [44, 1.05, 2.15],
  [48, 1.3, 2.3],
  [52.4, 1.5, 2.45],
  [58, 2.6, 4.1],
  [76, 2.4, 3.95],
  [80, 2.6, 4.2],
  [101, 2.6, 4.2],
  [103, 2.5, 3.8],
  [126.5, 2.35, 3.5],
  [128, 2.95, 4.43],
  [132.3, 2.95, 4.43],
]
const right: Edge = [
  [0, 1.75, 2.8],
  [50, 1.75, 2.75],
  [57, 1.25, 2.1],
  [76, 1.25, 2.2],
  [100, 1.35, 2.4],
  [103, 1.6, 2.68],
  [113, 1.65, 2.7],
  [126, 1.75, 2.85],
  [128, 2.6, 4],
  [129, 2.95, 4.43],
  [132.3, 2.95, 4.43],
]
export const kerbs = { [-1]: left, 1: right }
export const mouths: Record<-1 | 1, Vec2[]> = {
  [-1]: [
    [0, 4],
    [127.6, 132.3],
  ],
  1: [
    [0, 4],
    [48, 56],
    [127.6, 132.3],
  ],
}

export default {
  bounds: [1287, -68, 1354, 17],
  ways: [way],
  kerbs: { [way]: kerbs },
  solids: [['no-entry', post(noEntryPost, 0.086), 3.24]],
} satisfies PlacePlan
