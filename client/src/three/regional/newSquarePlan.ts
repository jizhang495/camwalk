import type { Vec2 } from '../../geo'
import { frameAt, solidQuad, type Frame, type Solid } from './solidSpans'

// Lines shared by the painters and the route planner on the north side of New
// Square: 35 to 49 New Square, the corner of Fair Street and Willow Walk, and
// the toilets on Midsummer Common. This file holds no drawing code, because the
// planner loads it first. The corners are those of the map.
const frame = ([x, z]: Vec2, [u, v]: Vec2): Frame => frameAt([x, z], Math.atan2(z - v, u - x))

/** Front of 36 to 48 New Square: metres from its west end, then out towards the square. */
export const terrace = { id: 'w172305442', edge: 12, w: 80.05 }
export const terraceAt = frame([718.8, -328.5], [795.5, -305.6])
/** Thirteen houses of one width. No 48 is the first from the west. */
export const house = terrace.w / 13
/** Middle of the pediment over Nos 41 and 42, and half the widths of the pair and of the pediment. */
export const centre = { at: 7 * house, half: house, gable: 4.3 }
/** Front gardens end at a low wall with rails. */
export const garden = 2.05
/** Door of each house from its left end. No 48 has its door on the west side. */
export const doorOf = (i: number) =>
  i === 0 ? undefined : i === 6 ? 0.86 : i === 7 ? house - 0.86 : i < 6 ? 1.55 : house - 1.55

/**
 * No 35. The survey of 2022 has its walls up to 2.4 m outside the mapped line:
 * a front level with the terrace, a rounded corner, then a wall on Fair Street.
 * Seen from outside the ring runs from the west end of the front to the right.
 */
export const corner = {
  id: 'w172305439',
  front: [795.85, -306.25] as Vec2,
  turn: [800.7, -306.25] as Vec2,
  centre: [800.7, -311.2] as Vec2,
  r: 4.95,
  steps: 4,
  north: [805.65, -314.85] as Vec2,
  back: [796.8, -317.8] as Vec2,
  party: [795.6, -310.9] as Vec2,
}
/** Points of the round corner from the south front to the wall on Fair Street. */
export const bend: Vec2[] = Array.from({ length: corner.steps + 1 }, (_, i) => {
  const t = Math.PI / 2 - (i / corner.steps) * (Math.PI / 2)
  return [corner.centre[0] + corner.r * Math.cos(t), corner.centre[1] + corner.r * Math.sin(t)]
})
export const cornerRing: Vec2[] = [corner.front, ...bend, corner.north, corner.back, corner.party]

/** No 49, in the frame of its mapped front. The low rooms at both ends reach past the outline. */
export const villa = {
  id: 'w137027741',
  l: 1.75,
  r: 10.72,
  deep: 6.31,
  west: { l: -2.85, r: 1.75, front: -1.2, back: -6.31, high: 3.15 },
  east: { l: 10.72, r: 13.9, front: -1.6, back: -6.31, high: 2.45 },
}
export const villaAt = frame([683.6, -344], [694.3, -344.7])

function solids(): Solid[] {
  const box = (id: string, at: Frame, l: number, r: number, near: number, far: number, high: number) =>
    solidQuad(id, [at(l, near), at(r, near), at(r, far), at(l, far)], high)
  const { west, east } = villa
  return [
    box('villa-west', villaAt, west.l, west.r + 0.1, west.front, west.back, west.high),
    box('villa-east', villaAt, east.l - 0.1, east.r, east.front, east.back, east.high),
  ]
}
export const newSquareSolids: Solid[] = solids().map((s) => ({ ...s, id: 'new-square-' + s.id }))
