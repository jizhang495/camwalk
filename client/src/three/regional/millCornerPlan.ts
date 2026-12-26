import type { Vec2 } from '../../geo'
import { frameAt, frameOf, solidBox, type Solid } from './solidSpans'

// 31 Newnham Road, the flats that MCW Architects built in 2020-23 beside the mill. The map
// still has the outline of India House, which stood here until May 2020. The painters and
// the route planner read the plan of the new house from here. No drawing code in this file.
export const flatsId = 'w143469303'

const west: Vec2 = [-258.2, 530.5],
  party: Vec2 = [-252.5, 537.9]
const turn = Math.atan2(party[1] - west[1], party[0] - west[0])
/** Red house: u metres north-east along its gable from the west corner, v metres back from the junction. */
export const red = (u: number, v: number): Vec2 => [
  west[0] + u * Math.sin(turn) + v * Math.cos(turn),
  west[1] - u * Math.cos(turn) + v * Math.sin(turn),
]
const north: Vec2 = [-244.6, 527.7],
  rear: Vec2 = [-243.8, 546.2]
const lane = Math.atan2(rear[1] - north[1], rear[0] - north[0])
/** Grey houses: u metres east from the north-east corner, v metres back along the lane to the mill. */
export const grey = (u: number, v: number): Vec2 => [
  north[0] + u * Math.sin(lane) + v * Math.cos(lane),
  north[1] - u * Math.cos(lane) + v * Math.sin(lane),
]

/** The lobby stands back under the west corner of the red house and fills the gap to no. 35. */
export const lobby = { left: 1.35, right: -1.9, front: 2.5, back: 4.92 }
export const bend = red(6, 0)
/** Walls at ground level, from the corner beside the lobby round to the lane and back. */
export const flatsRing: Vec2[] = [
  red(lobby.left, 0),
  bend,
  [-250.6, 527.9],
  north,
  rear,
  [-249.4, 546.4],
  [-250, 541.2],
  [-250.1, 537.9],
  party,
  [-255.4, 534.5],
  red(lobby.right, lobby.back),
  red(lobby.right, lobby.front),
  red(lobby.left, lobby.front),
]

/** Small cafe tables on the pavement, as in May 2023: middle and turn. */
const front = frameOf(bend, red(lobby.left, 0)),
  side = frameOf([-250.6, 527.9], bend)
export const tables: { at: Vec2; yaw: number }[] = [
  { at: front(-1.35, 0.8), yaw: 0.3 },
  { at: front(0.65, 0.85), yaw: -0.1 },
  { at: side(-0.2, 0.85), yaw: 0.5 },
]
export const tableSet = { w: 1.5, d: 0.62 }
export const millCornerEdges: Solid[] = tables.map(({ at, yaw }, i) =>
  solidBox('mill-corner-table-' + i, frameAt(at, yaw), 0, 0, tableSet.w, tableSet.d, 0.8)
)

/** Paved ground round the front of the flats. Its edges lie under the pavement and the lane. */
export const forecourt: Vec2[] = [
  [-261.1, 534.6],
  [-256.9, 522.4],
  [-248.3, 525.2],
  [-244.3, 528.4],
  [-243.9, 531],
  [-255.4, 534.9],
]
