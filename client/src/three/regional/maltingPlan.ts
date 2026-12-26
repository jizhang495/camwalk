import type { Vec2 } from '../../geo'
import { frameOf, solidLine, solidPost, type Solid } from './solidSpans'

// The wall of the Malting House garden on Newnham Road, from the gable to the
// corner of no. 26. Views of 2016 and 2017 show it flush with the gable, with a
// green door in a raised brick arch near its south end. Its line is fitted
// between the two mapped corners, the place of the door is scaled by eye.
export const gable: [Vec2, Vec2] = [
  [-266.8, 514.8],
  [-268.2, 505],
]
export const onGable = frameOf(...gable)
/** Outer face of the wall, seen from the road from left to right. */
export const gardenWall: [Vec2, Vec2] = [
  [-271.2, 534.1],
  [-266.8, 514.8],
]
export const gardenWallThick = 0.34
export const gardenWallHigh = 2.2
/** Along the wall from no. 26. */
export const gardenDoor = 2.1
/** The porch and its bow stand a little north of the middle of the gable. */
export const bowAxis = 0.23
export const porchColumns = [-1.12, 1.12].map((x) => bowAxis + x)
export const porchColumnOut = 0.98
/** Low stone kerb with a clipped shrub on each side of the porch. */
export const gableKerbs: [number, number][] = [
  [-4.85, bowAxis - 1.38],
  [bowAxis + 1.38, 4.75],
]
export const gableKerbOut = 1.05
export const gableShrubs = [-3.35, 3.75]

const wallLine = frameOf(...gardenWall)
const half = Math.hypot(gardenWall[1][0] - gardenWall[0][0], gardenWall[1][1] - gardenWall[0][1]) / 2
export const maltingEdges: Solid[] = [
  ...solidLine(
    'malting-garden-wall',
    [wallLine(-half, -gardenWallThick / 2), wallLine(half, -gardenWallThick / 2)],
    gardenWallThick,
    gardenWallHigh
  ),
  ...porchColumns.map((x, i) => solidPost('malting-column-' + i, onGable(x, porchColumnOut), 0.42, 2.5)),
  ...gableKerbs.flatMap(([l, r], i) =>
    solidLine('malting-kerb-' + i, [onGable(l, gableKerbOut), onGable(r, gableKerbOut)], 0.24, 0.3)
  ),
  ...gableShrubs.map((x, i) => solidPost('malting-shrub-' + i, onGable(x, 0.52), 0.8, 1.2)),
]
