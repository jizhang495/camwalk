import type { Vec2 } from '../../../geo'
import type { Place } from '../placePainters'
import { pave, shrub } from '../placeParts'

// Short links between the staggered garage fronts in streets/w3997877
// and the bends in the Dec 2026 OSM access lines. Ends and finishes
// estimated. Keep these below the drives and paths they run up to.
// The mixture of shrubs and hardstanding follows the same South Newnham
// evidence as the houses. Individual planting is conjectural.
const block = 'herringbone:#b9a493'
const tar = 'asphalt:#8f8c88'
const aprons: [string, Vec2[]][] = [
  // w176195871 and w176195865. The two shutters stand back on the north
  // sides of the houses. Turn their drives towards the existing breaks.
  [
    tar,
    [
      [-1582.53, 263.7],
      [-1582.06, 260.56],
      [-1576.94, 261.35],
      [-1573.82, 265.71],
      [-1577.13, 266.11],
      [-1578.94, 264.2],
    ],
  ],
  [
    block,
    [
      [-1584.14, 248.04],
      [-1583.35, 243.43],
      [-1578.42, 244.32],
      [-1573.1, 251.76],
      [-1576.45, 252.04],
      [-1579.89, 248.87],
    ],
  ],
  // w176195874. Join the east-facing garage and path to the private
  // spur w432922460. The garage is north of the path, round the corner.
  [
    block,
    [
      [-1575.06, 213.03],
      [-1574.45, 209.13],
      [-1569.2, 210.24],
      [-1568.02, 215.9],
      [-1569.52, 220.91],
      [-1572.2, 220.02],
      [-1571.26, 213.67],
    ],
  ],
  // w176195841. A single shutter beside the door at the other spur.
  [
    tar,
    [
      [-1567.6, 205.07],
      [-1564.87, 205.47],
      [-1561.78, 210.12],
      [-1564.41, 211.3],
      [-1567.22, 208.1],
    ],
  ],
  // w1050828643. Last bend of w1050828642 towards the two shutters
  // and the recessed entrance. Retain the planted strip on its west.
  [
    block,
    [
      [-1558.55, 184.23],
      [-1557.4, 179.83],
      [-1556.2, 179.97],
      [-1551.64, 182.49],
      [-1552.33, 187.26],
      [-1555.56, 187.04],
    ],
  ],
  // w176195884 and w176195844. Bridge the narrow wedges at the
  // separate footpath w433457234 without projecting into Gough Way.
  [
    tar,
    [
      [-1548.8, 231.48],
      [-1545.75, 231.9],
      [-1545.98, 233.74],
      [-1548.91, 232.91],
    ],
  ],
  [
    block,
    [
      [-1539.94, 228.66],
      [-1537, 229.1],
      [-1538.53, 238.06],
      [-1541.36, 237.4],
    ],
  ],
  [
    block,
    [
      [-1529.14, 218.24],
      [-1525.19, 218.92],
      [-1527.22, 229.37],
      [-1530.36, 233.26],
    ],
  ],
  // w176195858. The two lanes run together at the head of the way.
  [
    tar,
    [
      [-1510.06, 187.97],
      [-1507.65, 188.47],
      [-1504.5, 196.42],
      [-1507.3, 196.11],
      [-1507.77, 194.85],
      [-1509.03, 191.39],
      [-1510.6, 190.82],
    ],
  ],
  [
    tar,
    [
      [-1511.25, 194.29],
      [-1507.77, 194.85],
      [-1507.3, 196.11],
      [-1511.35, 195.37],
    ],
  ],
  // w176195868. The north pavement of Dane Drive turns away from
  // the house towards the east. Keep both strips behind the kerb.
  [
    block,
    [
      [-1493.69, 218.56],
      [-1492.64, 218.64],
      [-1492.88, 220.66],
      [-1493.87, 220.07],
    ],
  ],
  [
    block,
    [
      [-1488.98, 218.98],
      [-1485.9, 219.28],
      [-1486.32, 223.59],
      [-1489.32, 223.22],
    ],
  ],
]

export default {
  *paint(k) {
    for (const [finish, ring] of aprons) {
      pave(k, ring, -0.026, finish)
      yield
    }
    shrub(k, -1576.6, 257.1, 0.92)
    shrub(k, -1577.35, 256.62, 0.75, '#68824b')
    shrub(k, -1559.45, 202.2, 0.72)
    shrub(k, -1552.53, 221.64, 1.05, '#496c3f')
    yield
    shrub(k, -1533.1, 223.5, 0.88)
    shrub(k, -1532.34, 223.07, 0.68, '#718753')
    shrub(k, -1515.41, 197.85, 0.9)
    shrub(k, -1491.58, 216.44, 0.79)
  },
} satisfies Place
