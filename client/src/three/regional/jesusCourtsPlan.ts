import type { Vec2 } from '../../geo'
import { libraryGap } from './jesusPassagePlan'
import { libraryGate } from './jesusRingsPlan'
import { frameAt, frameOf, solidBox, solidLine, solidPost, solidShrub, type Solid } from './solidSpans'

// Obstacles in the younger courts of Jesus College that the map leaves out:
// the iron screen on the north side of Chapel Court, the clipped yews, conifers
// and shrubs of Second Court and the stone bay on the west gable of the Waterhouse range.

/** Line of the screen, from the service yard to the pier beside the footpath.
 * The gate piers follow from the photograph and the list entry, the end pier
 * from the laser survey. The west end is an estimate. */
export const screen = {
  from: 480.2,
  to: 512.4,
  z: -634.7,
  /** Middles of the gate piers and their width. */
  gate: [487.6, 492.3] as Vec2,
  pier: 0.75,
  wall: 1.12,
  rail: 2.35,
}
export const yews: { at: Vec2; w: number; h: number; lean: Vec2 }[] = [
  { at: [394.4, -639.4], w: 2.7, h: 3.35, lean: [0.45, -0.1] },
  { at: [395.5, -643], w: 2.3, h: 3.1, lean: [0.5, 0.1] },
]
/** The 1 m survey returns 11.06 and 6.26 m at the spruces. Allow for the
 * first tree's narrow tip, just below the flues in Geograph 7254897. */
export const spruces: { at: Vec2; h: number; reach: number }[] = [
  { at: [415, -658.3], h: 12.2, reach: 2.65 },
  { at: [420.6, -658.9], h: 6.75, reach: 1.1 },
]
/** Place in the bed along the court front, in metres from its west end and out from the wall. */
export const courtBed = (x: number, out: number): Vec2 => [
  396.2 + 0.966 * x - 0.259 * out,
  -667.8 + 0.259 * x + 0.966 * out,
]
/** Golden conifer in that bed and the shrubs beside it: place, height or width and height. */
export const goldConifer = { at: courtBed(9.9, 1.5), h: 4.85, reach: 1.05 }
export const bedShrubs = [
  [8.6, 1.45, 1.1],
  [11.6, 2.2, 1.75],
  [13.4, 2, 1.35],
  [15.2, 1.8, 1.65],
].map(([x, w, h]) => ({ at: courtBed(x, 1.25), w, h }))
/** Bay on the gable from a to b: its ends along the wall, reach and height. */
export const westBay = { from: 0.5, to: 3.5, out: 1.05, high: 6.25 }
/** Chimney breast in the middle of both gables: its width and reach. */
export const breast = { w: 2.7, out: 0.37 }
/** Evergreens along the foot of the wall in Chapel Court: map Z, width and height. */
export const wallShrubs: [z: number, w: number, h: number][] = [
  [-577.8, 1.9, 1.3],
  [-579.4, 2.3, 1.15],
  [-581.1, 2.5, 1.6],
  [-582.9, 2.2, 1.1],
  [-584.6, 2.4, 1.2],
  [-586.4, 2, 1],
  [-588.6, 2, 1.4],
  [-590.4, 2.3, 2.6],
  [-592.1, 2.4, 2.8],
  [-593.8, 2.3, 2.7],
  [-595.6, 2, 1.4],
  [-597.3, 2.1, 1.1],
  [-599.3, 2.4, 1.9],
  [-601.2, 2, 1.1],
  [-603, 2.6, 1.7],
  [-605.1, 2.5, 1.9],
  [-607.2, 2.2, 1.3],
]
/** Middle of such a shrub: its leaves begin 0.3 m from the wall. */
export const shrubAt = ([z, w]: [number, number, number]): Vec2 => [457.7 + 0.3 + w / 2, z]
const gable: [Vec2, Vec2] = [
  [398.38, -675.98],
  [396.19, -667.78],
]

/** The leaf of the library gate that stands out into Library Court. The other lies against the wall there. */
function openLeaf(): Solid {
  const [, , b, a] = libraryGap,
    yaw = Math.atan2(a[1] - b[1], b[0] - a[0]),
    w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    { from, in: back, lean } = libraryGate,
    half = w / 2 - from
  const leaf = frameAt(frameAt(a, yaw)(w - from, -back), yaw + Math.PI / 2 - lean)
  return solidBox('jesus-library-gate', leaf, -half / 2, 0, half, 0.06, 2)
}

const { from, to, z, gate, pier } = screen
const wallEnd = pier / 2
export const jesusCourtSolids: Solid[] = [
  ...solidLine(
    'jesus-screen-west',
    [
      [from, z],
      [gate[0] - wallEnd, z],
    ],
    0.38,
    screen.rail
  ),
  ...solidLine(
    'jesus-screen-east',
    [
      [gate[1] + wallEnd, z],
      [to, z],
    ],
    0.38,
    screen.rail
  ),
  ...gate.map((x, i) => solidPost(`jesus-screen-pier-${i}`, [x, z], pier + 0.06, 3.7)),
  solidPost('jesus-screen-pier-2', [to, z], 0.52, 2.3),
  ...solidLine(
    'jesus-screen-gate',
    [
      [gate[0] + wallEnd, z],
      [gate[1] - wallEnd, z],
    ],
    0.12,
    2.9
  ),
  ...yews.map((y, i) => solidPost(`jesus-second-yew-${i}`, y.at, y.w * 0.72, y.h)),
  // The branches of the spruces reach the grass, those of the slim conifer do not.
  ...spruces.map((s, i) => solidPost(`jesus-spruce-${i}`, s.at, s.reach * 1.2 + 0.7, 2)),
  solidPost('jesus-gold-conifer', goldConifer.at, goldConifer.reach * 1.2, 2),
  ...wallShrubs.flatMap((s, i) => solidShrub(`jesus-wall-shrub-${i}`, shrubAt(s), s[1], s[2])),
  openLeaf(),
  solidBox('jesus-west-breast', frameOf(...gable), 0, breast.out / 2, breast.w, breast.out, 11),
  ...bedShrubs.map((s, i) => solidPost(`jesus-bed-shrub-${i}`, s.at, s.w * 0.7, s.h, -0.262)),
  // The round evergreens before the Master’s Lodge, see blocks/w161063781.ts.
  solidPost('jesus-master-bush-0', [423.5, -547.6], 2.6, 2.6),
  solidPost('jesus-master-bush-1', [435, -547.3], 2.1, 2.1),
  (() => {
    const w = Math.hypot(gable[1][0] - gable[0][0], gable[1][1] - gable[0][1])
    return solidBox(
      'jesus-west-bay',
      frameOf(...gable),
      (westBay.from + westBay.to - w) / 2,
      westBay.out / 2,
      westBay.to - westBay.from,
      westBay.out,
      westBay.high
    )
  })(),
]
