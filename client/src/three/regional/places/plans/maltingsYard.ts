import type { Vec2 } from '../../../../geo'
import { yawOf } from '../../../roadPlan'
import { boxAt, ruler, solids, type ParkedCar, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameOf } from '../../solidSpans'
import { thompsons } from '../../richmondStreets'

// Maltings Yard and Ship Lane between the Varsity Hotel, Zimbabwe House and Quayside, the service
// yard behind the hotel and the alley to the river. Seen in
//   https://www.geograph.org.uk/photo/4620860 (19 August 2015), raised gate, blue bins, iron post,
//   bicycle at the relief, block paving and vans in the yard
//   https://www.geograph.org.uk/photo/7188602 (1 June 2022), setts at the mouth of the yard
//   https://www.geograph.org.uk/photo/7507382 (2023), bicycles along the alley
// The survey gives the walls. The ground of the service yard and the places of the cars are estimates.
export const yard: Vec2[] = [
  [40.4, -684.4],
  [40.9, -684.2],
  // The blocks run out to the carriageway of Thompson's Lane.
  ...[0, 3.4].map((s) => thompsons.at(s, -2.36)),
  [38.2, -689.1],
  [10.9, -698.6],
  [5.8, -698.9],
  [4.6, -693.8],
  [3.5, -692],
  [28.2, -684.7],
  [32.4, -685.95],
  [36.2, -684.9],
]
export const shipLane: Vec2[] = [
  [28.2, -684.8],
  [25, -673],
  [24.9, -671.9],
  [26.9, -669.9],
  [27.6, -668.3],
  [30.1, -677.5],
  [32.5, -685.95],
]
/** From the hotel front to the carriageway of Thompson's Lane, partly under its pavement. */
export const front: Vec2[] = [
  [38.2, -688.9],
  ...[3.4, 9, 13].map((s) => thompsons.at(s, -2.36)),
  [41.45, -697.9],
]
export const service: Vec2[] = [
  [10.9, -698.6],
  [14, -706.6],
  [25.1, -702],
  [29.2, -711.6],
  [9, -722.5],
  [8.1, -722.8],
  [3.5, -715.1],
  [8.7, -711.9],
  [2, -700.2],
  [5.8, -698.9],
]
export const alley: Vec2[] = [
  [5.9, -731.9],
  [12.5, -729.3],
  [22.5, -725.2],
  [23.1, -727.7],
  [20.6, -728.3],
  [18.9, -728.8],
  [6.4, -733.8],
]

const south = frameOf([10.8, -698.6], [38.1, -689]),
  southYaw = yawOf([10.8, -698.6], [38.1, -689]),
  half = Math.hypot(27.3, 9.6) / 2
/** Blue bins against the south wall of the hotel. */
export const bins = [2.3, 3.85].map((s) => ({ at: south(half - s, 0.62), yaw: southYaw }))
export const post: Vec2 = [38.95, -688.2]
/** Red and white arm, upright, on the hotel side of the yard. */
export const gate = { at: south(half - 6.2, 0.5), yaw: southYaw }
const line = ruler([
  [43.5, -685.3],
  [31.4, -688.2],
  [7.5, -695.8],
])
export const cars: ParkedCar[] = [
  [22.4, 1],
  [28.2, 4],
].map(([s, paint]) => ({ at: line.at(s, -3.35), yaw: line.yaw(s), paint }))
const helix = frameOf([38.1, -689], [41.4, -697.9]),
  helixYaw = yawOf([38.1, -689], [41.4, -697.9])
export const bikes: Thing[] = [{ at: helix(-1.15, 0.34), yaw: helixYaw + 0.03, kind: 2 }]

export default {
  bounds: [1, -735, 44, -667],
  ways: ['w3992994', 'w3992995'],
  solids: [
    ...solids.cars(cars),
    ...solids.bikes(bikes),
    ...bins.map(({ at, yaw }, i): [string, ReturnType<typeof boxAt>, number] => [
      'bin-' + i,
      boxAt(at, yaw, 1.36, 1),
      1.3,
    ]),
    ['post', boxAt(post, 0, 0.3, 0.3), 0.95],
    ['gate', boxAt(gate.at, gate.yaw, 0.34, 0.34), 4],
  ],
} satisfies PlacePlan
