import type { Vec2 } from '../../../../geo'
import { avenueTree, stem } from '../../avenuePlan'
import type { PlacePlan } from '../../places'
import study from '../../streets/w101836401'

// Greville Road from Rustat Road to Coleridge Road: field maples in the verges,
// a post with red bands at either end of each verge, lamps, and the board
// fences beside the gardens of Coleridge Road. ../grevilleRoad.ts draws them.
const axis: Vec2[] = [
  [1689.5, 898.3],
  [1699.7, 902.5],
  [1843.4, 929.9],
  [1991.7, 959.1],
  [2047.2, 971.2],
]
export const kerb = 2.95
/** Back of the footway, in front of the garden walls. */
const back = kerb + study.footway
/** Metres along one segment of the way and to the right of it, which is the south side. */
export type Spot = [segment: number, s: number, r: number]
export const heading = (segment: number): Vec2 => {
  const [[x, z], [u, v]] = [axis[segment], axis[segment + 1]],
    d = Math.hypot(u - x, v - z)
  return [(u - x) / d, (v - z) / d]
}
export const on = ([segment, s, r]: Spot): Vec2 => {
  const [x, z] = axis[segment],
    [dx, dz] = heading(segment)
  return [x + dx * s - dz * r, z + dz * s + dx * r]
}

export const lamps: Spot[] = [
  [1, 27, back - 0.22],
  [1, 71, -back + 0.22],
  [1, 108, back - 0.22],
  [2, 12.6, back - 0.22],
  [2, 56.2, -back + 0.22],
  [2, 83.9, back - 0.22],
  [2, 110.6, -back + 0.22],
  [3, 0.4, back - 0.22],
  [3, 28.6, -back + 0.22],
].map(([segment, s, r]) => [segment, s, r])
/** Along the street, then across the ends of the long back gardens. */
export const fences: Record<'north' | 'south' | 'northEnd' | 'southEnd', Vec2[]> = {
  north: [on([3, 29.2, -back - 0.08]), on([3, 42.7, -back - 0.08])],
  south: [on([3, 10.2, back + 0.08]), on([3, 44.4, back + 0.08])],
  northEnd: [on([2, 41, -50]), on([2, 95, -50]), on([2, 150, -50])],
  southEnd: [on([2, -8, 50]), on([2, 45, 50]), on([2, 98, 50]), on([3, 8, 48]), on([3, 10.2, back + 0.2])],
}

// Height and crown of the maples by segment, side and metres along it.
const maples: [segment: number, side: -1 | 1, s: number, height: number, crown: number][] = [
  [1, -1, 1.5, 5.6, 5.2],
  [1, 1, 9.2, 6, 5.8],
  [1, -1, 13.4, 6.4, 6.2],
  [1, -1, 34.6, 6.6, 6.5],
  [1, 1, 36.8, 6.2, 6.1],
  [1, 1, 53.4, 6.8, 6.7],
  [1, -1, 80, 6.8, 6.5],
  [1, 1, 84.4, 7.4, 7.2],
  [1, -1, 107.4, 5.8, 5.7],
  [1, -1, 121.4, 6.4, 6.2],
  [1, 1, 131, 4.6, 3],
  [1, -1, 136.6, 8, 7.8],
  [2, -1, 3.6, 4.8, 3.2],
  [2, 1, 14.8, 7, 6.8],
  [2, -1, 34, 5.8, 5],
  [2, 1, 46.6, 7.4, 7],
  [2, -1, 61.6, 6.4, 6],
  [2, 1, 76.9, 7.2, 7.1],
  [2, -1, 78.8, 5.2, 4.8],
  [2, -1, 90.8, 5.2, 4.5],
  [2, 1, 92.2, 7.2, 7.1],
  [2, -1, 116.9, 6.2, 4.8],
  [2, 1, 136.4, 6.8, 6.2],
  [2, -1, 147, 7.4, 7.3],
  [2, 1, 148.7, 7, 6.8],
  [3, 1, 15.4, 8.2, 7.5],
  [3, -1, 30, 7, 6],
  [3, 1, 36.8, 7.2, 7],
]

/** Every 8 m or so along a verge, clear of trunks and telegraph poles. */
export const posts: Spot[] = study.verges.flatMap(([segment, side, from, to]) => {
  const n = Math.max(1, Math.round((to - from - 0.9) / 8))
  const taken = [...maples, ...study.posts].filter((t) => t[0] === segment && t[1] === side)
  return Array.from({ length: n + 1 }, (_, i): Spot => {
    const s = from + 0.45 + ((to - from - 0.9) * i) / n,
      near = taken.find((t) => Math.abs(t[2] - s) < 0.9)
    return [segment, near ? near[2] + (i < n ? 1 : -1) : s, side * (kerb + 0.42)]
  })
})

const square = (p: Spot, w: number): [Vec2, Vec2, Vec2, Vec2] => {
  const [segment, s, r] = p,
    h = w / 2
  return [
    on([segment, s - h, r - h]),
    on([segment, s + h, r - h]),
    on([segment, s + h, r + h]),
    on([segment, s - h, r + h]),
  ]
}
export const avenue = maples.map(([segment, side, s, height, crown]) =>
  avenueTree(on([segment, s, side * (kerb + 0.8)]), height, crown, 'forked')
)
export default {
  bounds: [1697, 886, 2044, 1010],
  walls: [
    ['north', fences.north, 0.1, 1.8],
    ['south', fences.south, 0.1, 1.8],
    ['north-end', fences.northEnd, 0.1, 1.7],
    ['south-end', fences.southEnd, 0.1, 1.7],
  ],
  solids: [
    ...avenue.map((tree, i): [string, ReturnType<typeof square>, number] => ['maple-' + i, stem(tree), 3]),
    ...posts.map((p, i): [string, ReturnType<typeof square>, number] => ['post-' + i, square(p, 0.17), 0.95]),
    ...lamps.map((p, i): [string, ReturnType<typeof square>, number] => ['lamp-' + i, square(p, 0.16), 3]),
  ],
} satisfies PlacePlan
