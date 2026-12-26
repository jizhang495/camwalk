import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { frameOf, solidBox, solidLine, type Solid } from './solidSpans'

// The ground around the Unitarian Church and 3 to 5 Emmanuel Road: what stands
// outside the mapped outlines there and stops a walker. The painters read the
// same figures. No drawing code here, because the route planner loads it first.
const corners = (id: string) => region.buildings.find((f) => f.id === id)!.points
const church = corners('w145168172'),
  four = corners('w171463870'),
  three = corners('w171463867')

/**
 * The open forecourt between the church and No. 4. U runs along the street from
 * the church to the house, measured from the middle. V points at the street.
 */
export const forecourt = frameOf(church[7], four[2])
export const forecourtHalf = Math.hypot(four[2][0] - church[7][0], four[2][1] - church[7][1]) / 2

/** Oak notice board beside the church, seen in 2008, 2015 and 2023. */
export const board = { u: -forecourtHalf + 1.02, v: -0.42, w: 1.52, low: 0.9, high: 1.8 }

// Low yard on the north side of No. 4, with an open doorway to the street.
// Widths are scaled from the 2009 view against the 6.7 m front of the house.
// https://www.geograph.org.uk/photo/1257716
export const yard = { out: 2.55, door: 1.2, high: 1.92, thick: 0.23 }
const side = frameOf(four[1], four[2])
const reach = Math.hypot(four[2][0] - four[1][0], four[2][1] - four[1][1]) / 2
/** From the back of the house round to the doorway. The middle of the wall. */
export const yardWall: Vec2[] = [
  side(-reach + 0.12, 0.05),
  side(-reach + 0.12, yard.out),
  side(reach - yard.thick / 2, yard.out),
  side(reach - yard.thick / 2, yard.door),
]
/** Boarded gate across the passage between Nos. 3 and 4. */
export const passage: [Vec2, Vec2] = [four[3], three[4]]
export const passageHigh = 2

/** Shrubs against the south wall of the church, as in 2023. U along the wall from the street. */
export const churchSide = frameOf(church[7], church[0])
export const bed = { from: 0.9, to: 7, out: 1.45, high: 0.9 }
const half = Math.hypot(church[0][0] - church[7][0], church[0][1] - church[7][1]) / 2
export const bedAt = (u: number, v: number) => churchSide(u - half, v)

export const unitarianSolids: Solid[] = [
  solidBox('board', forecourt, board.u, board.v, board.w, 0.16, board.high),
  ...solidLine('yard', yardWall, yard.thick, yard.high),
  ...solidLine('passage', passage, 0.12, passageHigh),
  ...solidLine('bed', [bedAt(bed.from, bed.out / 2), bedAt(bed.to, bed.out / 2)], bed.out, bed.high),
].map((s) => ({ ...s, id: 'unitarian-' + s.id }))
