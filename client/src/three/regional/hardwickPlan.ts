import type { Vec2 } from '../../geo'
import { frameAt } from './solidSpans'

// Darwin College, Hardwick House. The western walls on the map stand
// 2.0–2.8 m from the centre of Hardwick Street, inside its carriageway.
// The south gable reaches the centre of Newnham Croft Street. Set the
// western face 5.2 m from the road axis and turn the 2018 corner clear
// of both pavements. Keep the three ranges joined, as in the photographs.
// Local x runs south. The small entry recess is in the wall of Block A.
const at = frameAt([-576.27, 834.15], Math.atan2(-58.1, -4.8))
const north = 20.3,
  gate = 25.43,
  south = 42.5
export const entry = { half: 1.066, depth: 0.436 }
export const hardwickA = [
  at(0, 0),
  at(north, 0),
  at(north, -7.1),
  at(11.54, -7.1),
  at(11.54, -10.48),
  at(3.52, -10.48),
  at(3.52, -7.1),
  at(0, -7.1),
]
export const cycleStore = [at(north, 0), at(gate, 0), at(gate, -7.1), at(north, -7.1)]
export const hardwickB = [
  at(gate, 0),
  at(south - 0.82, 0),
  at(south, -0.82),
  at(south, -12.92),
  at(36.41, -12.92),
  at(36.41, -7.1),
  at(gate, -7.1),
]
const solid = (corners: number, points: Vec2[]) => ({ corners, ring: points.flat() })
export const hardwickWalls = {
  w1020857676: solid(8, [
    hardwickA[0],
    at(north / 2 - entry.half, 0),
    at(north / 2 - entry.half, -entry.depth),
    at(north / 2 + entry.half, -entry.depth),
    at(north / 2 + entry.half, 0),
    ...hardwickA.slice(1),
  ]),
  w1020857674: solid(4, cycleStore),
  w1020857675: solid(6, hardwickB),
}
