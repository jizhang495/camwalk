import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Suez Road is closed to motor traffic where it meets Hobart Road. Two boards on posts
// stand across the mapped cycle way between the two bends, with a gap in the middle, a
// clipped hedge on the north side and a bed of long grass on the south side.
export const middle: Vec2 = [2213.6, 1134.1]
/** Runs along the boards, from the hedge to the bed. */
const across: Vec2 = [0.494, 0.87]
export const at = (s: number, r = 0): Vec2 => [
  middle[0] + across[0] * s + across[1] * r,
  middle[1] + across[1] * s - across[0] * r,
]
/** Metres from the middle of the gap to the near and the far edge of a board. */
export const board: Vec2 = [0.45, 1.65]

export default {
  bounds: [2209, 1125, 2223, 1140],
  walls: [
    ['board-north', [at(-board[0]), at(-board[1] - 0.16)], 0.12, 1],
    ['board-south', [at(board[0]), at(board[1] + 0.16)], 0.12, 1],
    ['hedge', [at(-2.35), at(-4.75)], 1.5, 1.3],
  ],
} satisfies PlacePlan
