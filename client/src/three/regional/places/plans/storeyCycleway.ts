import type { Vec2 } from '../../../../geo'
import { ruler } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { plot, post, type Quad } from '../../yardPlan'

// Zero at the end of w1032682152. Negative distances go north-west.
// The short final leg aligns the outer kerbs with the start of storeyRoadside.
const route = ruler([
  [-1462, -1935.2],
  [-1445.1, -1920.9],
  [-1345, -1839.1],
  [-1237.8, -1749.3],
  [-1174.3, -1697.4],
  [-1117.71, -1650.888],
  [-1114.5, -1648.5],
])
export const start = -route.long
export const at = (s: number, r: number) => route.at(s - start, r)
export const yaw = (s: number) => route.yaw(s - start)
const ways = ['w1032682151', 'w31476850', 'w1032682154']

// NaPTAN 0500CCITY174 and 209 on Huntingdon Road. The imported outbound
// stop marker lies beyond the GR pillar in OSM. Fit the two to the same
// patch of verge in the order seen on Geograph 6788230, March 2021.
export const outbound = at(9.68, 5.56),
  gr = at(7.25, 6.28)
export const inbound = at(-31.15, -3.78),
  seat = at(-40.1, -3.54)
export const markers = [-52.1, -20.46].map((s) => ({ point: at(s, -3.37), angle: yaw(s) }))
export const elizabeth = at(-429.78, -8.57)
export const lights: Vec2[] = [
  [-434, 5.83],
  [-407, -5.75],
  [-376, 5.82],
  [-351, -5.8],
  [-321, 5.92],
  [-290, -5.8],
  [-259, 5.85],
  [-227, -6.1],
  [-195, 5.72],
  [-171, -6.02],
  [-141, 5.39],
  [-111, -6.31],
  [-79, 5.2],
  [-48, -7.6],
  [-19, -7.64],
  [9.17, 5.54],
]

export default {
  bounds: [-1468, -1941, -1108, -1635],
  ways: [...ways, 'w1032682152'],
  unraised: ways,
  solids: [
    ['outbound', post(outbound, 0.15), 3],
    ['inbound', post(inbound, 0.16), 3.25],
    ['postbox-gr', post(gr, 0.5), 1.43],
    ['postbox-eiir', post(elizabeth, 0.5), 1.43],
    ['seat', plot(seat, yaw(-40), 1.68, 0.55), 0.9],
    ...markers.map(({ point }, i): [string, Quad, number] => ['marker-' + i, post(point, 0.31), 1.1]),
    ...lights.map(([s, r], i): [string, Quad, number] => ['lamp-' + i, post(at(s, r), 0.17), 3]),
  ],
  // Approximate stems from the EA last-return composite. Include the line of
  // deciduous trees in Tiger's view on the verge and retain the separate
  // crowns of surveyedGardensNorth and huntingdonGardens.
  trees: [
    [-1416.84, -1910.83, 11.1, 8.2],
    [-1407.3, -1908.09, 9.5, 6.5],
    [-1360.73, -1864.31, 6.55, 4.8],
    [-1351.3, -1859.7, 5.5, 4.9],
    [-1363.5, -1840, 7.35, 5.3],
    [-1359.41, -1827.63, 14.5, 10.6],
    [-1346.62, -1826.11, 12.9, 10.56],
    [-1346.64, -1818.3, 13.6, 10.3],
    [-1320.43, -1802.87, 15.8, 11.3],
    [-1301.29, -1779, 12.8, 9.7],
    [-1266.94, -1791.97, 9.7, 8.4],
    [-1251.69, -1747.89, 16.5, 11.5],
    [-1225.69, -1722.62, 8.65, 7.8],
    [-1198.26, -1732.48, 12.2, 9.24, 'Cedrus'],
    [-1213.31, -1712.49, 8.9, 6.8],
    [...at(-54.4, -13.09), 6.35, 5.52],
    [-1140.33, -1686.42, 8.45, 7.4],
    [-1134.77, -1680.58, 7.97, 6.37],
    [-1124.64, -1678.75, 10.6, 9.5, 'Cedrus'],
    [-1118.52, -1667.28, 6.87, 5.3],
    [...at(-65.3, 5.12), 9.6, 7.5],
    [...at(-48.1, 5.33), 8.93, 6.51],
    [...at(-28.35, 5.59), 8.32, 6.9],
    [...at(-16.32, 5.66), 9.12, 7.1],
    [...at(-7.08, 5.72), 8.7, 7.86],
  ],
} satisfies PlacePlan
