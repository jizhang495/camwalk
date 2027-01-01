import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Yard } from '../../yardPlan'

// Each of these short fronts has its own bearing. Keep the fringe of
// shrubs and the staggered parking bays on the same arc as the houses.
const fronts: Vec2[] = [
  [114.8, -3214.1],
  [112.6, -3208.1],
  [110.5, -3203.2],
  [108.6, -3199.3],
  [106, -3195.3],
  [103.5, -3191.8],
  [100.5, -3188.6],
  [97.4, -3185.4],
  [92.7, -3182.2],
]
export const doorX: Record<string, number> = {
  w262269418: 2.657,
  w262269417: 1.391,
  w262269416: 1.137,
  w262269415: 1.176,
  w262269414: 2.944,
  w262269413: 2.917,
  w262269411: 3.093,
  w262269410: 3.939,
}
const corner = frameAt([117.1, -3223.7], Math.atan2(-9.6, -2.3))
const frontsAt = fronts
  .slice(0, -1)
  .map((p, i) => frameAt(p, Math.atan2(p[1] - fronts[i + 1][1], fronts[i + 1][0] - p[0])))
const [first, second, , fourth, fifth] = frontsAt
export const plates = [
  [corner(5.957, 1.538), corner(7.991, 1.538)],
  ...frontsAt.map((at, i) => {
    const w = Math.hypot(fronts[i + 1][0] - fronts[i][0], fronts[i + 1][1] - fronts[i][1])
    return i < 4
      ? [at(Object.values(doorX)[i] + 0.824, 1.289), at(w - 0.102, 1.301)]
      : [at(0.118, 1.309), at(Object.values(doorX)[i] - 0.81, 1.302)]
  }),
]
const joints = [
  0,
  ...frontsAt.map((_, i) => Math.hypot(fronts[i + 1][0] - fronts[i][0], fronts[i + 1][1] - fronts[i][1])),
]
// Bisect the angle at the joins so the paving has no seams or overlaps.
function band(i: number, d: number): Vec2 {
  if (i === 0) return first(0, d)
  const prev = frontsAt[i - 1](joints[i], d)
  if (i === frontsAt.length) return prev
  const next = frontsAt[i](0, d)
  return [(prev[0] + next[0]) / 2, (prev[1] + next[1]) / 2]
}

export const garden: Yard = {
  paving: [
    {
      ring: [corner(-0.17, 0), corner(9.899, -0.009), first(0, 9.968), corner(-0.084, 10.653)],
      finish: 'herringbone:#c2ae8b',
      y: -0.018,
    },
    {
      ring: [corner(-0.063, 0.067), corner(9.862, 0.081), first(0, 2.741), corner(-0.158, 2.761)],
      finish: 'flags:#bda685',
      y: -0.014,
    },
    {
      ring: [corner(1.094, 2.735), corner(7.801, 2.689), corner(6.198, 5.634), corner(2.876, 5.734)],
      finish: 'aggregate:#756c73',
      y: -0.015,
    },
    ...frontsAt.flatMap((at, i) => {
      const w = joints[i + 1]
      return [
        {
          ring: [band(i, 0), band(i + 1, 0), band(i + 1, 9.758), band(i, 9.758)],
          finish: 'herringbone:#c5b18e',
          y: -0.018,
        },
        {
          ring: [band(i, 0), band(i + 1, 0), band(i + 1, 2.739), band(i, 2.739)],
          finish: 'flags:#b7a684',
          y: -0.014,
        },
        {
          ring: [band(i, 2.724), band(i + 1, 2.724), at(w - 0.442, 3.854), at(0.41, 3.912)],
          finish: 'aggregate:#796d63',
          y: -0.015,
        },
      ]
    }),
  ],
  edges: [
    {
      kind: 'leaves',
      line: [corner(0.71, 3.076), corner(7.367, 3.019)],
      height: 0.626,
      depth: 0.689,
      tint: '#83724c',
    },
    {
      kind: 'leaves',
      line: [first(3.328, 3.119), first(6.101, 3.128), second(5.041, 3.108)],
      height: 0.608,
      depth: 0.583,
      tint: '#6a7346',
    },
    {
      kind: 'leaves',
      line: [fourth(0.372, 3.153), fourth(4.386, 3.137), fifth(3.339, 3.042)],
      height: 0.596,
      depth: 0.63,
      tint: '#60703a',
    },
  ],
  shrubs: [
    ...[1.872, 2.743, 3.538, 4.971, 6.709, 7.263].map((x, i): [number, number, number, string] => [
      ...corner(x, 3.157 + 0.248 * (i % 3)),
      0.499 + 0.064 * (i % 4),
      i % 2 ? '#887650' : '#676944',
    ]),
    ...frontsAt
      .slice(1)
      .flatMap((at, i) =>
        [0.793, 1.481, 2.196, 3.042, 3.787].map((x, j): [number, number, number, string] => [
          ...at(x, 3.234 + 0.137 * Math.cos(i + j)),
          0.413 + 0.061 * ((i + j) % 3),
          ['#72723e', '#688036', '#866444', '#7e874c'][(i + j) % 4],
        ])
      ),
  ],
  cars: [
    parked(first(4.303, 5.796), first(4.532, 9.374), 4, 0.938),
    parked(second(4.041, 5.794), second(4.177, 8.93), 1, 0.979),
  ],
}
const { walls, solids } = guards(garden)
for (const [i, run] of plates.entries()) walls.push(['rail-' + i, run, 0.072, 1.041])
solids.push(['central-bay', plot(corner(5.936, 0.143), Math.atan2(-9.6, -2.3), 3.367, 0.421), 11.827])
for (const s of [-1, 1]) solids.push(['post-' + s, post(corner(5.936 + s * 1.393, 1.416), 0.088), 9.768])
export default {
  homes: [
    'w262269409',
    'w262269418',
    'w262269417',
    'w262269416',
    'w262269415',
    'w262269414',
    'w262269413',
    'w262269411',
    'w262269410',
  ],
  bounds: [86, -3227, 118, -3181],
  trees: [
    [...corner(3.211, 4.701), 6.224, 3.411],
    [...fifth(0.991, 4.661), 5.597, 2.939],
  ],
  walls,
  solids,
} satisfies PlacePlan
