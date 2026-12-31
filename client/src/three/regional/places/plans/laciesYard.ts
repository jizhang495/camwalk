import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D04 B786. Below the two roof lines of the roadside barn, the
// shallow rear aisle projects behind the mapped posts. Keep the road
// wall on its footprint and the farm entrance clear between the piers.
export const corner: Vec2 = [-1950.7, 2481]
export const houseFront: Vec2 = [-1906.1, 2468.1]
export const houseYaw = -Math.atan2(1.7, 21.4)
const rear = frameAt(houseFront, houseYaw)
export const yaw = -Math.atan2(5.2, 20.9)
export const at = frameAt(corner, yaw)
export const gate: Vec2[] = [[-1951.12, 2480.18], at(0, -0.171)]
export const drive: Vec2[] = [
  [-1922.208, 2488.511],
  [-1915.7, 2490.63],
]
export const fence: Vec2[] = [at(21.54, 0), drive[0]]
export const privet: Vec2[] = [
  [-1929.775, 2485.536],
  [-1922.831, 2487.502],
  [-1922.244, 2485.55],
]
export const garden: Vec2[] = [
  [-1915.363, 2490.144],
  [-1913.232, 2490.98],
  [-1907.634, 2492.924],
  [-1893.03, 2497.599],
]
export default {
  bounds: [-1952, 2457, -1890, 2499],
  ways: ['w201415364'],
  homes: ['w179316456', 'w179316458', 'w179316486'],
  // TL4055 picks up three narrow crowns inside the drive. Estimate
  // the pale stems from Geograph 5019015 and 6982577. The larger
  // garden tree is already present in the district canopy survey.
  trees: [
    [-1926, 2484.3, 5.51, 3.63],
    [-1921.1, 2485.4, 6.38, 2.92, 'Betula'],
    [-1912.2, 2488.7, 5.15, 2.41, 'Betula'],
  ],
  walls: [
    ['gate', gate, 0.09, 1.08],
    ['rail', fence, 0.083, 1.24],
    ['clipped', privet, 0.786, 1.82],
    ['garden', garden, 1.01, 1.843],
  ],
  solids: [
    ['bay', [rear(13.331, -6.832), rear(16.151, -6.832), rear(15.605, -7.648), rear(13.877, -7.648)], 3.14],
    ['porch', plot(rear(-1.128, -5.175), houseYaw, 2.262, 0.166), 2.562],
    ['post', plot(rear(-2.121, -2.579), houseYaw, 0.121, 0.121), 2.415],
    ['aisle', plot(at(10.77, -6.665), yaw, 21.54, 1.248), 2.734],
    ...drive.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'pier-' + i,
      plot(p, yaw, 0.249, 0.249),
      1.619,
    ]),
  ],
} satisfies PlacePlan
