import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// The west pavement of Chariot Way runs outside the rail at no. 2.
// The gap before no. 4 opens onto a private parking court, while
// w191122644 between nos. 4 and 6 is the mapped service road.
export const angle = Math.atan2(8.1, 3.6)
const f = frameAt([-32.7, -3216], angle)
export const lamp = f(10.316, -4.127)
export const blade = f(7.891, 1.731)
export const rails = [
  [f(-0.139, -2.022), f(-0.138, 1.641), f(3.548, 1.678)],
  [f(5.218, 1.711), f(10.139, 1.772), f(10.155, -2.843)],
  [f(-12.893, -0.053), f(-12.872, 1.219), f(-10.199, 1.243)],
  [f(-8.428, 1.277), f(-5.151, 1.322), f(-5.136, 0.014)],
  [f(-3.994, -1.88), f(-4.929, -1.88), f(-4.926, -0.173)],
]
export const garden: Yard = {
  paving: [
    {
      ring: [f(-13.637, -0.079), f(0, 0), f(8.862, -0.012), f(10.88, 0), f(10.88, 3.757), f(-13.664, 3.19)],
      finish: 'herringbone:#bd8b6a',
      y: -0.019,
    },
    {
      ring: [f(-5.163, 0.07), f(0.007, 0.044), f(0.022, -9.92), f(-5.241, -9.988)],
      finish: 'herringbone:#927b66',
      y: -0.012,
    },
    {
      ring: [f(8.926, -0.003), f(10.171, -0.091), f(10.119, -12.891), f(8.884, -12.873)],
      finish: 'pavement:#aea186',
      y: -0.016,
    },
    ...[-9.376, 4.426].map((x) => ({
      ring: [f(x - 0.702, -0.133), f(x + 0.683, -0.111), f(x + 0.684, 1.839), f(x - 0.683, 1.814)],
      finish: 'flags:#b9a68b',
      y: -0.01,
    })),
  ],
  edges: [
    {
      kind: 'privet',
      line: [f(10.102, -3.261), f(10.142, -7.755), f(10.365, -12.351)],
      height: 1.269,
      depth: 0.722,
      tint: '#57752d',
    },
    {
      kind: 'board',
      line: [f(8.883, -7.442), f(9.804, -7.468), f(9.824, -12.843)],
      height: 1.71,
      tint: '#805c49',
    },
    {
      kind: 'board',
      line: [f(9.824, -12.843), f(0.153, -12.733), f(0.121, -7.635)],
      height: 1.794,
      tint: '#775a47',
    },
    {
      kind: 'board',
      line: [f(-13.128, -6.798), f(-13.302, -19.892), f(-5.918, -19.946), f(-5.13, -6.871)],
      height: 1.785,
      tint: '#7e6651',
    },
    {
      kind: 'hedge',
      line: [f(-12.39, 0.514), f(-10.836, 0.519)],
      height: 0.873,
      depth: 0.707,
      tint: '#4f6429',
    },
    { kind: 'leaves', line: [f(0.573, 0.974), f(2.426, 0.953)], height: 0.819, depth: 0.611, tint: '#617332' },
    { kind: 'leaves', line: [f(6.311, 0.831), f(7.883, 0.902)], height: 0.721, depth: 0.614, tint: '#745743' },
  ],
  shrubs: [
    [...f(3.144, 0.641), 0.767, '#476731'],
    [...f(5.857, 0.384), 0.572, '#aa8652'],
    [...f(-11.91, 0.56), 0.907, '#607b35'],
  ],
  bins: [[...f(-5.142, 1.704), angle, '#345543']],
}
const { walls, solids } = guards(garden)
for (const [i, line] of rails.entries()) walls.push(['rail-' + i, line, 0.063, 1.068])
solids.push(['lamp', post(lamp, 0.153), 6.978])

export default {
  homes: ['w262226505', 'w262226506', 'w262226510', 'w262296067'],
  bounds: [-57, -3232, -24, -3201],
  walls,
  solids,
  trees: [[...f(8.086, -10.27), 5.741, 3.141]],
} satisfies PlacePlan
