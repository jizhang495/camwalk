import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, type Yard } from '../../yardPlan'

// OSM w179425602. The drive w82623472 runs south from the end of
// footpath w82623470 to Mill Way. Offsets are positive to the east.
export const gravel: Vec2[] = [
  [-1461.61, 3032.66],
  [-1439.57, 3039.11],
  [-1417.37, 2960.58],
  [-1427.28, 2959.34],
  [-1437.16, 2959.77],
]
const drive: Vec2[] = [
  [-1429.9, 2969.1],
  [-1453.7, 3041],
]
export const yaw = Math.atan2(-23.8, 71.9)
export const at = (x: number, z: number) => offset(drive, z, -x)

// The photographs show the sides in use with no painted bay grid.
// Keep the two accessible spaces and the museum frontage clear.
const cars = [
  [-6.43, 4.4, 3],
  [-6.66, 7.35, 6],
  [-6.5, 18.1, 4],
  [-6.51, 23.8, 2],
  [-6.34, 27, 1],
  [-6.77, 50.1, 2],
  [-6.49, 55.9, 0],
  [-6.22, 58.8, 6],
  [6.74, 9.3, 4],
  [6.76, 15.7, 3],
  [6.97, 18.42, 0],
  [7.58, 29.8, 6],
  [7.6, 33.1, 1],
  [7.79, 45.7, 6],
  [8.03, 51.53, 4],
  [8.21, 57.53, 2],
].map(([x, z, paint], i) =>
  parked(at(x, z), at(i % 3 ? 0 : x * 2, z + 0.115 * ((i % 5) - 2)), paint, 0.93 + 0.028 * (i % 4))
)

export const yard: Yard = {
  cars,
  edges: [
    {
      kind: 'hedge',
      line: [at(9.42, -10.38), at(10.32, 9.19), at(10.81, 28.9), at(11.92, 51.5), at(12.41, 66.6)],
      height: 1.53,
      depth: 0.87,
      tint: '#52663a',
    },
    { kind: 'board', line: [at(-9.49, 22.56), at(-9.58, 31.1)], height: 1.3, tint: '#756450' },
  ],
}
const parkedYard = guards(yard)
export const speedPosts = [at(-4.12, 64.09), at(4.12, 64.09)]
export const blueBadges = [at(9.08, -2.71), at(9.24, 1.23)]
export const sign = at(5.97, 64.07),
  payment = at(-9.03, 29.74)
export const bollards = [at(0.616, -9.5), at(2.721, -9.49)]
export const cycles = at(-6.41, -3.88)
export default {
  bounds: [-1463, 2957, -1415, 3041],
  walls: parkedYard.walls,
  solids: [
    ...parkedYard.solids,
    ['entrance', plot(sign, yaw, 2.23, 0.177), 1.835],
    ['pay', plot(payment, yaw, 0.62, 1.92), 1.875],
    ['cycles', plot(cycles, yaw, 3.77, 1.77), 1.17],
    ...[...speedPosts, ...blueBadges, ...bollards].map((p, i): [string, ReturnType<typeof plot>, number] => [
      'post-' + i,
      plot(p, yaw, 0.156, 0.156),
      i < 2 ? 1.32 : i < 4 ? 1.53 : 0.79,
    ]),
  ],
} satisfies PlacePlan
