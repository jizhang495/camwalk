import type { Vec2 } from '../../geo'
import { frameOf, solidBox, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

// Newnham House, Mogford Lodge and the garden walls between them. Lengths come from the
// mapped outlines and from the 1 m laser survey, which lies 2 m south of them. Doors, gates
// and piers are scaled by eye from Geograph views of 2008 to 2026. Where the survey has the
// garden wall nearer to the road than the drawn pavement, it stands behind the pavement.

/** North-east corner of Newnham House. The whole plan is square to its east front. */
const corner: Vec2 = [-315.9, 481.2]
const south: Vec2 = [0.15321, 0.98819]
/** Metres west of the east front and south of the north front. */
export const plan = (u: number, v: number): Vec2 => [
  corner[0] - u * south[1] + v * south[0],
  corner[1] + u * south[0] + v * south[1],
]

/** Distances in that plan. */
export const house = {
  /** East front beside the pedimented bay. The older half reaches as far south as `split`. */
  bay: { from: 13.9, to: 18.3, out: 1.42 },
  side: -0.1,
  split: 22.3,
  south: 26,
  /** West wall of the east wing, and of the low part beside it. */
  east: 7.5,
  low: 10.62,
  /** North range, its west end and the low part behind that. */
  range: 7.05,
  end: 19.5,
  yard: 24.17,
  /** West wing, its south end behind the lane wall and the low rooms west of it. */
  court: 16.41,
  west: 21.2,
  // Treat the mapped corner as including the pergola. Set the wing back, keeping
  // the return and the lean-to together. See the eastward view in Geograph 8337677.
  wing: 22.05,
  rooms: 25.85,
  annex: { from: 8.6, to: 19.2, out: 28.86 },
}

// John Sutton's view of 9 June 2026 (Geograph 8337677) puts the first three
// piers opposite Little Newnham, starting at the end of the narrow footway.
// Estimate the wall line and height from the piers' feet and brick courses.
export const pergolaWall: Vec2[] = [
  [-343.25, 506.78],
  [-337.35, 507.52],
  [-330.9, 507.68],
]
export const laneWall: Vec2[] = [
  pergolaWall[2],
  [-324.9, 508.77],
  [-322.4, 508.6],
  [-311.6, 507.5],
  [-308.75, 507.25],
]
/** An opening where the mapped garden path ends. */
export const garden: [Vec2, Vec2] = [
  [-308.75, 507.25],
  [-307.15, 507.04],
]
/** Its leaf stands open against the garden side of the wall. */
const inGarden = frameOf(...garden)
export const leaf: Vec2[] = [inGarden(-0.72, -0.3), inGarden(-0.72, -1.4)]
export const eastWall: Vec2[] = [
  [-307.15, 507.04],
  [-288, 503.95],
  [-267.75, 500.9],
]
export const wallThick = 0.36
export const laneHigh = 2.3
/** Middle of each pier on the wall, in metres from its west end. */
export const pergola = [0.3, 2.6, 4.9, 7.2, 9.5, 11.8]
/** Wall below the coping above the lane, beam top above the house datum. */
export const lowWall = 1.49
export const pergolaHigh = 3.15
/** Rear supports of the free-standing bays. The rest run back into the house. */
const [first, bend] = pergolaWall
export const pergolaBend = Math.hypot(bend[0] - first[0], bend[1] - first[1])
const fromBeam = frameOf(first, bend)
export const postDepth = 1.5
export const fence: Vec2[] = [[-381, 506.75], pergolaWall[0]]
export const fenceHigh = 1.85

/** Wall on Newnham Road by its outer face, from the lane to the drive. Left to right from the road. */
export const cornerPanel: [Vec2, Vec2] = [
  [-267.75, 500.9],
  [-268.3, 499.25],
]
export const yardGate: [Vec2, Vec2] = [
  [-268.3, 499.25],
  [-268.98, 497.25],
]
export const roadWall: Vec2[] = [
  [-268.98, 497.25],
  [-270.75, 492.1],
  [-275.35, 481.1],
  [-281.9, 465.1],
  [-288.8, 446.95],
]
export const roadHigh = 1.45
/** Middle of the two gate piers, south and north of the drive. */
export const gatePiers: [Vec2, Vec2] = [
  [-289, 446.7],
  [-290.45, 442.95],
]
export const pierSize = 0.56
export const pierHigh = 2.15

// Mogford Lodge: metres along the front from its south corner, and out from it.
export const lodgeFront: [Vec2, Vec2] = [
  [-294.6, 443.7],
  [-300.1, 431.9],
]
const onLodge = frameOf(...lodgeFront)
export const lodgeLong = Math.hypot(lodgeFront[1][0] - lodgeFront[0][0], lodgeFront[1][1] - lodgeFront[0][1])
export const lodge = (s: number, out: number): Vec2 => onLodge(s - lodgeLong / 2, out)
export const lodgePorch = { s: 6.5, half: 1.34, out: 1.4 }
/** Clipped hedge in front of the house, by its middle. It has grown over both sides of the porch. */
export const lodgeHedges: [number, number][] = [
  [0.35, 5.9],
  [7.2, 12.2],
]
export const hedgeOut = 1.25
export const hedgeDeep = 0.86
export const hedgeHigh = 2.2
/** Green walls with a door at both ends, by their outer face. */
export const lodgeGates: { from: number; to: number; door: number }[] = [
  { from: -1, to: 0.35, door: -0.42 },
  { from: 12.2, to: 13.9, door: 13.15 },
]
export const gateOut = 1.72
export const gateThick = 0.3
export const gateHigh = 2.4
/** From the north pier of the drive to the lodge. */
export const shortWall: Vec2[] = [lodge(-1, gateOut), [-290.72, 443.05]]
/** North of the lodge the survey shows a wall 1.2 to 1.9 m high, about 9 m from the middle of the road. */
export const northWall: Vec2[] = [lodge(13.9, gateOut), [-303.9, 414.5], [-306.7, 405.6], [-309.6, 390.5]]
/** Trees behind the walls: foot and radius of each stem. */
export const trunks = {
  gate: { at: [-288.7, 454] as Vec2, girth: 0.4 },
  middle: { at: [-285.3, 462.3] as Vec2, girth: 0.36 },
  south: { at: [-281.3, 472.5] as Vec2, girth: 0.34 },
  corner: { at: [-280.6, 482.6] as Vec2, girth: 0.3 },
  lane: { at: [-297.6, 502.6] as Vec2, girth: 0.24 },
  beech: { at: [-338.8, 477.6] as Vec2, girth: 0.5 },
  chestnut: { at: [-344.6, 503.6] as Vec2, girth: 0.32 },
}
export const yews: [x: number, z: number, high: number, wide: number][] = [
  // Three stems have grown into one crown beside the lodge.
  [...lodge(15.4, -0.9), 10.4, 2.1],
  [...lodge(17.7, -1.3), 9, 2],
  [...lodge(16.4, -3.3), 7.8, 1.8],
  [-302.6, 503.2, 6.2, 1.7],
]

/** Loose shrubs beside the gates, along the drive and over the lane wall, with width and height. */
export const shrubs: [x: number, z: number, wide: number, high: number, dark?: boolean][] = [
  [-270.6, 498.4, 2.2, 2.7],
  [-290, 449.2, 1.9, 2.3],
  [-292.6, 450.6, 2.1, 2, true],
  [-299.6, 453.1, 2, 1.7],
  [-275.6, 500.6, 1.9, 2.5, true],
  [-284.5, 502.2, 2.1, 2.6],
  [-292.6, 503, 2.2, 2.7, true],
  [-304.8, 504.6, 1.9, 2.5],
  [-310.6, 505.8, 1.3, 2.5],
  // In the narrow bed between the house and the lane.
  [-314.2, 507.35, 0.75, 2.65],
  [-316.6, 507.6, 0.7, 2.75],
  [-324.3, 507.6, 1.5, 2.9],
  [-326.6, 507.6, 1.4, 2.7],
]
/** At the foot of the south end of the lodge, clear of the drive. */
export const lodgeShrub: [x: number, z: number, wide: number, high: number] = [...lodge(-0.55, -1.3), 1, 1.7]

/** Loose shrubs before the east front, as places in the plan with width and height. */
export const border: [u: number, v: number, wide: number, high: number][] = [
  [-0.95, 0.75, 1.5, 1.25],
  [-1.5, 1.9, 1, 0.6],
  [-0.95, 4.2, 1.7, 1.3],
  [-1.75, 3.3, 1, 0.55],
  [-1.8, 5.2, 0.9, 0.5],
  [-1.2, 5.85, 1.1, 0.88],
  [-0.9, 7.9, 1.6, 1.15],
  [-1.8, 7.5, 1, 0.55],
  [-1.6, 9, 1.1, 0.6],
  [-1, 10.5, 1.9, 1.35],
  [-1.9, 10.6, 0.9, 0.5],
  [-1, 12.4, 2.1, 1.55],
  [-1.9, 12.6, 0.9, 0.5],
  [-2.2, 14.6, 1.1, 0.8],
  [-2.3, 16, 1.2, 0.65],
  [-2.2, 17.4, 1.2, 0.85],
  [-0.9, 19.75, 1.4, 1.2],
  [-0.95, 21.1, 1.7, 1.05],
  [-0.9, 22.8, 1.6, 1.3],
  [-0.9, 24.7, 1.7, 1.5],
]

/** Lines of a wall moved behind its outer face, for a solid of its thickness. */
function behind(line: Vec2[], thick: number): Vec2[] {
  return line.map((p, i) => {
    const [a, b] = [line[i && i - 1], line[Math.min(line.length - 1, i + 1)]],
      l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [p[0] + ((b[1] - a[1]) * thick) / 2 / l, p[1] - ((b[0] - a[0]) * thick) / 2 / l]
  })
}
const wall = (id: string, line: Vec2[], thick: number, high: number) =>
  solidLine('newnham-house-' + id, behind(line, thick), thick, high, 5)
const lodgeBox = (id: string, s: number, out: number, w: number, d: number, high: number) =>
  solidBox('mogford-' + id, lodge, s, out, w, d, high)

export const newnhamHouseEdges: Solid[] = [
  ...wall('lane', laneWall, wallThick, laneHigh),
  ...wall('east', eastWall, wallThick, laneHigh),
  ...wall('pergola', pergolaWall, wallThick, lowWall + 0.11),
  ...pergola
    .filter((d) => d < pergolaBend)
    .map((d, i) =>
      solidBox(
        'newnham-house-pergola-post-' + i,
        fromBeam,
        d - pergolaBend / 2,
        -postDepth,
        0.14,
        0.14,
        pergolaHigh - 0.3
      )
    ),
  // The open leaf of the garden gate.
  ...solidLine('newnham-house-leaf', leaf, 0.08, 1.8),
  ...solidLine('newnham-house-fence', fence, 0.1, fenceHigh, 6),
  ...wall('panel', cornerPanel, wallThick, 1.9),
  ...wall('yard', yardGate, 0.1, 1.9),
  ...wall('road', roadWall, wallThick, 2),
  ...gatePiers.map((p, i) => solidPost('newnham-house-pier-' + i, p, pierSize, pierHigh, 0.37)),
  ...wall('short', shortWall, wallThick, roadHigh),
  ...wall('north', northWall, wallThick, roadHigh),
  lodgeBox('porch', lodgePorch.s, lodgePorch.out / 2, 2 * lodgePorch.half, lodgePorch.out, 3.1),
  ...lodgeHedges.map(([a, b], i) => lodgeBox('hedge-' + i, (a + b) / 2, hedgeOut, b - a, hedgeDeep, hedgeHigh)),
  ...lodgeGates.map(({ from, to }, i) =>
    lodgeBox('gate-' + i, (from + to) / 2, gateOut - gateThick / 2, to - from, gateThick, gateHigh)
  ),
  ...Object.entries(trunks).map(([id, { at, girth }]) =>
    solidPost('newnham-house-tree-' + id, at, 2.1 * girth, 3)
  ),
  ...yews.map(([x, z, , wide], i) => solidPost('newnham-house-yew-' + i, [x, z], 1.6 * wide, 5)),
  ...[...shrubs, lodgeShrub].flatMap(([x, z, wide, high], i) =>
    solidShrub('newnham-house-bush-' + i, [x, z], wide, high)
  ),
  ...border.flatMap(([u, v, wide, high], i) =>
    solidShrub('newnham-house-shrub-' + i, plan(u, v), 1.6 * wide, 1.06 * high)
  ),
]

/**
 * Newnham House as it stands: the pedimented bay is 4.4 m wide in the photograph and in the
 * survey, 1.1 m less than on the map. The south-west end follows the built
 * wing. The low wall in front has a separate solid all the way to the fence.
 */
export const newnhamHouseRing: Vec2[] = [
  [-341.5, 504.6],
  [-338.5, 504.1],
  plan(house.rooms, house.wing),
  plan(house.court, house.wing),
  [-329.9, 498],
  [-325.4, 497.3],
  [-324.8, 500.3],
  [-323.7, 500.2],
  [-322.4, 508.6],
  plan(house.side, house.south),
  plan(house.side, house.bay.to),
  plan(-house.bay.out, house.bay.to),
  plan(-house.bay.out, house.bay.from),
  plan(0, house.bay.from),
  corner,
  [-339.8, 484.8],
  [-338.4, 493.4],
  [-343.1, 494.1],
]
