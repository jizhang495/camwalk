import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// The corner is point 1 in both the full survey ring and the last home's frame.
// Measured along the two walls from that corner, estimated from Geograph 6046077.
export const frontCut = 1.06
export const sideCut = 1.17
export function bentinckDoor([front, [x, z], side]: Vec2[]): [Vec2, Vec2] {
  const towards = ([u, v]: Vec2, distance: number): Vec2 => {
    const t = distance / Math.hypot(u - x, v - z)
    return [x + (u - x) * t, z + (v - z) * t]
  }
  return [towards(front, frontCut), towards(side, sideCut)]
}

// The street study still plans the row, including the six solid rear wings.
export default { homes: ['w151072482'] } satisfies PlacePlan
