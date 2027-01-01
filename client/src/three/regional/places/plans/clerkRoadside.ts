import type { PlacePlan } from '../../places'

type Post = [x: number, z: number, yaw: number]
type Solid = NonNullable<PlacePlan['solids']>[number]

export const lamps: Post[] = [
  [-1701, -952.99, 3.08],
  [-1662, -950.38, 3.03],
  [-1627, -946.25, 2.98],
  [-1688, -973.4, -0.16],
  [-1650.5, -966.6, -0.18],
  [-1614, -960.65, -0.19],
]
export const keepLeft: Post[] = [
  [-1703.5, -963.72, -1.69],
  [-1690.28, -962.2, 1.45],
  [-1671.86, -959.9, -1.68],
  [-1657.6, -958.36, 1.46],
]
export const giveWay: Post = [-1502.44, -902.72, -0.19]
export const cornerLamp: Post = [-1502.74, -897.65, -1.35]
export const streetName: Post = [-1504.55, -904.68, 2.27]

const post = (name: string, [x, z]: Post, h: number, r = 0.08): Solid => [
  name,
  [
    [x - r, z - r],
    [x + r, z - r],
    [x + r, z + r],
    [x - r, z + r],
  ],
  h,
]
const ways = ['w241704360', 'w241704362', 'w135602857']

export default {
  bounds: [-1726, -986, -1495, -862],
  // The two westbound ways and the one eastbound way overlap before
  // merging at w44143174. Keep each kerb flush with its mapped path.
  ways,
  unraised: ways,
  trees: [
    // North of the cycle path, set back from the opening to Madingley Rise.
    [-1711.5, -982, 13.5, 11, 'Fraxinus'],
    [-1701.7, -978, 12, 8, 'Taxus'],
    [-1705, -980.1, 16, 12, 'Quercus'],
    [-1690, -976.8, 11, 8, 'Acer'],
    [-1678, -972, 8.5, 6, 'Prunus'],
    [-1672, -972, 10, 8, 'Acer'],
    [-1665, -979, 14, 10, 'Fraxinus'],
    [-1656, -972, 18, 12, 'Quercus'],
    [-1646, -975, 17.5, 12, 'Fraxinus'],
    [-1637, -970, 10, 7, 'Taxus'],
    [-1625, -974, 18, 12, 'Quercus'],
    [-1621, -964, 9.5, 7, 'Acer'],
    [-1613, -966, 12, 9, 'Fraxinus'],
    [-1605, -962, 9, 7.5, 'Prunus'],
    [-1592, -958.8, 10, 8.5, 'Acer'],
    [-1582, -956.2, 10, 8, 'Fraxinus'],
    [-1569, -952.1, 13, 10, 'Quercus'],
    [-1560, -950.1, 11, 9, 'Acer'],
    [-1544, -946, 10.5, 9, 'Fraxinus'],
    [-1533, -944, 12.5, 10, 'Quercus'],
    [-1524, -941, 11, 8.5, 'Acer'],
    // Screen along the path behind the Whittle. The pitched crowns of
    // evergreens break the low line of growth along the laboratory bank.
    [-1723.2, -951.7, 12, 9, 'Acer'],
    [-1716, -951.2, 13.5, 9.5, 'Taxus'],
    [-1710, -952.3, 18.5, 11, 'Quercus'],
    [-1706.7, -950, 10, 7.5, 'Acer'],
    [-1696, -950.4, 8, 7, 'Taxus'],
    [-1689, -948.6, 7, 6.5, 'Acer'],
    [-1680.8, -948.8, 6.5, 5.5, 'Prunus'],
    [-1671, -948, 7.5, 6, 'Acer'],
    [-1665, -947.6, 7, 7.5, 'Crataegus'],
    [-1659, -947, 6, 7, 'Prunus'],
    [-1650, -945, 6.5, 6, 'Acer'],
    [-1636, -944.2, 6.5, 5, 'Prunus'],
    [-1629, -943, 7, 6, 'Acer'],
    [-1617, -942, 6, 6, 'Crataegus'],
    [-1602, -941.4, 12.5, 9, 'Acer'],
    // Two breaks in the belt for the steps and the cycle crossing.
    [-1586, -936.1, 11, 9, 'Acer'],
    [-1581, -928, 6, 5.5, 'Prunus'],
    [-1575, -932.7, 8, 7, 'Acer'],
    [-1568, -930.6, 8, 7, 'Fraxinus'],
    [-1560, -929, 10, 8, 'Acer'],
    [-1550, -925.8, 11.5, 9.5, 'Fraxinus'],
    [-1544, -921, 9, 7, 'Acer'],
    [-1537, -917.6, 6, 6, 'Prunus'],
    [-1524, -918, 8.5, 7.5, 'Acer'],
    [-1516, -913, 8, 8, 'Fraxinus'],
    [-1510, -911, 8.5, 7, 'Prunus'],
    // More open ground at the north-east corner of the locker court.
    [-1514.4, -899.6, 9, 8, 'Acer'],
    [-1510.8, -895.1, 9.5, 8, 'Prunus'],
    [-1507.7, -904.6, 10.5, 8, 'Acer'],
    [-1506.5, -895.3, 10.5, 9, 'Fraxinus'],
    [-1504, -889.8, 7.5, 6.5, 'Prunus'],
    [-1509.3, -889.1, 9, 7, 'Acer'],
    [-1505.4, -901.6, 9.5, 7, 'Acer'],
    [-1521.6, -899.4, 10, 8, 'Acer'],
    [-1516, -885.4, 9.5, 7.5, 'Fraxinus'],
    [-1519.6, -881.1, 9, 7, 'Acer'],
    [-1508, -882.6, 8, 6, 'Prunus'],
    [-1516.6, -894.2, 8.5, 7, 'Acer'],
  ],
  walls: [
    [
      'field',
      [
        [-1714.8, -978.7],
        [-1697.6, -975.7],
      ],
      0.13,
      1.16,
    ],
    [
      'lockers',
      [
        [-1523.2, -893.5],
        [-1530.3, -862.5],
      ],
      0.08,
      1.6,
    ],
    [
      'whittle',
      [
        [-1679, -950.65],
        [-1692.5, -951.53],
        [-1700.7, -951.9],
        [-1713.6, -952.9],
        [-1725.6, -953.4],
      ],
      1.25,
      2.1,
    ],
    [
      'bank',
      [
        [-1596, -940.7],
        [-1614, -944],
        [-1634.2, -947.5],
        [-1657, -949.4],
        [-1679, -950.65],
      ],
      1.1,
      1.55,
    ],
    [
      'cycle',
      [
        [-1540, -924.7],
        [-1568, -934.25],
        [-1588.3, -939.8],
      ],
      1.35,
      1.8,
    ],
  ],
  solids: [
    ...lamps.map((p, i) => post('lamp-' + i, p, 9.3)),
    ...keepLeft.map((p, i) => post('bollard-' + i, p, 1, 0.16)),
    post('give-way', giveWay, 4.7),
    post('path-light', cornerLamp, 4.6),
    [
      'street-name',
      [
        [-1504, -904.15],
        [-1505.02, -905.31],
        [-1505.11, -905.22],
        [-1504.09, -904.06],
      ],
      1.66,
    ],
  ],
} satisfies PlacePlan
