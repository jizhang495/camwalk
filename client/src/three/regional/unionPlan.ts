import type { Vec2 } from '../../geo'

// Plan of the Cambridge Union in three frames. The map draws the entrance as a
// porch with a recess beside it. The photographs and the laser survey of
// December 2019 show two gables side by side in front of the long range, so the
// walls stand on corrected lines and walkers get the ground in front of them.
type Frame = { at: Vec2; along: Vec2; into: Vec2 }
const frame = ([x, z]: Vec2, [u, v]: Vec2): Frame => {
  const w = Math.hypot(u - x, v - z),
    along: Vec2 = [(u - x) / w, (v - z) / w]
  return { at: [x, z], along, into: [along[1], -along[0]] }
}
export const place = (f: Frame, x: number, depth: number): Vec2 => [
  f.at[0] + f.along[0] * x + f.into[0] * depth,
  f.at[1] + f.along[1] * x + f.into[1] * depth,
]

/** Garden front of 1866, from the inner corner of the pavilion. Depth runs indoors. */
export const hall = frame([125.2, -514.8], [129.4, -509.5])
/** Garden side of the wing of 1885, from the corner door. */
export const wing = frame([104.2, -509.5], [115.4, -515.6])
export const wingLength = 12.75
/** Round Church Street, from the new link to the churchyard. */
export const street = frame([114.1, -534.5], [95.7, -518.8])
export const streetLength = 24.19
/** The end towards the church, from the street. */
export const end = frame([95.7, -518.8], [104.2, -509.5])
export const endLength = 12.6
/** Gable front of the pavilion. */
export const pavilion = frame([115.4, -515.6], [120.1, -511.6])
export const pavilionLength = 6.17

/** Walls of the garden front: distance along it and depth. */
export const recess = { end: 9.2, upper: -0.2, lower: -1.6 },
  gateway = { from: 9.2, to: 13.7, front: -2.5 },
  great = { from: 13.7, to: 20.62, front: -0.95 }
export const steps = { from: 10.2, to: 12.7, front: -3.7 }

/** Bays: distance to the wall ends, to the corners of the front, and how far they stand out. */
export type Bay = { l: number; r: number; a: number; b: number; out: number }
export const loggia: Bay = { l: 1.35, r: 6.25, a: 2.6, b: 5.0, out: 1.05 },
  wingBay: Bay = { l: 4.1, r: 7.75, a: 4.95, b: 6.9, out: 0.95 },
  pavilionBay: Bay = { l: 1.2, r: 4.95, a: 2.0, b: 4.15, out: 0.85 }
const bayRing = (f: Frame, { l, r, a, b, out }: Bay): Vec2[] => [
  place(f, l, 0),
  place(f, a, -out),
  place(f, b, -out),
  place(f, r, 0),
]

export const unionId = 'w132297255'
/** Where the walls really meet the ground. */
export const unionRing: Vec2[] = [
  [104.2, -509.5],
  ...bayRing(wing, wingBay),
  [115.4, -515.6],
  ...bayRing(pavilion, pavilionBay),
  [120.1, -511.6],
  place(hall, -0.18, recess.lower),
  place(hall, gateway.from - 0.3, recess.lower),
  place(hall, gateway.from - 0.3, -3),
  place(hall, steps.from, -3),
  place(hall, steps.from, steps.front),
  place(hall, steps.to, steps.front),
  place(hall, steps.to, -3),
  place(hall, gateway.to + 0.75, -3),
  place(hall, gateway.to + 0.75, great.front),
  place(hall, great.to, great.front),
  [159.1, -514.1],
  [161.9, -513.3],
  [168.9, -518.7],
  [162, -530.7],
  [149.9, -522.3],
  [147.6, -526],
  [144, -526.3],
  [136.6, -521.5],
  [133.4, -526.2],
  [131.5, -528.1],
  [128.1, -525.4],
  [118.1, -538.3],
  [114.1, -534.5],
  [95.7, -518.8],
  ...bayRing(end, loggia),
]
