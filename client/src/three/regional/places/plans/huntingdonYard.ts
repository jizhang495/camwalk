import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// The two ranges at 307 Huntingdon Road face one another across the
// concrete apron. In each frame U runs right, V inward from the yard.
export const storeOrigin: Vec2 = [-2743.8, -2906]
export const storeYaw = Math.atan2(17, 14.7)
export const rangeOrigin: Vec2 = [-2727.9, -2910]
export const rangeYaw = Math.atan2(-12.7, -11)
const a = frameAt(storeOrigin, storeYaw)
const b = frameAt(rangeOrigin, rangeYaw)
export const store = (u: number, v: number) => a(u, -v)
export const range = (u: number, v: number) => b(u, -v)

// The 1 m EA composite gives both the step down behind the roller doors
// and the gap between their threshold and the end of the mapped outline.
export const front = 1.612,
  change = 12.691,
  rear = 28.236,
  width = 22.143
export const huntingdonYardGround = new Map<string, OpenFloor>([
  [
    'w155194974',
    {
      solid: [[store(0.36, front), store(width, front), store(width, rear), store(0.36, rear)]],
      walks: [],
      ceilings: [],
    },
  ],
])

// Sheet 22 shows the low garage beside the ramp. The 1 m height grid
// resolves its flat roof at U -11 to -2, V 11 to 17 in the range frame.
export const garage = [-11.124, -2.419, 11.386, 17.147] as const
const [l, r, f, d] = garage
export const rails = [
  [range(-2.714, -0.167), range(-2.714, 6.427)],
  [range(-0.33, 0.253), range(-0.33, 4.582)],
]
export const fence = [
  [range(-0.168, 8.319), range(-4.453, 8.319), range(-4.453, 6.908)],
  [range(0.66, -0.059), range(0.66, -1.841), range(4.645, -1.841), range(4.645, -0.059)],
]
export const pen = [
  store(width, 7.154),
  store(23.736, 7.154),
  store(24.514, 8.442),
  store(24.514, 13.912),
  store(width, 13.912),
]
const walls: NonNullable<PlacePlan['walls']> = [['pen', pen, 0.109, 1.249]]
rails.forEach((line, i) => walls.push(['rail-' + i, line, 0.163, 1.258]))
fence.forEach((line, i) => walls.push(['fence-' + i, line, 0.097, 2.131]))
export default {
  bounds: [-2746, -2938, -2707, -2898],
  homes: ['w155194974', 'w155194977'],
  walls,
  solids: [['garage', [range(l, f), range(r, f), range(r, d), range(l, d)], 3.064]],
} satisfies PlacePlan
