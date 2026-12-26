import type { Vec2 } from '../../geo'
import type { PlacePlan } from './places'
import { parked, type Quad, type Yard } from './yardPlan'

// Plan of An Lac House at 280 Coldham's Lane and of the gate over its drive, in metres.
//
// The gate has no outline on the map. Its place, its ridge and the pitch of its roof come from the
// Environment Agency 1 m height survey flown on 11 December 2019. Its posts are worked out from
// https://www.geograph.org.uk/photo/759624 (Colin Bell, 1 April 2008).
// The survey also gives the roofs of the house. Its walls stand about 0.6 m inside the eaves.

/** U runs from A to B, V to the back of somebody who faces A at the left and B at the right. */
const plan = ([x, z]: Vec2, [bx, bz]: Vec2) => {
  const d = Math.hypot(bx - x, bz - z),
    [dx, dz] = [(bx - x) / d, (bz - z) / d]
  return ([u, v]: Vec2): Vec2 => [x + u * dx + v * dz, z + u * dz - v * dx]
}

/** House: U along the north-east front from its south-east end, V towards the court. */
export const houseCorners: [Vec2, Vec2] = [
  [2524.5, 291.1],
  [2500.7, 269.7],
]
export const house = plan(...houseCorners)
export const pitch = 0.97,
  eaves = 2.42,
  over = 0.6
/** Outer edges of the roofs: the long range, the two wings and their ends. */
export const roof = { deep: 9.3, ends: [0.5, 31.5], east: [2.2, 11.5, 30], west: [21.1, 30.4, 29.1] } as const
/** Recess of the main door in the north-east front, and the lower roof over the dining room. */
export const porch = { from: 15, to: 17.8, deep: 1.7 }
export const dining = { from: 12.95, to: 19.3, wall: 9.15, eave: 9.75 }
/** Walls, anticlockwise on the plan. */
export const walls: Vec2[] = [
  [0.9, 0.6],
  [porch.from, 0.6],
  [porch.from, porch.deep],
  [porch.to, porch.deep],
  [porch.to, 0.6],
  [31.1, 0.6],
  [31.1, 8.7],
  [29.8, 8.7],
  [29.8, 28.5],
  [21.7, 28.5],
  [21.7, 8.7],
  [dining.to, 8.7],
  [dining.to, dining.wall],
  [dining.from, dining.wall],
  [dining.from, 8.7],
  [10.9, 8.7],
  [10.9, 29.4],
  [2.8, 29.4],
  [2.8, 8.7],
  [0.9, 8.7],
]
export const anLacRing: Vec2[] = walls.map(house)

/** Gate: U along Coldham's Lane from the left as seen from the road, V into the site. */
export const gateCorners: [Vec2, Vec2] = [
  [2539.5, 245.6],
  [2529.5, 236.27],
]
export const gate = plan(...gateCorners)
const mid = 8.3
export const gateRoof = { from: mid - 4.15, to: mid + 4.15, half: 2.1, eaves: 4, ridge: 6.2 }
/** Lower roof over the railings on each side. */
export const sideRoof = { inner: 3, outer: 5.85, half: 1.35, eaves: 2.35, ridge: 3.75 }
export const posts: Vec2[] = [-3.05, -1.9, 1.9, 3.05].flatMap((u): Vec2[] => [
  [mid + u, -1.5],
  [mid + u, 1.5],
])
export const sidePosts: Vec2[] = [-1, 1].flatMap((s): Vec2[] => [
  [mid + s * 3.35, 0.85],
  [mid + s * 4.6, -0.85],
  [mid + s * 4.6, 0.85],
])
/** Gate posts with a leaf each, which stand open into the drive. */
export const hinges: Vec2[] = [
  [mid - 1.78, 0],
  [mid + 1.78, 0],
]
export const leaf = 1.75
export const railings: [Vec2, Vec2][] = [
  [[mid - 5.65, 0], hinges[0]],
  [hinges[1], [mid + 5.65, 0]],
]
const square = ([u, v]: Vec2, half: number): Quad => [
  gate([u - half, v - half]),
  gate([u + half, v - half]),
  gate([u + half, v + half]),
  gate([u - half, v + half]),
]
export const gateSolids: [string, Quad, number][] = [...posts, ...sidePosts, ...hinges].map((p, i) => [
  'gate-post-' + i,
  square(p, 0.11),
  2.3,
])
export const gateWalls: NonNullable<PlacePlan['walls']> = [
  ...railings.map(([a, b], i): NonNullable<PlacePlan['walls']>[number] => ['gate-rail-' + i, [gate(a), gate(b)], 0.08, 1.55]),
  ...hinges.map(([u, v], i): NonNullable<PlacePlan['walls']>[number] => [
    'gate-leaf-' + i,
    [gate([u, v]), gate([u, v + leaf])],
    0.08,
    2.2,
  ]),
]

/**
 * Grounds. The fence beside the drive, the lawn and the path along the north-east front, the brick wall
 * with laths and the court garden are in the photographs. Their sizes are estimates.
 */
export const gardenWall: Vec2[] = ([[24.6, 0.55], [24.6, -3.1]] as Vec2[]).map(house)
const boards = '#77705f'
export const grounds: Yard = {
  paving: [
    // Drive and parking places, then grey blocks to the door.
    { ring: ([[4.6, -3.9], [12.4, -3.9], [13.85, -2.4], [13.85, 31.5], [5.9, 31.5], [5.9, 1.5]] as Vec2[]).map(gate), finish: 'asphalt:#a5a29c', y: 0.004 },
    { ring: ([[25, -12.2], [31, -12.2], [31, 0.5], [25, 0.5]] as Vec2[]).map(house), finish: 'pavers:#a9a196', y: 0.006 },
    { ring: ([[-2, -6.5], [25, -6.5], [25, -5.2], [-2, -5.2]] as Vec2[]).map(house), finish: 'flags:#aaa195', y: 0.008 },
    { ring: ([[15.4, -5.2], [17.6, -5.2], [17.75, 1.65], [15.05, 1.65]] as Vec2[]).map(house), finish: 'flags:#aaa195', y: 0.008 },
    // Slabs round the lawn of the court.
    { ring: ([[10.95, 9.2], [21.65, 9.2], [21.65, 11.2], [10.95, 11.2]] as Vec2[]).map(house), finish: 'flags:#a9a298', y: 0.006 },
    { ring: ([[10.95, 11.2], [12.5, 11.2], [12.5, 28], [10.95, 28]] as Vec2[]).map(house), finish: 'flags:#a9a298', y: 0.006 },
  ],
  edges: [
    { kind: 'board', line: ([[1.2, 0], [2.6, 0]] as Vec2[]).map(gate), height: 1.65, tint: boards },
    { kind: 'board', line: ([[1.2, 0.1], [1.2, 34.6]] as Vec2[]).map(gate), height: 1.65, tint: boards },
    { kind: 'board', line: ([[21, -7.6], [-5, -7.6]] as Vec2[]).map(house), height: 1.75, tint: boards },
    { kind: 'board', line: ([[14, 6], [14, 33.4]] as Vec2[]).map(gate), height: 1.7, tint: '#857a66' },
  ],
  shrubs: [
    ...([[3.4, 3.4, 0.9], [3, 5.2, 0.95], [3.6, 7.4, 0.8], [2.9, 9.8, 0.95], [3.5, 12.6, 0.9], [2.8, 26, 0.95], [3.4, 28.4, 0.9]] as [number, number, number][]).map(
      ([u, v, size], i): NonNullable<Yard['shrubs']>[number] => [...gate([u, v]), size, ['#8d8a3f', '#4f6b39', '#64793f'][i % 3]]
    ),
    ...(
      [
        [3.8, -1.1, 0.7, '#4f7038'],
        [7, -1, 0.9, '#5d7f45'],
        [10.6, -1, 0.7, '#4f6b39'],
        [13.6, -0.9, 0.8, '#6f8a45'],
        [19.6, -0.9, 0.6, '#d9d5cf'],
        [21.4, -0.9, 0.7, '#5d7f45'],
        [2.5, -4.6, 0.6, '#8d7fa8'],
        [6.2, -4.7, 0.6, '#7f9a4e'],
        [9.8, -4.6, 0.7, '#8d7fa8'],
        [13, -4.6, 0.6, '#7f9a4e'],
        [20, -4.6, 0.6, '#8d7fa8'],
        [4, -7.1, 0.5, '#8d7fa8'],
        [12, -7.1, 0.5, '#8d7fa8'],
        // Court
        [13.4, 15, 0.7, '#6f8a45'],
        [13.2, 19.5, 0.8, '#4f7038'],
        [13.3, 24.5, 0.7, '#b5788c'],
        [20.6, 14, 0.9, '#5d7f45'],
        [20.4, 17.6, 0.95, '#4f7038'],
        [19.6, 21.5, 0.9, '#b5788c'],
        [20.6, 24.5, 1, '#6f8a45'],
        [16.8, 13, 0.5, '#7f9a4e'],
      ] as [number, number, number, string][]
    ).map(([u, v, size, tint]): NonNullable<Yard['shrubs']>[number] => [...house([u, v]), size, tint]),
  ],
  cars: [parked(gate([12.5, 15.5]), gate([12.5, 5]), 1), parked(gate([12.5, 21.4]), gate([12.5, 5]), 4)],
}
/** Round garden pond with a raised rim, in the court. */
export const pond: Vec2 = house([18.6, 27.4])
/** Pots before the dining room, along the house front. */
export const pots: Vec2[] = [13.5, 14.6, 15.8, 17.1, 18.4].map((u) => house([u, 10.15]))
export const grove: NonNullable<PlacePlan['trees']> = (
  [
    [6, -3, 5, 4.4],
    [11.6, -2.9, 5.2, 4.2],
    [21.6, -2.9, 5, 3.6],
  ] as [number, number, number, number][]
).map(([u, v, h, crown]) => [...house([u, v]), h, crown])
/** Bench in the corner beside the dining room. */
export const bench: Vec2 = house([12, 9.6])
/** Dark evergreens beside the drive, as high as in the survey. */
export const evergreens: [at: Vec2, height: number, half: number][] = [
  [gate([3.6, 18.6]), 7.2, 1.2],
  [gate([3.4, 22.2]), 8, 1.4],
]
