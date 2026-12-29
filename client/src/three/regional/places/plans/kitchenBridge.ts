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

// The brick wall round the Fellows' Bowling Green, from the gate pier to the
// corner of the Master's Garden. Follow w148187173 in the map of the river.
// The returns of the 1 m survey are up to 3 m inside this line. Keep the
// coping on the visible shore and use the returns for height only.
export const gardenStart: Vec2 = [-118.36, -445.69]
export const gardenYaw = Math.atan2(-25.08, -7.36)
export const gardenLength = Math.hypot(25.08, 7.36)
// Local Z points out over the water. The wall is 0.4 m thick.
function wallCentre(s: number): Vec2 {
  return [
    gardenStart[0] + Math.cos(gardenYaw) * s - Math.sin(gardenYaw) * 0.16,
    gardenStart[1] - Math.sin(gardenYaw) * s - Math.cos(gardenYaw) * 0.16,
  ]
}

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
  bounds: [-153, -468, -104, -420],
  // Absolute coping falls from 5.25 to 3.1 m over the Cam. The ground on
  // the garden side descends another 1.7 m towards the southern end.
  walls: [
    ['head', [wallCentre(-0.5), wallCentre(3.4)], 0.4, 2.8],
    ['sweep', [wallCentre(3.4), wallCentre(4.2)], 0.4, 1.7],
    ['green', [wallCentre(4.2), wallCentre(10)], 0.4, 1.25],
    ['bank', [wallCentre(10), wallCentre(16)], 0.4, 1.8],
    ['garden', [wallCentre(16), wallCentre(gardenLength)], 0.4, 2.25],
  ],
  // Environment Agency first returns reach 17–18 m above Cam on the
  // eastern bank. The stems are estimates inside the canopy. The darker
  // evergreen is identified only by shape in Geograph 7513070.
  trees: [
    [-109.6, -440.7, 15.1, 12.4],
    [-108.4, -435.4, 16.5, 13.5],
    [-114.6, -438.6, 9.3, 9.1, 'Taxus'],
  ],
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
