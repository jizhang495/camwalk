import type { PlacePlan } from '../../places'
import { gate, hedges, railed, solids, wallHigh, walled } from '../../denmoreLodgePlan'

// Garden of Denmore Lodge, with the bays and the north end of the house, which stand outside the
// mapped outline.
export default {
  bounds: [844, -478, 855, -454],
  walls: [
    ['garden-wall', walled, 0.34, wallHigh],
    ['garden-rail', railed, 0.4, 1.5],
    ['drive-gate', gate, 0.14, 1.45],
    ...hedges.map((line, i): [string, typeof line, number, number] => ['hedge-' + i, line, 0.7, 1.3]),
  ],
  solids,
} satisfies PlacePlan
