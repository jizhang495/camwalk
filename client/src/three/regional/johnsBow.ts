import type { Vec2 } from '../../geo'
import { region } from '../../geo/region'

// Plan of the rounded corner of Bridge Street and St John's Street. One front
// runs from No. 67 Bridge Street round to No. 15 St John's Street: a straight
// part, an arc and a second straight part. The six mapped corners of the curve
// lie within 8 cm of a circle of 5.5 m. The map cuts the first 3.1 m off as a
// building of its own. Navigation and the models read the same numbers.
export const cornerId = 'w1288738594',
  wingId = 'w1288738597'
const start: Vec2 = [82.1, -469.7],
  end: Vec2 = [61.1, -471.8],
  centre: Vec2 = [71.09, -475.67]
export const bowRadius = 5.5

function tangent([x, z]: Vec2, side: number): { p: Vec2; angle: number; run: number } {
  const [dx, dz] = [x - centre[0], z - centre[1]],
    far = Math.hypot(dx, dz),
    angle = Math.atan2(dz, dx) + side * Math.acos(bowRadius / far)
  return {
    p: [centre[0] + bowRadius * Math.cos(angle), centre[1] + bowRadius * Math.sin(angle)],
    angle,
    run: Math.sqrt(far ** 2 - bowRadius ** 2),
  }
}
const from = tangent(start, -1),
  to = tangent(end, 1),
  turn = (from.angle - to.angle + 4 * Math.PI) % (2 * Math.PI)

/** Metres along the front at which the arc begins and ends. */
export const arc: [number, number] = [from.run, from.run + bowRadius * turn]
export const bowWidth = arc[1] + to.run
/** Joint between the two mapped buildings. */
export const joint = 3.13

/** Point S metres along the front from No. 67 and OUT metres before it, with the direction along the wall. */
export function bow(s: number, out = 0): { p: Vec2; u: Vec2 } {
  let p: Vec2, u: Vec2
  if (s > arc[0] && s < arc[1]) {
    const t = from.angle - (s - arc[0]) / bowRadius
    p = [centre[0] + bowRadius * Math.cos(t), centre[1] + bowRadius * Math.sin(t)]
    u = [Math.sin(t), -Math.cos(t)]
  } else {
    const [a, b, d, run] =
      s <= arc[0]
        ? [start, from.p, s, from.run]
        : ([to.p, end, s - arc[1], to.run] as [Vec2, Vec2, number, number])
    u = [(b[0] - a[0]) / run, (b[1] - a[1]) / run]
    p = [a[0] + d * u[0], a[1] + d * u[1]]
  }
  return { p: [p[0] - out * u[1], p[1] + out * u[0]], u }
}

/** Places between S0 and S1 where the front bends enough to need a new facet. */
export function stations(s0: number, s1: number, step = 0.52) {
  const n = Math.round((arc[1] - arc[0]) / step)
  return [
    s0,
    ...Array.from({ length: n + 1 }, (_, i) => arc[0] + ((arc[1] - arc[0]) * i) / n).filter(
      (s) => s > s0 + 0.02 && s < s1 - 0.02
    ),
    s1,
  ]
}

/** The stall risers stand a little before the walls, so walkers keep to this ring. */
export function bowRing(): Vec2[] | undefined {
  const p = region.buildings.find((b) => b.id === cornerId)?.points
  if (p?.length !== 9) return
  return [p[0], ...stations(joint, bowWidth, 1.1).map((s) => bow(s, 0.05).p)]
}
