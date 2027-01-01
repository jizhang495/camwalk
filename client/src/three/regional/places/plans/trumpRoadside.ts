import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Nos. 60–66, looking across Trumpington Road. The four gables and
// their setbacks follow the mapped outlines. The entrance bays between
// them complete the terrace in Haysom Ward Miller's plan.
// https://www.haysomwardmiller.co.uk/projects/residential/copy-of-trumpington-road
export const yaw = Math.atan2(-9.1, -2.1)
export const at = frameAt([-22.4, 2519.1], yaw)
export const row = [
  { id: 'w1446700541', u: 0, v: 0, left: -3.54, right: 1.75, depth: 9.35 },
  { id: 'w1446700542', u: 5.06, v: 3.76, left: -3.31, right: 1.75, depth: 9.35 },
  { id: 'w1446700543', u: 10.11, v: 6.91, left: -3.3, right: 1.75, depth: 9.35 },
  { id: 'w1446700544', u: 14.62, v: 11.19, left: -2.76, right: 1.75, depth: 8.49 },
]

// The openings in the dwarf wall are sighted against the pole and first
// two bays on 8 May 2024. Leave the footway and North Cottages lane clear.
// https://www.cambridge2000.com/cambridge2000/html/2024/P5088233o.html
const edge = (u: number) => at(u, 18.22 + 0.144 * u)
export const rails = [
  [edge(-4.72), edge(1.84)],
  [edge(7.87), edge(16.65)],
]
export const pole = at(-3.58, 20.52)
export const stores = [at(-2.68, 4.24), at(1.12, 7.87), at(5.82, 11.14)]
export const forecourt: Vec2[] = [
  at(-5.9, -0.15),
  at(1.85, -0.15),
  at(1.85, 3.62),
  at(6.9, 3.62),
  at(6.9, 6.8),
  at(11.94, 6.8),
  at(11.94, 11.1),
  at(16.9, 11.1),
  edge(16.9),
  edge(8.18),
  at(8.18, 20.82),
  at(1.54, 19.98),
  edge(1.54),
  edge(-4.72),
  at(-4.72, 18.79),
  at(-5.9, 18.62),
]
const solids: NonNullable<PlacePlan['solids']> = [
  ['telephone', plot(pole, 0, 0.22, 0.22), 5.75],
  ['return', plot(at(17.06, 9.62), yaw, 1.38, 3.63), 2.95],
  ['end-store', plot(at(-4.67, -1.87), yaw, 2.26, 3.74), 2.95],
]
// The survey shows only the narrow parts under the zinc roofs. The
// rendered links contain stairs and go right down to the forecourt.
for (const { id, u, v, left, depth } of row) {
  solids.push([id + '-stair', plot(at(u + (left - 1.75) / 2, v - depth / 2), yaw, -1.75 - left, depth), 5.42])
}
stores.forEach((p, i) => solids.push(['cycles-' + i, plot(p, yaw, 1.75, 2.42), 1.62]))
export default {
  bounds: [-48, 2508, -11, 2538],
  homes: row.map((h) => h.id),
  solids,
  walls: rails.map((line, i) => ['wall-' + i, line, 0.25, 1.18]),
  trees: [
    [...at(0.11, 13.4), 4.6, 2.12],
    [...at(17.36, 14.32), 10.1, 8.43],
    [...at(15.68, 0.28), 8.75, 7.72],
  ],
} satisfies PlacePlan
