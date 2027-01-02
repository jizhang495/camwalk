import type { Vec2 } from '../../../../geo'
import { boxAt, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// The sign faces the bend at the entrance to Lansdowne Road. Both it and
// the green box behind it stand off the cycle path and the lowered kerb.
// https://www.geograph.org.uk/photo/1614407 (10 December 2009)
export const sign: Vec2 = [-2085.56, -1056.83]
export const box: Vec2 = [-2084.73, -1056.95]
export const yaw = -1.21

// Lamp positions estimated from the spacing along Madingley Road in
// Geograph 1614407 and 6761422. Keep the path to Transport House and
// the drives to the substation, cottages and The Redwoods open.
export const lamps: [x: number, z: number, yaw: number][] = [
  [-2123, -1058.1, -0.073],
  [-2067.93, -1053.26, -0.093],
  [-2029.62, -1048.97, -0.093],
  [-1986.7, -1040.84, -0.19],
  [-2100.5, -1041.52, 3.07],
  [-2064.9, -1038.3, 3.05],
  [-1980.7, -1027.4, 2.95],
]

export default {
  bounds: [-2142, -1068, -1962, -1021],
  solids: [
    ['street-name', boxAt(sign, yaw, 1.83, 0.12), 1.21],
    ['cabinet', boxAt(box, yaw, 0.51, 0.39), 0.83],
    ...solids.posts(
      'lamp',
      lamps.map(([x, z]): Vec2 => [x, z]),
      0.19,
      9.4
    ),
  ],
  // The clipped garden curves back along the east edge of Lansdowne
  // Road. Understorey runs further west on the far side of the road.
  walls: [
    [
      'garden',
      [
        [-2081.56, -1066.1],
        [-2083.92, -1060.38],
        [-2083.78, -1057.37],
        [-2082.64, -1056.16],
        [-2080.9, -1055.81],
        [-2066.3, -1054.04],
      ],
      1.27,
      1.58,
    ],
    [
      'garden-east',
      [
        [-2066.3, -1054.04],
        [-2052.74, -1053.36],
        [-2043.44, -1051.8],
      ],
      1.47,
      2.15,
    ],
    [
      'garden-west',
      [
        [-2139, -1060.05],
        [-2116.8, -1059.28],
        [-2103, -1058.5],
        [-2098.29, -1058.15],
        [-2096.85, -1059.5],
        [-2095.58, -1063.89],
      ],
      1.42,
      1.86,
    ],
    [
      'paddock',
      [
        [-2052.44, -1035.37],
        [-2084.6, -1039.08],
        [-2115.5, -1041.75],
        [-2139.7, -1043.09],
      ],
      1.4,
      1.86,
    ],
    [
      'rise',
      [
        [-1981.92, -1044.46],
        [-1971.85, -1043.42],
        [-1964.4, -1042.59],
      ],
      1.37,
      2.13,
    ],
    [
      'cottage',
      [
        [-1965.7, -1023.3],
        [-1970.9, -1024.79],
        [-1979.11, -1026.65],
      ],
      1.26,
      1.94,
    ],
  ],
  // Approximate peaks from the 11 December 2019 Environment Agency
  // survey, TL4055. Allow for growth and interlocking crowns. Genera
  // are estimates. No trees on the open walks to either cottage.
  trees: [
    [-2134.9, -1061.8, 5.2, 5.7, 'Crataegus'],
    [-2128.2, -1072.3, 8.8, 7.9, 'Acer'],
    [-2121, -1072.5, 13.2, 9, 'Quercus'],
    [-2115.5, -1071.6, 12.1, 8.1, 'Acer'],
    [-2122.1, -1061.2, 8.3, 7, 'Taxus'],
    [-2113, -1061.2, 8.7, 7.6, 'Malus'],
    [-2106, -1060.5, 8.9, 7, 'Acer'],
    [-2101, -1064.1, 10.3, 7.5, 'Taxus'],
    [-2098.1, -1069.2, 7.64, 5.8, 'Acer'],
    [-2082.7, -1061.22, 4.21, 4.2, 'Crataegus'],
    [-2076.3, -1059, 6.6, 6.4, 'Prunus'],
    [-2072.8, -1060.6, 6.5, 6.9, 'Acer'],
    [-2066.4, -1056.53, 4.8, 4.5, 'Taxus'],
    [-2058.8, -1057.4, 10.97, 8, 'Fraxinus'],
    [-2053.3, -1055.6, 10.6, 7.5, 'Acer'],
    [-2048, -1062.1, 8.2, 7, 'Acer'],
    [-2045.2, -1055.61, 6.1, 5.9, 'Crataegus'],
    [-1975.1, -1046.5, 13.2, 9.1, 'Acer'],
    [-1967, -1046.1, 15.2, 8.8, 'Taxus'],
    [-2137.8, -1039.4, 5.1, 5.5, 'Crataegus'],
    [-2129.4, -1038.5, 6, 6.4, 'Crataegus'],
    [-2121.5, -1039.1, 7.3, 6.8, 'Acer'],
    [-2118.9, -1041.15, 8.2, 6, 'Taxus'],
    [-2110.08, -1040.08, 9, 8.02, 'Acer'],
    [-2101.5, -1038.45, 12.5, 9.3, 'Fraxinus'],
    [-2096.25, -1036.5, 6, 6.8, 'Crataegus'],
    [-2087.7, -1034.65, 8.2, 7.6, 'Acer'],
    [-2081, -1035.04, 8.5, 8.5, 'Taxus'],
    [-2073.9, -1034.94, 10.2, 7.4, 'Acer'],
    [-2064.4, -1034.16, 8.4, 7.24, 'Crataegus'],
    [-2058, -1033.07, 6.7, 6.9, 'Acer'],
    [-1977.68, -1024.95, 7.4, 6.2, 'Prunus'],
    [-1970.07, -1023.82, 10.46, 8.52, 'Acer'],
    [-1968.66, -1018.62, 11, 8.9, 'Taxus'],
  ],
} satisfies PlacePlan
