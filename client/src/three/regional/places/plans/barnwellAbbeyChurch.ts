import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Church Heritage Record 614028, churchyard and exterior descriptions.
// https://facultyonline.churchofengland.org/church-heritage-record-cambridge-christ-church-614028
// The south flint wall follows the edge of grass w224751748, set in
// from the Newmarket Road footway. The opening, tree positions and
// widths of the projecting stonework are estimated. X runs east along
// the south wall of w118943804, Z towards Newmarket Road.
export const yaw = Math.atan2(7, 23.4)
const c = Math.cos(yaw),
  s = Math.sin(yaw)
export const point = (x: number, z: number): Vec2 => [1507 + x * c + z * s, -544.1 - x * s + z * c]
type Solid = NonNullable<PlacePlan['solids']>[number]
function projection(name: string, l: number, r: number, back: number, front: number, height: number): Solid {
  return [name, [point(l, front), point(l, back), point(r, back), point(r, front)], height]
}
export const southPiers = [0.4, 3.54, 7.64, 11.86, 16.1, 20.25, 24.02]
export const northPiers = [0.4, 3.02, 8.52, 12.69, 17.62, 20.6, 24.02]
export const gate = [-0.42, 2.88]
export const boundary = (x: number) => 9.06 - 0.04 * x
function tree(x: number, z: number, h: number, w: number): [number, number, number, number] {
  return [...point(x, z), h, w]
}
export default {
  // The painter streams the front wall, gate piers and path. The
  // trees and the church itself stream independently.
  bounds: [1501, -556, 1541, -533],
  trees: [
    tree(-5.75, 1.5, 12.1, 4.6),
    tree(18.8, 5.9, 13.6, 7.8),
    tree(28, 4.7, 10.4, 6.3),
    tree(27, -8.8, 13.2, 8.1),
    tree(-4.1, -12.3, 11.6, 7.6),
    tree(11.8, -14.9, 9.6, 5.4),
  ],
  walls: [
    ['west', [point(-6.1, boundary(-6.1)), point(gate[0], boundary(gate[0]))], 0.38, 1.06],
    ['east', [point(gate[1], boundary(gate[1])), point(32, boundary(32))], 0.38, 1.06],
  ],
  solids: [
    projection('porch', 4, 7.2, 0, 2.35, 3.15),
    ...gate.map((u, i) =>
      projection('gate-' + i, u - 0.28, u + 0.28, boundary(u) - 0.28, boundary(u) + 0.28, 1.93)
    ),
    ...southPiers.map((u, i) => projection('south-' + i, u - 0.27, u + 0.27, 0, 0.49, 4.9)),
    ...northPiers.map((u, i) => projection('north-' + i, u - 0.27, u + 0.27, -8.19, -7.7, 4.9)),
  ],
} satisfies PlacePlan
