import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// Fronts facing Stulpfield Road, Nutters Close and Widnall Close. The
// paired roofs on the bend step east between one door and the next.
// Leave room for the turning head and the footway past the first gable.
const row = frameAt([-1839.527, 2618.895], Math.atan2(-51.248, -9.709))
export const northYaw = Math.atan2(-10, 51.1)
const north = frameAt([-1855.4, 2600.6], northYaw)
export const westYaw = Math.atan2(3.1, -16.7)
const west = frameAt([-1907.7, 2587.6], westYaw)

function walk(at: Frame, u: number, from: number, to: number, w = 1.073, turn = 0, finish = 'stone:#a1947d') {
  const l = u - w / 2,
    r = u + w / 2
  const ring: Vec2[] = [at(l, from), at(r, from), at(r + turn, to), at(l + turn, to)]
  return { ring, finish }
}

// A pale replacement canopy on the two near doors. The short front
// paths run past the verge to the tarmac. Signs face opposite directions.
export const hoods = [8.032, 16.294, 24.807, 33.169, 41.786, 49.932].map((u, i) => ({
  at: north(u, 2.159),
  half: i === 4 ? 1.116 : 1.009,
  out: i === 4 ? 1.139 : 1.23,
}))
export const plates = [
  { at: north(7.017, 9.631), yaw: -1.026 },
  { at: row(5.623, 4.026), yaw: -2.265 },
]
export const plateWidth = 1.361
export const steps = west(11.757, -0.621)
export const terrace = {
  paving: [
    walk(north, 8.032, 2.068, 10.532, 1.061, 0.744),
    walk(north, 16.294, 2.071, 8.715),
    walk(north, 24.807, 2.076, 7.716),
    walk(north, 33.169, 2.064, 7.022, 1.191),
    walk(north, 41.786, 2.085, 6.298),
    walk(north, 49.932, 2.092, 6.132),
    walk(north, 55.326, 1.637, 5.933, 2.285),
    walk(row, 7.613, -2.331, 9.491),
    walk(row, 16.33, -2.358, 6.472),
    walk(row, 25.167, -5.437, 3.392),
    walk(row, 33.512, -5.393, 0.593),
    walk(row, 40.451, -8.682, -1.837),
    walk(row, 49.112, -8.678, -4.699),
    walk(row, 55.784, -10.866, -6.667, 0.674, 0.243),
    walk(row, 57.387, -10.861, -7.115, 0.674, 0.242),
    walk(west, 3.877, -1.373, 1.304, 1.196),
    walk(west, 11.757, -1.334, 1.417, 1.312),
    walk(west, 17.945, -5.325, 1.495, 2.314, 0.009, 'stone:#a19685'),
    // Short concrete continuation between the end of the footway and
    // the gravel drive. Leave a level approach to the three treads.
    { ...walk(west, 14.069, 1.291, 2.653, 6.132), y: -0.026 },
  ],
  edges: [
    {
      kind: 'board',
      line: [row(2.713, -9.041), row(2.827, -12.895), row(2.957, -16.917)],
      height: 1.666,
      tint: '#8e6a49',
    },
    { kind: 'palings', line: [west(-1.137, 0.473), west(3.167, 0.599)], height: 0.712, tint: '#98866c' },
    { kind: 'palings', line: [west(4.623, 0.544), west(7.901, 0.548)], height: 0.702, tint: '#998c78' },
    {
      kind: 'hedge',
      line: [west(7.94, -2.132), west(8.104, 0.283), west(9.205, 0.321)],
      height: 1.674,
      depth: 0.977,
      tint: '#556527',
    },
    {
      kind: 'wall',
      line: [west(9.137, 0.542), west(10.951, 0.546)],
      height: 0.671,
      depth: 0.226,
      tint: 'gault:#b9a67a',
    },
    {
      kind: 'wall',
      line: [west(12.546, 0.548), west(16.712, 0.619)],
      height: 0.679,
      depth: 0.236,
      tint: 'gault:#beac7f',
    },
  ],
  shrubs: [
    [...north(4.236, 3.331), 0.798, '#a7a557'],
    [...north(6.628, 3.272), 0.716, '#84833c'],
    [...north(9.911, 3.333), 0.944, '#788233'],
    [...north(11.889, 3.117), 0.728, '#86643f'],
    [...north(14.312, 3.382), 1.871, '#476732'],
    [...north(17.535, 3.346), 1.621, '#556b35'],
    [...north(22.451, 3.344), 0.784, '#7b7f36'],
    [...north(25.991, 3.108), 1.052, '#475a2b'],
    [...north(28.16, 3.172), 0.513, '#707b3d'],
    [...north(31.461, 3.291), 0.752, '#718244'],
    [...north(43.986, 3.588), 1.921, '#7e8849'],
    [...north(47.841, 3.347), 0.937, '#947644'],
    [...row(3.341, -1.822), 2.437, '#587432'],
    [...row(4.497, -1.143), 1.323, '#b29d39'],
    [...row(6.085, -2.389), 0.894, '#7a7136'],
    [...row(8.882, -1.636), 0.726, '#765738'],
    [...row(10.375, -2.409), 0.644, '#9ca052'],
    [...row(13.532, -2.041), 1.682, '#4c6837'],
    [...row(17.74, -2.373), 0.913, '#886947'],
    [...row(19.726, -1.69), 2.517, '#43703a'],
    [...row(23.266, -5.162), 1.386, '#376340'],
    [...row(26.847, -5.421), 1.526, '#4f682e'],
    [...row(34.832, -5.266), 1.043, '#855e4c'],
    [...row(41.931, -8.244), 0.813, '#786632'],
    [...row(47.715, -8.465), 0.784, '#a17358'],
    [...row(50.593, -8.084), 1.077, '#8e6842'],
    [...row(59.416, -11.288), 1.638, '#517134'],
    [...west(-1.351, -1.923), 0.817, '#6b7032'],
    [...west(0.008, -1.769), 0.743, '#9a7254'],
    [...west(1.454, -1.456), 1.402, '#794830'],
    [...west(2.463, -0.514), 0.934, '#695035'],
    [...west(5.837, -0.994), 0.886, '#7c622c'],
    [...west(6.758, -1.614), 0.739, '#784538'],
    [...west(9.019, -0.296), 1.591, '#607e2f'],
  ],
} satisfies Yard

const fence = guards(terrace)
export default {
  bounds: [-1929, 2582, -1794, 2687],
  trees: [
    [...north(11.419, 6.262), 4.119, 2.974],
    [...north(32.739, 5.368), 3.37, 2.279],
    // The 12.6 m crown over the far verge appears in the survey and
    // IMG_9938. The stem stands south of the peak, clear of both lanes.
    [...north(53.127, 15.364), 12.578, 7.052],
    [...row(10.191, 0.737), 3.896, 2.396],
    [...row(14.473, 0.614), 4.606, 3.186],
    [...row(24.173, -1.915), 3.785, 2.452],
    [...row(59.349, -14.157), 5.531, 4.806],
  ],
  walls: fence.walls,
  solids: [
    ...fence.solids,
    ...bushes(terrace),
    ...plates.map(({ at, yaw }, i): NonNullable<PlacePlan['solids']>[number] => [
      'plate-' + i,
      plot(at, yaw, plateWidth, 0.076),
      0.914,
    ]),
  ],
} satisfies PlacePlan
