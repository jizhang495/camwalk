import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../geo'
import type { Floor } from './placeFloors'
import { solidLine, type Solid } from './solidSpans'

// The Forum of Jesus College and the terrace between its east gable and West
// Court: levels, ramps, brick walls and railings. The painters, the walking
// floor and the route planner share these figures, so nothing here draws.
// They come from the college’s photographs of September and October 2020 and
// from the public laser survey of 2022.
// https://www.jesus.cam.ac.uk/articles/giving-old-building-new-lease-life

/** Floor of the halls in metres above the Cam. The survey has it 1 m above the
 * path. The ground of the walk is higher here, so the step down is 0.7 m. */
export const forumFloor = 2.95

/** North-east and north-west corner of the mapped outline. */
const corner: Vec2 = [244.2, -564.7],
  far: Vec2 = [199.1, -549.9]
export const northLong = Math.hypot(far[0] - corner[0], far[1] - corner[1])
const along: Vec2 = [(far[0] - corner[0]) / northLong, (far[1] - corner[1]) / northLong]
/** U runs west along the north wall from its east corner, V runs south through the building. */
export const forumAt = (u: number, v: number): Vec2 => [
  corner[0] + along[0] * u + along[1] * v,
  corner[1] + along[1] * u - along[0] * v,
]
/** Where a corner of the outline lies in that plan. */
export const inForum = ([x, z]: Vec2): Vec2 => [
  (x - corner[0]) * along[0] + (z - corner[1]) * along[1],
  (x - corner[0]) * along[1] - (z - corner[1]) * along[0],
]

/** Concrete ramp up to the door in the north wall, and its landing. */
export const northRamp = { foot: 13, head: 19.6, end: 22.1, wide: 1.75 }
const { foot, head, end, wide } = northRamp
export const rampGround = terrainHeight(...forumAt(foot, -wide / 2)) + 0.02
const at = (u: number, v: number, y: number): [number, number, number] => {
  const [x, z] = forumAt(u, -v)
  return [x, y, z]
}
export const forumFloors: Floor[] = [
  {
    way: 'forum-ramp',
    corners: [
      at(foot, 0.02, rampGround),
      at(foot, wide, rampGround),
      at(head, wide, forumFloor),
      at(head, 0.02, forumFloor),
    ],
    rails: 2,
  },
  {
    way: 'forum-landing',
    corners: [
      at(end, wide, forumFloor),
      at(end, 0.02, forumFloor),
      at(head, 0.02, forumFloor),
      at(head, wide, forumFloor),
    ],
    rails: 5,
  },
]

// ---- Terrace before the gable. A sloping way leads up to it between two walls.
/** Top of the brick walls above the Cam, and the rail over them. */
export const wallTop = 3.12,
  railTop = 0.98,
  wallDeep = 0.34
/** Pier beside the path and the foot of the gable where the first wall ends. */
const west: Vec2 = [247.75, -566.3],
  east: Vec2 = [249.95, -567.05],
  turn: Vec2 = [250.95, -564.35]
/** Middle lines of the walls: gable to pier to terrace, then the east side round to West Court. */
export const terraceWalls: Vec2[][] = [
  [[244.95, -562.8], west, [249.6, -560.4]],
  [east, turn, [256.9, -566.25], [258.85, -566.35]],
]
/** Timber edge of the planted bed between the east wall and the path. */
export const bedEdge: Vec2[] = [
  [250.15, -567.25],
  [254.6, -568.55],
  [259.3, -569.1],
]
/** Small bed at the foot of the gable. */
export const cornerBed: Vec2[] = [
  [247.5, -566.55],
  [244.75, -565.35],
]
/** Paved pieces, each convex. */
export const pavings: Vec2[][] = [
  [[244.8, -562.85], west, [249.75, -560.3], [250.1, -558.4], [247.4, -554.2]],
  [west, east, turn, [252.3, -560], [250.1, -558.4], [249.75, -560.3]],
  [turn, [256.9, -566.3], [257.05, -559.2], [252.3, -560]],
  [
    [256.9, -566.3],
    [258.95, -566.4],
    [258.7, -564.7],
    [256.5, -564.7],
  ],
  [
    [250.1, -558.4],
    [252.3, -560],
    [257.05, -559.2],
    [257.05, -553.5],
    [256.55, -547.6],
    [249.85, -547.3],
    [247.4, -554.2],
  ],
]

export const forumEdges: Solid[] = [
  ...terraceWalls.flatMap((line, i) => solidLine('forum-wall-' + i, line, wallDeep, 1.75, 2)),
  ...solidLine('forum-bed', bedEdge, 0.24, 0.42, 2),
  ...solidLine('forum-corner-bed', cornerBed, 0.24, 0.42, 2),
]
