import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { foundationLevel } from '../foundations'
import type { OpenFloor } from './homePlan'

// The path to Hughes Hall goes between the sports centre and the pool, then
// turns through the back of the pool wing. See the April 2017 site account, p. 4.
// https://docs.planning.org.uk/20250924/179/T2OKTWDXKHT00/rrpgbvwnobqj52op.pdf#page=4
// The 16 December 2026 OSM extract has tunnel=building_passage and asphalt on
// w4235422 and its short branch w1014426429. Both portals are shared nodes
// with the building outlines. The branch ends at the party line.
const centre = region.buildings.find((f) => f.id === 'w3986793')!
const pool = region.buildings.find((f) => f.id === 'w3986794')!
const way = (id: string) => region.roads.find((f) => f.id === id)!.points
const k = centre.points,
  p = pool.points

// Same frame as the corresponding masses. Positive V goes into the building.
function frame([x, z]: Vec2, [a, b]: Vec2) {
  const d = Math.hypot(a - x, b - z),
    u = (a - x) / d,
    v = (b - z) / d
  return (s: number, t = 0): Vec2 => [x + u * s + v * t, z + v * s - u * t]
}
const at = frame(k[0], k[1]),
  front = frame(k[5], k[6])
export const mouth: Vec2 = [10.64, 13.86]

// Sections from Queen Anne Terrace to the path behind the pools. Keep
// the original party line up to the bend. Estimate the width from the
// path's setback and flare the rear opening on the oblique approach.
const sections: [Vec2, Vec2][] = [
  [front(mouth[0]), front(mouth[1])],
  [k[3], at(54.52, 52.38)],
  [frame(k[2], k[3])(1.45), at(54.4, 39.53)],
  [frame(k[2], k[1])(1.45), at(54.4, 36.64)],
  [frame(k[2], k[1])(24.9), at(54.95, 10.65)],
  [at(59.36, 9.65), frame(k[1], k[2])(6.52)],
  [at(67.66, 4.23), at(65.98, 1.32)],
  [frame(p[3], p[4])(2.95), frame(p[2], p[3])(5.27)],
]
const left = sections.map(([a]) => a),
  right = sections.map(([, b]) => b)
export const recess = [at(58.93, 39.53), at(58.93, 36.64)]
export const poolWall = [left[1], left[2], ...recess, ...left.slice(3)]
// The fifth bay ends at the party wall. The two painters share this edge.
export const hallBays = 5
export const westWall = right.slice(0, hallBays + 1).reverse()
export const eastWall = right.slice(hallBays).reverse()
export const wing = [k[3], k[4], k[5], left[0]]

// The entrance and the far corner of the pool are both detached at
// ground level. Only the surveyed line and spur need route strokes.
const path = way('w4235422')
export const fennersFloors = new Map<Feature, OpenFloor>([
  [
    centre,
    {
      // The brick front of the hall stands half a metre outside the map.
      solid: [[k[0], k[1], ...westWall, front(mouth[1], -0.55), front(40, -0.55), ...k.slice(7)], wing],
      walks: [path.slice(2), way('w1014426429')],
      ceilings: [],
    },
  ],
  [
    pool,
    {
      solid: [
        [...p.slice(4, 13), ...poolWall],
        [p[1], p[2], ...eastWall],
      ],
      walks: [path.slice(0, 3)],
      ceilings: [],
    },
  ],
])

// The existing car-park fascia starts 3 m above its foundation. Carry
// that estimated soffit level through both buildings. The ground itself
// rises over a metre to the east, so use one absolute ceiling throughout.
export const hallHeight = 3
const low = foundationLevel(centre) + hallHeight
export const poolHeight = low - foundationLevel(pool)
export const fennersRoofs = sections.slice(1, -1).map(([c, d], i) => {
  const [a, b] = sections[i]
  return { roof: [a, b, d, c], low, high: low + 4 }
})
// Split the splayed end at the corner where the path meets the street.
const mid: Vec2 = [(left[6][0] + right[6][0]) / 2, (left[6][1] + right[6][1]) / 2]
for (const roof of [
  [left[6], mid, p[3], left[7]],
  [mid, right[6], right[7], p[3]],
  [left[2], left[3], recess[1], recess[0]],
])
  fennersRoofs.push({ roof, low, high: low + 4 })
