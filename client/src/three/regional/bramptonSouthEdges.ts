import type { Vec2 } from '../../geo'
import { boundarySpan } from './boundarySpan'

// Trees and timber posts on the grass of the short piece of Brampton Road between the back lanes
// and Fairfax Road, which the map lacks: https://www.geograph.org.uk/photo/5280977 (13 February
// 2017, bare). Three trees show in the Environment Agency 1 m height survey flown on 11 December
// 2019, at 11 and 18 m on the west side and 6 m on the east side. The other two, the
// posts and all sizes are estimated from the photograph. No source names the species.
export const bramptonSouthWay = 'w3959573'
/** Its longer segment, northwards from the bend. */
const from: Vec2 = [2112, 201.8],
  to: Vec2 = [2107.6, 177.9]
const long = Math.hypot(to[0] - from[0], to[1] - from[1]),
  dx = (to[0] - from[0]) / long,
  dz = (to[1] - from[1]) / long
/** Metres along the segment and from the road axis, to the right of its direction. */
const at = (along: number, out: number): Vec2 => [
  from[0] + dx * along - dz * out,
  from[1] + dz * along + dx * out,
]

/** From the mouth at Fairfax Road to the lanes. */
export const centreLine: Vec2[] = [[2111.1, 207], from, to, [2106.4, 172.6]]

const girth = 0.11
export const southTrees = (
  [
    [6.2, -3.6, 7.6, 2.1],
    [11.3, -3.6, 8.2, 2.3],
    [17.4, -3.6, 7.2, 2],
    [6.1, 3.6, 7.8, 2.1],
    [12.6, 3.6, 7.4, 2],
  ] as const
).map(([along, out, h, r]) => ({ at: at(along, out), h, r, girth }))
export const southPosts = [
  [4.6, -3.3],
  [9.2, -3.3],
  [13.8, -3.3],
  [8, 3.3],
  [14.6, 3.3],
].map(([along, out]) => at(along, out))

export const bramptonSouthEdges = [
  ...southTrees.map((tree, i) => ({ at: tree.at, half: girth, height: 3, id: 'tree-' + i })),
  ...southPosts.map((post, i) => ({ at: post, half: 0.075, height: 1.02, id: 'post-' + i })),
].map(({ at: [x, z], half, height, id }) => ({
  ...boundarySpan([x - half, z], [x + half, z], 'square'),
  id: bramptonSouthWay + '-' + id,
  height,
}))
