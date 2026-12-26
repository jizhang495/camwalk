import type { Vec2 } from '../../../../geo'
import { type Fittings, fittingSolids, fittingWalls, leafEnds, row, shrubSolids } from '../../graftonFittings'
import { north, point } from '../../graftonPlan'
import type { PlacePlan } from '../../places'
import { guards, parked, plot, type Yard } from '../../yardPlan'

// The way into the Grafton East car park from East Road, its exit lanes round the ramp drum, and the
// lane from there to Wellington Street.
//
// Seen: https://www.geograph.org.uk/photo/8389328 (9 August 2026), 6003601 (6 November 2018) and 4904555
// (10 April 2016) on the same site: tarmac from wall to wall, yellow height gantry, ticket machines, the
// parking sign, black bollards beside the bays at the tower, and tall bushes on the north side.
// Measured: trees and bushes in the Environment Agency survey of 11 December 2019, moved 2 m west to the
// mapped outlines. Estimates: the islands, the machines, painted lines, and all cars and bins.
const drum = Array.from({ length: 12 }, (_, i): Vec2 => point(65 - i))

/** Kerbed island between the lanes in and out. */
export const island: Vec2[] = [[1244.4, -353.2], [1251.4, -352.2], [1252.6, -353.2], [1251.6, -354.4], [1244.4, -355.2]] // prettier-ignore
/** Posts of the yellow gantry, from south to north. */
export const gantry: Vec2[] = [[1241.4, -344.6], [1241.6, -354.1]] // prettier-ignore
export const sign: Vec2 = [1249.6, -353.4]
/** Ticket machines, with the side of the lane that each arm closes. */
export const machines: [Vec2, number][] = [
  [[1245.6, -352.9], 1],
  [[1246.6, -354.9], -1],
]

export const yard: Yard = {
  paving: [
    {
      ring: [
        [1237.2, -309],
        [1243.8, -309],
        [1244.8, -317.4],
        [1242.2, -329.5],
        [1245.7, -330.2],
        [1245.4, -331.4],
        [1265.5, -335.6],
        [1268, -323.6],
        [1271, -322.6],
        [1273.6, -333],
        [1272.8, -346.6],
        [1268.6, -351.8],
        [1262, -354.9],
        [1254.5, -358.6],
        [1249, -361.4],
        [1248.6, -384],
        [1244.8, -392.6],
        [1235.4, -399.6],
        [1225.6, -399.8],
        [1198.4, -393.8],
        [1199.6, -388.6],
        north.east,
        ...drum,
      ],
      finish: 'asphalt:#bdb8af',
    },
    { ring: island, finish: 'pavement:#bdb8ae', y: 0.03 },
    // Tarmac runs in below the first deck of the car park.
    { ring: [[1231, -334], [1238.2, -334], [1239.4, -346], [1241.6, -351], [1240.4, -358], [1240, -371], [1231, -371]], finish: 'asphalt:#aaa59c', y: -0.03 }, // prettier-ignore
    { ring: [[1230.6, -393.4], [1236.4, -390.8], [1241.2, -385.4], [1239.6, -384.6], [1235.2, -389.2], [1230.4, -392]], finish: 'soil:#5f4f40', y: -0.012 }, // prettier-ignore
    { ring: [[1249, -361.4], [1254.5, -358.6], [1262, -354.9], [1268.8, -351.8], [1269.4, -358], [1257, -364], [1253, -364], [1252.6, -393], [1248.8, -393], [1248.6, -384]], finish: 'soil:#6b5a49', y: -0.028 }, // prettier-ignore
  ],
  edges: [
    { kind: 'leaves', line: [[1250.6, -363.4], [1250.4, -376.6]], height: 2.6, depth: 1.9, tint: '#4f6b38' }, // prettier-ignore
    { kind: 'leaves', line: [[1250.4, -378.2], [1250.2, -390.6]], height: 2.2, depth: 1.8, tint: '#5f7a40' }, // prettier-ignore
    { kind: 'leaves', line: [[1256.6, -361.2], [1262, -358.7], [1267.4, -356]], height: 2.8, depth: 2.4, tint: '#56713c' }, // prettier-ignore
    { kind: 'leaves', line: [[1231.4, -392.4], [1236, -389.9], [1240.2, -385.3]], height: 0.85, depth: 1, tint: '#8a9a4c' }, // prettier-ignore
  ],
  cars: [
    parked([1240.7, -339.2], [1240.9, -330], 4),
    parked([1243.5, -338.9], [1243.7, -330], 0, 0.95),
    parked([1246.3, -338.4], [1246.6, -330], 3, 1.02),
  ],
}
export const fittings: Fittings = {
  lamps: [
    [1248.6, -340.6, 5.4],
    [1240.4, -363.4, 5.4],
    [1230.8, -396.2, 5.4],
  ],
  posts: [...row([1239, -342.6], [1247.4, -341.6], 6), ...row([1238.6, -335], [1238.7, -337.4], 2)],
  skips: [
    [1239.7, -316.4, -1.5, '#6b3358'],
    [1239.8, -318.4, -1.5, '#2d5f94'],
  ],
}
const { walls: lines, solids: things } = guards(yard)
const solids = [...things, ...shrubSolids(yard)]
const walls = [...lines, ...leafEnds(yard)]

export default {
  bounds: [1198, -401, 1275, -308],
  trees: [
    [1250.5, -365.2, 8, 4],
    [1250.6, -372.4, 7.4, 4.4],
    [1250.2, -381.4, 7, 4],
    [1250, -389.4, 6, 3.6],
    [1264.6, -357.8, 6.4, 4.6],
  ],
  walls: [...walls, ...fittingWalls(fittings)],
  solids: [
    ...solids,
    ...fittingSolids(fittings),
    ...gantry.map((p, i): NonNullable<PlacePlan['solids']>[number] => [
      'gantry-' + i,
      plot(p, 0, 0.9, 0.5),
      2.4,
    ]),
    ...machines.map(([p], i): NonNullable<PlacePlan['solids']>[number] => [
      'machine-' + i,
      plot([p[0] + 0.3, p[1]], 0, 1.1, 0.6),
      1.4,
    ]),
    ['sign', plot(sign, 0, 0.5, 1.1), 4],
  ],
} satisfies PlacePlan
