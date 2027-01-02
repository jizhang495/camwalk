import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'
import { boundary, garden, yaw } from './goldenHind'

// NW corner of the CYCLOPS junction in Geograph 7980071. Keep
// the controls off the mapped tracks and their crossing points.
export const signals: [Vec2, number, boolean][] = [
  // n12285718309 is on the route itself. Keep the signal column
  // on the grass side so the waiting island remains clear.
  [[1916.328, -2628.861], 2.333, false],
  [[1899.684, -2629.211], 0.671, true],
  [[1893.192, -2621.662], -2.465, true],
  [[1924.121, -2612.786], -0.744, false],
]
export const push: [Vec2, number][] = [
  [[1911.964, -2624.853], 0.747],
  [[1903.995, -2628.147], -0.751],
  [[1897.432, -2617.798], 2.32],
  [[1926.621, -2613.507], -2.332],
]
export const lamp: Vec2 = [1906.998, -2625.543]
export const blue: Vec2 = [1919.302, -2635.931]
export const cabinets: Vec2[] = [
  [1913.705, -2633.411],
  [1914.613, -2633.541],
]

// The garden wall of the Golden Hind ends at a pillar. Continue it
// along the car park, with the service lane kept open behind the bays.
export const wall: Vec2[] = [[1900.447, -2636.927], boundary[0][0]]
export const chargers: Vec2[] = [
  [1901.17, -2637.523],
  [1906.327, -2637.52],
]
export const bays = [
  { centre: [1902.459, -2640.218] as Vec2, yaw: -0.021, scale: 0.943, height: 0.961, paint: 3 },
  { centre: [1907.616, -2640.224] as Vec2, yaw: 0.016, scale: 0.938, height: 0.907, paint: 6 },
  { centre: garden(-4.053, -15.254), yaw: yaw + Math.PI / 2, scale: 0.96, height: 0.935, paint: 4 },
]
export const rackYaw = yaw + Math.PI / 2
export const loops = Array.from({ length: 12 }, (_, i) => garden(-1.632, -8.198 + i * 0.56))
export const bicycleAt = garden(-2.69, -5.398)

// Along the first tile-hung pair on King's Hedges Road.
const fronts = frameAt([1876.1, -2626.5], Math.atan2(5.4, -5.1))
export const home = (u: number, v: number) => fronts(u, -v)
export const evergreens = [home(-3.034, -0.553), home(6.953, -2.094)]
// The stepped flats at no. 6 face the service road across the car park.
export const flatYaw = Math.atan2(8.3, 7.7)
export const flats = frameAt([1879.8, -2663.3], flatYaw)
export const border = [flats(-1.872, 4.156), flats(3.863, 4.142), flats(4.863, 4.296)]
const solids: NonNullable<PlacePlan['solids']> = [
  ['stairs', plot(flats(8.122, 0.734), flatYaw, 5.883, 1.492), 3.724],
  ['lamp', post(lamp, 0.165), 8.817],
  ['blue', post(blue, 0.073), 2.874],
]
for (const [i, [p]] of signals.entries()) solids.push(['signal-' + i, post(p), 3.95])
for (const [i, [p]] of push.entries()) solids.push(['call-' + i, post(p, 0.107), 2.163])
for (const [i, p] of cabinets.entries()) solids.push(['control-' + i, plot(p, 0.143, 0.857, 0.464), 1.329])
for (const [i, p] of chargers.entries()) solids.push(['charger-' + i, plot(p, 0, 0.965, 0.622), 1.913])
for (const [i, b] of bays.entries())
  solids.push(['car-' + i, plot(b.centre, b.yaw, 1.836, 4.472 * b.scale), 1.548])
solids.push(['bike', plot(bicycleAt, rackYaw, 0.665, 1.827), 1.066])
for (const [i, p] of evergreens.entries()) solids.push(['conifer-' + i, post(p, 0.655), 5.738])
// King's Hedges Road through both halves of the signal junction.
export const approaches = ['w1327899765', 'w1327899794']

export default {
  bounds: [1829, -2692, 1951, -2608],
  homes: ['w127965068'],
  ways: [
    ...approaches,
    'w222346397',
    'w1327899762',
    'w1327899763',
    'w1327899764',
    'w1327899766',
    'w1327899767',
    'w1327899768',
    'w1327899769',
    'w1327899771',
    'w1327899772',
    'w1327899773',
    'w1327899774',
    'w1327899797',
    'w1327899761',
    'w222385635',
  ],
  unraised: approaches,
  solids,
  trees: [
    [...flats(1.951, 3.153), 4.831, 2.709],
    [...home(-3.904, 1.868), 8.065, 3.799],
    [...home(37.631, 11.534), 6.863, 3.103],
  ],
  walls: [
    ['wall', wall, 0.264, 0.531],
    ['border', border, 0.831, 1.523],
    ['racks', [garden(-1.796, -8.274), garden(-1.796, -1.982)], 0.294, 0.33],
  ],
} satisfies PlacePlan
