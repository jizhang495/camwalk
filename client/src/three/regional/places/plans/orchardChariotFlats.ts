import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Yard } from '../../yardPlan'

const avenue = frameAt([56.2, -3128.2], Math.atan2(24.7, -2.2))
const porch = frameAt([54, -3152.9], Math.atan2(10.9, -1.9))
const corner = frameAt([52.1, -3163.8], Math.atan2(7.3, -1))
const end = frameAt([51.1, -3171.1], Math.atan2(4.7, -9.5))
const court = frameAt([43.1, -3167.3], Math.atan2(-15.2, 1.9))
export const sign: Vec2 = [56.398, -3171.98]
export const turn: Vec2 = [54.586, -3173.672]
export const screen = [avenue(18.981, 0.017), avenue(18.981, 1.626), avenue(21.021, 1.626)]
// Leave the approaches to the stair doors open, including the diagonal
// walk across the grass below no. 21. The street rail turns with the bend.
export const rails: Vec2[][] = [
  [avenue(14.875, 4.926), avenue(24.792, 5.074), porch(9.842, 5.435)],
  [porch(13.179, 5.711), sign, turn, end(0.185, 2.583), end(10.411, 2.02), end(10.436, 0.042)],
]
const loops = [1.272, 2.119]
export const hoops = loops.map((x) => corner(x, 2.21))
export const garden: Yard = {
  paving: [
    {
      ring: [avenue(12.234, 0.023), avenue(14.312, 0.023), avenue(14.303, 7.041), avenue(12.254, 7.041)],
      finish: 'flags:#b1957d',
      y: -0.012,
    },
    {
      ring: [porch(8.293, 0.043), porch(10.232, 0.043), porch(12.908, 7.113), porch(10.828, 7.139)],
      finish: 'flags:#bd9f88',
      y: -0.012,
    },
    {
      ring: [corner(0.989, 1.712), corner(3.081, 1.664), corner(3.041, 3.562), corner(0.842, 3.463)],
      finish: 'asphalt:#847769',
      y: -0.016,
    },
    {
      ring: [court(0, 0), court(15.279, 0), court(15.338, 8.952), court(0.238, 8.659)],
      finish: 'herringbone:#ad8065',
      y: -0.017,
    },
    {
      ring: [avenue(9.422, -9.075), avenue(24.73, -9.018), avenue(24.727, -17.338), avenue(10.438, -17.339)],
      finish: 'herringbone:#ae7f63',
      y: -0.017,
    },
  ],
  shrubs: [
    [...porch(6.334, 4.821), 0.649, '#49572d'],
    [...porch(7.518, 4.974), 0.591, '#526331'],
    [...avenue(2.46, 2.829), 0.815, '#596435'],
    [...avenue(3.017, 2.942), 0.705, '#747840'],
  ],
  cars: [parked(court(10.386, 3.075), court(10.584, 1.109), 2, 0.944)],
}

const { walls, solids } = guards(garden)
for (const [i, line] of rails.entries()) walls.push(['rail-' + i, line, 0.079, 1.087])
walls.push(['bin-screen', screen, 0.215, 1.643])
for (const [i, x] of loops.entries())
  walls.push(['cycle-' + i, [corner(x, 1.838), corner(x, 2.582)], 0.053, 0.804])
const columns = [
  porch(1.336, 0.739),
  porch(3.412, 0.739),
  corner(1.266, 0.972),
  corner(4.331, 0.972),
  avenue(20.879, 0.738),
  avenue(23.051, 0.738),
]
for (const [i, p] of columns.entries()) solids.push(['column-' + i, post(p, 0.073), i < 2 ? 6.804 : 9.651])

export default {
  homes: ['w262269426', 'w262298761'],
  bounds: [31, -3183, 69, -3121],
  walls,
  solids,
  trees: [
    [64.75, -3125.31, 6.863, 2.843],
    [63.76, -3135.165, 7.141, 3.11],
    [62.174, -3149.904, 7.469, 3.573],
    [60.193, -3166.847, 8.134, 3.858],
    [47.444, -3179.667, 6.973, 3.292],
  ],
} satisfies PlacePlan
