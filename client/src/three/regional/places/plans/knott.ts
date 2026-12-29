import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset } from '../../yardPlan'

// The Knott w147985065. Measure southwest along Lady Margaret Road
// w3792616, then back from the road beyond footway w1587144783.
// The axes of drives w151911644 and w151911634 cross at 12.1 and
// 26.0 m. The retained wall ends at the two brick piers between them.
const road: Vec2[] = [
  [-421.3, -836.5],
  [-435.9, -815.5],
]
const at = (s: number) => offset(road, s, 6.53)
export const span = 8.9
export const post = 0.56
export const left = at(23.38)
export const right = at(23.38 - span)
const end = (s: number) => [at(s + post / 2), at(s - post / 2)]
const south = end(23.38)
const north = end(23.38 - span)

export default {
  bounds: [-441, -830, -434, -820],
  walls: [
    ['south-pier', south, post, 2.06],
    ['front', [south[1], north[0]], 0.34, 1.8],
    ['north-pier', north, post, 2.24],
  ],
} satisfies PlacePlan
