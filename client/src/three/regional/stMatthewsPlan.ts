import type { Vec2 } from '../../geo'
import { frameAt, solidLine, type Solid } from './solidSpans'

// Plan of St Matthew's Church, for its painter, the walk and the route planner.
// A camera fitted to two photographs of 2018 and 2020 and the 2019 height survey
// agree that the west wall stands 1.4 m behind the mapped edge. The two porches
// are not on the map. This file holds no drawing code.

export const churchId = 'w134377743'
/** Middle of the octagon. X runs along the church to the east, Z to the south. */
export const churchAt: Vec2 = [1397.5, -182.7]
export const churchYaw = 0.101
export const onChurch = frameAt(churchAt, churchYaw)

/** Half the width of an arm, the four gables and the diagonal sides from the middle. */
export const arm = 4.1,
  west = 12.3,
  south = 14.3,
  north = 14.1,
  side = 8.9
/** Where a diagonal side meets an arm, measured along the arm. */
export const joint = side * Math.SQRT2 - arm
/** Round east end. */
export const apse = { from: 12.2, turns: [0, 22.5, 49.5, 76.5, 103.5, 130.5, 157.5, 180] }
/** Porch at the street: its west, south and east walls. */
export const porch = { west: -12.42, south: 7.55, east: -9.85 }
/** Glazed lobby on the south arm: its front, its glass side and its brick side. */
export const lobby = { front: -7.9, glass: 9.95, brick: 12.85, end: 14 }
/** Vestry on the south-east side: far wall and its two ends along that side. */
export const vestry = { out: 13, ends: [-2.5, 3.05] as Vec2 }

const slant = ([e, d]: Vec2): Vec2 => [(d + e) * Math.SQRT1_2, (d - e) * Math.SQRT1_2]
export const vestryRing: Vec2[] = (
  [
    [vestry.ends[0], side],
    [vestry.ends[0], vestry.out],
    [vestry.ends[1], vestry.out],
    [vestry.ends[1], side],
  ] as Vec2[]
).map(slant)
/** Corners of the round end from south to north. */
export const apseRing: Vec2[] = apse.turns.map((turn) => {
  const t = (turn * Math.PI) / 180
  return [apse.from + arm * Math.sin(t), arm * Math.cos(t)]
})
const plan: Vec2[] = [
  [-west, arm],
  [porch.west, arm + 0.05],
  [porch.west, porch.south],
  [porch.east, porch.south],
  [porch.east, arm],
  [-joint, arm],
  [-arm, joint],
  [-arm, lobby.glass],
  [lobby.front, lobby.glass],
  [lobby.front, lobby.end],
  [-arm, lobby.end],
  [-arm, south],
  [arm, south],
  [arm, joint],
  ...vestryRing,
  [joint, arm],
  ...apseRing,
  [joint, -arm],
  [arm, -joint],
  [arm, -north],
  [-arm, -north],
  [-arm, -joint],
  [-joint, -arm],
  [-west, -arm],
]
/**
 * 30 St Matthew's Street. The lobby in the photograph of 2018 stands where the map draws
 * the north end of the house, and the survey agrees that this end lies farther south.
 */
export const houseId = 'w134377742',
  houseCut = 0.75
const houseRing: Vec2[] = [
  [1388.8, -154.1],
  [1395.7, -154.7],
  [1394.56, -168.05],
  [1387.57, -167.45],
]
export const stMatthewsRings: [string, Vec2[]][] = [
  [churchId, plan.map((p) => onChurch(...p))],
  [houseId, houseRing],
]

/** Cycle stands along the wall beside the porch, each from end to end. */
export const stands: [Vec2, Vec2][] = [0, 1, 2, 3].map((i) => {
  const [u, v] = [-9.15 + i * 0.93, 5.05 + i * 0.93]
  return [
    [u, v],
    [u - 0.5, v + 0.5],
  ]
})
export const stMatthewsEdges: Solid[] = stands.flatMap((line, i) =>
  solidLine(
    'st-matthews-stand-' + i,
    line.map((p) => onChurch(...p)),
    0.08,
    0.8
  )
)
