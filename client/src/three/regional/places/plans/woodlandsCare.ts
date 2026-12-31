import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, parked, plot, type Yard } from '../../yardPlan'

// Looking in from Woodlands Court. The end of w45075544 is on the
// approach axis of the reception at the inner end of the U.
export const front: Vec2[] = [
  [1136.7, -2401],
  [1126.8, -2412.1],
]
export const at = (u: number, d: number) => offset(front, u, -d)
export const palms = [at(7.242, -0.673), at(11.049, -0.654)]
export const arrival = [at(0.063, 0.145), at(-0.05, -6.631), at(14.793, -6.631), at(14.827, 0.132)]
const yaw = Math.atan2(11.1, -9.9)
const garden = [
  at(-22.281, -16.704),
  at(-22.279, -23.561),
  at(-28.017, -23.501),
  at(-27.967, -16.697),
  at(-25.691, -16.705),
  at(-24.616, -10.919),
  at(-23.417, -6.975),
  at(-18.481, -6.969),
  at(-18.482, -8.524),
  at(-22.19, -8.573),
  at(-23.112, -11.041),
  at(-24.025, -16.705),
]
export const seats = [
  { point: at(-27.302, -18.561), yaw: yaw + 1.151 },
  { point: at(-23.533, -17.351), yaw: yaw - 0.331 },
]
export const yard = {
  paving: [
    { ring: garden, finish: 'flags:#c2b8a9', y: -0.023 },
    {
      ring: [
        at(3.783, -56.059),
        at(7.304, -56.059),
        at(7.662, -42.138),
        at(10.491, -39.316),
        at(15.941, -38.132),
        at(16.357, -29.241),
        at(10.577, -27.054),
        at(10.988, -10.327),
        at(10.799, -6.627),
        at(1.093, -6.627),
        at(0.615, -14.048),
        at(0.932, -17.686),
        at(2.476, -21.914),
        at(2.703, -42.896),
        at(3.812, -45.358),
      ],
      finish: 'aggregate:#968777',
      y: -0.025,
    },
  ],
  edges: [
    {
      kind: 'hedge',
      line: [at(12.997, -0.851), at(13.014, -5.657)],
      height: 0.824,
      depth: 1.421,
      tint: '#416132',
    },
    {
      kind: 'leaves',
      line: [at(12.049, -2.536), at(12.013, -6.139)],
      height: 0.724,
      depth: 1.71,
      sprays: 10.5,
      tint: '#668549',
    },
  ],
  shrubs: [
    [...at(-28.197, -18.072), 0.441, '#7d507c'],
    [...at(-28.145, -19.182), 0.565, '#704e68'],
    [...at(-28.316, -20.634), 0.472, '#7f557b'],
    [...at(-21.582, -23.157), 0.756, '#476637'],
    [...at(-21.711, -16.221), 0.887, '#355329'],
    [...at(-20.894, -15.737), 0.719, '#467241'],
    [...at(4.673, -0.744), 1.211, '#748143'],
    [...at(4.331, -0.598), 1.458, '#63762e'],
    [...at(5.934, -0.43), 0.652, '#653c36'],
    [...at(13.995, -1.749), 0.828, '#597348'],
    [...at(13.842, -4.746), 0.924, '#648735'],
    [...at(12.103, -5.977), 0.827, '#6a8735'],
    [...at(11.412, -3.128), 0.743, '#719442'],
    [...at(11.338, -3.681), 0.856, '#527532'],
    [...at(11.287, -4.272), 0.812, '#5b802b'],
    [...at(11.286, -5.071), 0.892, '#66813b'],
    [...at(11.417, -5.847), 0.79, '#5b782c'],
    [...at(13.583, -6.224), 0.782, '#536830'],
  ],
  cars: [
    parked(at(1.994, -9.342), at(2.012, -7.42), 3, 0.936),
    parked(at(2.49, -15.544), at(2.948, -17.67), 4, 0.95),
    parked(at(13.181, -34.618), at(10.92, -34.421), 6, 1.04),
  ],
} satisfies Yard
const boundary = guards(yard)
export default {
  bounds: [1125, -2445, 1177, -2387],
  walls: boundary.walls,
  solids: [
    ...boundary.solids,
    [
      'garden-bay',
      [at(-17.306, -3.522), at(-18.582, -3.522), at(-18.582, -11.967), at(-17.306, -11.967)],
      12.59,
    ],
    [
      'terrace-bay',
      [at(-17.323, -15.859), at(-19.658, -15.859), at(-19.658, -25.029), at(-17.323, -25.029)],
      11.936,
    ],
    [
      'garden-exit',
      [at(-19.657, -17.431), at(-22.455, -17.431), at(-22.455, -22.507), at(-19.657, -22.507)],
      4.62,
    ],
    ...seats.map(({ point, yaw }, i): NonNullable<PlacePlan['solids']>[number] => [
      'seat-' + i,
      plot(point, yaw, 1.491, 0.534),
      0.892,
    ]),
    ...bushes(yard),
    ['palm-left', plot(palms[0], yaw, 0.538, 0.538), 1.478],
    ['palm-right', plot(palms[1], yaw, 0.551, 0.551), 1.54],
  ],
} satisfies PlacePlan
