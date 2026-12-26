import { yawOf } from '../roadPlan'
import type { Vec2 } from '../../geo'
import { frameAt, solidBox } from './solidSpans'

// Railed bay between the south gate of the Sidgwick Site and the brick wall on Sidgwick
// Avenue. Figures only: the route planner reads the solid. sidgwickRailings.ts draws it.
/** The mapped front of w135449871, from the gate to the wall. */
const gate: Vec2 = [-460.7, 391.1],
  wall: Vec2 = [-458.8, 391]
export const bay = {
  origin: gate,
  yaw: yawOf(gate, wall),
  /** To the engaged pier at the start of the wall. */
  wide: 1.9,
  height: 1.76,
  pier: { at: -0.24, size: 0.478, height: 2.04 },
}
export const sidgwickRailingSolids = [
  solidBox(
    'w135449871-pier',
    frameAt(gate, bay.yaw),
    bay.pier.at,
    -0.03,
    bay.pier.size + 0.05,
    bay.pier.size + 0.05,
    bay.pier.height
  ),
]
