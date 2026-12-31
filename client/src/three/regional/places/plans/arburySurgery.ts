import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { bushes, guards, offset, parked, plot, type Yard } from '../../yardPlan'

// w185306649, the long wall facing Arbury Road.
const front: Vec2[] = [
  [716.5, -2430.5],
  [729.6, -2417.3],
]
export const at = (s: number, d: number) => offset(front, s, -d)
const angle = Math.atan2(-13.2, 13.1)
export const stands = [
  { point: at(3.732, -1.513), yaw: angle },
  { point: at(4.887, -1.513), yaw: angle },
  ...[12.134, 13.254, 14.383].map((x) => ({ point: at(x, -1.695), yaw: angle + Math.PI / 2 })),
]
const brick = 'stock:#daba95:#b5a184:0.87'
const coping = 'honedStone:#beab91'
export const enclosure = [
  at(-3.759, 5.021),
  at(-11.109, 5.113),
  at(-11.109, 6.113),
  at(-14.234, 6.113),
  at(-14.206, 14.367),
  at(-3.753, 14.332),
]
export const yard = {
  edges: [
    {
      kind: 'wall',
      line: [at(-2.412, -1.871), at(2.415, -1.909)],
      height: 0.564,
      depth: 0.24,
      tint: brick,
      coping,
    },
    {
      kind: 'hedge',
      line: [at(26.42, -3.533), at(30.43, -3.549), at(33.336, -3.313)],
      height: 1.51,
      depth: 1.112,
      tint: '#5b7236',
    },
  ],
  shrubs: [
    [...at(2.891, -1.146), 0.473, '#948635'],
    [...at(4.119, -0.475), 0.397, '#677238'],
    [...at(5.241, -0.563), 0.501, '#545f2f'],
    [...at(6.331, -0.974), 0.367, '#778143'],
    [...at(10.826, -0.737), 0.515, '#747838'],
    [...at(11.212, -0.86), 0.615, '#565f2d'],
    [...at(11.807, -0.633), 0.574, '#907440'],
    [...at(13.459, -0.547), 0.458, '#756c34'],
    [...at(14.646, -0.699), 0.682, '#676d37'],
    [...at(15.965, -1.318), 2.561, '#7f8c53'],
    [...at(16.877, -1.667), 1.453, '#53672f'],
    [...at(17.629, -1.153), 0.799, '#6f793f'],
    [...at(26.105, -1.714), 1.196, '#415c34'],
    [...at(27.977, -2.692), 1.615, '#506639'],
    [...at(31.323, -2.883), 1.723, '#445d35'],
  ],
  cars: [
    parked(at(21.277, -1.546), at(21.319, 0.372), 6, 0.926),
    parked(at(23.823, -1.547), at(23.905, 0.35), 4, 0.963),
    parked(at(30.551, 6.954), at(30.425, 8.882), 2, 0.92),
  ],
} satisfies Yard
type Solid = NonNullable<PlacePlan['solids']>[number]
const obstacles = guards(yard)
export default {
  bounds: [709, -2452, 748, -2403],
  // The western enclosure is part of the mapped surgery. Keep stems
  // on the verge under the EA TL4560 crowns that overhang its wall.
  trees: [
    [...at(-14.936, 8.22), 4.198, 4.264],
    [...at(-13.651, 5.35), 4.876, 4.123],
    [...at(-10.048, 3.207), 4.084, 3.544],
    [...at(-5.884, 4.219), 5.323, 4.813],
    [...at(26.623, -2.067), 8.946, 8.448],
    [...at(32.948, -3.029), 5.319, 3.647],
  ],
  walls: obstacles.walls,
  solids: [
    ...obstacles.solids,
    ...bushes(yard),
    ...stands.map(({ point, yaw }, i): Solid => ['stand-' + i, plot(point, yaw, 0.06, 0.782), 0.806]),
    ['porch-west', [at(5.656, 0), at(6.126, -0.336), at(7.362, -0.657), at(7.362, 0)], 4.107],
    ['entrance', plot(at(8.595, -0.3285), angle, 2.466, 0.657), 4.107],
    ['porch-east', [at(9.828, -0.657), at(10.451, -0.202), at(10.451, 0), at(9.828, 0)], 4.107],
    // Keep the side footway w1540268413 open to the recessed door.
    ['wing', plot(at(21.625, 3.164), angle, 3.223, 4.524), 3.547],
    ['recess', plot(at(19.312, 4.527), angle, 1.42, 1.808), 3.273],
  ],
} satisfies PlacePlan
