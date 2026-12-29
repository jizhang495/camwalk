import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// Harrison Drive w4235898, metres west from the service road w43210210
// along segment 10, then north into the grounds. Meet the sports centre
// rail at station 35. The boarded gate is west of the open service road.
export const yaw = Math.atan2(-64, -190)
export const origin: Vec2 = [1245.5, 1968.8]
export const drive = frameAt(origin, yaw)
export const fence = [drive(19, 4.7), drive(34.94, 4.7)]
export const wall = [drive(19, 4.8), drive(19, 20.2), drive(29.5, 20.2)]
export const screen = drive(16.35, 7.22)
export const lamps = [drive(12.2, 17.8), drive(-3.6, 18.1), drive(-6.5, 11.5)]
// In the opposite direction keep the shrubs between the walk and
// w148114055. Stop short of the diagonal path w148114005.
export const hedge = [drive(-4.6, 7.1), drive(-10, 6.55), drive(-25.5, 6.05)]

export default {
  bounds: [1210, 1949, 1271, 1985],
  walls: [
    ['rail', fence, 0.06, 1.72],
    ['wall', wall, 0.26, 1.94],
    ['gate', [drive(11.9, 4.7), drive(18.85, 4.7)], 0.13, 1.86],
    ['hedge', hedge, 1.55, 1.97],
  ],
  solids: [
    ['pier', plot(drive(19, 4.86), yaw, 0.42, 0.42), 2.56],
    ['screen', plot(screen, yaw, 3.4, 1.56), 3.2],
    ...lamps.map((p, i): NonNullable<PlacePlan['solids']>[number] => ['lamp-' + i, post(p), 5.8]),
  ],
  // One broad tree in front of the wall and two young crowns visible
  // above the return. Keep all three south of the service road.
  trees: [
    [...drive(22.1, 15.3), 14.1, 15.6],
    [...drive(14.2, 19.8), 5.2, 4.1],
    [...drive(9.4, 20.1), 6.3, 4.7],
  ],
} satisfies PlacePlan
