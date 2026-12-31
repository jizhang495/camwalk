import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { roadWidth } from '../roadPlan'
import { boundarySpan } from './boundarySpan'
import { places } from './places'
import { studies } from './streetStudies'
import { kerbAt } from './sturtonEdges'

// Grass verges with their birches, limes, telegraph poles and lamps from the street
// files. Trunks and posts are solid for walkers, who need them before any
// street is drawn. So keep drawing code
// and streetPlan.ts out of here.
/** From the road axis to the kerb. */
export const kerb = (road: Feature) => roadWidth(road) / 2
const drawn = new Map([...places.values()].flatMap(({ kerbs = {} }) => Object.entries(kerbs)))
/** The same on one side, by metres from the start of the way. Some places draw the road beside the mapped line. */
export function kerbBeside(road: Feature, side: -1 | 1, station: number) {
  const edges = drawn.get(road.id)
  return edges ? kerbAt(edges[side], station) : kerb(road)
}
/** Behind the kerb: both edges of the grass and the trunk of a birch. The rest of the footway is for walkers. */
export const verge = (footway: number) => ({ near: 0.17, far: footway * 0.55, trunk: footway * 0.23 })
function kerbLine(id: string, segment: number, side: -1 | 1) {
  const road = region.roads.find((f) => f.id === id)!
  const { points } = road
  const [[x, z], [u, v]] = [points[segment], points[segment + 1]]
  const d = Math.hypot(u - x, v - z),
    dx = (u - x) / d,
    dz = (v - z) / d
  const start = points
    .slice(1, segment + 1)
    .reduce((sum, [px, pz], i) => sum + Math.hypot(px - points[i][0], pz - points[i][1]), 0)
  const offset = (along: number, out: number): Vec2 => [x + dx * along - dz * out, z + dz * along + dx * out]
  /** Point over the footway, by metres along the segment and metres behind the kerb. */
  const at = (along: number, behind: number): Vec2 => {
    const out = side * (kerbBeside(road, side, start + along) + behind)
    return offset(along, out)
  }
  return { at, offset, d, yaw: Math.atan2(-dz, dx) }
}
export const verges = [...studies].flatMap(([id, { verges: rows = [], footway = 1.48 }]) =>
  rows.map(([segment, side, from, to, height, stem = (from + to) / 2], i) => {
    const { at, d } = kerbLine(id, segment, side)
    if (!(from >= 0 && to > from + 1 && to <= d && stem > from + 0.3 && stem < to - 0.3))
      throw new Error(id + ': verge ' + i + ' runs from ' + from + ' to ' + to + ' of ' + d.toFixed(1) + ' m')
    const birch = height ? { height, at: at(stem, verge(footway).trunk) } : undefined
    return { way: id, segment, side, from, to, footway, at, birch }
  })
)
export type Verge = (typeof verges)[number]
/**
 * Telegraph poles and lamps, 0.25 m behind the kerb so that a walker passes them on a footway of 1.4 m.
 * A few stand further back, behind a wall.
 * Their X axis runs along the street and Z to the right of it.
 */
export const kerbPosts = [...studies].flatMap(([id, { posts = [] }]) =>
  posts.map(([segment, side, along, kind, behind = 0.25, height = kind === 'pole' ? 8 : 5.7]) => {
    const { at, yaw } = kerbLine(id, segment, side)
    return { way: id, segment, side, kind, at: at(along, behind), yaw, height }
  })
)
export type KerbPost = (typeof kerbPosts)[number]

// Lime surveys give the offset from the road axis, independent of kerb width.
// Share both position and trunk radius with the tree painter.
export const limes = [...studies].flatMap(([way, { limes: rows = [] }]) =>
  rows.map(([segment, along, out, height]) => {
    const { offset, yaw } = kerbLine(way, segment, out < 0 ? -1 : 1)
    return { way, segment, at: offset(along, out), height, girth: 0.09 + height * 0.013, yaw }
  })
)

type Trunk = Feature & { height: number }
// Align the square guard with the kerb. On a diagonal street an
// axis-aligned corner can project 6 cm farther into the footway.
function trunk(id: string, [x, z]: Vec2, yaw = 0, radius = 0.15): Trunk {
  const dx = radius * Math.cos(yaw)
  const dz = -radius * Math.sin(yaw)
  return {
    ...boundarySpan([x - dx, z - dz], [x + dx, z + dz], 'square'),
    id,
    height: 3,
  }
}
export const vergeTrunks: Trunk[] = [
  ...verges.flatMap(({ way, birch }, i) => (birch ? [trunk(way + '-birch-' + i, birch.at)] : [])),
  ...kerbPosts.map(({ way, kind, at, yaw }, i) => trunk(way + '-' + kind + '-' + i, at, yaw)),
  ...limes.map(({ way, at, yaw, girth }, i) => trunk(way + '-lime-' + i, at, yaw, girth)),
]
