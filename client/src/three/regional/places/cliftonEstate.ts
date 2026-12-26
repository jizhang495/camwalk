import type { Vec2 } from '../../../geo'
import { workshop } from '../cliftonWorkshops'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// Clifton Road (w23911335) between the railway mail depot and Clifton Court.
// JLL/Bidwells estate plan (2022), unit 54 particulars (2025) and photos in
// cliftonWorkshops.ts. OpenStreetMap outlines and service drives at b4224293,
// read 26 Dec 2026. Set the shutters opposite those drives on BOTH sides of
// each court. Their exact widths, the subdivision of the short north ranges,
// re-cladding and edges of the yards are estimates. The EA regional ranges
// resolve the 5.7/7.1 m roofs. Where a single 5.6–6.3 m level was returned,
// take it as the middle of the shallow roof, using the brochure for pitch.
// The 4.8 m eaves of no. 54 are lower than the main terraces.

// Continue *under* the access lanes and stop under the back of the footways.
// No replacement of the mapped paths, kerbs or through roads. Keep the
// gaps to the next property, in particular the planting at Clifton Way.
const courts: Vec2[][] = [
  [
    [1457.7, 1191.6],
    [1463.7, 1193.9],
    [1504.6, 1204.7],
    [1502.9, 1213],
    [1462.4, 1203.5],
    [1454.7, 1200.3],
  ],
  [
    [1497.2, 1235.2],
    [1445.4, 1223.3],
    [1447, 1215.1],
    [1499, 1227.3],
  ],
  [
    [1442.5, 1234.5],
    [1463.5, 1239.5],
    [1461.9, 1248.1],
    [1440.4, 1243.1],
  ],
  [
    [1462.3, 1249.6],
    [1491.7, 1256.7],
    [1490.1, 1263.6],
    [1460.7, 1256.5],
  ],
  [
    [1423.5, 1273.5],
    [1426, 1261],
    [1481, 1274.5],
    [1478.8, 1286.8],
  ],
  [
    [1418.3, 1295.1],
    [1473.5, 1308.1],
    [1470.8, 1320.6],
    [1415.6, 1308.5],
  ],
  [
    [1404.6, 1362.8],
    [1411.7, 1327.2],
    [1421.2, 1329.4],
    [1414.9, 1364.8],
  ],
  [
    [1394.1, 1398.8],
    [1400.8, 1363.6],
    [1414.7, 1366.3],
    [1407.5, 1401.4],
  ],
  [
    [1381, 1447],
    [1390.2, 1399.9],
    [1407.5, 1403.2],
    [1399.7, 1450.7],
  ],
  [
    [1429.4, 1353],
    [1491.4, 1365.8],
    [1487.3, 1384.8],
    [1425.8, 1372.5],
  ],
  [
    [1418.3, 1400.7],
    [1422.2, 1381],
    [1484.5, 1393.4],
    [1480.9, 1412.8],
  ],
  [
    [1410.8, 1462.1],
    [1466.3, 1463.5],
    [1465.9, 1485.1],
    [1410.4, 1484.5],
  ],
  [
    [1409, 1509],
    [1409.5, 1492.3],
    [1466.4, 1493.1],
    [1466.1, 1510.6],
  ],
  [
    // Follow the inset kerb past w135859537. The back of the footway
    // meets the workshop at x 1406.7 here.
    [1406.6, 1546],
    [1465, 1547.3],
    [1464.5, 1565.4],
    [1406.5, 1563.8],
  ],
]

// Short banks of marked bays between loading aprons, parallel to the
// warehouse end returns. Leave the roller doors clear.
const parking: [Vec2, Vec2, number][] = [
  [[1443, 1371.6], [1437.7, 1370.5], 1],
  [[1456.3, 1374.1], [1451, 1373.1], 1],
  [[1433.5, 1387.9], [1441.4, 1389.4], 1],
  [[1466.1, 1394.3], [1474, 1395.8], 1],
  [[1427, 1478], [1421.6, 1477.9], 1],
  [[1445.5, 1478.3], [1437.4, 1478.1], 1],
  [[1434.7, 1499.5], [1442.8, 1499.7], 1],
  [[1431.9, 1558.9], [1440, 1559], -1],
]
export default {
  homes: {
    // Northern end. The U-shaped outline has two yards and a thin cross-link.
    w143731183: workshop(5, [10.7], 5.7, 6.9, 'grey'),
    w143731196: workshop(1, [8.1], 5.7, 7.1, 'cream', { 5: [10.6], 7: [8.2], 11: [11.3] }),
    w143731142: workshop(0, [4.6], 5.4, 6.8, 'cream'),
    w143731136: workshop(3, [8.6], 5.2, 6.6, 'grey', { 1: [3.1] }),
    w143731152: workshop(3, [9.4, 19.6], 5.7, 7.1, 'cream', { 1: [18.2] }),
    w143731163: workshop(1, [12.9], 5.7, 7.1, 'grey', { 3: [6.2, 18.8] }),
    w143731148: workshop(1, [11.1], 5.7, 7.1, 'cream', { 3: [12.7] }),
    // The stepped backs of the three west ranges face the railway.
    w143731178: workshop(0, [4.9, 21.1, 32.3], 5.2, 6.2, 'grey'),
    w143731176: workshop(0, [7.4, 21.5, 32.1], 5.1, 6.1, 'cream'),
    w143731184: workshop(0, [6.6, 14.1, 33.4, 43.4], 5.2, 6.3, 'green'),
    // Across Clifton Road the side streets feed pairs of facing ranges.
    w143731146: workshop(3, [9.4, 19.9, 34.6, 53.2], 5.8, 6.9, 'dark'),
    w143731128: workshop(7, [8.6, 22.2, 38.3, 52.4], 5.6, 7.1, 'grey'),
    w143731137: workshop(3, [9.8, 20.1, 38.1, 49.5], 5.1, 6.3, 'green'),
    w143731140: workshop(1, [4.5, 19.1, 36.7, 49.2], 5.1, 6.3, 'grey'),
    w135859537: workshop(3, [12.4, 22.4, 39.1, 48.9], 5.1, 6.3, 'dark'),
  },
  *paint(k) {
    for (const yard of courts) {
      pave(k, yard, -0.026, 'asphalt:#afaead')
      yield
    }
    for (const [a, b, s] of parking) {
      const dx = b[0] - a[0],
        dz = b[1] - a[1],
        d = Math.hypot(dx, dz)
      const n = Math.round(d / 2.65)
      for (let i = 0; i <= n; i++) {
        const p = (u: number, v: number): Vec2 => [
          a[0] + dx * (i / n + u / d) - (s * dz * v) / d,
          a[1] + dz * (i / n + u / d) + (s * dx * v) / d,
        ]
        pave(k, [p(0, 0), p(0.09, 0), p(0.09, 4.65), p(0, 4.65)], -0.018, '#d5d5c8')
      }
      yield
    }
  },
} satisfies Place
