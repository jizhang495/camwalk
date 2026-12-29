import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Bill Briggs Court: the dark block paving from Ross Street to the homes and through the wide
// arch, with raised planters, a lamp and a rail. ../briggsCourt.ts draws them and names the
// photograph. The buildings are in blocks/, with their walls in ../../thodayCourtsPlan.ts.
const frame = ([x, z]: Vec2, [p, q]: Vec2) => {
  const d = Math.hypot(p - x, q - z),
    [c, s] = [(p - x) / d, (q - z) / d]
  return (u: number, v: number): Vec2 => [x + c * u - s * v, z + s * u + c * v]
}
/** Metres along the front of 1 to 4 from its south end, and out from it. */
export const front = frame([2086, 494.4], [2093.3, 475.1])
/** Metres along Ross Street from the south gable, and out from the front. */
const street = frame([2106.9, 493.7], [2117.5, 467.2])
const area = (u: Vec2, back: Vec2): Vec2[] => [
  street(u[0], -back[0]),
  street(u[1], -back[0]),
  street(u[1], -back[1]),
  street(u[0], -back[1]),
]
export const paving: Vec2[][] = [
  area([-7.9, -2.85], [-1.9, 7.6]),
  [street(-8.3, -7.6), street(8.05, -7.6), street(8.05, -19.35), street(-8.3, -19.1)],
  area([8.05, 30.05], [7.5, 10.4]),
  area([15.45, 30], [10.4, 17.5]),
]
/** Under the edges of the court and of the car park beside it. */
export const wedge: Vec2[] = [
  [2085.9, 494.2],
  [2104.6, 500.9],
  [2104.3, 501.6],
  [2085.6, 494.9],
]

/**
 * Brick planters, along the front and out from it. The picture shows the first one in one piece.
 * It is cut here where the mapped way runs to the front.
 */
export const planters: { s: Vec2; r: Vec2 }[] = [
  { s: [6.1, 9.9], r: [5.4, 9.3] },
  { s: [3.5, 5.1], r: [2, 3.6] },
  { s: [-1.4, 1.7], r: [2, 3.6] },
]
export const planterHigh = 0.72
// Geograph 5643827 places the stems beside the clipped hedge and in
// front of the white door. Keep the latter clear of the split planter's
// coping and the path, with 0.44 m to each of the two nearest edges.
export const birches: [at: Vec2, high: number][] = [
  [front(7.75, 7.2), 8.6],
  [front(3.94, 2.44), 8],
]
export const lamp = front(9.35, 8.5)
export const rail: Vec2[] = [front(-1.4, 4.1), front(1.25, 4.1)]

export const corners = ({ s, r }: { s: Vec2; r: Vec2 }): [Vec2, Vec2, Vec2, Vec2] => [
  front(s[0], r[1]),
  front(s[1], r[1]),
  front(s[1], r[0]),
  front(s[0], r[0]),
]
export default {
  bounds: [2085, 458, 2112, 503],
  ways: ['w3959594'],
  unraised: ['w3959594'],
  walls: [['rail', rail, 0.08, 1]],
  solids: planters.map((p, i): [string, [Vec2, Vec2, Vec2, Vec2], number] => [
    'planter-' + i,
    corners(p),
    planterHigh,
  ]),
} satisfies PlacePlan
