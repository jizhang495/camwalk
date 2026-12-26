import type { Vec2 } from '../../geo'
import { frameAt, frameOf, solidBox, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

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
/** Middle of the painted roundabout before the gates, where the three roads meet on the map. */
export const roundabout: Vec2 = [-391, -676]
/** Refuge in Northampton Street with two lit bollards: ends of its middle line, and its width. */
export const refuge: { line: [Vec2, Vec2]; wide: number } = {
  line: [
    [-376.3, -677.2],
    [-371.7, -678.7],
  ],
  wide: 1.25,
}
const onRefuge = (t: number): Vec2 => {
  const [[a, b], [c, d]] = refuge.line
  return [a + (c - a) * t, b + (d - b) * t]
}
export const refugeYaw = Math.atan2(refuge.line[1][0] - refuge.line[0][0], refuge.line[1][1] - refuge.line[0][1])
export const bollards = [onRefuge(0.14), onRefuge(0.86)]
/** Black street lamps: one before the east bay of the railings, one before the south end of the east wing. */
export const lamps: [at: Vec2, yaw: number, high: number][] = [
  [onGate(7.2, 4.3), gateYaw, 9],
  [[-350.85, -691.7], -0.35, 7],
]
/** Dark hedge behind the west bay of the railings. */
export const gateHedge: Vec2[] = [onGate(-11, -1.5), onGate(-4.6, -1.5)]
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

/** Buttresses of the north-west range and the chapel, in metres along each wall from its left end. */
export const rearButtresses = {
  north: [0.5, 3.9, 7.3, 10.7],
  west: [1.2, 5.2, 9.2],
  court: [1.2, 4.8, 8.4, 12, 15.6],
  chapel: [4.4, 8, 11.5],
}
/** The same walls, from left to right as seen from outdoors, and how far their buttresses stand out. */
const buttressed: [keyof typeof rearButtresses, a: Vec2, b: Vec2, out: number][] = [
  ['north', [-1.3, -19.2], [-12.9, -19.6], 0.54],
  ['west', [-17, -19.7], [-17.2, -9.3], 0.54],
  ['court', [20.5, -32.3], [20.1, -14.8], 0.42],
  ['chapel', [27.7, -16.9], [27.8, -32.2], 0.42],
]
const buttresses = buttressed.flatMap(([name, [a, b], [c, d], out]) => {
  const w = Math.hypot(c - a, d - b),
    [x, y] = [(c - a) / w, (d - b) / w]
  return rearButtresses[name].flatMap((u) =>
    solidLine(
      'westminster-buttress-' + name + u,
      [onCollege(a + u * x, b + u * y), onCollege(a + u * x - out * y, b + u * y + out * x)],
      0.5,
      4
    )
  )
})
/** Parts of the south side outside the outline: middle and size in the frame of the college, then height. */
const onFront: [name: string, u: number, v: number, wide: number, deep: number, high: number][] = [
  ['column-l', 13.4, 0.2, 0.46, 0.44, 3],
  ['column-r', 15.8, 0.2, 0.46, 0.44, 3],
  ['tower-buttress', 0.46, 1.48, 0.76, 1.16, 9],
  ['stack', -5.9, 8.6, 0.72, 1.9, 6],
  ['bay', -4.75, 5.95, 1, 1.8, 3.5],
]

/**
 * Walls for walkers. The outline on the map runs straight along the side to Pound Hill,
 * past two recesses of the east wing, and behind the north wall of the west wing.
 */
export function collegeRing(outline: Vec2[]): Vec2[] {
  if (outline.length !== 61) return outline
  const recesses: Vec2[] = [
    [47.2, 1.8],
    [44, 1.8],
    [44, -2.4],
    [47.15, -2.4],
    [47.1, -9],
    [44, -9],
    [44, -12.4],
    [47.05, -12.4],
  ]
  return [
    ...outline.slice(0, 15),
    ...recesses.map((p) => onCollege(...p)),
    ...outline.slice(15, 57),
    onCollege(-23.4, -0.2),
    ...outline.slice(58),
  ]
}

export const westminsterEdges: Solid[] = [
  ...buttresses,
  ...onFront.map(([name, u, v, wide, deep, high]) =>
    solidBox('westminster-' + name, onCollege, u, v, wide, deep, high)
  ),
  ...solidLine('westminster-hedge', gateHedge, 0.7, 1.7),
  ...solidShrub('westminster-shrub', onCollege(30.2, 1.2), 1.2, 1.2),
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
  ...bollards.map((at, i) => solidPost('westminster-bollard-' + i, at, 0.4, 1.1, refugeYaw)),
  ...lamps.map(([at], i) => solidPost('westminster-lamp-' + i, at, 0.2, 6)),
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
