import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, post, type Quad, type Yard } from '../../yardPlan'

// Anchor the two projecting glazed stairs on the opposite sides of the
// bend. Both use the same points for the frames and the walk guards.
export const yaw = Math.atan2(7.3, -1.6)
export const east = frameAt([-295.2, -3216.4], yaw)
export const west = frameAt([-306.7, -3217.9], Math.atan2(-7.7, 2))
export const arc = [-1, -0.6, -0.2, 0.2, 0.6, 1].map((t) => west(4.003 + 1.922 * t, 1.921 - 0.965 * t * t))
const approach = 'herringbone:#b29886'
const flags = 'flags:#b2a387'
export const store = east(14.59, 7.423)
export const garden: Yard = {
  paving: [
    {
      ring: [
        east(-20.543, 12.712),
        east(-10.991, 7.716),
        east(-4.411, 5.574),
        east(0.83, 5.46),
        east(1.307, 13.69),
        east(-9.019, 20.106),
        east(-16.845, 17.761),
      ],
      finish: approach,
      y: -0.017,
    },
    {
      ring: [
        east(0.91, 12.677),
        east(3.861, 12.376),
        east(5.216, 5.712),
        east(13.229, 6.44),
        east(15.733, 8.293),
        east(11.627, 17.514),
        east(1.505, 18.107),
        east(-3.571, 18.137),
      ],
      finish: approach,
      y: -0.015,
    },
    {
      ring: [east(-12.983, 3.948), east(-11.736, 3.268), east(-8.281, 10.838), east(-9.553, 11.253)],
      finish: flags,
      y: -0.004,
    },
    {
      ring: [
        east(-0.119, 0.741),
        east(1.476, 0.761),
        east(4.81, 7.153),
        east(4.105, 12.653),
        east(2.493, 12.534),
        east(3.137, 7.284),
      ],
      finish: flags,
      y: -0.004,
    },
    {
      ring: [east(10.956, 0.368), east(12.452, 0.618), east(11.341, 8.051), east(9.966, 7.743)],
      finish: flags,
      y: -0.004,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [east(-17.519, 10.941), east(-11.616, 7.931)],
      depth: 0.869,
      height: 0.773,
      tint: '#475834',
    },
    {
      kind: 'privet',
      line: [east(-9.488, 6.93), east(-5.328, 5.439), east(0.879, 4.934)],
      depth: 0.871,
      height: 0.724,
      tint: '#54632d',
    },
    {
      kind: 'privet',
      line: [east(4.928, 4.916), east(9.741, 5.224)],
      depth: 0.803,
      height: 0.814,
      tint: '#657134',
    },
    {
      kind: 'privet',
      line: [east(11.965, 5.413), east(14.457, 5.479)],
      depth: 0.803,
      height: 0.752,
      tint: '#687039',
    },
    {
      kind: 'leaves',
      line: [east(1.251, 6.676), east(1.784, 9.485)],
      depth: 1.022,
      height: 0.504,
      tint: '#77884b',
    },
  ],
  shrubs: [
    [...east(2.065, 11.84), 0.548, '#778044'],
    [...east(2.961, 9.836), 0.528, '#95a24e'],
    [...east(-5.661, 1.944), 0.471, '#685630'],
    [...east(-7.161, 2.373), 0.416, '#637141'],
    [...east(6.373, 0.876), 0.513, '#65372d'],
    [...east(8.12, 0.996), 0.507, '#545e36'],
  ],
  cars: [
    parked(east(-7.062, 9.735), east(-5.751, 14.18), 2, 0.965),
    parked(east(-4.236, 8.936), east(-5.659, 4.083), 6, 0.943),
  ],
}
const { walls, solids } = guards(garden)
solids.push(['store', plot(store, yaw, 3.306, 2.74), 2.446])
solids.push(['entry', plot(east(0.041, 0.422), yaw, 4.228, 1.318), 16.487])
for (let i = 1; i < arc.length; i++) {
  const a = west(4.003 + 1.922 * (-1 + 0.4 * (i - 1)), -0.026),
    b = west(4.003 + 1.922 * (-1 + 0.4 * i), -0.026)
  const q: Quad = [arc[i - 1], arc[i], b, a]
  solids.push(['glass-' + i, q, 16.24])
}
solids.push(['return', plot(west(-0.107, 0.223), Math.atan2(-7.7, 2), 3.404, 1.144), 14.559])
const southDoor = frameAt([-286.6, -3203], Math.atan2(6.4, -5.6))
const northDoor = frameAt([-296.8, -3223.7], Math.atan2(5.9, -0.4))
for (const sign of [-1, 1]) {
  solids.push(['south-' + sign, post(southDoor(3.024 + sign * 0.943, 0.982), 0.07), 2.579])
  solids.push(['north-' + sign, post(northDoor(4.458 + sign * 0.943, 0.982), 0.07), 2.579])
}
export default { homes: ['w552133305'], bounds: [-298, -3235, -273, -3198], walls, solids } satisfies PlacePlan
