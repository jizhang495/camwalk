import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// The bend is faceted at every party wall. The footway runs between
// the short return rails and the line of young trees on the kerb.
const front: Vec2[] = [
  [40.5, -3178.1],
  [36.5, -3180.6],
  [32.3, -3183.3],
  [28.6, -3185.8],
  [25, -3188.9],
  [21.9, -3192.7],
  [19.2, -3196.2],
  [16.4, -3201.2],
]
export const openings: Record<string, number> = {
  w262269425: 1.301,
  w262269424: 1.336,
  w262269423: 1.194,
  w262269422: 1.148,
  w262269421: 3.263,
  w262269420: 3.207,
  w262269419: 3.824,
}
const plots = front.slice(0, -1).map(([x, z], i) => {
  const u = front[i + 1][0] - x,
    v = front[i + 1][1] - z
  return {
    place: frameAt([x, z], Math.atan2(-v, u)),
    width: Math.hypot(u, v),
    door: Object.values(openings)[i],
  }
})
export const rails = plots.map(({ place, width, door }) =>
  door < width / 2
    ? [place(door + 0.774, 0.081), place(door + 0.774, 1.43), place(width - 0.059, 1.43)]
    : [place(0.068, 1.436), place(door - 0.793, 1.436), place(door - 0.793, 0.079)]
)

function outer(i: number): Vec2 {
  if (!i) return plots[0].place(0, 5.23)
  const { width, place } = plots[i - 1],
    p = place(width, 5.23)
  if (i === plots.length) return p
  const q = plots[i].place(0, 5.23)
  return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
}
const [, second, , fourth, fifth, sixth, last] = plots
const flank = frameAt([16.4, -3201.2], Math.atan2(5.6, -3.2))
const end = frameAt([13.2, -3206.8], Math.atan2(4, -10.8))
export const lamp = flank(0.179, 4.588)
rails.push(
  [flank(0.061, 1.574), flank(0.579, 1.574)],
  [flank(2.582, 1.574), flank(6.814, 1.574), end(0.176, 1.974), end(11.367, 2.009), end(11.674, 0.012)]
)
export const garden: Yard = {
  paving: [
    ...plots.flatMap(({ place, width, door }, i) => {
      const path = door < width / 2 ? 0 : door - 0.817
      return [
        { ring: [front[i], front[i + 1], outer(i + 1), outer(i)], finish: 'asphalt:#766d62', y: -0.018 },
        {
          ring: [
            place(path, 0),
            place(door + 0.851, 0),
            place(Math.min(width, door + 0.844), 1.547),
            place(path, 1.543),
          ],
          finish: 'flags:#cbb591',
          y: -0.014,
        },
      ]
    }),
    {
      ring: [flank(0.584, 0), flank(2.554, 0), flank(2.506, 3.359), flank(0.669, 3.329)],
      finish: 'flags:#b59679',
      y: -0.012,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [fourth.place(2.273, 1.097), fourth.place(4.23, 1.095)],
      height: 0.69,
      depth: 0.558,
      tint: '#4f6133',
    },
    {
      kind: 'leaves',
      line: [fifth.place(0.087, 1.296), fifth.place(1.966, 1.317)],
      height: 0.897,
      depth: 0.764,
      tint: '#5a622f',
    },
    {
      kind: 'leaves',
      line: [sixth.place(0.313, 0.862), sixth.place(1.641, 0.874)],
      height: 0.623,
      depth: 0.472,
      tint: '#657538',
    },
  ],
  shrubs: [
    [...second.place(3.838, 1.019), 0.436, '#797945'],
    [...fourth.place(2.477, 1.42), 0.46, '#79772b'],
    [...fifth.place(1.23, 1.535), 0.805, '#67662e'],
    [...fifth.place(2.044, 1.321), 0.547, '#7d8039'],
    [...last.place(1.402, 0.749), 0.574, '#627133'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, run] of rails.entries()) walls.push(['rail-' + i, run, 0.068, 1.036])
solids.push(['lamp', post(lamp, 0.153), 8.079])
for (const [i, p] of [flank(2.794, 0.974), flank(6.29, 0.974)].entries())
  solids.push(['leg-' + i, post(p, 0.083), 8.786])
export default {
  homes: [...Object.keys(openings), 'w262226517'],
  bounds: [-4, -3215, 47, -3169],
  walls,
  solids,
  // Shift the mapped trunks towards the kerb and clear of the footway.
  trees: [
    [18.104, -3207.831, 6.587, 2.598],
    [38.282, -3184.68, 6.561, 2.779],
    [29.38, -3191.5, 7.982, 3.014],
    [...last.place(1.619, 4.678), 8.391, 3.331],
  ],
} satisfies PlacePlan
