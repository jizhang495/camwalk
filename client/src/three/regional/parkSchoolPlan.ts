import type { Vec2 } from '../../geo'
import { frameOf, solidBox, solidLine, type Solid } from './solidSpans'

// Park Street Primary School on the corner of New Park Street and Lower Park Street: a Church of
// England school of the mid 19th century, one storey high, whose gabled ranges stand round a small
// yard. This file holds the walls and gates round it. The route planner loads it before the painters.
//
// Seen in John Sutton’s, David Hallam-Jones’s and Mr Addlepated’s photographs on Geograph:
// - both gables, the yard wall, its gate and the signs: https://www.geograph.org.uk/photo/5906381 and
//   https://www.geograph.org.uk/photo/5906422 (25 August 2018)
// - the east gable and the second gate: https://www.geograph.org.uk/photo/6833058 (9 May 2021)
// - the side to New Park Street: https://www.geograph.org.uk/photo/748152 and 744441 (22 March 2008)
// The council’s appraisal of Lower Park Street names the Venetian windows, their red brick and the
// dentils: https://www.greatercambridgeplanning.org/media/m0nnv5dc/lower-park-street.pdf
// Ridges are from the Environment Agency 1 m height survey of 2022, eaves and walls from the photographs.
export const schoolId = 'w172410439'

const mix = (a: Vec2, b: Vec2, d: number): Vec2 => {
  const t = d / Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
}
/** Corners of the two gables on Lower Park Street, and the yard wall between them. */
const west: Vec2 = [150.5, -646.3],
  middle: Vec2 = [162, -653.7],
  east: Vec2 = [175.6, -658.4]
export const yardWall = { h: 1.6, d: 0.3, gate: [7.7, 8.8] as Vec2 }
export const yardLine: [Vec2, Vec2] = [mix(west, middle, 0.02), mix(west, middle, 13.6)]
export const yardWalls: [Vec2, Vec2][] = [
  [yardLine[0], mix(west, middle, yardWall.gate[0])],
  [mix(west, middle, yardWall.gate[1]), yardLine[1]],
]
export const yardGate: [Vec2, Vec2] = [mix(west, middle, yardWall.gate[0]), mix(west, middle, yardWall.gate[1])]

/** The yard at the east end, with a gate in the wall to the street. It stops short of the lane. */
export const corner: Vec2 = [180.9, -659.85]
export const eastWall = { h: 1.75, d: 0.3, gate: [1.9, 2.95] as Vec2 }
export const eastWalls: Vec2[][] = [
  [mix(east, corner, 0.02), mix(east, corner, eastWall.gate[0])],
  [mix(east, corner, eastWall.gate[1]), corner, [176.3, -664.8], [173.1, -666.35]],
]
export const eastGate: [Vec2, Vec2] = [mix(east, corner, eastWall.gate[0]), mix(east, corner, eastWall.gate[1])]
/** Shed with a green roof behind that wall. */
export const shed = { at: [177.3, -661.6] as Vec2, w: 3.6, d: 2, eaves: 1.75, ridge: 2.2 }

/** Galvanised barrier at the kerb, which keeps children from running out of the gate. */
export const barrier = { w: 2, h: 1.02, out: 1.3 }
const gateway = frameOf(...yardGate)
export const barrierLine: [Vec2, Vec2] = [
  gateway(-barrier.w / 2, -barrier.out),
  gateway(barrier.w / 2, -barrier.out),
]

export const schoolSolids: Solid[] = [
  ...yardWalls.flatMap((line, i) => solidLine('yard-' + i, line, yardWall.d, yardWall.h)),
  ...eastWalls.flatMap((line, i) => solidLine('east-' + i, line, eastWall.d, eastWall.h)),
  solidBox('gate', gateway, 0, 0, 1.12, 0.1, yardWall.h),
  solidBox('east-gate', frameOf(...eastGate), 0, 0, 1.08, 0.1, eastWall.h),
  ...solidLine('barrier', barrierLine, 0.08, barrier.h),
].map((s) => ({ ...s, id: 'park-school-' + s.id }))
