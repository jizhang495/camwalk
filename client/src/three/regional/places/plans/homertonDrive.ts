import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post } from '../../yardPlan'

// South along Hills Road w566807933 from the crossing w1392178844,
// then right into Homerton. John Sutton, 23 April 2024,
// https://www.geograph.org.uk/photo/7756539. Pier depths, setbacks
// and the obscured ends of the boundary are estimates.
export const yaw = Math.atan2(-128.6, 50.5)
export const at = frameAt([1370.8, 1924.4], yaw)
export const northPier = at(-28.45, 10.4)
export const southPier = at(-17.92, 10.12)
// Both walks of w4235898 pass through the mouth. Stop before the
// service drive w1214790635 and the front path of the north lodge.
export const north = [at(-68.4, 10.4), northPier]
export const south = [southPier, at(-9.52, 10.12)]
export const boards = [southPier, at(-17.92, 17)]
export const lamp = at(-30.04, 9.94)

// Estimate the refuge along the centre line with 3.7 m clear between
// the poles over the marked crossing. One head on the verge.
export const signals = [at(-1.92, 0), at(1.92, 0), at(-2.24, 7.32)]
export const bollards = [at(-2.76, 0), at(2.76, 0)]
type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [1335, 1863, 1373, 1928],
  walls: [
    ['north', north, 0.25, 1.98],
    ['south', south, 0.25, 1.75],
    ['return', boards, 0.1, 1.75],
  ],
  solids: [
    ['north-pier', plot(northPier, yaw, 0.49, 0.49), 2.37],
    ['south-pier', plot(southPier, yaw, 0.49, 0.49), 2.37],
    ['lamp', post(lamp, 0.16), 8.5],
    ...signals.map((p, i): Solid => ['signal-' + i, post(p, 0.13), 3.95]),
    ...bollards.map((p, i): Solid => ['bollard-' + i, plot(p, yaw, 0.26, 0.36), 1.1]),
  ],
  // EA 1 m first returns above terrain. The paired crowns at the gate
  // overlap. Keep the inferred stems at the original last-return points,
  // using the nearest crown peaks for height. Carpinus stands for the
  // dense upright outline in the April view. Species and spreads inferred.
  trees: [
    [1353.852, 1914.55, 14.254, 9, 'Carpinus'], // peak 1354.852, 1914.580
    [1357.673, 1920.666, 16.249, 9.8, 'Carpinus'], // 1356.703, 1919.637
    [1348.21, 1902.377, 14.455, 7.7, 'Carpinus'], // 1348.240, 1901.377
    [1346.418, 1895.32, 13.869, 9.3], // 1344.390, 1896.261
    [1337.601, 1889.057, 15.702, 8.8],
    // On w148114087 beyond the crossing, one broad evergreen dome
    // covers both 23 m peaks. Smaller crowns to either side. Keep the
    // stem under the roadward sprays on the lawn, 2.55 m in from the
    // return at (1368.957, 1945.012), clear of the walk and cycleway.
    [1366.722, 1952.951, 23.733, 16.2, 'Quercus ilex'],
    [1360.727, 1952.774, 11.795, 7.4],
    [1366.579, 1945.933, 10.096, 7.6, 'Carpinus'],
  ],
} satisfies PlacePlan
