import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Estimated garden boundary and two leafless avenue trees in Mr Ignavy's
// February 2009 view. Keep the drive open between the two runs. Both trunks
// stand off the shared path w87285857. Species and summer spread are estimates.
export const hedges: Vec2[][] = [
  [
    [696.65, 1351.46],
    [708.09, 1349.53],
  ],
  [
    [714.6, 1348.44],
    [731.66, 1345.56],
  ],
]
export default {
  bounds: [696, 1337, 732, 1353],
  walls: hedges.map((line, i): [string, Vec2[], number, number] => ['hedge-' + i, line, 0.95, 1.57]),
  trees: [
    [702.26, 1351.81, 12.8, 7.1, 'Tilia'],
    [715.28, 1349.61, 13.5, 7.8, 'Tilia'],
  ],
} satisfies PlacePlan
