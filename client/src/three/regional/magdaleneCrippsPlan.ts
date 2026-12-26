import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import { yawOf } from '../roadPlan'
import type { Floor } from './placeFloors'
import { frameAt, solidBox, solidQuad, type Solid } from './solidSpans'

// Parts of Cripps Court, Magdalene College, that stand outside the mapped outlines. The
// models in blocks/ and the grounds in places/ draw from the same figures. Lengths are metres.

/** Front of No. 3 Chesterton Road, left to right, with its two bays and the flight to the door. */
export const kingsley: [Vec2, Vec2] = [
  [-35.1, -903.3],
  [-23.2, -909.1],
]
export const kingsleyBay = { at: [2.7, 10.5], w: 3.05, front: 1.55, d: 0.88 }
export const kingsleySteps = { at: 6.5, w: 2, out: 4.3, kerb: 0.3 }

/** Front of the square bay of No. 1, and the flight to the porch beside it. */
export const villa: [Vec2, Vec2] = [
  [-46.4, -891.3],
  [-41.9, -894.1],
]
export const villaSteps = { at: -1.3, w: 1.75, near: -1.5, out: 2.5, kerb: 0.3 }

/** Gable with the clock, on the front of the north-west range. OUT is how far it stands forward. */
export const clockGable = { at: 23.3, w: 4.85, out: 0.32 }

const front = frameAt(kingsley[0], yawOf(...kingsley)),
  west = frameAt(villa[0], yawOf(...villa))
const bays = kingsleyBay.at.map((x, i) => {
  const { w, front: f, d } = kingsleyBay
  return solidQuad(
    'chesterton-3-bay-' + i,
    [front(x - w / 2, 0), front(x - f / 2, d), front(x + f / 2, d), front(x + w / 2, 0)],
    9
  )
})
// Walls beside both flights. The floors themselves are below.
const cheeks = [
  { id: 'chesterton-3-cheek', frame: front, near: 0, high: 2.3, ...kingsleySteps },
  { id: 'chesterton-1-cheek', frame: west, high: 1.4, ...villaSteps },
].flatMap(({ id, frame, at, w, near, out, kerb, high }) =>
  [-1, 1].map((t) =>
    solidBox(id + t, frame, at + t * (w / 2 + kerb / 2 + 0.05), near + out / 2, kerb, out, high)
  )
)
export const magdaleneCrippsEdges: Solid[] = [...bays, ...cheeks]

// ------------------------------------------------------------------ Terrace and tiers
//
// The terrace lies level with the ground floors of the court. Stone seats step down from it
// to the lawn on two sides. One frame starts at the west end of the clock range, the other at
// the north end of the gallery, with U along its front and V out into the court. Levels are
// metres above the zero of the map.
const clock: [Vec2, Vec2] = [
  [-92.5, -903.5],
  [-63.6, -935.2],
]
export const court = frameAt(clock[0], yawOf(...clock))
const hall: [Vec2, Vec2] = [
  [-68.2, -930],
  [-49.4, -905.6],
]
export const gallerySide = frameAt(hall[0], yawOf(...hall))
export const terraceTop = 8.58
/** First seat, riser, tread and number of the tiers; the far ends of both sides. */
export const tiers = { far: 13.3, near: 1.25, rise: 0.27, tread: 0.64, count: 7, end: 24.3, side: 14.7 }
export const bedCorner = { u: [12.9, 15.5], v: [14.7, 18.9] } as { u: Vec2; v: Vec2 }

type High = [x: number, y: number, z: number]
const lift = ([x, z]: Vec2, y: number): High => [x, y, z]
/** A flight between two walls, from the door down to the ground. X is its middle in the frame. */
function flight(
  way: string,
  frame: (x: number, z: number) => Vec2,
  x: number,
  w: number,
  near: number,
  land: number,
  out: number,
  top: number
): Floor[] {
  // prettier-ignore
  const p = (t: number, z: number, y: number) => lift(frame(x + (t * w) / 2, z), y),
    foot = terrainHeight(...frame(x, near + out))
  return [
    { way, corners: [p(1, near, top), p(-1, near, top), p(-1, near + land, top), p(1, near + land, top)], rails: 3 }, // prettier-ignore
    { way, corners: [p(1, near + land, top), p(-1, near + land, top), p(-1, near + out, foot), p(1, near + out, foot)], rails: 3 }, // prettier-ignore
  ]
}
const { far, near, rise, tread, end, side } = tiers,
  fall = rise / tread
/** How far from the terrace a tier meets the ground. */
const meet = (at: (d: number) => Vec2) => {
  let d = 0.5
  while (d < 6 && terraceTop - d * fall > terrainHeight(...at(d))) d += 0.05
  return d
}
const corner = meet((d) => gallerySide(far + d, near + d)),
  a = meet((d) => gallerySide(far + d, side)),
  b = meet((d) => gallerySide(end, near + d))
const seat = (u: number, v: number, d: number) => lift(gallerySide(u, v), terraceTop - d * fall)
const flat = (p: Vec2) => lift(p, terraceTop)
const step = court(13.7, 5.95),
  step2 = court(13.7, 4.25)
export const magdaleneCrippsFloors: Floor[] = [
  // Terrace before the clock range, then the strip along the gallery.
  { way: 'w137878684', corners: [flat(gallerySide(far, 0)), flat(court(35.96, 0.04)), flat(court(14.7, 0.04)), flat(gallerySide(far, 18.99))], rails: 0 }, // prettier-ignore
  { way: 'w137878681', corners: [flat(gallerySide(30.3, near)), flat(gallerySide(30.3, 0)), flat(gallerySide(far, 0)), flat(gallerySide(far, near))], rails: 0 }, // prettier-ignore
  // Two flights of seats that meet in a mitre.
  { way: 'w137878691', corners: [seat(far, near, 0), seat(far, side, 0), seat(far + a, side, a), seat(far + corner, near + corner, corner)], rails: 0 }, // prettier-ignore
  { way: 'w137878680', corners: [seat(end, near, 0), seat(far, near, 0), seat(far + corner, near + corner, corner), seat(end, near + b, b)], rails: 0 }, // prettier-ignore
  // Up from the climbing path.
  { way: 'w137878687', corners: [flat(court(14.7, 5.95)), flat(court(14.7, 4.25)), lift(step2, terrainHeight(...step2)), lift(step, terrainHeight(...step))], rails: 0 }, // prettier-ignore
  ...flight('w137878694', front, kingsleySteps.at, kingsleySteps.w, 0.02, 0.7, kingsleySteps.out, 12.85 - 5.38), // prettier-ignore
  ...flight('w137878693', west, villaSteps.at, villaSteps.w, villaSteps.near, 0.7, villaSteps.out, 12.65 - 5.38), // prettier-ignore
]
