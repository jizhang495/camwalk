import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { post } from '../../yardPlan'

// Brooklands Avenue at Trumpington Road, looking west along w87281292.
// Roy Hughes, 21 May 2022, https://www.geograph.org.uk/photo/7179848
// Estimate the two lamp heights and pole positions from the bends and
// crossing arms. The nearer lamp is beyond the track w26816320.
export const lamps: [point: Vec2, height: number, yaw: number][] = [
  [[463.5, 1389.36], 12.8, 2.86],
  [[453.77, 1369.79], 9.1, 2.43],
]
// Leave both ends of the crossing w1353366204 and the New Bit path
// clear. The far heads stand outside the west walk of Trumpington Road.
export const signals: [point: Vec2, yaw: number, through: boolean][] = [
  [[458.82, 1384.29], 1.24, false],
  [[457.01, 1371.48], 1.24, false],
  [[444.36, 1362.55], -0.31, true],
  [[444.38, 1356.6], -0.31, true],
]
type Solid = NonNullable<PlacePlan['solids']>[number]

export default {
  bounds: [435, 1354, 493, 1396],
  solids: [
    ...lamps.map(([at, h], i): Solid => ['lamp-' + i, post(at, 0.17), h]),
    ...signals.map(([at], i): Solid => ['signal-' + i, post(at, 0.13), 3.95]),
  ],
  // EA 1 m first returns above terrain. The heights and crown peaks are
  // measured. Estimate the stems beneath them, summer spreads and forms.
  // Use the broad evergreen form for dense low skirts in the photograph.
  trees: [
    // The 25.49 m return 5 m southwest of the high point belongs to the
    // same broad crown. Keep one stem and carry the lower branches out.
    [428.427, 1378.071, 25.812, 22.2, 'Quercus ilex'],
    [403.384, 1379.339, 23.897, 16.6, 'Quercus ilex'],
    [403.618, 1371.341, 20.78, 12.5],
    // Across the two forks of Chaucer Road. The smaller crown on the
    // cycleway side is in the break between the two taller groups.
    [425.048, 1390.98, 9.423, 9.7, 'Taxus'],
    [419.846, 1397.831, 15.204, 12.8, 'Quercus ilex'],
    [411.851, 1397.597, 11.836, 10.3],
    [417.613, 1405.77, 12.05, 9.8],
    [388.426, 1411.919, 15.387, 10.5, 'Quercus ilex'],
    [393.13, 1422.063, 21.852, 13.5],
    [390.245, 1383.957, 16.583, 12.6, 'Quercus ilex'],
    [389.451, 1376.93, 16.347, 10.4],
    // A low, continuous belt behind the signals, backed by the taller
    // trees. The two 8–9 m peaks have ground returns under both crowns.
    [398.767, 1366.197, 8.117, 10.9, 'Taxus'],
    [402.94, 1360.316, 9.479, 11.5, 'Taxus'],
    [409.79, 1365.519, 16.531, 11.2, 'Quercus ilex'],
    // The two sides of New Bit. Set the corner stem back from the
    // crossing under the crown at [437.89,1362.34] above w83030632.
    [436.8, 1363, 12.627, 8.6],
    [429.071, 1356.078, 15.767, 12.5, 'Quercus ilex'],
    [430.334, 1347.11, 14.933, 13.6, 'Quercus ilex'],
    [419.96, 1359.813, 16.34, 12.8, 'Quercus ilex'],
    [409.966, 1359.521, 17.411, 13],
    [421.252, 1349.846, 17.07, 11.4],
    [414.227, 1350.641, 18.692, 12.8],
    [403.585, 1338.322, 24.005, 17.6],
    // Behind the New Bit avenue. The narrow southern peak is separate
    // from the taller, wider pair along the diagonal.
    [379.511, 1340.619, 24.264, 10.1],
    [389.856, 1328.915, 24.546, 17.4, 'Quercus ilex'],
    [381.154, 1318.655, 26.158, 18.6],
    // South of w1353366661, a low clump on each side of the lamp and
    // the taller trees further back. Keep the verge beside the track open.
    [458.116, 1388.947, 4.352, 4, 'Taxus'],
    [462.996, 1393.092, 4.219, 3.8, 'Taxus'],
    [455.912, 1395.886, 18.115, 10.3, 'Quercus ilex'],
    [448.711, 1402.679, 17.372, 12.7],
    [462.732, 1402.089, 21.352, 13.6],
  ],
} satisfies PlacePlan
