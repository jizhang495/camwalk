import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

type Frame = (s: number, d: number) => Vec2
/** Metres along a wall from a corner, then in towards the church. */
const beside =
  ([x, z]: Vec2, [u, w]: Vec2, turn: 1 | -1): Frame =>
  (s, d) => [x + u * s - turn * w * d, z + w * s + turn * u * d]

// The walls stand just behind the raised pavements, about 4.8 m from the centre
// of each street. The church stands on a circle round this point.
export const centre: Vec2 = [96.38, -493.58]
/** Position in the plan of the church: metres east along its axis, then south. */
export const church: Frame = (u, v) => [centre[0] + 0.8995 * u + 0.437 * v, centre[1] - 0.437 * u + 0.8995 * v]
/** Round Church Street from the corner of Bridge Street, then from its bend. */
export const north = beside([73.35, -494.98], [0.8038, -0.5949], 1)
export const northEast = beside(north(18.72, 0), [0.7112, -0.703], 1)
/** Bridge Street from the same corner, and from the south side of the gate. */
export const west = beside([73.35, -494.98], [0.682, 0.7314], -1)
export const southWest = beside([82.84, -484.45], [0.5461, 0.8377], -1)
/** The path to the Union, from Bridge Street. */
export const path = beside([87.88, -476.72], [0.8387, -0.5446], -1)

/** Points on a round corner, the same distance from it on both arms. */
const corner = (a: Vec2, c: Vec2, b: Vec2, n = 7): Vec2[] =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n,
      q = 1 - t
    return [0, 1].map((k) => q * q * a[k] + 2 * q * t * c[k] + t * t * b[k]) as Vec2
  })
export const gate: Vec2[] = [west(10.7, 0), southWest(0, 0)]
/** From the centre of the Bridge Street opening, north along its chord, then into the yard. */
export const approach = beside([81.7437, -485.802], [-0.62983, -0.77673], 1)
export const handrail = [approach(1.44, 1.7), approach(1.44, 2.95)]
export const braces = [1, -1].map((side, i) => [gate[i], approach(side * 1.78, 1.23)])
/** Gap for the mapped path on the north side. */
export const northGap: Vec2[] = [north(16.5, 0), northEast(0.25, 0)]
export const walls: Vec2[][] = [
  [gate[0], ...corner(west(3.1, 0), west(0, 0), north(3.1, 0)), northGap[0]],
  [northGap[1], northEast(9.9, 0)],
  [gate[1], ...corner(southWest(8.5, 0), southWest(9.23, 0), path(0.75, 0), 3), path(17.75, 0)],
]
/** Square pier with a lantern, by the south-west buttress. */
export const pier: Vec2 = path(18.05, 0.06)
/** Clipped box on either side of the gate, and the low hedge by the turret. */
export const hedges: [name: string, line: Vec2[], depth: number, height: number][] = [
  ['box-north', [approach(2.55, 2.83), approach(2.55, 0.84), west(8.2, 1.05)], 1.56, 1.69],
  ['box-south', [southWest(2.7, 1.25), southWest(0.3, 1.2)], 1.5, 1.78],
  ['turret', [church(1.8, -11), church(1.8, -13.2)], 0.9, 1.15],
]
/** Two red boards on three posts. They meet behind the round corner. */
export const boards: Vec2[] = [west(3.45, 1.5), west(1.68, 1.5), north(3.45, 1.5)]
export const headstone: Vec2 = church(2.2, 8.65)
export const yew: NonNullable<PlacePlan['trees']>[number] = [90.3, -506.3, 8.2, 7.5, 'Taxus']

type PlaceSolid = NonNullable<PlacePlan['solids']>[number]
/** A block of the church, which the mapped outline leaves out: from and to, east along the axis and south. */
const block = (name: string, [u, U]: Vec2, [v, V]: Vec2, height: number): PlaceSolid => [
  name,
  [church(u, v), church(U, v), church(U, V), church(u, V)],
  height,
]

const square = (name: string, [x, z]: Vec2, r: number, height: number): PlaceSolid => [
  name,
  [
    [x - r, z - r],
    [x + r, z - r],
    [x + r, z + r],
    [x - r, z + r],
  ],
  height,
]

export default {
  bounds: [71, -515, 110, -473],
  // Yew, silver birch and a dark tree in the corner by the path. Crowns are
  // from the survey, and the trunks are placed clear of the paths.
  trees: [yew, [91.2, -483, 11, 7, 'Betula'], [88.35, -478.7, 10, 5.5]],
  walls: [
    ...walls.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['wall' + i, line, 0.38, 1]),
    ...hedges,
    ['handrail', handrail, 0.045, 0.86],
    ...braces.map((line, i): NonNullable<PlacePlan['walls']>[number] => ['brace' + i, line, 0.1, 0.72]),
    ['boards', boards, 0.14, 1.9],
  ],
  solids: [
    square('pier', pier, 0.35, 1.95),
    square('headstone', headstone, 0.25, 0.9),
    square('yew', [91.8, -506.6], 1.1, 1.8),
    // South-west buttress of the chancel aisle, and the pilasters on both sides of the west door.
    block('buttress', [3.46, 4.15], [9.3, 9.8], 5),
    block('door-north', [-7.88, -7.3], [-2.03, -1.55], 2.4),
    block('door-south', [-7.88, -7.3], [1.55, 2.03], 2.4),
  ],
} satisfies PlacePlan
