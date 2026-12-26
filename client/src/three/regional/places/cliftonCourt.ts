import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'

// Streets/w4196856.ts has the dated evidence for the planted office frontage.
// Limit paving to estimated connections to the mapped walks and car park.
// The rear access of the opposite shop stays separate from its street doors.
const forecourts: Vec2[][] = [
  // Shopfront on the west side, stopping behind the existing kerb.
  [
    [1390.6, 1588.1],
    [1398.2, 1588.3],
    [1395.5, 1640.8],
    [1383, 1647.3],
    [1370.7, 1644.1],
    [1371, 1634.1],
    [1373.6, 1634.1],
    [1373.4, 1640],
    [1376.8, 1641.2],
    [1381.3, 1641.9],
    [1385.7, 1640.8],
    [1387.8, 1638.6],
    [1388.7, 1635.4],
    [1388.7, 1632.6],
    [1389.6, 1632.6],
  ],
  // Glazed office corner to the return of w976388695.
  [
    [1415.4, 1644.4],
    [1415.4, 1647.1],
    [1405.8, 1648.6],
    [1405.9, 1645.4],
  ],
  // Three short door walks to the car park, with a planting strip between.
  [
    [1433.5, 1578.1],
    [1446.6, 1578.3],
    [1446.5, 1580.2],
    [1433.5, 1580],
  ],
  [
    [1434.5, 1607.1],
    [1434.5, 1605.1],
    [1446, 1605.4],
    [1446, 1607.4],
  ],
  [
    [1430.8, 1633.3],
    [1430.8, 1631.4],
    [1444.8, 1631.6],
    [1444.9, 1628.4],
    [1447.1, 1628.5],
    [1447, 1633.6],
  ],
  [
    [1457, 1642.2],
    [1457.5, 1629.2],
    [1460.1, 1629.2],
    [1459.4, 1642.2],
  ],
]
export default {
  *paint(k) {
    for (const ring of forecourts) {
      pave(k, ring, -0.03, 'pavers:#b9af9f')
      yield
    }
    for (const [x, z] of [
      [1412, 1584],
      [1410.9, 1604],
      [1411.4, 1619],
      [1408.8, 1634],
      [1412.2, 1641],
    ]) {
      shrub(k, x, z, 1.1, '#59713c')
      shrub(k, x + 0.4, z + 1.16, 0.92, '#758947')
      yield
    }
  },
} satisfies Place
