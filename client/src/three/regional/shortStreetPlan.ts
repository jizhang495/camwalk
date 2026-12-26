import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { bayRing, frameOf, solidBox, solidLine, solidQuad, type Frame, type Solid } from './solidSpans'

// The west range of Doll's Close: 1 to 6 Short Street. This file holds what people walk
// round and through, from the same figures as the drawing in shortStreet.ts.

/** Corners of the outlines: rear south, rear north, front north, front south. */
const one = { front: [666, -406.4], corner: [666.9, -397], north: [673.2, -407.2] } as const
const six = {
  front: [
    [670.1, -376.3],
    [671, -370.7],
  ],
  rear: [
    [678.1, -371.9],
    [677.3, -377.5],
  ],
} as const satisfies Record<string, readonly [Vec2, Vec2]>

/** North wall of No 1, X from its east end and out of the wall. */
export const gableWall = { a: one.north as unknown as Vec2, b: one.front as unknown as Vec2, w: 7.244 }
const north: Frame = frameOf(gableWall.a, gableWall.b)
/** The painted bay stands under the middle of the pediment. Distances run from the corner of Short Street. */
export const bay = { from: 2.36, half: 1.33, front: 0.78, out: 0.62 }
/** Timber rails round the bed before the bay, and their height. They go on from those of 2 Maids' Causeway. */
export const bedHigh = 0.84
const half = gableWall.w / 2
export const bed: Vec2[] = [
  [0.06 - half, 1.5],
  [half - 0.32, 1.5],
  [half - 0.32, 0.05],
]
/** Shrubs in it: place, width and height. */
export const shrubs: [x: number, out: number, wide: number, high: number][] = [
  [half - 0.85, 0.78, 1.05, 1.25],
  [half - 1.75, 1.05, 0.8, 0.85],
  [half - 3.6, 1.05, 0.85, 0.95],
  [half - 4.9, 0.72, 1.1, 1.35],
  [half - 6.2, 0.75, 1, 1.05],
]
export const bedAt = (x: number, out: number) => north(x, out)

/** Front door of No 1, from the north end of its wall. The floor lies well above the pavement. */
export const entry = { x: 5, floor: 0.6, steps: { wide: 1.3, out: 0.52 } }

/**
 * The arched way under No 6, measured from the north end of its front. It is a little wider than
 * in the photograph, because the route planner needs half a metre on both sides of its line.
 */
export const way = { l: 4.54, r: 5.64, crown: 2.32, spring: 1.98 }
const along = ([a, b]: readonly [Vec2, Vec2], x: number): Vec2 => {
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  return [a[0] + ((b[0] - a[0]) * x) / w, a[1] + ((b[1] - a[1]) * x) / w]
}
const rearWide = 5.657
const gate = [along(six.front, way.l), along(six.front, way.r + 0.03)],
  yard = [along(six.rear, rearWide - way.l), along(six.rear, 0)]
export const passageId = 'w303098376'
/** Walls that stand on the ground under No 6. The south side of the way is the wall of No 7. */
export const passageRing: Vec2[] = [yard[0], six.rear[1], six.front[0], gate[0]]
export const passageCeiling = {
  roof: [gate[0], gate[1], yard[1], yard[0]],
  low: terrainHeight(...gate[0]) + way.crown,
  high: terrainHeight(...gate[0]) + 6.2,
}
const mid = ([a, b]: Vec2[]): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
/** From the pavement through the arch to the lane behind the houses. */
export const passageWalk: Vec2[] = [
  [668.6, -371.35],
  mid(gate),
  mid(yard),
  [678.7, -372.55],
  [679.6, -373.4],
  [682.4, -374.6],
]

const front = frameOf(one.front as unknown as Vec2, one.corner as unknown as Vec2),
  wide = Math.hypot(one.corner[0] - one.front[0], one.corner[1] - one.front[1])
const bayPlan = bayRing(half - bay.from, bay).map(([x, z]) => north(x, -z)) as [Vec2, Vec2, Vec2, Vec2]
export const shortStreetSolids: Solid[] = [
  solidQuad('bay', bayPlan, 5.8),
  ...solidLine('rails', bed.map(([x, z]) => north(x, z)), 0.12, bedHigh),
  solidBox('steps', front, entry.x - wide / 2, entry.steps.out / 2, entry.steps.wide, entry.steps.out, 0.5),
].map((s) => ({ ...s, id: 'short-street-' + s.id }))
