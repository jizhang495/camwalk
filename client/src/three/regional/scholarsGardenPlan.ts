import type { Vec2 } from '../../geo'
import { frameAt, solidLine } from './solidSpans'

// Pavilion in the yew hedge of the Scholars' Garden, St John's College. Figures only,
// because the route planner reads them. blocks/w1564060125.ts lists the sources.
export const pavilionId = 'w1564060125'
/** South and north end of the mapped front, which faces the lawn to the east. */
const south: Vec2 = [-371.2, -547.2],
  north: Vec2 = [-369.7, -552.8]
export const pavilion = {
  /** The mapped outline is the edge of the roof. */
  w: Math.hypot(north[0] - south[0], north[1] - south[1]),
  d: 2.75,
  /** From the edge of the roof to the walls. */
  over: 0.33,
  floor: 0.2,
  eaves: 2.4,
  ridge: 2.8,
}
export const yaw = Math.atan2(south[1] - north[1], north[0] - south[0])
/** Metres from the south end of the roof along the front, then out towards the lawn. */
export const lawnSide = frameAt(south, yaw)
export const origin = south

const { w, d, over } = pavilion
/** Where people stop: the walls, not the roof above them. */
export const pavilionRing: Vec2[] = [
  lawnSide(over, -over),
  lawnSide(w - over, -over),
  lawnSide(w - over, over - d),
  lawnSide(over, over - d),
]
/** The hedge meets both ends behind the front and stops short of the two garden paths. */
export const yew = {
  depth: 1.3,
  height: 2.1,
  lines: [
    [lawnSide(over + 0.05, -1.72), lawnSide(-11.9, -1.45)],
    [lawnSide(w - over - 0.05, -1.88), lawnSide(w + 9.6, -2.2)],
  ] as Vec2[][],
}
export const scholarsGardenSolids = yew.lines.flatMap((line, i) =>
  solidLine(`${pavilionId}-yew-${i}`, line, yew.depth - 0.1, yew.height)
)
