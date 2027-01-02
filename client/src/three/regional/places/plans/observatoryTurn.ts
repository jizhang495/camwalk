import type { Vec2 } from '../../../../geo'
import { boxAt, ruler, solids } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Travel east on w44143174. Zero at the crossing to the Park and Cycle,
// where the northern path w1113776304 and w1453868082 meet the road.
export const axis: Vec2[] = [
  [-1618.8, -952.7],
  [-1581.3, -944.6],
  [-1550, -936.9],
  [-1532.1, -931.7],
  [-1494.4, -917.4],
]
const road = ruler(axis)
export const crossing = road.long - Math.hypot(37.7, 14.3)
export const at = (s: number, r = 0) => road.at(s + crossing, r)
export const turn = (s: number) => road.yaw(s + crossing)
export const noses = [-2.65, 2.65]
export const lamps: [x: number, z: number, yaw: number][] = [
  [...at(-45.7, -4.56), turn(-45.7)],
  [...at(-65.7, 5.95), turn(-65.7) + Math.PI],
  [...at(-21.7, 4.32), turn(-21.7) + Math.PI],
  [-1520.88, -937.93, -0.33],
  [...at(20.3, 4.49), turn(20.3) + Math.PI],
]

// n24655679, VR pillar CB3 123. The wall faces south and has a raised
// return at the right. Offsets from the post box and drive estimated
// from Mark Hurn, 21 March 2007. Keep the service lane permissive.
// https://www.geograph.org.uk/photo/372588
// https://www.geograph.org.uk/photo/372585
export const pillar: Vec2 = [-1511.94, -937.95]
export const plate: Vec2 = [-1513.22, -940.66]
export const gate: Vec2 = [-1516.84, -943.22]
export const edge: Vec2 = [-1514.82, -941.02]
export const guides: Vec2[] = [-1, 1].map((side): Vec2 => [gate[0] + side * 2.04, gate[1]])
export const limit: Vec2 = [-1519.34, -944.2]

export default {
  bounds: [-1620, -977, -1491, -911],
  ways: ['w44143174'],
  solids: [
    ...solids.posts(
      'column',
      lamps.map(([x, z]): Vec2 => [x, z]),
      0.19,
      9.4
    ),
    ...solids.posts(
      'bollard',
      noses.map((s) => at(s)),
      0.34,
      1.08
    ),
    ['pillar', boxAt(pillar, 0, 0.51, 0.51), 1.52],
    ['plate', boxAt(plate, 0, 2.92, 0.32), 1.28],
    ['reader', boxAt(edge, 0, 0.18, 0.19), 1.1],
    ['limit', boxAt(limit, 0, 0.12, 0.12), 1.55],
    ...guides.map((p, i): [string, ReturnType<typeof boxAt>, number] => [
      'guide-' + i,
      boxAt(p, 0, 0.28, 0.76),
      1.04,
    ]),
  ],
  walls: [
    // Northern verge. Break at the drive and curve behind the post box.
    [
      'bank',
      [
        [-1547.84, -946.29],
        [-1535.42, -942.98],
        [-1525.07, -939.98],
        [-1521.39, -939.38],
      ],
      1.25,
      2.01,
    ],
    [
      'west',
      [
        [-1520.78, -939.52],
        [-1520.65, -944.4],
        [-1519.93, -948.25],
        [-1519.94, -958.48],
        [-1520.25, -974.71],
      ],
      1.52,
      2.56,
    ],
    [
      'east',
      [
        [-1514.24, -974.76],
        [-1514.07, -958.48],
        [-1513.88, -948.04],
        [-1512.47, -941.65],
      ],
      1.3,
      2.21,
    ],
    [
      'ivy',
      [
        [-1511.25, -940.71],
        [-1510.49, -936.93],
        [-1509.52, -935.21],
        [-1506.16, -933.7],
        [-1496.73, -929.48],
        [-1492.74, -927.62],
      ],
      1.27,
      2.11,
    ],
    // Southern bank behind w1453868083. Leave both entrances open.
    [
      'south',
      [
        [-1531.21, -922.46],
        [-1517.5, -917.1],
        [-1508.29, -913.08],
      ],
      1.36,
      1.81,
    ],
  ],
  // Extend the existing clerkRoadside canopy along Observatory Drive.
  // TL4055, 2019 surface peaks. Genera and growth since then estimated.
  trees: [
    [-1539.1, -945.3, 12.3, 8.1, 'Acer'],
    [-1520.86, -945.72, 13.1, 10.3, 'Quercus'],
    [-1519.94, -955.86, 10.9, 7.8, 'Taxus'],
    [-1521.96, -964.73, 8.71, 8.4, 'Acer'],
    [-1520.38, -971.11, 12.2, 10.49, 'Quercus'],
    [-1513.73, -967.87, 9.14, 8.87, 'Fraxinus'],
    [-1510.58, -962.3, 8.73, 7.1, 'Acer'],
    [-1511.36, -954.66, 8.57, 6.8, 'Acer'],
    [-1510.25, -942.69, 8.1, 7.3, 'Taxus'],
    [-1507.57, -946.81, 7.4, 7, 'Acer'],
    [-1506.78, -936.24, 5.9, 5.5, 'Prunus'],
    [-1500.17, -940.81, 8.2, 6.5, 'Quercus'],
    [-1496.74, -931.15, 8.49, 7.47, 'Acer'],
  ],
} satisfies PlacePlan
