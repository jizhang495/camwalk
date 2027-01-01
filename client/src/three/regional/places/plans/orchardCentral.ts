import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// Two groups of three with narrow iron railings. Both have a rendered
// bay against the centre house, red in the first group and cream in the next.
const firstYaw = Math.atan2(-4.3, -5.3)
const nextYaw = Math.atan2(-4.2, -5.4)
const first = frameAt([212.1, -3287], firstYaw)
const next = frameAt([175.7, -3257.7], nextYaw)
const low = frameAt([159.5, -3245], Math.atan2(-7.3, -9.4))
const endYaw = Math.atan2(-4.3, -5.4)
const end = frameAt([144.5, -3232.2], endYaw)
export const lamp = low(9.467, 3.021)
export const rails = [
  ...[
    [0.145, 1.085],
    [2.558, 7.721],
    [9.121, 18.014],
    [19.537, 20.417],
  ].map(([a, b]) => [first(a, 1.271), first(b, 1.265)]),
  ...[
    [0.131, 0.896],
    [2.271, 8.195],
    [9.559, 18.451],
    [19.943, 20.421],
  ].map(([a, b]) => [next(a, 1.242), next(b, 1.257)]),
  [low(-0.072, 1.209), low(5.765, 1.231)],
  [low(7.174, 1.233), low(12.242, 1.237), low(18.769, 1.254), end(6.947, 1.311)],
]
export const wall = [low(13.162, 0.036), low(19.651, 0.053)]
export const garden: Yard = {
  paving: [
    {
      ring: [first(-3.495, 0.199), first(-0.011, 0.151), first(-0.003, -9.578), first(-3.49, -9.711)],
      finish: 'herringbone:#bba27f',
      y: -0.018,
    },
    {
      ring: [first(-0.441, 1.143), first(20.568, 1.067), first(20.619, 3.738), first(-0.451, 3.492)],
      finish: 'asphalt:#975852',
      y: -0.016,
    },
    {
      ring: [next(-0.043, 1.182), low(26.893, 1.069), low(26.746, 3.452), next(-0.051, 3.649)],
      finish: 'asphalt:#92534d',
      y: -0.016,
    },
    {
      ring: [low(10.773, 0.06), low(19.776, 0.04), low(19.283, -23.62), low(11.67, -23.451)],
      finish: 'herringbone:#b49b7c',
      y: -0.018,
    },
    ...[first, next].flatMap((at, i) =>
      [1.798 - i * 0.211, 8.419 + i * 0.438, 18.794 + i * 0.441].map((x) => ({
        ring: [at(x - 0.571, -0.048), at(x + 0.574, -0.048), at(x + 0.614, 1.526), at(x - 0.597, 1.526)],
        finish: 'flags:#c8b596',
        y: -0.012,
      }))
    ),
    {
      ring: [low(5.964, 0.036), low(7.036, -0.048), low(7.131, 1.408), low(5.884, 1.396)],
      finish: 'flags:#bca187',
      y: -0.012,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [first(3.463, 0.743), first(6.53, 0.752)],
      height: 0.584,
      depth: 0.652,
      tint: '#40532b',
    },
    {
      kind: 'leaves',
      line: [first(13.407, 0.809), first(17.672, 0.786)],
      height: 0.624,
      depth: 0.468,
      tint: '#5f7531',
    },
    {
      kind: 'leaves',
      line: [next(2.648, 0.798), next(7.573, 0.762)],
      height: 0.671,
      depth: 0.501,
      tint: '#587836',
    },
    {
      kind: 'leaves',
      line: [next(14.69, 0.809), next(17.638, 0.801)],
      height: 0.672,
      depth: 0.469,
      tint: '#734c39',
    },
    {
      kind: 'leaves',
      line: [low(7.879, 0.759), low(10.944, 0.723)],
      height: 0.671,
      depth: 0.561,
      tint: '#4b5529',
    },
    {
      kind: 'leaves',
      line: [end(0.364, 0.878), end(1.764, 0.975)],
      height: 0.624,
      depth: 0.582,
      tint: '#7d6646',
    },
  ],
  shrubs: [
    [...first(0.53, 0.662), 0.821, '#516633'],
    [...first(9.795, 0.776), 0.863, '#6d8235'],
    [...first(10.336, 0.519), 0.993, '#456032'],
    [...next(14.152, 0.676), 0.481, '#77863c'],
    [...low(3.517, 0.726), 0.448, '#775237'],
    [...low(3.965, 0.737), 0.466, '#5a662e'],
    [...low(18.07, 0.793), 0.775, '#594e2d'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, run] of rails.entries()) walls.push(['rail-' + i, run, 0.121, 1.133])
walls.push(['return', wall, 0.219, 1.903])
solids.push(['red-bay', plot(first(11.587, 0.273), firstYaw, 2.767, 0.574), 6.016])
solids.push(['cream-bay', plot(next(12.017, 0.237), nextYaw, 2.765, 0.536), 6.016])
solids.push(['corner-bay', plot(end(3.451, 0.223), endYaw, 2.394, 0.478), 2.86])
solids.push(['lamp', post(lamp, 0.133), 6.361])
export default {
  homes: [
    'w262596806',
    'w869928372',
    'w869928371',
    'w869928373',
    'w869928374',
    'w262520961',
    'w262520960',
    'w262520959',
    'w262520957',
    'w262520958',
    'w262520964',
  ],
  bounds: [136, -3291, 222, -3214],
  walls,
  solids,
  trees: [
    [...first(6.807, 2.562), 5.179, 2.413],
    [...first(14.662, 2.644), 5.522, 2.832],
  ],
} satisfies PlacePlan
