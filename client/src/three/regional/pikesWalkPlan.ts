import type { Vec2 } from '../../geo'
import { solidLine, solidPost, type Solid } from './solidSpans'

// The corner of King Street and Pike's Walk: what people walk round there, from the
// same figures as the drawing in pikesWalk.ts.
export const cornerId = 'w172312073'
/** Outline of 96 King Street from its south-east corner. Its front runs from east to west. */
export const outline96: [Vec2, Vec2, Vec2, Vec2] = [
  [566.7, -354.9],
  [566.6, -364.5],
  [561.1, -364.1],
  [561.1, -354.8],
]
const front = Math.hypot(5.5, 0.4)
/** The door of the shop stands across the corner: how far it starts from the two ends of the front. */
export const splay = { from: 4.05, back: 0.85 }
export const splayed: [Vec2, Vec2] = [
  [566.6 - (5.5 * splay.from) / front, -364.5 + (0.4 * splay.from) / front],
  [561.1, -364.1 + splay.back],
]
export const cornerRing: Vec2[] = [outline96[0], outline96[1], ...splayed, outline96[3]]

/**
 * Two bollards and a low double gate close Pike's Walk to vehicles where it meets
 * Christ's Pieces. The gap between them is about half a metre wider than in the
 * photographs, so that the mapped path goes through it.
 */
export const bollards: Vec2[] = [
  [560.52, -345.05],
  [560.02, -345.1],
]
export const parkGate: [Vec2, Vec2] = [
  [557.98, -345.15],
  [555.2, -345.35],
]
export const gateHigh = 0.98
export const pikesWalkSolids: Solid[] = [
  ...bollards.map((p, i) => solidPost('pikes-walk-bollard-' + i, p, 0.2, 1)),
  ...solidLine('pikes-walk-park-gate', parkGate, 0.1, gateHigh),
]
