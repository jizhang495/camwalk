import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, post, type Yard } from '../../yardPlan'

// The paving turns outside the low balcony. The continuous footways are
// beyond both planting strips, along the green and the guided bus route.
export const yaw = Math.atan2(-5.9, 4.4)
const at = frameAt([274.7, -3246.5], yaw)
const face = frameAt([279.1, -3240.6], Math.atan2(-9.4, 7.4))
const end = frameAt([286.5, -3231.2], Math.atan2(10.2, 13.4))
export const lamp = at(-4.417, -1.883)
export const supports = [at(-1.127, 1.143), face(13.089, 1.143), end(2.99, 1.143)]
export const garden: Yard = {
  paving: [
    {
      ring: [at(0.295, 3.139), at(16.87, 3.139), at(16.901, 8.904), at(0.25, 9.903)],
      finish: 'asphalt:#907e6a',
      y: -0.017,
    },
    {
      ring: [at(11.327, 1.666), at(23.841, 1.579), at(23.812, 7.801), at(12.847, 8.441)],
      finish: 'herringbone:#976c56',
      y: -0.016,
    },
    {
      ring: [at(7.994, -0.204), at(10.141, -0.246), at(10.55, 4.311), at(8.722, 4.231)],
      finish: 'flags:#b9a990',
      y: -0.016,
    },
    {
      ring: [at(1.682, 10.209), at(17.319, 9.549), at(17.373, 12.774), at(1.881, 13.395)],
      finish: 'asphalt:#857963',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [at(15.11, 2.391), at(21.825, 2.376), end(3.824, 2.553)],
      depth: 0.809,
      height: 1.321,
      tint: '#637630',
    },
    {
      kind: 'leaves',
      line: [end(4.167, 2.563), end(15.835, 2.541), end(18.848, 2.461)],
      depth: 0.761,
      height: 1.263,
      tint: '#687738',
    },
    {
      kind: 'leaves',
      line: [at(-3.761, 2.369), at(-3.713, -17.916)],
      depth: 0.833,
      height: 1.302,
      tint: '#6c5340',
    },
    {
      kind: 'leaves',
      line: [at(-0.869, -17.979), at(19.637, -18.135)],
      depth: 0.647,
      height: 1.21,
      tint: '#667535',
    },
    {
      kind: 'leaves',
      line: [at(0.592, 2.309), at(4.107, 2.356)],
      depth: 0.689,
      height: 0.947,
      tint: '#586b2e',
    },
  ],
  shrubs: [
    ...[0.832, 1.875, 2.689, 3.504, 4.263, 5.058, 5.665, 6.424, 7.518, 11.204, 12.427, 13.613].map(
      (x, i): [number, number, number, string] => [
        ...at(x, 1.938 + 0.308 * Math.cos(i * 2.7)),
        0.667 + (i % 3) * 0.082,
        i % 2 ? '#708136' : '#5e702e',
      ]
    ),
    [...end(1.393, 3.72), 0.918, '#627f35'],
    [...end(5.149, 3.411), 0.802, '#5b7839'],
    [...end(9.693, 3.531), 0.926, '#6b7f3e'],
  ],
  cars: [
    parked(at(5.388, 5.621), at(5.349, 1.982), 1, 0.964),
    parked(at(7.935, 5.675), at(7.91, 2.122), 3, 0.968),
  ],
}
const { walls, solids } = guards(garden)
solids.push(['lamp', post(lamp, 0.142), 5.972])
for (const [i, p] of supports.entries()) solids.push(['balcony-post-' + i, post(p, 0.087), 2.875])

export default {
  homes: ['w262427084'],
  bounds: [264, -3262, 305, -3222],
  trees: [
    [...at(0.846, 3.381), 4.234, 2.726],
    [...at(-4.271, -12.457), 5.142, 3.633],
    [...end(9.175, 8.71), 5.912, 4.014],
  ],
  walls,
  solids,
} satisfies PlacePlan
