import type { PlacePlan } from '../../places'
import { waterEdges, type Reach } from '../../brooksideBanks'

type Vec2 = [number, number]
// Behind the raised west footway of w4040785. The street south of
// Pemberton Terrace has a footway on the east side only.
export const rail: [Vec2, Vec2] = [
  [347.6, 786],
  [340.35, 703.5],
]
// Turn east to meet the bridge over the brook opposite Pemberton Terrace.
// https://historicengland.org.uk/listing/the-list/list-entry/1067752
export const brook: Reach[] = [
  [
    [336.34, 697.48, 0.4, 0.025],
    [336.4, 698, 1.3, 0.17],
    [336.9, 704, 1.52, 0.2],
    [337.6, 716, 1.7, 0.16],
    [338.9, 742, 1.8, 0.21],
    [339.6, 765, 1.7, 0.18],
    [340.25, 781, 1.65, 0.16],
    [341.2, 785, 1.72, 0.19],
    [342.5, 788.2, 1.68, 0.15],
    [342.6, 789.84, 1.65, 0],
  ],
]

export default {
  bounds: [334, 697, 350, 791],
  trees: [
    [335.3, 744.5, 14.5, 7],
    [334.4, 725, 11.5, 6],
    [343.6, 779, 10.5, 5.5],
    [342.6, 765, 9, 5],
    [342, 751, 9, 5],
    [340.4, 733, 9.5, 5],
    [339.2, 712, 11, 6],
  ],
  walls: [['rail', rail, 0.12, 1.2]],
  solids: waterEdges(brook),
} satisfies PlacePlan
