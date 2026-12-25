import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

/** East end of the bridge on its centre line, and the turn that points local X west and local Z north. */
export const bridgeEnd: Vec2 = [-117.8, -448.4]
export const bridgeYaw = Math.atan2(4.8, -17.7)
export const bridgeLength = Math.hypot(17.7, 4.8)
/** A point `s` metres west of the east end and `z` metres north of the centre line. */
export const onBridge = (s: number, z: number): Vec2 => [
  bridgeEnd[0] + Math.cos(bridgeYaw) * s + Math.sin(bridgeYaw) * z,
  bridgeEnd[1] - Math.sin(bridgeYaw) * s + Math.cos(bridgeYaw) * z,
]
/** Middle of each balustrade, just outside the edge of the walking deck. */
export const parapetLine = 1.95
/** The piers of the gateway stand on the east ends of the balustrades, with a stone gate-check inside each. */
export const gateway = { s: 0.42, half: 0.44, check: 0.38, hinge: 0.94, leaf: 0.92 }
/** The balustrade turns along the west bank for this distance. */
export const returned = 2.05

const block = (s: number, z: number, w: number, d: number): [Vec2, Vec2, Vec2, Vec2] => [
  onBridge(s - w / 2, z - d / 2),
  onBridge(s + w / 2, z - d / 2),
  onBridge(s + w / 2, z + d / 2),
  onBridge(s - w / 2, z + d / 2),
]
const { s, half, check, leaf, hinge } = gateway
const inner = parapetLine - half
/** The way between the two open leaves, from one to the other. */
export const kitchenGate = [-1, 1].map((side) => onBridge(s + leaf / 2 - 0.2, side * (hinge - 0.06))) as [
  Vec2,
  Vec2,
]

export default {
  ways: ['w26201064'],
  solids: [-1, 1].flatMap((side): NonNullable<PlacePlan['solids']> => {
    const name = side < 0 ? 'south' : 'north'
    return [
      [name + '-gate-pier', block(s, side * parapetLine, half * 2, half * 2), 4.7, 'deck'],
      [name + '-gate-check', block(s, side * (inner - check / 2), 0.4, check), 3.1, 'deck'],
      [name + '-gate-leaf', block(s + leaf / 2, side * hinge, leaf, 0.12), 2.6, 'deck'],
      [
        name + '-return',
        block(bridgeLength - 0.2, side * (parapetLine + 0.2 + returned / 2), 0.4, returned - 0.1),
        1,
      ],
    ]
  }),
} satisfies PlacePlan
