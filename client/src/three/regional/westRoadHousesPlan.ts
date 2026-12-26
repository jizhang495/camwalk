import type { Vec2 } from '../../geo'
import { frameAt, solidBox, solidLine, solidPost, solidQuad, type Solid } from './solidSpans'

// Plans of four Selwyn College houses: 21 and 23 West Road, 38 and 40 Grange
// Road. In each one U runs to the east along the front and V to the south, in
// metres from a point inside the house. The map leaves out the bays and the
// recess of 23 West Road and the bay windows of 21, so walkers follow these
// outlines, from which the models are drawn. This file holds no drawing code.
export const hostel = { id: 'w112686744', at: [-776, 174] as Vec2, turn: 0.066 }
export const brown = { id: 'w112686745', at: [-748, 168] as Vec2, turn: 0.08 }
export const forty = { id: 'w112685869', at: [-808, 239] as Vec2, turn: -0.045 }
export const thirtyEight = { id: 'w112685872', at: [-805, 257] as Vec2, turn: -0.028 }

/** 23 West Road, clockwise from the bay window on its west side. */
export const hostelPlan: Vec2[] = [
  [-10.9, 2.55],
  [-9.1, 2.55],
  [-9.1, 3.65],
  [-8.35, 3.65],
  [-8.35, 4.9],
  [-7.1, 4.9],
  [-7.1, 6.25],
  [-4.6, 6.25],
  [-4.6, 4.9],
  [-3.35, 4.9],
  [-3.35, 3.7],
  [4.5, 3.7],
  [4.5, 5.45],
  [5.93, 5.45],
  [5.93, 6.1],
  [8.43, 6.1],
  [8.43, 5.45],
  [9.93, 5.45],
  [9.93, 1.55],
  [14.25, 1.55],
  [14.3, -13.5],
  [6.45, -13.7],
  [6.45, -8.3],
  [-9.05, -8.3],
  [-9.05, -1.9],
  [-10.9, -1.85],
]
/** Brick store with a tiled roof against its west side, seen in 2010 and on the 2022 surface. */
export const annexe = { u0: -14.6, u1: -9.05, v0: -7.7, v1: -2.7, ridge: 4.75, eave: 2.2 }
/** Iron stair along the north wall: landing, then the foot of the flight. */
export const stair = { u0: -8.6, u1: -7.4, foot: -2.6, wide: 0.95, high: 3.9 }
export const stairZ = -8.3 - stair.wide / 2 - 0.05
export const stairPosts: Vec2[] = [
  [stair.u0 + 0.05, stairZ - stair.wide / 2 + 0.05],
  [stair.u1, stairZ - stair.wide / 2 + 0.05],
]
// Allow two metres of headroom beneath the treads and their sloping strings.
const under = stair.foot - ((stair.foot - stair.u1) * 2.2) / stair.high

/** 21 West Road, clockwise from the garden door. */
export const brownPlan: Vec2[] = [
  [-11.4, 4.95],
  [-5.75, 5],
  [-5.75, 6.3],
  [-5.25, 6.3],
  [-4.65, 7.3],
  [-1, 7.3],
  [-0.4, 6.3],
  [6.6, 6.3],
  [7.1, 7.15],
  [9.1, 7.15],
  [9.6, 6.3],
  [9.75, 6.3],
  [9.75, 1.65],
  [11.5, 1.65],
  [11.5, -4.79],
  [-4.66, -4.79],
  [-4.66, -8.3],
  [-10.18, -8.4],
  [-10.18, -2.92],
  [-11.4, -2.92],
]
/** 40 Grange Road, clockwise from the bay window on Grange Road. */
export const fortyPlan: Vec2[] = [
  [-6.27, 1.4],
  [-6.27, 2.75],
  [-6.85, 3.1],
  [-6.85, 5.3],
  [-6.27, 5.65],
  [-6.27, 6.76],
  [1.8, 6.76],
  [1.8, 5.75],
  [7.22, 5.75],
  [7.22, -0.58],
  [11.88, -0.58],
  [11.88, -7.6],
  [5.5, -7.6],
  [5.5, -5.65],
  [-6.27, -5.75],
  [-6.27, -3.5],
  [-6.95, -3.5],
  [-6.95, 1.4],
]
/** 38 Grange Road keeps the outline on the map, squared. */
export const thirtyEightPlan: Vec2[] = [
  [-7.05, 3.25],
  [-6.4, 3.7],
  [-5.7, 3.76],
  [-5.7, 6.6],
  [1.07, 6.6],
  [1.07, 5.7],
  [1.46, 5.7],
  [1.77, 6.15],
  [2.18, 6.42],
  [2.88, 6.42],
  [3.4, 6.28],
  [3.86, 5.7],
  [5.58, 5.7],
  [5.58, -0.54],
  [11.1, -0.54],
  [11.1, -3.02],
  [7.78, -3.02],
  [7.78, -6.28],
  [-5.7, -6.28],
  [-5.7, 0.8],
  [-6.58, 0.88],
  [-7.06, 1.4],
  [-7.42, 2.21],
]

type House = { at: Vec2; turn: number }
export const onMap = ({ at, turn }: House) => frameAt(at, turn)
const outline = (house: House, plan: Vec2[]) => plan.map((p) => onMap(house)(...p))
export const westRoadRings: [string, Vec2[]][] = [
  [hostel.id, outline(hostel, hostelPlan)],
  [brown.id, outline(brown, brownPlan)],
  [forty.id, outline(forty, fortyPlan)],
  [thirtyEight.id, outline(thirtyEight, thirtyEightPlan)],
]

/** Black iron gate between the two hostels: open leaf, then the fixed panel. */
export const leaf: [Vec2, Vec2] = [
  [-761.35, 173.6],
  [-761.45, 172.3],
]
export const fixed: [Vec2, Vec2] = [
  [-760, 173.75],
  [-759.05, 173.7],
]
export const gateHigh = 1.8
/** Brick piers: place, turn, width and height. Two on the forecourt, two at Ramsay Murray Gate. */
export const piers: { at: Vec2; yaw: number; size: number; high: number }[] = [
  { at: [-759.2, 157.7], yaw: 0.08, size: 0.62, high: 1.95 },
  { at: [-733.6, 155.3], yaw: 0.09, size: 0.68, high: 2.2 },
  { at: [-726.9, 154.6], yaw: 0.09, size: 0.68, high: 2.2 },
]

/** Shrubs along West Road before no. 21, seen from the air. The way to its front door stays open. */
export const streetHedge = {
  line: [
    [-757.4, 158.1],
    [-746.6, 157.2],
  ] as Vec2[],
  high: 1.5,
  deep: 0.9,
}

const west = onMap(hostel)
const { u0, u1, v0, v1 } = annexe
export const westRoadHouseSolids: Solid[] = [
  solidQuad('hostel-store', [west(u0, v0), west(u1, v0), west(u1, v1), west(u0, v1)], 3),
  solidBox('hostel-stair', west, (under + stair.foot) / 2, stairZ, stair.foot - under, stair.wide, stair.high),
  ...stairPosts.map(([u, v], i) =>
    solidBox(`hostel-stair-post-${i}`, west, u, v, 0.07, 0.07, stair.high + 0.95)
  ),
  ...solidLine('hostel-leaf', leaf, 0.07, gateHigh),
  ...solidLine('hostel-gate', fixed, 0.07, gateHigh),
  ...solidLine('hostel-hedge', streetHedge.line, streetHedge.deep, streetHedge.high),
  ...piers.map(({ at, yaw, size, high }, i) => solidPost(`hostel-pier-${i}`, at, size + 0.1, high, yaw)),
]
