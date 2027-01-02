import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Follow the first pair. The second stands about five metres behind
// this building line. The drives turn towards the cycle track, with
// clear openings at the road and between each pair of houses.
const frame = frameAt([1138.37, -1905.87], Math.atan2(4.1, 5.3))
export const garden = (u: number, v: number) => frame(u, -v)
const f = garden

export const boards = [
  { line: [f(-3.482, 1.914), f(-3.68, -11.81)], high: 1.62, tint: '#725948' },
  { line: [f(0.352, -11.711), f(10.88, -8.21)], high: 1.191, tint: '#663c36', upright: true },
  { line: [f(4.78, 0.058), f(5.17, -3.74), f(7.692, -9.255)], high: 1.115, tint: '#746557' },
  { line: [f(18.14, -6.065), f(13.71, 3.968), f(13.494, 10.698)], high: 1.687, tint: '#795944' },
  { line: [f(22.63, 5.075), f(22.96, 0.24), f(24.682, -3.581)], high: 1.059, tint: '#554b39' },
  {
    line: [f(28.286, -3.471), f(32.687, -2.064), f(30.363, 6.689)],
    high: 1.27,
    tint: '#373736',
    upright: true,
  },
]
export const lattice = [f(13.707, -6.919), f(18.183, -6.123)]
export const privet = [f(17.661, -5.431), f(21.706, -4.003), f(24.29, -3.335)]
export const privetHeight = 2.501
export const privetDepth = 1.651
const walls: NonNullable<PlacePlan['walls']> = [
  ['lattice', lattice, 0.104, 1.926],
  ['privet', privet, privetDepth, privetHeight],
]
for (const [i, { line, high }] of boards.entries()) walls.push(['boards-' + i, line, 0.099, high])

export default {
  bounds: [1133, -1933, 1168, -1891],
  walls,
} satisfies PlacePlan
