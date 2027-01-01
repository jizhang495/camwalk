import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, post, thicketEnds, type Yard } from '../../yardPlan'

// Measured from the left end of the south wall towards the car park.
// The two views from the Scout Group put the posts 1.02 m out and the
// timber rails about 2.7 m out, behind a narrow strip of open soil.
export const yaw = Math.atan2(2, 20.9)
const s = Math.sin(yaw),
  c = Math.cos(yaw)
export const at = (u: number, v: number): Vec2 => [2874.3 + u * c + v * s, -618 - u * s + v * c]
export const veranda = [0.43, 4.95, 9.42, 13.83, 16.49, 19.89, 21.23]
export const rails: [number, number, number][] = [
  [-0.61, 1.79, 2],
  [4.05, 6.39, 2],
  [8.54, 13.59, 3],
  [16.24, 21.27, 3],
]
const wood = '#a77856'

export const yard: Yard = {
  paving: [
    {
      ring: [at(-0.73, -0.01), at(23.34, -0.02), at(23.32, 2.38), at(-0.73, 2.41)],
      finish: 'flags:#e4c99f',
      y: -0.011,
    },
    {
      ring: [at(21.04, -10.94), at(34.44, -10.95), at(34.67, 4.46), at(20.97, 4.44)],
      finish: 'asphalt:#8f8681',
      y: -0.024,
    },
    {
      ring: [at(-0.56, 2.41), at(1.68, 2.41), at(1.69, 3.1), at(-0.61, 3.09)],
      finish: 'aggregate:#68503b',
      y: -0.013,
    },
    {
      ring: [at(4.04, 2.41), at(6.37, 2.41), at(6.43, 3.08), at(4.06, 3.09)],
      finish: 'aggregate:#73523a',
      y: -0.013,
    },
    {
      ring: [at(8.52, 2.39), at(13.65, 2.39), at(13.6, 3.06), at(8.6, 3.09)],
      finish: 'aggregate:#62422e',
      y: -0.013,
    },
    {
      ring: [at(16.16, 2.39), at(21.36, 2.39), at(21.36, 3.09), at(16.18, 3.12)],
      finish: 'aggregate:#664b38',
      y: -0.013,
    },
  ],
  // Tall timber return southeast of the hall. The rest of the
  // enclosure is estimated. Keep the road and entrance drive clear.
  edges: [
    {
      kind: 'palings',
      line: [at(-1.54, -0.66), at(-1.46, 14.29), at(22.05, 14.74), at(22.37, 4.74)],
      height: 1.93,
      tint: wood,
    },
    { kind: 'leaves', line: [at(1.33, 13.52), at(7.16, 13.66)], height: 2.72, depth: 1.23, tint: '#6f813f' },
    { kind: 'board', line: [at(22.37, 4.74), at(31.18, 4.79)], height: 1.88, tint: wood },
    { kind: 'board', line: [at(31.28, -10.21), at(31.34, -1.02)], height: 1.88, tint: wood },
  ],
  shrubs: [
    [...at(1.18, 2.96), 0.42, '#6e763b'],
    [...at(4.48, 2.94), 0.51, '#60692a'],
    [...at(6.27, 2.95), 0.47, '#464f24'],
    [...at(9.79, 2.95), 0.53, '#5f6d32'],
    [...at(12.31, 2.97), 0.38, '#738338'],
    [...at(13.41, 2.96), 0.57, '#535c25'],
    [...at(16.97, 2.82), 0.45, '#73823a'],
    [...at(18.06, 2.95), 0.48, '#63722e'],
    [...at(19.36, 2.89), 0.57, '#606f39'],
    [...at(20.35, 2.98), 0.46, '#747644'],
  ],
  cars: [parked(at(26.46, -0.19), at(21.1, -0.12), 4, 0.98)],
}
const fixed = guards(yard)
export default {
  bounds: [2869, -633, 2911, -601],
  trees: [
    [...at(16.87, 6.33), 9.76, 7.2],
    [...at(8.16, 11.98), 8.66, 6.62],
    [...at(13.38, 13.53), 10.3, 6.44],
    [...at(20.62, 13.45), 9.15, 5.39],
  ],
  walls: [
    ...fixed.walls,
    ...rails.map(([a, b], i): [string, Vec2[], number, number] => [
      'timber-' + i,
      [at(a, 2.73), at(b, 2.73)],
      0.109,
      0.59,
    ]),
  ],
  solids: [
    ...fixed.solids,
    ...thicketEnds(yard),
    ...veranda.map((u, i): [string, ReturnType<typeof post>, number] => ['post-' + i, post(at(u, 1.02)), 3.72]),
  ],
} satisfies PlacePlan
