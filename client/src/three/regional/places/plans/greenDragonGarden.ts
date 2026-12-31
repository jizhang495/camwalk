import type { Vec2 } from '../../../../geo'
import { dragonPoint as at, yaw } from '../../greenDragonPlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot, post, type Quad } from '../../yardPlan'

// The pub's riverside garden is w223417015, across Water Street from the
// inn. Preserve the approach to w4008103 on w274497182 and the service
// drive w472960075. A low rail separates the tables from the latter.
// https://greendragoncambridge.co.uk/ (IMG_38581 and IMG_38651)
export const rail = [at(-8.71, 11.56), at(-3.39, 45.39)]
export const gate = [at(-4.98, -0.31), at(-0.12, -0.31)]
export const routes = at(7.802, 12.315)
// The 2022 view shows a boarded boundary at the bank, with planting
// behind it. https://www.geograph.org.uk/photo/7125966
export const bankFence: Vec2[] = [
  [1919.87, -1484.72],
  [1913.06, -1489.51],
]
export const bankHedge: Vec2[] = [bankFence[1], [1905.89, -1494.56]]

// Station zero is the Water Street end of w4008103. The lower path
// w367700628 passes between the southern pier and the ramp at 57 m.
export const bridgeYaw = Math.atan2(-54.3, 35.5)
export const bridgePoint = frameAt([1922.4, -1530.7], bridgeYaw)
export const northPier = 26.1
export const southPier = 54.38
// Tall clipped screen east of the ramp. See the 2018 conservation
// survey, image 52, and the continuous EA returns beside the path.
export const rampHedge = [bridgePoint(7.53, -2.89), bridgePoint(25.36, -2.89)]
const supports: NonNullable<PlacePlan['solids']> = []
for (const side of [-1, 1]) {
  for (const u of [northPier, southPier]) {
    supports.push([
      'pier-' + u + '-' + side,
      plot(bridgePoint(u, side * 1.687), bridgeYaw, 1.46, 1.06),
      2.715,
      'ground',
    ])
  }
  supports.push(['ramp-' + side, plot(bridgePoint(14, side * 1.232), bridgeYaw, 23, 0.164), 1.292, 'ground'])
}

const picnic: [number, number, number][] = [
  [-3.93, 12.31, -0.14],
  [0.22, 12.89, 0.06],
  [4.46, 16.53, 0.35],
  [-5.19, 17.68, 0.18],
  [-1.47, 17.23, -0.37],
  [-2.43, 21.53, 0.12],
  [5.17, 22.16, -0.19],
  [3.34, 30.56, 0.27],
  [6.52, 34.93, -0.12],
  [-1.37, 37.72, 0.11],
  [2.88, 37.32, -0.28],
  [6.53, 39.57, 0.13],
  [-0.93, 41.27, -0.31],
]
export const benches = picnic.map(([x, z, turn]) => ({ point: at(x, z), angle: yaw + turn }))
export const cafe = [at(-1.47, 26.89), at(5.73, 26.2)]
export const path: Vec2[] = [at(1.72, 13.36), at(2.973, 13.779), at(1.36, 34.91), at(0.34, 34.69)]

export default {
  bounds: [1881, -1559, 1972, -1454],
  // EA 1 m first returns, checked against the view from the bridge.
  // Move stems in from the water and service road beneath each crown.
  trees: [
    [...at(-17.61, -1.96), 18.92, 12.1],
    [...at(-3.36, -8.65), 9.69, 7.8],
    [...at(-1.82, -19.43), 13.15, 11.3],
    [...at(-7.08, 13.74), 9.84, 6.53],
    [...at(-5.36, 27.1), 13.91, 9.5, 'Salix'],
    [...at(5.27, 28.27), 9.46, 6.7],
    [...at(-3.66, 33.67), 10.88, 6.78],
    [...at(2.18, 43.32), 13.73, 10.8, 'Salix'],
    // EA TL4555, both banks by the old ferry. Estimate crown diameters
    // from returns above 57% of the local peak within a 7 m radius.
    [1914.47, -1482.81, 21.1, 14.1],
    [1904.56, -1486.1, 20, 11.3],
    [1898.01, -1501.31, 18.6, 9.7],
    [1908.21, -1508.01, 13.1, 9.6],
    [1908.29, -1476.99, 18.5, 11.4],
    [1950.94, -1463.72, 19.3, 12.8],
    [1942.17, -1471.98, 16.7, 11.5, 'Salix'],
    [1961.03, -1466.42, 15.7, 12.2],
    [1962.59, -1485.39, 13.9, 9.4],
  ],
  walls: [
    ['rail', rail, 0.131, 0.789],
    ['gate', gate, 0.147, 2.17],
    ['fence', bankFence, 0.11, 1.52],
    ['bank', bankHedge, 0.661, 1.52],
    ['screen', rampHedge, 1.41, 5.63],
  ],
  solids: [
    ...supports,
    ['routes', post(routes, 0.111), 3.57],
    ...benches.map(({ point, angle }, i): [string, Quad, number] => [
      'bench-' + i,
      plot(point, angle, 1.81, 1.57),
      0.772,
    ]),
    ...cafe.map((point, i): [string, Quad, number] => ['table-' + i, plot(point, yaw, 1.91, 1.91), 0.905]),
  ],
} satisfies PlacePlan
