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
// - the playground wall there: https://www.geograph.org.uk/photo/6990598 (14 October 2021)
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
export const shed = { at: [176.9, -661.3] as Vec2, w: 2.6, d: 1.8, eaves: 1.75, ridge: 2.2 }

/** Wall of the playground on New Park Street, from the school to the terrace, with a boarded blue gate. */
const north: Vec2 = [133.7, -657.4],
  terrace: Vec2 = [129.1, -666.8]
export const playWall = { h: 1.95, d: 0.3, gate: [4.1, 5.35] as Vec2 }
export const playWalls: [Vec2, Vec2][] = [
  [mix(terrace, north, 0.1), mix(north, terrace, playWall.gate[1])],
  [mix(north, terrace, playWall.gate[0]), mix(north, terrace, 0.05)],
]
export const playGate: [Vec2, Vec2] = [
  mix(north, terrace, playWall.gate[1]),
  mix(north, terrace, playWall.gate[0]),
]
/** Paving between that wall and the pavement, which the map leaves as grass. */
export const playPaving: Vec2[] = [north, terrace, [127.2, -665.87], [133.46, -657.28]]
/** Street cabinet before it, green in 2008 and grey in 2021. */
export const cabinet = { at: 1.7, w: 1.05, d: 0.45, h: 1.15 }
export const cabinetFrame = frameOf(
  mix(north, terrace, cabinet.at + 0.5),
  mix(north, terrace, cabinet.at - 0.5)
)

/** Galvanised barrier at the kerb, which keeps children from running out of the gate. */
export const barrier = { w: 2, h: 1.02, out: 1.12 }
const gateway = frameOf(...yardGate)
export const barrierLine: [Vec2, Vec2] = [
  gateway(-barrier.w / 2, barrier.out),
  gateway(barrier.w / 2, barrier.out),
]

export const schoolSolids: Solid[] = [
  ...yardWalls.flatMap((line, i) => solidLine('yard-' + i, line, yardWall.d, yardWall.h)),
  ...eastWalls.flatMap((line, i) => solidLine('east-' + i, line, eastWall.d, eastWall.h)),
  ...playWalls.flatMap((line, i) => solidLine('play-' + i, line, playWall.d, playWall.h)),
  solidBox('play-gate', frameOf(...playGate), 0, 0, 1.27, 0.1, playWall.h),
  solidBox('cabinet', cabinetFrame, 0, 0.42, cabinet.w, cabinet.d, cabinet.h),
  solidBox('gate', gateway, 0, 0, 1.12, 0.1, yardWall.h),
  solidBox('east-gate', frameOf(...eastGate), 0, 0, 1.08, 0.1, eastWall.h),
  ...solidLine('barrier', barrierLine, 0.08, barrier.h),
].map((s) => ({ ...s, id: 'park-school-' + s.id }))
