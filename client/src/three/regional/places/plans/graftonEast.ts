import type { Vec2 } from '../../../../geo'
import { type Fittings, fittingSolids, fittingWalls, leafEnds, row, shrubSolids } from '../../graftonFittings'
import { point } from '../../graftonPlan'
import type { PlacePlan } from '../../places'
import { guards, parked, type Yard } from '../../yardPlan'

// The forecourt of the Grafton Centre towards East Road: the loop for deliveries with its island, the
// beds and hedges along the road, the brick store for bins and the loading yard below the square tower.
//
// Seen, all on https://www.geograph.org.uk/photo/ : 4312538 (18 January 2015) hedge along the road, zebra
// crossing, lamps and vans; 3998245 (6 April 2014) two trees and the low beds; 5337047 (30 March 2017) the store with
// its oversailing roof; 3998236 (6 April 2014) brick wall and trees north of the tower; 7826241
// (13 August 2024) guard rail on the central reservation, hedges and yard; 1811000 (13 April 2010) cycle stands.
// Measured: hedges, beds and store in the Environment Agency survey of 11 December 2019, moved up to 2 m
// where the mapped footway lies. Estimates: paving finish, places of lamps, cars and single shrubs.
export const facade = (from: number, to: number): Vec2[] =>
  Array.from({ length: to - from + 1 }, (_, i) => point(from + i))

/** Foot of the hedge along East Road, open at the crossing. */
const south: Vec2[] = [[1198.4, -228.2], [1204.6, -235], [1211, -241.8]] // prettier-ignore
const middle: Vec2[] = [[1218.7, -250.4], [1223, -255.6], [1227.3, -260.8]] // prettier-ignore
/** Beds with a low brick edge. */
export const beds: Vec2[][] = [
  [[1197.2, -228.4], [1199.4, -226.8], [1212.2, -240.9], [1210, -242.9]],
  [[1217.6, -250.9], [1219.4, -249.4], [1228.2, -260.2], [1226.4, -261.7]],
  [[1206.2, -281.4], [1212.4, -280.2], [1216.6, -278], [1218.9, -274.6], [1220.2, -275.5], [1217.5, -279.4], [1212.9, -281.8], [1206.4, -283]],
] // prettier-ignore
/** Planted island inside the loop, on both sides of the path across it. */
export const island: Vec2[][] = [
  [[1200.9, -265.2], [1209.9, -257.2], [1210.6, -260.2], [1208.6, -264.2], [1205, -265.6]],
  [[1199.3, -262.2], [1207.4, -255], [1203.2, -250.1], [1200.3, -250.4], [1199.1, -254.4]],
] // prettier-ignore

export const yard: Yard = {
  paving: [
    {
      ring: [
        [1141, -213.4],
        [1141, -221.2],
        ...facade(26, 51),
        [1245.2, -287.2],
        [1246.4, -285.8],
        [1243.6, -280.4],
        [1236, -268.1],
        [1211.8, -239.4],
        [1186.9, -209.6],
        [1180.6, -211.2],
        [1174.6, -205.6],
        [1168.6, -211.4],
        [1157.1, -214.4],
      ],
      finish: 'flags:#c4bfb4',
    },
    {
      ring: [
        point(48),
        point(49),
        point(50),
        [1237, -279.9],
        [1231.4, -273],
        [1227.2, -268.4],
        [1220.4, -266.3],
        [1219.2, -274.4],
        [1216.8, -278.2],
        [1212.4, -280.3],
        [1204.6, -281.6],
      ],
      finish: 'pavement:#b4b0a5',
      y: -0.027,
    },
    // Ground behind the wall north of the tower
    { ring: [[1245.4, -287.4], [1249.2, -297], [1253.9, -303.6], [1245, -309.2], [1240.4, -308], [1237.3, -307], [1238.3, -293.6]], finish: 'soil:#6b5a49' }, // prettier-ignore
    { ring: [[1181.2, -211.6], [1187.4, -210.4], [1194.4, -219.6], [1190.6, -219.8], [1186.4, -217.2], [1181.4, -217.4]], finish: 'grass:#7f9058' }, // prettier-ignore
    ...[...beds, ...island].map((ring) => ({ ring, finish: 'soil:#5f4f40', y: -0.012 })),
  ],
  edges: [
    { kind: 'leaves', line: south, height: 1.55, depth: 1.5, tint: '#5a7238' },
    { kind: 'hedge', line: middle, height: 1.05, depth: 1.2, tint: '#4c6a35' },
    { kind: 'leaves', line: [[1207, -282.2], [1212.6, -281], [1217, -278.6], [1219.4, -275.4]], height: 1.15, depth: 1, tint: '#6c8240' }, // prettier-ignore
    // Island: laurel at the back, lower planting towards the road
    { kind: 'leaves', line: [[1202, -264.7], [1205.2, -264.8], [1208, -263.4], [1209.7, -260]], height: 1, depth: 1.1, tint: '#7d9150' }, // prettier-ignore
    { kind: 'leaves', line: [[1200.4, -260.4], [1200.1, -254.6], [1201.2, -251.4]], height: 1.35, depth: 1.3, tint: '#56733b' }, // prettier-ignore
    { kind: 'hedge', line: [[1203, -251.4], [1206.3, -255.2]], height: 0.9, depth: 0.9, tint: '#4f6e38' }, // prettier-ignore
    // Brick wall from the tower to the next building
    { kind: 'wall', line: [[1245.6, -287.9], [1249.2, -297], [1253.6, -303.2]], height: 1.55, tint: 'brick:#b98a5e', coping: 'brick:#8a5f47' }, // prettier-ignore
    { kind: 'leaves', line: [[1182.4, -213], [1182.6, -216.2]], height: 1.4, depth: 1.2, tint: '#5f7a40' }, // prettier-ignore
  ],
  shrubs: [
    [1208.6, -272.7, 0.9, '#6f8a45'],
    [1242.6, -289.9, 1.1, '#587a4c'],
    [1246.6, -296.2, 1.3, '#6f8a45'],
    [1244.4, -299.4, 0.9, '#7f9061'],
    [1249.8, -301.6, 1.2, '#5d7f45'],
    [1189.2, -217.4, 1.1, '#6f8a45'],
    [1187.2, -213.2, 0.9, '#7f9061'],
  ],
  cars: [
    parked([1213.6, -285.6], [1213.8, -289], 2, 1.08),
    parked([1217, -285.8], [1217.2, -289], 2, 1.02),
    parked([1163.4, -225.9], [1159, -225.6], 0, 1.05),
  ],
}
export const fittings: Fittings = {
  lamps: [
    [1190.4, -266.2],
    [1190.6, -257.4],
    [1190.8, -249.6, 4.4],
    [1198, -273.6],
    [1206.6, -274.4],
    [1216.9, -266.8, 4.4],
    [1194.6, -226.6],
    [1176.4, -229.6, 4.4],
    [1164.4, -229.4, 4.4],
  ],
  posts: [...row([1190.6, -262.8], [1190.7, -260.4], 3), ...row([1204.4, -279.9], [1204.3, -281.2], 2)],
  stands: [[[1205.1, -282.8], [1204.9, -287], 6, [1, 0, 2, 1]]],
  litter: [[1191.4, -266.4 + 6, 0]],
  // Between the two carriageways
  rails: [
    [
      [1206.8, -218.2],
      [1219.2, -233.2],
    ],
    [
      [1221.8, -236.4],
      [1238.6, -257.6],
    ],
  ],
}
/** Zebra crossing over the loop, in line with the crossing of East Road. */
export const crossings: [Vec2, Vec2][] = [
  [
    [1210.4, -254.5],
    [1213.6, -251.6],
  ],
  [
    [1194.9, -267.9],
    [1197.6, -265.6],
  ],
]
const { walls: lines, solids: things } = guards(yard)
const solids = [...things, ...shrubSolids(yard)]
const walls = [...lines, ...leafEnds(yard)]

export default {
  bounds: [1137, -310, 1255, -205],
  homes: ['w921518305'],
  trees: [
    [1185.6, -214.6, 7.5, 5, 'Platanus'],
    [1209.4, -240.4, 9.5, 6.6, 'Platanus'],
    [1244.4, -292.6, 11, 9, 'Acer'],
    [1246.3, -301.4, 7, 4.4, 'Acer'],
  ],
  walls: [...walls, ...fittingWalls(fittings)],
  solids: [...solids, ...fittingSolids(fittings)],
} satisfies PlacePlan
