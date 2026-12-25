import type { Vec2 } from '../../geo'
import { frameAt, frameOf, solidBox, solidLine, solidPost, type Solid } from './solidSpans'

// Westminster College, Cambridge. The local frame has its origin at the foot
// of the tower where the south front starts. U runs east along that front, V
// towards the forecourt. Heights count from the gravel at the tower.
export const collegeOrigin: Vec2 = [-387.2, -730.4]
export const collegeYaw = -0.32984
export const collegeFloor = 4.75
export const onCollege = frameAt(collegeOrigin, collegeYaw)

// The four gate piers stand in one line across the drive w37831169, almost
// parallel to the front. The laser survey shows the limes behind them, and the
// view from the open gates puts the obelisk between the drive and the door.
// The spacing is estimated from photographs of 2008 and 2011.
// https://www.geograph.org.uk/photo/2369331
// https://www.geograph.org.uk/photo/751116
export const gateCentre: Vec2 = [-385.7, -689.3]
export const gateYaw = -0.29
export const onGate = frameAt(gateCentre, gateYaw)
export const gatePiers = [-11.55, -3.1, 3.1, 11.55]
export const pierSize = 1.1,
  gateHalf = 2.55,
  railing = 2.9

// Red brick with a stone coping, from the east pier along Northampton Street
// and round the corner into Pound Hill, up to the range w146356318. The line
// keeps behind both footways. An aerial view in a listing of 14 August 2025 shows a dark
// gate beside the big tree. It stays open. A mapped drive runs a metre behind
// the wall at the south end of the east wing, so the wall keeps close to the
// footway there.
export const wallHigh = 1.95,
  wallThick = 0.34
export const eastWall: Vec2[] = [
  onGate(12.1, 0),
  [-371.4, -686.4],
  [-356.9, -689.9],
  [-339.5, -696.3],
  [-321.7, -703.4],
  [-309.4, -709.4],
  [-305.6, -712.1],
  [-304, -715.6],
  [-304.8, -719.5],
  [-307.6, -722.7],
  [-316.6, -732.1],
  [-345.2, -755.55],
]
export const northWall: Vec2[] = [
  [-347.9, -757.8],
  [-356.7, -765],
]
/** The mouth of the gate on Pound Hill, from east to west. */
export const poundGate: [Vec2, Vec2] = [eastWall[eastWall.length - 1], northWall[0]]
/** Length of one leaf of that gate. Both stand open, turned into the garden. */
export const poundLeaf = 1.6
/** Pillar box before the railings, in every view from 2008 to 2024. */
export const pillarBox: Vec2 = onGate(9.75, 0.8)
/** Street names on two posts before the wall, with the turn of the wall behind them. */
export const streetNames: [name: string, at: Vec2, yaw: number, wide: number][] = [
  ['NORTHAMPTON STREET', [-370.05, -686.25], 0.237, 1.5],
  ['POUND HILL', [-307.25, -710.4], 0.618, 0.95],
]
/** West of the gates the wall follows Madingley Road. Its length is an estimate. */
export const westWall: Vec2[] = [onGate(-12.1, 0), [-405.6, -695], [-421.2, -704], [-436.8, -712.8]]
export const obelisk: Vec2 = [-381.3, -702.1]
/** Low brick wall before the two mapped lawns, with steps on the axis of the door. */
export const terraceLine = 13.2
export const terrace: Vec2[] = [
  [-4, 12.8],
  [16.7, 31.7],
]

// Cars stand with their noses to the terrace wall in the views of 2000 and
// 2008. Their number and paint are illustrative.
const bays: [u: number, paint: number][] = [
  [-2.6, 1],
  [0.1, 4],
  [2.9, 0],
  [8.4, 3],
  [19.6, 2],
  [22.4, 5],
  [28, 0],
]
export const collegeCars = bays.map(([u, paint], segment) => ({
  way: 'westminster',
  segment,
  centre: onCollege(u, 16.35),
  yaw: collegeYaw + Math.PI,
  paint,
  scale: 1 - (paint % 3) * 0.05,
  height: paint % 2 ? 1.04 : 0.98,
}))

export const westminsterEdges: Solid[] = [
  ...solidLine('westminster-east-wall', eastWall, wallThick, wallHigh),
  ...solidLine('westminster-north-wall', northWall, wallThick, wallHigh),
  ...solidLine('westminster-west-wall', westWall, wallThick, wallHigh),
  ...gatePiers.map((u, i) => solidPost('westminster-pier-' + i, onGate(u, 0), pierSize + 0.14, 5, gateYaw)),
  ...([-1, 1] as const).flatMap((s) => [
    ...solidLine('westminster-railing-' + s, [onGate(s * 3.7, 0), onGate(s * 10.95, 0)], 0.4, railing),
    ...solidLine('westminster-leaf-' + s, [onGate(s * 2.42, -0.35), onGate(s * 2.5, -2.75)], 0.12, 2.6),
  ]),
  ...([-1, 1] as const).map((s) => {
    const half = Math.hypot(poundGate[1][0] - poundGate[0][0], poundGate[1][1] - poundGate[0][1]) / 2
    return solidBox(
      'westminster-pound-leaf-' + s,
      frameOf(...poundGate),
      s * (half - 0.04),
      -0.95,
      0.1,
      poundLeaf,
      1.9
    )
  }),
  solidPost('westminster-pillar-box', pillarBox, 0.5, 1.4, gateYaw),
  ...streetNames.map(([name, at, yaw, wide]) =>
    solidBox('westminster-' + name.toLowerCase().replace(' ', '-'), frameAt(at, yaw), 0, 0, wide, 0.1, 1)
  ),
  ...terrace.flatMap(([l, r], i) =>
    solidLine('westminster-terrace-' + i, [onCollege(l, terraceLine), onCollege(r, terraceLine)], 0.36, 0.55)
  ),
  ...bays.map(([u], i) => solidBox('westminster-car-' + i, onCollege, u, 16.35, 1.8, 4.3, 1.45)),
  solidPost('westminster-obelisk', obelisk, 2, 5, collegeYaw),
]
