import type { Vec2 } from '../../geo'
import { frameOf, solidLine, solidPost, type Solid } from './solidSpans'

/** The King Street Run, 86 and 88 King Street. Its door stands back between the bar windows. */
export const runId = 'w1037990952'
/** Left and right end of the street front, as seen from the street. */
export const runFront: [Vec2, Vec2] = [
  [535.3, -363.3],
  [523.1, -364.1],
]
/** Sides of the entrance from the middle of the front, and its depth. */
export const runEntry = { l: -1.98, r: 1.7, deep: 0.75 }
/** Outline of the ground floor for walkers. */
export function runRing(ring: Vec2[]): Vec2[] {
  const [a, b] = runFront,
    i = ring.findIndex(([x, z]) => Math.hypot(x - a[0], z - a[1]) < 0.3)
  if (i < 0) return ring
  const at = frameOf(a, b)
  const { l, r, deep } = runEntry
  return [...ring.slice(0, i + 1), at(l, 0), at(l, -deep), at(r, -deep), at(r, 0), ...ring.slice(i + 1)]
}

/** Jakenett's Almshouses, 90 and 94 King Street. */
export const almsId = 'w136341489'
/** The gable stands in one line along Pike's Walk, and the rear link runs on to Milton House. */
export const almsRing: Vec2[] = [
  [536.7, -356.6],
  [536.9, -354.4],
  [539.4, -354.4],
  [539.2, -356.8],
  [543, -357.1],
  [543.2, -352.35],
  [549.8, -351.65],
  [549.6, -357.5],
  [554.3, -357.6],
  [554.4, -356.2],
  [556.8, -356.3],
  [555.9, -363.6],
  [535.3, -363.3],
  [535.1, -356.3],
]

/** Iron gate from the almshouse gable to the corner of Milton House. */
export const pikesGate: [Vec2, Vec2] = [
  [556.7, -356.35],
  [555.6, -351],
]
/** Pillar box beside the pub. */
export const pillarBox: Vec2 = [536.6, -363.85]
/** Lamp at the west corner of the park store. */
export const storeLamp: Vec2 = [459.35, -312.05]
/** The oriel over the footpath stands at 2.5 m, so only what reaches the ground is listed. */
export const kingStreetEastEdges: Solid[] = [
  ...solidLine('pikes-walk-gate', pikesGate, 0.12, 2),
  solidPost('king-street-pillar-box', pillarBox, 0.5, 1.6),
  solidPost('park-store-lamp', storeLamp, 0.24, 4),
]
