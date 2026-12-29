import type { Vec2 } from '../../../../geo'
import { boxAt, solids, type Corners } from '../../laidStreet'
import type { PlacePlan } from '../../places'

// Behind King Street: the tarmac yard of Nos 70 to 88, Milton's Walk along the wall of
// Christ's College, the playground and the tennis courts of Christ's Pieces. Seen in:
//   https://www.geograph.org.uk/photo/6094941, the yard with its containers
//   https://www.geograph.org.uk/photo/709710 (21 February 2008), railing and bed beside the path
//   https://www.geograph.org.uk/photo/709745 (21 February 2008), wall, lamp, swings and store
//   https://www.geograph.org.uk/photo/3257955, tennis courts and limes from the south
// The wall, the courts and the crowns are in the height survey of 2022. The places of
// the swings, benches, shrubs and containers are estimates from these views.

/** Wall of the college. South of the store the survey shows only traces of it under the trees. */
export const collegeWall: Vec2[] = [
  [473.1, -358.1],
  [462.6, -331.9],
  [457.4, -318.6],
  [447.6, -292.9],
  [439.6, -271],
]
export const wallHigh = 2.8
/** Iron railing from the store along Milton's Walk, and on beside the path to Pike's Walk. */
export const railing: Vec2[][] = [
  [
    [461.7, -318.9],
    [466.5, -330.6],
    [477.2, -350.4],
  ],
  [
    [479.6, -350.6],
    [482.2, -352.4],
    [484.4, -353.6],
    [519, -347.75],
    [553.2, -341.95],
    [554.3, -340.8],
    [553.6, -333.6],
  ],
]
export const yard: Vec2[] = [
  [473.1, -358.4],
  [471.2, -360.6],
  [475.6, -360.3],
  [477, -364.5],
  [480.2, -364.5],
  [523, -360],
  [526.4, -355],
  [540, -355],
  [540.8, -350],
  [555, -346.4],
  [558.4, -345],
  [558.4, -342],
  [553.4, -341.9],
  [519, -347.7],
  [484.4, -353.55],
  [482.2, -352.3],
  [479.6, -350.5],
  [477.2, -350.4],
  [472.4, -352.6],
]
/** Tarmac of Milton's Walk between the wall and the railing. It narrows to the mapped path past the store. */
export const walk: Vec2[] = [
  [472.4, -352.6],
  [477.2, -350.4],
  [466.5, -330.7],
  [461.7, -318.9],
  [459.4, -312.6],
  [441.6, -270.6],
  [439.7, -271.2],
  [447.7, -293],
  [457.5, -318.7],
  [462.7, -332],
  [470.6, -351.8],
]
/** Mesh round the four courts, open for a gate in the south-east. */
const fence = {
  nw: [483.9, -348.9] as Vec2,
  ne: [546.8, -337.6] as Vec2,
  se: [541.2, -307.6] as Vec2,
  sw: [478.5, -320] as Vec2,
}
export const surface: Vec2[] = [fence.nw, fence.ne, fence.se, fence.sw]
const between = (a: Vec2, b: Vec2, t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
export const gate: [Vec2, Vec2] = [between(fence.se, fence.sw, 0.05), between(fence.se, fence.sw, 0.075)]
export const mesh: Vec2[] = [gate[1], fence.sw, fence.nw, fence.ne, fence.se, gate[0]]
export const meshHigh = 3
/** The mapped courts from their south-west corner to the right, to the net and back. */
export const courts: Corners[] = [
  [
    [481.3, -322.6],
    [491.9, -320.6],
    [496.2, -343.6],
    [485.6, -345.6],
  ],
  [
    [495.6, -319.9],
    [506.2, -317.9],
    [510.5, -341.3],
    [499.8, -343.2],
  ],
  [
    [514.7, -315.7],
    [525.9, -313.6],
    [530.3, -337.3],
    [519.1, -339.4],
  ],
  [
    [528.8, -312.8],
    [539.6, -310.8],
    [544, -334.9],
    [533.2, -336.9],
  ],
]
export const nets = courts.map(([a, b, c, d]): [Vec2, Vec2] => {
  const l = between(a, d, 0.5),
    r = between(b, c, 0.5)
  return [between(l, r, -0.06), between(l, r, 1.06)]
})
/** Planted ground between the railing and the courts. */
export const bed: Vec2[] = [
  [482.4, -352.1],
  [484.4, -353.3],
  [519, -347.5],
  [553, -341.7],
  [547.2, -337.4],
  [483.7, -349.1],
]
export const shrubs: [x: number, z: number, size: number][] = [
  [486.4, -351.2, 1.1],
  [489.4, -350.9, 0.8],
  [492.6, -349.7, 1.3],
  [497.2, -349.2, 0.9],
  [501.8, -348.7, 1.2],
  [506.9, -347.4, 0.8],
  [511.3, -347, 1.4],
  [514.6, -346.2, 1],
  [520.4, -345.4, 1.3],
  [526.2, -344, 0.9],
  [531, -343.4, 1.2],
  [536.6, -342, 1],
  [541.8, -341.4, 1.3],
  [546.6, -340.4, 0.9],
]
export const lamps: Vec2[] = [
  [470, -337.2],
  [462.4, -323.3],
  [504, -349.9],
  [537.6, -344.2],
]
export type Bin = { at: Vec2; yaw: number; tint: string }
export const bins: Bin[] = [
  { at: [471.7, -358.6], yaw: 0.06, tint: '#2f7044' },
  { at: [473.3, -358.75], yaw: 0, tint: '#2f7fb5' },
  { at: [474.8, -358.8], yaw: -0.05, tint: '#8a3f8f' },
  { at: [527.8, -353.7], yaw: 0.04, tint: '#8a3f8f' },
  { at: [529.6, -353.6], yaw: -0.03, tint: '#2f7fb5' },
]
/** Playground between the walk and the courts: soft ground, two frames of swings and a slide. */
export const play: Vec2[] = [
  [466.6, -324.4],
  [474.9, -321.2],
  [477.4, -326.2],
  [479, -334.4],
  [473.6, -336.6],
  [469.2, -331.4],
]
export const swings: [at: Vec2, yaw: number][] = [
  [[470.2, -327.2], 1.2],
  [[474.6, -325.6], 1.2],
]
export const slide: [at: Vec2, yaw: number] = [[475.6, -331.8], -0.4]
export const benches: [at: Vec2, yaw: number][] = [
  [[475.4, -340.6], -1.35],
  [[512, -303.6], 0.17],
]

const post = (name: string, list: Vec2[], size: number, height: number) =>
  solids.posts(name, list, size, height)
// The dark crown beside the tennis courts is drawn by the local painter.
export const copper: Vec2 = [530, -306.4]
export default {
  bounds: [438, -365, 559, -270],
  // The trees stand in the survey. Their trunks are moved off the mapped paths by up to 2 m.
  trees: [
    [476.4, -343.6, 9.5, 6, 'Betula'],
    [556.4, -340.6, 15, 8, 'Tilia'],
    [555.4, -332.6, 21.7, 11, 'Tilia'],
    [551.5, -326.4, 8.4, 5],
    [554.6, -327.6, 12.7, 6, 'Tilia'],
    [550.2, -311.5, 12.9, 7, 'Tilia'],
    [558, -310.4, 17.8, 9, 'Tilia'],
    [565.6, -311.2, 17.3, 9, 'Tilia'],
    [560, -303.6, 16.6, 8, 'Tilia'],
    [555.6, -303.4, 14.7, 7, 'Tilia'],
    [554.5, -294.6, 17.7, 9, 'Tilia'],
    [544.8, -300.2, 13, 7, 'Tilia'],
    [540.8, -294.6, 17.5, 9, 'Tilia'],
    [546.9, -283.4, 26, 13, 'Tilia'],
    [552.6, -289, 11, 6],
    [543.6, -277.2, 14, 8],
    [536.5, -304.8, 17, 9, 'Tilia'],
    [603, -312.5, 14.8, 8],
    [591.5, -308, 12.7, 7],
    [576, -274.4, 12.6, 7],
    [588, -273.6, 10.5, 6],
    [560, -278.6, 10.4, 6],
    [663, -341.6, 14.6, 6],
    [658.5, -329, 18.6, 9],
    [654, -337.5, 10, 6],
    [658.2, -321.5, 12.9, 6],
    [651, -315.4, 15, 8],
    [655, -312.6, 16, 8],
    [649, -307.5, 12.2, 7],
    [645, -301, 13.3, 7],
    [651, -299.4, 9.7, 5],
    [630.5, -289, 8.9, 5],
    [636, -273.8, 11, 6],
  ],
  walls: [
    ['college', collegeWall, 0.46, wallHigh],
    ['rail-west', railing[0], 0.12, 1.2],
    ['rail-north', railing[1], 0.12, 1.2],
    ['mesh', mesh, 0.1, meshHigh],
    ...nets.map((line, i): [string, Vec2[], number, number] => ['net-' + i, line, 0.1, 1]),
  ],
  solids: [
    ['copper', boxAt(copper, 0, 0.7, 0.7), 4.6],
    ...post('lamp', lamps, 0.2, 5),
    ...bins.map(({ at, yaw }, i): [string, Corners, number] => ['bin-' + i, boxAt(at, yaw, 1.3, 1), 1.35]),
    ...benches.map(([at, yaw], i): [string, Corners, number] => ['bench-' + i, boxAt(at, yaw, 1.8, 0.7), 0.9]),
    ...swings.map(([at, yaw], i): [string, Corners, number] => ['swing-' + i, boxAt(at, yaw, 3.4, 1.6), 2.2]),
    ['slide', boxAt(slide[0], slide[1], 1.1, 3.6), 2],
  ],
} satisfies PlacePlan
