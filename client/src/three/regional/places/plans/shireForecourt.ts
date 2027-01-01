import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, plot, post } from '../../yardPlan'

// Shire Hall, looking down w3994546 from w378294934. Stephen Craven,
// 27 April 2024, https://www.geograph.org.uk/photo/7796869 (CC BY-SA 2.0).
// Measure along the front of the six bays from the gully to the corner of
// w127815624, then along the west face of r10402 from its north-west corner.
const edge: Vec2[] = [
  [-273.56, -1025.25],
  [-266.52, -1013.18],
]
const wall: Vec2[] = [
  [-262.8, -1011.6],
  [-249.6, -973.8],
]
export const bay = (s: number, r: number) => offset(edge, s, r)
export const west = (s: number, r: number) => offset(wall, s, r)
export const angle = -Math.atan2(12.07, 7.04),
  wallAngle = -Math.atan2(37.8, 13.2)

// The occupancies are illustrative. The covered cycle stands open towards
// the rear aisle w378294935, with room to pass between the stands and cars.
export const pitch = 14 / 6
export const cars = [
  ...[7, 2, 0, 6, 3, 1].map((colour, i) => {
    const s = (i + 0.5) * pitch
    return parked(bay(s, -2.48), bay(s, i === 2 || i === 5 ? -5 : 0), colour, [1.04, 0.95, 1][i % 3])
  }),
  parked(bay(-1.4, -6.23), bay(1, -6.23), 2, 0.91),
  parked(bay(5.4, 7.42), bay(5.4, 5), 6, 1.03),
  parked(bay(7.9, 7.37), bay(7.9, 5), 1),
  parked(bay(12.9, 7.68), bay(12.9, 10), 7),
]
export const cover = bay(4.15, -8.42),
  cornerPost = bay(-0.95, -1.47),
  lamps = [bay(1.7, -5.15), bay(10.8, -5.15), west(27.5, 2.41)],
  bollards = [-2, 1.15, 4.25, 7.12, 9.95, 12.8, 15.65].map((s) => west(s, 2.92)),
  barrier = west(22.2, 3.08)

export default {
  bounds: [-285, -1042, -247, -966],
  // The seven risers and flanking rails of the closed side door are drawn
  // by r10402. Keep its landing solid right up to the wall.
  ways: ['w1065710027'],
  closed: ['w1065710027'],
  // Estimated trunk west of the permissive link. EA first returns reach
  // 16 m over the drive north of the bend.
  trees: [[-278.3, -1033.2, 15.2, 14.4]],
  solids: [
    ['steps', plot(west(18.75, 1.025), wallAngle, 3.2, 2.05), 2.25],
    ['stand', plot(cover, angle, 5.1, 2.14), 2.05],
    ['post', post(cornerPost, 0.12), 0.98],
    ['barrier', plot(barrier, wallAngle, 0.48, 0.37), 4.8],
    ...lamps.map((p, i): [string, ReturnType<typeof post>, number] => ['lamp-' + i, post(p, 0.14), 4.68]),
    ...bollards.map((p, i): [string, ReturnType<typeof post>, number] => ['bollard-' + i, post(p, 0.18), 0.66]),
    ...guards({ cars }).solids,
  ],
} satisfies PlacePlan
