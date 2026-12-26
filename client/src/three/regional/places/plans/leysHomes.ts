import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'

// Stairs, porches and buttresses that stand outside the mapped outlines of the school's
// buildings. X runs along the wall from its left end and Z points outdoors.
type Solid = NonNullable<PlacePlan['solids']>[number]
const along =
  ([x, z]: Vec2, [X, Z]: Vec2) =>
  (name: string, [l, r]: Vec2, [n, s]: Vec2, height: number): Solid => {
    const d = Math.hypot(X - x, Z - z),
      c = (X - x) / d,
      t = (Z - z) / d
    const at = (u: number, v: number): Vec2 => [x + u * c - v * t, z + u * t + v * c]
    return [name, [at(l, n), at(r, n), at(r, s), at(l, s)], height]
  }
const north = along([237.8, 750.8], [272.7, 747.8]),
  house = along([239.6, 838.8], [239.8, 835.1]),
  cricket = along([148.7, 878], [157.6, 878.2]),
  queens = along([196.9, 792.8], [193.2, 792.8]),
  chapelSouth = along([254.3, 807.7], [275.6, 806.1]),
  chapelNorth = along([276.1, 793.6], [253.4, 795.3]),
  assemblyEast = along([226.1, 803.3], [226.6, 781.5]),
  assemblyWest = along([214.1, 781.2], [213.4, 803]),
  kelvin = along([191.1, 751.459], [174.5, 753]),
  rugg = along([114.2, 911.7], [118.6, 901.3]),
  sports = along([279.6, 1072.9], [275.9, 1045.2])

// The two estimated porch columns stand either side of the recessed door
// of the Headmaster's House (w138144349). Keep the middle of the porch open.
export const porchPosts = (width: number) => [0.35, width - 0.35]

// Each projection has its own footprint so the ground between them stays
// clear. Widths and offsets from the corresponding school blocks.
function piers(
  wall: ReturnType<typeof along>,
  name: string,
  positions: number[],
  width: number,
  depth: number,
  height: number
) {
  return positions.map((u, i) => wall(name + '-' + i, [u - width / 2, u + width / 2], [0, depth], height))
}
const chapel = [1.05, 5.3, 9.6, 15.4]
const assembly = [0.7, 4.1, 7.5, 10.9, 14.3, 17.7, 21.21]

// The corner piers and stair turret are octagonal in leysParts. Split
// each base into three quads to preserve its chamfered corners.
function octagon(name: string, x: number, z: number, radius: number, height: number) {
  const ring = Array.from({ length: 8 }, (_, i): Vec2 => {
    const angle = Math.PI / 8 - (i * Math.PI) / 4
    return [x + radius * Math.cos(angle), z + radius * Math.sin(angle)]
  })
  return [1, 3, 5].map((i): Solid => [name + '-' + i, [ring[0], ring[i], ring[i + 1], ring[i + 2]], height])
}

export default {
  homes: ['w138144349', 'w226729318', 'w226699756'],
  solids: [
    north('north-house-west-stair', [0.45, 5.75], [0, 1.5], 2.1),
    north('north-house-east-stair', [29.3, 34.6], [0, 1.5], 2.1),
    ...porchPosts(Math.hypot(0.2, 3.7)).map((u, i) =>
      house('porch-post-' + i, [u - 0.15, u + 0.15], [1.35, 1.65], 2.9)
    ),
    // The raised verandah and its white rail are inside w1225898925.
    cricket('cricket-steps', [3.2, 5.7], [0, 0.9], 0.45),
    ...piers(queens, 'queens-porch', [0.6, 3.1], 0.32, 0.4, 3.6),
    ...octagon('queens-stair', 188.9, 794.2, 1.6, 8.2),
    chapelSouth('chapel-south-porch', [11.4, 15], [0, 0.75], 4),
    chapelNorth('chapel-north-porch', [7.7, 11.4], [0, 0.75], 4),
    ...octagon('chapel-nw', 250.1, 795.5, 0.5, 8.6),
    ...octagon('chapel-sw', 250.9, 806.3, 0.5, 8.6),
    ...octagon('chapel-ne', 282.35, 796.45, 0.62, 8.4),
    ...octagon('chapel-se', 282.9, 804.05, 0.62, 8.4),
    ...piers(chapelSouth, 'chapel-south', chapel, 0.62, 0.75, 5.9),
    ...piers(
      chapelNorth,
      'chapel-north',
      chapel.map((u) => Math.hypot(22.7, 1.7) - u),
      0.62,
      0.75,
      5.9
    ),
    ...piers(assemblyEast, 'hall-east', assembly, 0.55, 0.5, 3.4),
    ...piers(assemblyWest, 'hall-west', assembly, 0.55, 0.5, 3.4),
    ...piers(kelvin, 'kelvin', [2.7, 12.37], 0.55, 0.5, 7.6),
    rugg('rugg-spiral-stair', [8.5, 10.5], [0.1, 2], 7),
    sports('sports-centre-stair', [12.3, 18.6], [0.1, 1.3], 3),
  ],
} satisfies PlacePlan
