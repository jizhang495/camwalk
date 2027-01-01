import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// D06 B784-01, the private quadrangle at the Perse. Local V is
// distance from the theatre towards the physics laboratories.
// https://www.perse.co.uk/our-school/facilities/
export const yaw = Math.atan2(-8.9, -22.1)
export const at = frameAt([1474.2, 2644.4], yaw)

// The 2022 surface rises slightly on a ring centred about 23 m
// from the foyer. Retain a gap on both sides of the seating.
export function circle(angle: number, r: number): Vec2 {
  return at(11.84 + r * Math.sin(angle), 23.45 + r * Math.cos(angle))
}
export const arc = Array.from({ length: 18 }, (_, i) => (i * Math.PI) / 9).filter((_, i) => i % 9 !== 0)
export const beds = [
  [5.74, 14.9],
  [17.18, 30.95],
  [37.56, 48.78],
].map(([a, b]) => [at(-4.95, a), at(-4.95, b)])
export const benches = [8, 13.04, 20.43, 27.45, 40.12, 46.3].map((v) => at(-4.06, v))

// IMG_1660, facing the notice cases. The clear strip beyond the seat
// is the through path from the east classrooms to the entrance.
export const table = at(-8.18, -6.74)
export const bin = at(-5.59, -6.8)

export default {
  bounds: [1428, 2588, 1493, 2656],
  ways: ['w648181531'],
  trees: [6.76, 13.59, 20.55, 27.81, 35.78, 42.12, 48.71].map(
    (v, i): [number, number, number, number, string] => [...at(-6.78, v), 6.75 + (i % 3) * 0.39, 2.98, 'Tilia']
  ),
  walls: beds.map((line, i): [string, Vec2[], number, number] => ['hedge-' + i, line, 0.89, 0.92]),
  solids: [
    ['table', plot(table, yaw, 2.08, 0.82), 0.765],
    ['seat', plot(at(-8.18, -5.933), yaw, 2.08, 0.381), 0.449],
    ['bin', plot(bin, yaw, 0.588, 0.588), 0.86],
    ...arc.map((t, i): [string, ReturnType<typeof plot>, number] => [
      'ring-' + i,
      plot(circle(t, 3.82), yaw + t, 1.34, 0.553),
      0.45,
    ]),
    ...benches.map((p, i): [string, ReturnType<typeof plot>, number] => [
      'bench-' + i,
      plot(p, yaw, 0.586, 2.47),
      0.46,
    ]),
  ],
} satisfies PlacePlan
