import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { plot } from '../../yardPlan'

// Peas Hill, w3993045. MarketLanes owns the York stone and the Guildhall cycle stands.
// Estimated from the view south from Market Hill on 30 November 2024.
// https://www.geograph.org.uk/photo/7939435
// Follow the street's slight turn. Leave the mapped walk between the two planted
// groups and a cross aisle to the shop door at the middle of the hostel return.
type Piece = {
  kind: 'waste' | 'recycling' | 'cabinet' | 'seat' | 'bed' | 'lamp'
  at: Vec2
  yaw: number
  w: number
  d: number
  h: number
}
const north = 1.64
const bin = { yaw: 1.72, w: 0.73, d: 0.59, h: 1.41 }
const seat = { yaw: north, d: 0.47, h: 0.46 }
export const furniture: Piece[] = [
  { kind: 'waste', at: [87.27, -112.4], ...bin },
  { kind: 'waste', at: [87.37, -111.5], ...bin },
  { kind: 'recycling', at: [87.46, -110.6], ...bin },
  { kind: 'cabinet', at: [87.46, -109.36], yaw: north, w: 0.84, d: 0.49, h: 1.27 },
  { kind: 'seat', at: [90.36, -108.83], w: 4.4, ...seat },
  { kind: 'seat', at: [90.55, -101.47], w: 4.02, ...seat },
  { kind: 'seat', at: [85.97, -105.18], w: 4.13, ...seat },
  { kind: 'bed', at: [86.18, -97.3], yaw: north, w: 3.85, d: 2.4, h: 0.81 },
  { kind: 'bed', at: [90.82, -97.61], yaw: north, w: 3.48, d: 1.46, h: 0.81 },
  { kind: 'lamp', at: [85.73, -93.54], yaw: north, w: 0.17, d: 0.17, h: 7.1 },
]

export default {
  bounds: [84, -113, 93, -93],
  solids: furniture.map(({ kind, at, yaw, w, d, h }, i) => [kind + '-' + i, plot(at, yaw, w, d), h]),
} satisfies PlacePlan
