import type { Vec2 } from '../../../geo'
import { workshop } from '../cliftonWorkshops'
import type { Place } from '../placePainters'
import { pave } from '../placeParts'

// North-east end of Clifton Road Industrial Estate. OSM 16 Dec 2026
// (w23911336 and the short concrete drives) locates the loading faces.
// EA 1 m eaves and ridge ranges except w1573740905, where the single
// 5.9 m level is taken near the middle of the shallow roof. JLL/Bidwells
// estate brochure, March 2024, for construction and arrangement. Shutter
// centres, colours, yard limits and the markings are estimates.
// https://www.clifton-road-cambridge.co.uk/wp-content/uploads/2024/03/clifton-road-brochure.pdf
// Mate the side strips to cliftonEstate, leaving its service ways
// and the raised pavements on Clifton Road in charge of walking height.
const aprons: Vec2[][] = [
  [
    [1482.8, 1142.4],
    [1518.8, 1151.5],
    [1516.4, 1165.6],
    [1486.6, 1158.4],
    [1481, 1155.4],
  ],
  [
    [1520.3, 1152.1],
    [1550.1, 1159.2],
    [1546.8, 1172.3],
    [1536.1, 1173.3],
    [1517.2, 1165.9],
  ],
  [
    [1512, 1183.5],
    [1515.5, 1171.4],
    [1530.7, 1175.2],
    [1534.5, 1180.4],
    [1532.6, 1188.6],
  ],
  [
    [1506.2, 1205.9],
    [1527.2, 1210.8],
    [1524.8, 1222],
    [1503, 1216.6],
  ],
  [
    [1499.2, 1235.7],
    [1501.5, 1224.5],
    [1522.8, 1229.9],
    [1520.2, 1240.9],
  ],
  [
    [1493.9, 1257.3],
    [1514.8, 1262.4],
    [1512.2, 1273.9],
    [1490.8, 1268.3],
  ],
  [
    [1480.3, 1287.2],
    [1483.4, 1272.3],
    [1510.4, 1279],
    [1506.6, 1293.6],
  ],
  [
    [1474.8, 1308.8],
    [1501.1, 1315.5],
    [1498.8, 1322.1],
    [1484.5, 1324.6],
    [1473.2, 1322.1],
  ],
]

// The office car park runs alongside the west wall of Rustat House.
// Use the lanes between the three cross drives for the bay markings.
const parking: [Vec2, Vec2][] = [
  [
    [1554.4, 1174.1],
    [1552.1, 1183.3],
  ],
  [
    [1550, 1190.5],
    [1547.6, 1200.2],
  ],
  [
    [1545.8, 1207.6],
    [1542.6, 1220.3],
  ],
  [
    [1567.8, 1177.1],
    [1565.3, 1186.6],
  ],
  [
    [1563.3, 1193.9],
    [1560.9, 1203.3],
  ],
  [
    [1559.1, 1211],
    [1556.6, 1220.4],
  ],
]
export default {
  homes: {
    w143731165: workshop(3, [13.8, 22.9], 5.7, 6.8, 'grey'),
    w1573740905: workshop(3, [13.1], 5.38, 6.42, 'cream'),
    w143731157: workshop(3, [12.2], 5.6, 7.1, 'grey', { 1: [8.3] }),
    w143731171: workshop(1, [11.2], 5.7, 7.1, 'dark', { 3: [8.7] }),
    w143731160: workshop(1, [11.9], 5.8, 7.2, 'cream', { 3: [11.9] }),
  },
  *paint(k) {
    for (const apron of aprons) {
      pave(k, apron, -0.026, 'asphalt:#afaead')
      yield
    }
    pave(
      k,
      [
        [1558, 1156.3],
        [1589.6, 1153.7],
        [1567.9, 1240.2],
        [1557.3, 1237.6],
        [1558.8, 1231.6],
        [1538.5, 1229.6],
        [1544.4, 1205.2],
        [1548.5, 1186.1],
      ],
      -0.033,
      'asphalt:#a8a6a0'
    )
    yield
    for (const [a, b] of parking) {
      const dx = b[0] - a[0],
        dz = b[1] - a[1],
        d = Math.hypot(dx, dz)
      const n = Math.round(d / 2.45)
      for (let i = 0; i <= n; i++) {
        const at = (u: number, v: number): Vec2 => [
          a[0] + dx * (i / n + u / d) + (dz * v) / d,
          a[1] + dz * (i / n + u / d) - (dx * v) / d,
        ]
        pave(k, [at(0, 0), at(0.085, 0), at(0.085, 4.5), at(0, 4.5)], -0.023, '#e0dfd1')
      }
      yield
    }
  },
} satisfies Place
