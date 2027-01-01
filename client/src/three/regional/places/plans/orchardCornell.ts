import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { guards, post, type Yard } from '../../yardPlan'

// One building wraps both the crossing at Chieftain Way and the service
// court behind Cornell Court. The timber porches have an open lower storey.
export const street = frameAt([404.1, -3324.1], Math.atan2(15.4, -9.8))
export const curve = frameAt([394.3, -3339.5], Math.atan2(13.9, -3.6))
export const west = frameAt([388.3, -3354.7], Math.atan2(-2.7, -8.6))
export const entrance = frameAt([380.7, -3348.7], Math.atan2(-2.2, -3.7))
export const inner = frameAt([386.7, -3337.5], Math.atan2(-11.1, 6.8))
export const parking = frameAt([393.5, -3326.4], Math.atan2(-9.7, -12.1))
export const under = 2.384
export const bayDepth = 4.923
export const bays = [
  [2.881, 8.551],
  [8.822, 14.619],
]

function recess(at: Frame, l: number, r: number, d: number) {
  return [at(l, 0), at(l, -d), at(r, -d), at(r, 0)]
}

const porch = recess(entrance, 0.219, 4.08, 1.622)
const returns = bays.map(([a, b]) => recess(parking, a, b, bayDepth))
export const oriel = [inner(7.449, 0), inner(7.449, 2.472), inner(12.967, 2.472), inner(12.967, 0)]
export const orchardCornellPassage = {
  corners: 16,
  cuts: [
    [3, 4, ...returns.flat(2)],
    [14, 15, ...porch.flat()],
  ],
  above: [
    ...[...returns, porch].map((p): [number, number, number[]] => [under, 8.824, p.flat()]),
    [under, 8.923, oriel.flat()],
  ] as [number, number, number[]][],
}

const walkway = (at: Frame, x1: number, x2: number, z: number) => ({
  ring: [at(x1, 0), at(x2, 0), at(x2, z), at(x1, z)],
  finish: 'flags:#bbaf9b',
  y: -0.016,
})

export const rails = [
  [street(1.094, 1.985), street(16.868, 1.985)],
  [curve(1.547, 1.741), curve(12.978, 1.741), west(-1.801, 1.036), west(2.625, 1.143)],
  [west(5.422, 0.691), west(9.746, 0.528), entrance(0.089, 0.824)],
]
export const lamps = [street(5.852, 6.951), curve(2.371, 3.536), inner(5.42, 3.036)]
// The short guard rail carries the street plate, with the crossing and
// cycle path beyond its west end left open.
export const guard: Vec2[] = [street(-6.157, 6.111), street(0.627, 6.111)]
export const sign = street(-3.123, 6.111)
export const garden: Yard = {
  paving: [
    {
      ring: [inner(-5.998, 2.175), inner(12.874, 0.003), inner(14.972, 15.374), inner(-6.171, 14.291)],
      finish: 'herringbone:#b19a79',
      y: -0.017,
    },
    {
      ring: [
        entrance(-0.188, -0.088),
        entrance(8.51, 4.743),
        entrance(8.56, -7.317),
        entrance(4.043, -7.281),
        entrance(4.227, -1.493),
        entrance(-0.188, -1.413),
      ],
      finish: 'herringbone:#b6a487',
      y: -0.016,
    },
    ...returns.map((ring) => ({ ring, finish: 'herringbone:#928574', y: -0.009 })),
    { ring: porch, finish: 'flags:#c6b89e', y: -0.01 },
    walkway(west, 2.739, 5.291, 2.541),
    walkway(curve, 0.348, 2.067, 3.104),
    walkway(street, -0.221, 18.662, 5.6),
    {
      ring: [street(-6.356, 4.713), street(-0.044, 4.694), street(0.723, 6.226), street(-6.342, 6.235)],
      finish: 'flags:#b9aa91',
      y: -0.018,
    },
  ],
  edges: [
    {
      kind: 'leaves',
      line: [street(1.232, 1.546), street(16.849, 1.546)],
      depth: 0.643,
      height: 0.797,
      tint: '#617137',
    },
    {
      kind: 'leaves',
      line: [curve(3.035, 1.177), curve(12.911, 1.177), west(-1.596, 0.586), west(2.298, 0.603)],
      depth: 0.644,
      height: 0.667,
      tint: '#618146',
    },
    {
      kind: 'leaves',
      line: [west(5.945, 0.377), west(7.691, 0.324)],
      depth: 0.51,
      height: 0.829,
      tint: '#637d34',
    },
    {
      kind: 'leaves',
      line: [entrance(3.628, 0.713), entrance(4.911, 0.352), entrance(4.963, -1.437)],
      depth: 0.758,
      height: 1.226,
      tint: '#526737',
    },
    {
      kind: 'leaves',
      line: [inner(-2.81, 1.397), inner(3.316, 1.365)],
      depth: 0.844,
      height: 1.15,
      tint: '#617744',
    },
  ],
  shrubs: [
    [...entrance(0.679, 0.478), 0.762, '#747c31'],
    [...west(7.19, 0.408), 0.619, '#918a44'],
    [...inner(-2.118, 1.262), 0.97, '#677538'],
  ],
}
const { walls, solids } = guards(garden)
for (const [i, run] of rails.entries()) walls.push(['rails-' + i, run, 0.079, 1.072])
walls.push(['guard', guard, 0.096, 1.052])
for (const [i, p] of lamps.entries()) solids.push(['lamp-' + i, post(p, 0.147), 5.942])
for (const x of [7.621, 12.81]) solids.push(['pier-' + x, post(inner(x, 2.327), 0.161), under])
export default {
  homes: ['w870571523', 'w262723097', 'w262725347'],
  bounds: [370, -3358, 414, -3313],
  walls,
  solids,
  trees: [
    [...street(5.672, 3.339), 5.302, 4.047],
    [...street(13.834, 3.426), 5.711, 4.361],
    [...curve(6.659, 2.798), 5.108, 3.951],
  ],
} satisfies PlacePlan
