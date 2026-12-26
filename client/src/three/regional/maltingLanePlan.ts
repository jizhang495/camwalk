import type { Vec2 } from '../../geo'
import { frameOf, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// The west end of Malting Lane and the head of Church Rate Walk. The mapped
// outlines give the plan. Setbacks, gates and railings are scaled by eye from
// Geograph views of 2008 to 2026 and from the 1 m laser survey of the roofs.

/** Walls of the four houses in one outline, west to east as x on the map. */
export const lane = {
  west: -346.8,
  piles: -341.5,
  frostlake: -337.6,
  loft: -333,
  cottage: -312.2,
  east: -307.3,
}
/** The mapped line of the lane front at x. */
export const laneLine = (x: number) => (x < -338.1 ? 511 : 510.5 + ((-307.3 - x) * 0.5) / 30.8)
/** The Loft stands back behind a planted strip. */
export const setback = 1.82
export const loftFront: [Vec2, Vec2] = [
  [lane.cottage, laneLine(lane.cottage) + setback],
  [lane.loft, laneLine(lane.loft) + setback],
]
/** Map position from metres along the front of the Loft, from its east end, and metres in front of it. */
export const beforeLoft = (d: number, out: number): Vec2 => {
  const w = Math.hypot(loftFront[1][0] - loftFront[0][0], loftFront[1][1] - loftFront[0][1])
  return frameOf(...loftFront)(d - w / 2, out)
}
export const loftLong = Math.hypot(loftFront[1][0] - loftFront[0][0], loftFront[1][1] - loftFront[0][1])
/** Post of the white porch beside Frostlake Cottage. */
export const porch = { d: loftLong - 1.72, out: 1.4 }
/** White rail on pointed posts before the planting. */
export const rail: Vec2[] = [
  beforeLoft(porch.d - 0.15, 1.42),
  beforeLoft(15.4, 1.46),
  beforeLoft(13.2, 1.3),
  beforeLoft(12.1, 0.75),
]
export const railHigh = 0.82

/** White gateway beside Little Newnham, then the garden wall as far as the drive. */
export const gateway: [Vec2, Vec2] = [
  [lane.west, 511],
  [-350.4, 511],
]
export const gatewayDoor = 1.45
export const wallThick = 0.36
export const laneWall: [Vec2, Vec2] = [
  [-350.4, 511],
  [-377.1, 511.75],
]
/** Brick doorway beside the yard gates. */
export const yardDoor: [Vec2, Vec2] = [
  [-377.1, 511.75],
  [-379.5, 511.82],
]
/** The leaves of the gates stand open on both sides of the drive. */
export const yardGates: [Vec2, Vec2][] = [
  [
    [-379.55, 512],
    [-379.9, 513.75],
  ],
  [
    [-383.5, 512],
    [-383.85, 513.75],
  ],
]
/** The wall turns the corner and follows the east side of Church Rate Walk. */
export const walkWall: Vec2[] = [
  [-383.55, 511.9],
  [-385.35, 511.95],
  [-386.05, 514.6],
  [-392.15, 544.6],
]
export const walkWallHigh = 2.2

// The white house and the cottages share one frame: t metres south from the
// north-east corner of w161911279 along the walk, d metres west from its line.
const corner: Vec2 = [-391.2, 518.8],
  end: Vec2 = [-395.3, 540.5]
const along = Math.hypot(end[0] - corner[0], end[1] - corner[1])
const e: Vec2 = [(end[0] - corner[0]) / along, (end[1] - corner[1]) / along]
export const rowPoint = (t: number, d: number): Vec2 => [
  corner[0] + t * e[0] - d * e[1],
  corner[1] + t * e[1] + d * e[0],
]
export const row = {
  /** North front of the white house, and the join between the two outlines. */
  north: -6.55,
  join: 0,
  /** South wall of the tall house, and of the lower white part beside it. */
  tall: 5.06,
  low: 11.7,
  south: along,
  /** West walls of the tall house and of the rest, and the east wall of the tall house. */
  far: 10.7,
  back: 6.23,
  east: 2.75,
  /** The yellow cottages stand behind the line of the white part. */
  front: 0.9,
}
/** Canted bay on the north front, in the wall space of that front. */
export const northFront: [Vec2, Vec2] = [
  [-392.8, 511.8],
  [-400.5, 510.4],
]
export const bay = { half: 1.8, front: 1.1, out: 0.95 }
const onNorth = frameOf(...northFront)
/** Steps to the door in the east wall of the white house. */
export const eastFront: [Vec2, Vec2] = [
  [-393.9, 518.3],
  [-392.8, 511.8],
]
export const eastDoor = { x: 1.55, w: 0.95, wide: 1.5, out: 1.05, high: 0.54 }
const onEast = frameOf(...eastFront)

/** Hooped railings in front of the yellow cottages, with gates at the two doors. */
export const railings: Vec2[][] = [
  [rowPoint(row.low + 0.06, 0), rowPoint(row.low + 0.06, -1.25), rowPoint(15.7, -1.25)],
  [rowPoint(18.7, -1.25), rowPoint(row.south - 0.1, -1.25), rowPoint(row.south - 0.1, 0.8)],
]
/** Two garden gates stand open between them. */
export const gates: [Vec2, Vec2][] = [
  [rowPoint(15.7, -1.25), rowPoint(15.7, -0.35)],
  [rowPoint(18.7, -1.25), rowPoint(18.7, -0.35)],
]
export const railingHigh = 1.1

/** Low white wall and wooden bollards round the gravel in front of the white house. */
export const courtWall: Vec2[] = [
  [-393.1, 508],
  [-391.5, 508.4],
  [-391.35, 510.6],
]
export const courtWallHigh = 0.95
export const bollards: Vec2[] = [
  [-394.5, 506.5],
  [-396.1, 504.8],
  [-397.8, 503.1],
  [-399.7, 501.9],
]
export const conifer: Vec2 = [-392.3, 509.1]

const bays: Vec2[] = [
  [-bay.half, 0],
  [-bay.front, bay.out],
  [bay.front, bay.out],
  [bay.half, 0],
]
export const maltingLaneEdges: Solid[] = [
  ...solidLine('malting-gateway', inset(gateway), wallThick, 3.5),
  ...solidLine('malting-lane-wall', inset(laneWall), wallThick, 2.8, 5),
  ...solidLine('malting-yard-door', inset(yardDoor), wallThick, 2.5),
  ...yardGates.flatMap((g, i) => solidLine('malting-yard-gate-' + i, g, 0.09, 1.9)),
  ...solidLine('malting-walk-wall', walkWall, 0.3, walkWallHigh, 6),
  ...solidLine('malting-loft-rail', rail, 0.1, railHigh, 6),
  solidPost('malting-loft-post', beforeLoft(porch.d, porch.out), 0.16, 2.3),
  solidQuad('malting-white-bay', bays.map(([u, v]) => onNorth(u, v)) as [Vec2, Vec2, Vec2, Vec2], 6),
  solidBox(
    'malting-white-steps',
    onEast,
    eastDoor.x,
    eastDoor.out / 2,
    eastDoor.wide,
    eastDoor.out,
    eastDoor.high
  ),
  ...railings.flatMap((line, i) => solidLine('malting-cottage-rail-' + i, line, 0.1, railingHigh, 6)),
  ...gates.flatMap((g, i) => solidLine('malting-cottage-gate-' + i, g, 0.06, railingHigh)),
  ...solidLine('malting-court-wall', courtWall, 0.24, courtWallHigh),
  ...bollards.map((p, i) => solidPost('malting-bollard-' + i, p, 0.16, 0.9)),
  solidPost('malting-conifer', conifer, 0.6, 1.9),
]
/** The front faces of the garden walls lie on the drawn line, their middle behind it. */
function inset([a, b]: [Vec2, Vec2]): Vec2[] {
  const half = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2,
    at = frameOf(a, b)
  return [at(-half, -wallThick / 2), at(half, -wallThick / 2)]
}

/** Outlines at ground level. The map leaves out the strip before the Loft and the line of the cottages. */
export const maltingLaneRings: [string, Vec2[]][] = [
  [
    'w143469310',
    [
      [-346.7, 526],
      [-339.5, 526],
      [-339.5, 525.2],
      [-338.2, 525],
      [-338.2, 527.9],
      [-327.4, 527.6],
      [-327.5, 524.4],
      [-328.4, 524.4],
      [-328.4, 521],
      [-329.3, 521],
      [-329.3, 520.3],
      [-330, 520.3],
      [-330, 518.2],
      [-318.7, 518.1],
      [-318.7, 524.8],
      [-313, 524.8],
      [-313.1, 518.6],
      [-307.2, 518.5],
      [-307.3, 510.5],
      [lane.cottage, laneLine(lane.cottage)],
      ...loftFront,
      [lane.loft, laneLine(lane.loft)],
      [-338.1, 511],
      [-346.8, 511],
    ],
  ],
  [
    'w161911279',
    [
      [-398.3, 522.6],
      [-401.4, 539.4],
      rowPoint(row.south, row.front),
      rowPoint(row.low, row.front),
      rowPoint(row.low, 0),
      corner,
      [-401.7, 516.8],
      [-402.7, 521.8],
    ],
  ],
]
