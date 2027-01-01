import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parked, plot, type Quad, type Yard } from '../../yardPlan'

// The two short ways between Kinsman Way and Railway Green are tagged
// tunnel=building_passage in OpenStreetMap. Both are slightly oblique.
// The public path and collision share the jambs at each end.
const front = frameAt([-1106.5, 3935.2], Math.atan2(-28.4, 20.4))
const back = frameAt([-1080.4, 3951.7], Math.atan2(22, -18))
export const soffit = 2.831
export const clear = 2.792
function passage(green: number, street: number) {
  const r = clear / 2
  const corners: Quad = [front(green - r, 0), front(green + r, 0), back(street - r, 0), back(street + r, 0)]
  return { green, street, corners }
}
export const passages = [passage(6.882, 21.598), passage(21.065, 8.387)]
const [{ corners: west }, { corners: east }] = passages
export const kinsmanPassage = {
  corners: 18,
  ring: [
    -1121.1,
    3942.5,
    -1108.6,
    3934.8,
    -1109.1,
    3933.9,
    -1107.3,
    3932.6,
    -1106,
    3934.7,
    -1106.5,
    3935.2,
    ...west[0],
    ...west[3],
    -1098.4,
    3929.7,
    -1100.4,
    3931,
    -1102.3,
    3928.2,
    -1100.2,
    3926.3,
    -1104.7,
    3920.5,
    -1126.8,
    3935.5,
  ],
  parts: [
    [...west[1], ...east[0], ...east[3], ...west[2]],
    [
      ...east[1],
      -1086.1,
      3963.6,
      -1072,
      3964.2,
      -1071.1,
      3954.6,
      -1080.2,
      3954,
      -1081.6,
      3952.7,
      -1080.4,
      3951.7,
      ...east[2],
    ],
  ],
  // drawnWalls measures height above the ground at the first jamb.
  above: [
    [soffit - 0.049, 9.21, west.flat()],
    [soffit - 0.229, 12.16, east.flat()],
  ] as [number, number, number[]][],
}

// Ten narrow three-storey fronts. Their lower garage links and roof
// terraces are absent from the map. Offsets from the house fronts are
// estimates from Geograph 7675771, 7675772 and 7675921.
export const villas = [
  'w860629831',
  'w860629830',
  'w860629829',
  'w860629828',
  'w860629827',
  'w953103442',
  'w953103443',
  'w953103444',
  'w953103445',
  'w953103446',
]
export const westYaw = Math.atan2(-3.6, 1.4)
export const avocet = frameAt([-1086.9, 4035], westYaw)
export const forester = frameAt([-1067.4, 4088.6], Math.atan2(-3.3, 1.3))
export const britannia = frameAt([-1076.9, 3998.2], Math.atan2(-9.3, -23.1))
export const green = front
export const planting = [
  [-4.18, 5.459, 4.41, 1.313],
  [15.911, 7.257, 3.846, 1.656],
  [26.267, 7.274, 3.141, 1.397],
].map(([u, d, h, w]) => ({ at: britannia(u, d), h, w }))
export const seat = britannia(22.585, 6.543)
export const bin = britannia(24.329, 6.541)
export const benchYaw = Math.atan2(-9.3, -23.1) + Math.PI
export const gardenRail = [front(-1.293, 14.761), front(-1.223, 3.294)]

function link(id: string, row: typeof avocet, left: number, right: number, recess: number) {
  const depth = 9.042 - recess
  const ring: Quad = [row(left, -recess), row(right, -recess), row(right, -9.042), row(left, -9.042)]
  return { id, ring, depth }
}
export const links = [
  link(villas[0], avocet, 3.832, 8.703, 3.165),
  link(villas[1], avocet, 12.18, 16.543, 3.471),
  link(villas[2], avocet, 20.026, 27.509, 3.544),
  link(villas[3], avocet, 30.99, 36.2, 3.26),
  link(villas[5], forester, 3.506, 8.367, 3.22),
  link(villas[6], forester, 11.876, 19.238, 3.15),
  link(villas[7], forester, 22.749, 27.808, 3.127),
  link(villas[8], forester, 31.28, 35.813, 3.115),
]
export const courts: Yard = {
  cars: [
    parked(britannia(1.27, -13.879), britannia(5.66, -13.879), 1, 0.878),
    parked(britannia(1.346, -17.024), britannia(-2.053, -17.024), 0, 0.904),
    parked(avocet(14.091, -0.477), avocet(14.091, -2), 6, 0.903),
    parked(avocet(22.15, -0.522), avocet(22.15, 1), 4, 0.963),
    parked(forester(13.787, -0.521), forester(13.787, -2), 6, 0.921),
  ],
  bins: [
    [...forester(26.931, -2.314), westYaw, '#40688a'],
    [...forester(26.111, -2.314), westYaw, '#44464a'],
    [...avocet(8.047, -2.651), westYaw, '#3f5844'],
  ],
}
export const hornet = avocet(45.032, -5.838)
export const lamps = [
  avocet(7.656, 2.543),
  avocet(44.764, 1.813),
  forester(24.184, 1.623),
  forester(36.39, 1.319),
]
// The gap through the timber posts meets the existing pedestrian way
// on the same axis. Keep the junction itself clear.
export const bollards = [avocet(-8.268, 4.461), avocet(-8.261, 7.232)]
const solids: NonNullable<PlacePlan['solids']> = [
  ...guards(courts).solids,
  ['bench', plot(seat, benchYaw, 1.77, 0.592), 0.913],
  ['bin', plot(bin, benchYaw, 0.475, 0.481), 1.121],
  ['hornet', plot(hornet, westYaw + Math.PI / 2, 1.254, 0.102), 0.924],
]
links.forEach(({ id, ring }) => solids.push(['link-' + id, ring, 6.118]))
lamps.forEach((at, i) => solids.push(['lamp-' + i, plot(at, westYaw, 0.134, 0.134), 5.61]))
bollards.forEach((at, i) => solids.push(['post-' + i, plot(at, westYaw, 0.193, 0.192), 0.853]))
export default {
  bounds: [-1132, 3920, -1051, 4161],
  homes: ['w620818160', 'w860629832', ...villas],
  ways: ['w1249378415', 'w1249378418'],
  walls: [['west-rail', gardenRail, 0.071, 0.56]],
  trees: planting.map(({ at: [x, z], h, w }) => [x, z, h, w]),
  solids,
} satisfies PlacePlan
