import type { Vec2 } from '../../../../geo'
import type { OpenFloor } from '../../homePlan'
import type { PlacePlan } from '../../places'
import { guards, plot, post, type Yard } from '../../yardPlan'
import { axis } from './ansteyFarm'

// The single OSM outline joins Dean and Fray across the entrance court.
// The Dec 2019 EA surface shows two separate roof plates. The east plate
// extends about six metres west of the short angled edge in the outline.
// Local +X faces along each front, +Z faces out to Madingley Road.
export const dean = { ...axis([-2037.9, -1062.8], -0.089), width: 19.2, depth: 20.2, floor: 0.97 }
export const fray = { ...axis([-2011.92, -1074.52], -0.472), width: 25.95, depth: 20.3, floor: 0.52 }
export const redwoodsGround: OpenFloor = {
  solid: [dean, fray].map(({ at, yaw, width, depth }) => plot(at(width / 2, -depth / 2), yaw, width, depth)),
  walks: [],
  ceilings: [],
}

// End the private ramp round the bend, beyond the last point of
// w979181625. Both radii leave its whole service lane clear.
export const inner: Vec2[] = [
  [-2013.53, -1048.85],
  [-2013.16, -1049.53],
  [-2013.06, -1050.2],
  [-2013.25, -1051.05],
  [-2013.76, -1052.62],
  [-2014.4, -1054.42],
  [-2015.06, -1055.5],
  [-2015.95, -1056.16],
  [-2017.01, -1056.54],
]
export const outer: Vec2[] = [
  [-2008, -1048.84],
  [-2007.56, -1049.72],
  [-2007.19, -1051.12],
  [-2007.18, -1052.61],
  [-2007.56, -1054.5],
  [-2008.35, -1056.28],
  [-2009.5, -1057.88],
  [-2010.97, -1059.29],
  [-2012.74, -1060.39],
  [-2014.82, -1061.17],
  [-2017.01, -1061.52],
]
export const end: Vec2[] = [inner.at(-1)!, outer.at(-1)!]
export const store = axis([-2035.61, -1054.83], -0.106)
export const cycleNotice = store.at(-3.28, 2.73)
export const pathLights: Vec2[] = [
  [-2016.87, -1049.42],
  [-2018.22, -1054.54],
  [-2022.53, -1055.69],
  [-2026.09, -1055.47],
]
export const lamp: Vec2 = [-2013.52, -1033.65]
export const notice: Vec2 = [-2025.36, -1033.65]
export const bollard: Vec2 = [-2026.08, -1034.68]
export const serviceGate: Vec2[] = [
  [-2013.49, -1027.05],
  [-2022.88, -1028.28],
  [-2025.06, -1012.51],
]
export const westRail: Vec2[] = [
  [-2049.34, -1035.91],
  [-2050.67, -1025.53],
  [-2048.34, -1017.1],
]

export const yards: Yard = {
  edges: [
    // The dark, clipped return beside the utility gate, and the looser
    // planting to the east of the lamp on the south side of the road.
    {
      kind: 'privet',
      line: [
        [-2021.04, -1028.1],
        [-2020.26, -1033.43],
      ],
      depth: 1.68,
      height: 1.14,
      tint: '#607341',
    },
    {
      kind: 'leaves',
      line: [
        [-2014.58, -1031.69],
        [-2009.67, -1030.96],
      ],
      depth: 1.74,
      height: 2.11,
      tint: '#5d733f',
    },
    {
      kind: 'hedge',
      line: [
        [-2051.92, -1035.5],
        [-2052.79, -1027.13],
      ],
      depth: 1.48,
      height: 1.95,
      tint: '#708441',
    },
    // Timber garden boundaries either side of the apartments.
    {
      kind: 'board',
      line: [
        [-2042.72, -1052.48],
        [-2038.72, -1085.94],
      ],
      height: 1.82,
      tint: '#8a765a',
    },
    {
      kind: 'palings',
      line: [
        [-2005.1, -1047.26],
        [-2002.68, -1053.95],
      ],
      height: 1.74,
      tint: '#ac7846',
    },
    {
      kind: 'hedge',
      line: [
        [-2002.17, -1046.95],
        [-1982.23, -1044.59],
      ],
      height: 1.83,
      depth: 1.6,
      tint: '#6b813d',
    },
    {
      kind: 'hedge',
      line: [
        [-2040.37, -1050.83],
        [-2029.01, -1049.48],
      ],
      height: 0.32,
      depth: 0.71,
      tint: '#778b43',
    },
    {
      kind: 'leaves',
      line: [
        [-2027.53, -1049.36],
        [-2017.55, -1048.36],
      ],
      height: 0.64,
      depth: 0.89,
      tint: '#586e3a',
    },
  ],
}
const { walls } = guards(yards)
export default {
  bounds: [-2057, -1089, -1981, -1009],
  homes: ['w860345525'],
  walls: [
    ...walls,
    ['inner', inner, 0.24, 1.1],
    ['outer', outer, 0.24, 1.1],
    ['parking', end, 0.18, 1.98],
    ['service', serviceGate, 0.12, 2.12],
    ['west', westRail, 0.13, 1.42],
  ],
  solids: [
    ['dean-steps', plot(dean.at(dean.width + 1.3, -dean.depth / 2), dean.yaw, 2.6, 3.37), 1.02],
    ['fray-steps', plot(fray.at(-1.3, -fray.depth / 2), fray.yaw, 2.6, 3.37), 1.03],
    ['store', plot(store.origin, store.yaw, 10.74, 2.83), 2.16],
    ['cycle-notice', post(cycleNotice, 0.1), 1.79],
    ['lamp', post(lamp, 0.17), 6.4],
    ['notice', plot(notice, Math.PI - 0.13, 0.96, 0.1), 1.43],
    ['post', post(bollard, 0.13), 0.84],
    ...pathLights.map((at, i): [string, ReturnType<typeof post>, number] => [
      'light-' + i,
      post(at, 0.17),
      0.62,
    ]),
  ],
  // Indicative genera and mature crowns. Keep both drives, the path
  // beside the store and the centre of the court open.
  trees: [
    [-2025.55, -1027.65, 11.9, 7.85, 'Acer'],
    [-2013.52, -1030.92, 6.46, 4.68, 'Taxus'],
    [-2051.38, -1027.88, 10.15, 6.3, 'Acer'],
    [-2053.74, -1022.3, 9.8, 6.4, 'Crataegus'],
    [-2051.15, -1017.39, 8.62, 5.53, 'Acer'],
    [-2055.71, -1015.3, 10.89, 7.65, 'Acer'],
    [-2042.35, -1060.52, 7.73, 5.71, 'Acer'],
    [-2045.12, -1067.7, 11.21, 6.92, 'Taxus'],
    [-2041.11, -1076.62, 9.05, 6.51, 'Taxus'],
    [-2038.1, -1087.3, 11.7, 8.3, 'Acer'],
    [-2015.78, -1086.52, 13.2, 7.85, 'Betula'],
    [-2012.26, -1090.84, 10.6, 6.45, 'Acer'],
    [-2008.56, -1094.21, 8.2, 6.1, 'Taxus'],
    [-1994.36, -1093.47, 15.35, 6.51, 'Metasequoia'],
    [-1987.19, -1091.8, 17.82, 7.26, 'Metasequoia'],
    // Mature cedar west of the Redwoods entrance. Estimate the spread
    // above the footway from https://www.geograph.org.uk/photo/6480931
    // and https://www.geograph.org.uk/photo/6638976, both in 2020.
    [-2021.25, -1051.14, 14.62, 10.54, 'Cedrus'],
    [-2014.08, -1049.73, 3.88, 1.55, 'Amelanchier'],
    [-1999.73, -1050.02, 8.95, 6.51, 'Salix'],
    [-1990.83, -1047.03, 11.12, 7.9, 'Taxus'],
    [-1985.28, -1052.36, 10.86, 7.94, 'Acer'],
    [-1981.7, -1060.9, 11.37, 8.25, 'Acer'],
    [-1976.76, -1076.21, 13.83, 8.54, 'Taxus'],
  ],
} satisfies PlacePlan
