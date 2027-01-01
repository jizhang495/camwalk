import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, plot, post, type Yard } from '../../yardPlan'

// The two blocks share a ridge but their eaves turn slightly. Beyond
// the green, nos. 63–69 stand seven metres forward in a separate row.
export const firstYaw = Math.atan2(18, -14.3)
const nextYaw = Math.atan2(18.1, -14.7)
const rowYaw = Math.atan2(3.9, -3.1)
const first = frameAt([269.2, -3242.6], firstYaw)
const next = frameAt([254.9, -3260.6], nextYaw)
const row = frameAt([244.9, -3284.2], rowYaw)
export const pickets = [
  [first(0.092, 2.784), first(10.046, 2.784)],
  [first(12.869, 2.784), next(10.313, 2.611)],
  [next(12.959, 2.611), next(21.849, 2.577)],
]
const fronts = [
  [0.144, 8.014],
  [10.372, 13.079],
  [15.312, 19.868],
]
export const rails = fronts.map(([a, b]) => [row(a, 2.029), row(b, 2.029)])
export const lamps = [next(5.054, 2.728), row(10.982, 2.119)]
function path(at: Frame, x: number, w: number, d: number) {
  return { ring: [at(x - w, 0), at(x + w, 0), at(x + w, d), at(x - w, d)], finish: 'flags:#bca689', y: -0.015 }
}

export const garden: Yard = {
  paving: [
    {
      ring: [row(19.806, 0.854), row(21.889, 0.854), row(21.907, -4.278), row(19.856, -4.278)],
      finish: 'flags:#b4a68d',
      y: -0.017,
    },
    path(first, 11.495, 1.34, 4.35),
    path(next, 11.659, 1.34, 4.175),
    ...[9.067, 14.267].map((x) => path(row, x, 0.661, 3.345)),
    {
      ring: [row(-1.684, 0.698), row(0.564, 0.517), row(0.716, -4.189), row(-1.663, -4.147)],
      finish: 'flags:#afa085',
      y: -0.017,
    },
  ],
  edges: [
    ...[first, next].flatMap((at) =>
      [
        [0.479, 4.177],
        [4.421, 9.862],
        [13.088, 16.791],
        [16.925, 19.302],
        [19.555, 22.542],
      ].map(([a, b], i) => ({
        kind: 'leaves' as const,
        line: [at(a, 2.103), at(b, 2.097)],
        depth: 0.602,
        height: [1.39, 1.204, 1.211, 1.323, 1.117][i],
        tint: ['#735839', '#627335', '#6b5333', '#62763b', '#705036'][i],
      }))
    ),
    ...fronts.map(([a, b], i) => ({
      kind: 'hedge' as const,
      line: [row(a + 0.123, 1.423), row(b - 0.175, 1.416)],
      depth: 0.653,
      height: i === 1 ? 1.264 : 0.93,
      tint: i % 2 ? '#718036' : '#576c38',
    })),
  ],
  shrubs: [
    [...next(15.278, 6.829), 0.652, '#8a7038'],
    [...next(16.237, 6.595), 0.671, '#7e6d42'],
    [...next(12.978, 6.973), 0.798, '#7b6542'],
  ],
}

const { walls, solids } = guards(garden)
for (const [i, run] of pickets.entries()) walls.push(['fence-' + i, run, 0.087, 0.968])
for (const [i, run] of rails.entries()) walls.push(['rails-' + i, run, 0.078, 1.089])
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.152), 6.094])
for (const [at, yaw, x, w] of [
  [first, firstYaw, 11.495, 22.992],
  [next, nextYaw, 11.659, 23.319],
] as const) {
  solids.push(['stair-' + x, plot(at(x, 0.238), yaw, 3.461, 0.491), 8.233])
  for (const u of [1.918, w - 1.918]) {
    solids.push(['bay-' + x + '-' + u, plot(at(u, 0.288), yaw, 3.574, 0.613), 9.111])
    for (const s of [-1, 1])
      solids.push(['post-' + x + '-' + u + '-' + s, post(at(u + s * 1.436, 1.528), 0.078), 5.762])
  }
}
export default {
  homes: ['w262521916', 'w262521917', 'w262521915', 'w262521914', 'w232635647', 'w1024286497'],
  bounds: [227, -3303, 272, -3243],
  trees: [
    [...row(3.434, 7.182), 6.278, 3.427],
    [...row(9.03, 7.552), 6.083, 4.178],
    [...row(16.137, 7.224), 5.423, 3.911],
  ],
  walls,
  solids,
} satisfies PlacePlan
