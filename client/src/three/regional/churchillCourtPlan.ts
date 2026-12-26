import type { Feature, Vec2 } from '../../geo'
import { region } from '../../geo/region'
import { box, on, type Grid } from './churchillCollegeGrids'
import type { Block } from './churchillCollegeParts'
import type { OpenFloor } from './homePlan'

// The three residential groups have a small paved court between larger
// lawns. The ground floor opens under the links and parts of the ranges.
// Historic England, Ursula Clark collection, c. 1955–80, South Court.
// https://historicengland.org.uk/images-books/photos/item/UXC01/01/01/0116/07
// Match the 2026 mapped paths to the openings and their walls. The painter
// adds windows and stair heads. The ground plan retains the stair towers.
type Rect = Block['at']
export type CourtPlan = {
  corners: number
  grid: Grid
  ranges: [at: Rect, top: number][]
  towers: Rect[]
  ways: [at: Rect, along: 'u' | 'v'][]
}

export const northCourt: CourtPlan = {
  corners: 8,
  grid: { at: [-1074.9, -1028.8], yaw: -0.3748 },
  ranges: [
    [[-36.3, -36.4, 16.3, -29.6], 8.85],
    [[-36.3, -29.6, -29.7, -6.95], 8.85],
    [[-6.95, -29.6, -0.2, -6.95], 8.85],
    [[-36.3, -6.95, 0, 0], 8.85],
    [[0, -12.8, 16.3, -6.15], 5.95],
    [[16.3, -42.35, 52.5, -35.55], 8.85],
    [[16.3, -35.55, 23.15, -12.95], 8.85],
    [[45.75, -35.55, 52.5, -12.95], 8.85],
    [[16.3, -12.95, 52.5, -6.15], 8.85],
  ],
  towers: [
    [-22.5, -36.75, -19.5, -34.2],
    [-32, -29, -29.35, -26],
    [30.3, -37.9, 33.3, -35.2],
    [50.2, -17.8, 52.85, -14.8],
    [35.3, -8.4, 38.3, -5.8],
    [-18.2, -2.3, -15.2, 0.35],
  ],
  ways: [
    [[1.2, -12.8, 6.8, -6.15], 'v'],
    [[8, -12.8, 14.8, -6.15], 'v'],
    [[-6.95, -26.5, -0.2, -23.5], 'u'],
    [[16.3, -23.5, 23.15, -20.5], 'u'],
    // w148248008 meets w148248086 beneath the concrete canopy.
    // Fit the bay to the canopy, about 3.4 m across.
    [[40.5, -12.95, 43.9, -6.15], 'v'],
  ],
}

export const southCourt: CourtPlan = {
  corners: 10,
  grid: { at: [-1116.7, -890.3], yaw: -0.3845 },
  ranges: [
    [[0, -36.7, 37.05, -29.5], 8.85],
    [[0, -29.5, 7.1, -6.8], 8.85],
    [[29.95, -29.5, 37.05, -6.8], 8.85],
    [[0, -6.8, 37.05, 0], 8.85],
    [[37.05, -13.5, 90.15, -6.5], 8.85],
    [[37.05, -36.7, 53.5, -29.7], 6],
    [[0, -53.45, 6.5, -36.7], 6],
    [[53.5, -36.1, 60.3, -13.5], 8.85],
    [[53.5, -42.85, 90.15, -36.1], 8.85],
    [[83.25, -36.1, 90.15, -13.5], 8.85],
  ],
  towers: [
    [73.3, -43.2, 76.3, -40.6],
    [87.8, -34.8, 90.5, -31.8],
    [14.8, -2.3, 17.8, 0.35],
    [-0.35, -11.3, 2.3, -8.3],
  ],
  ways: [
    [[38.6, -36.7, 44.6, -29.7], 'v'],
    [[45.8, -36.7, 52, -29.7], 'v'],
    [[0, -50.5, 6.5, -45], 'u'],
    [[0, -43.8, 6.5, -38.5], 'u'],
    [[29.95, -26.6, 37.05, -23.6], 'u'],
    [[53.5, -25.5, 60.3, -22.5], 'u'],
    // Covered way w148247946 ends in the east opening of w148248063.
    // Estimate its jambs from the 3.36 m mouth and the rows of posts.
    [[83.25, -23.55, 90.15, -20.05], 'u'],
  ],
}

// East Court. Keep only the four openings in the model. An external
// path ending at a corner does not establish a passage through it.
// The 2025 assessment describes infill under part of this range.
// https://docs.planning.org.uk/20251223/179/T7D9S1DXHQ200/5iaz1mciyib22ptp.pdf#page=25
export const eastCourt: CourtPlan = {
  corners: 8,
  grid: { at: [-1004.7, -865.3], yaw: -0.3792 },
  ranges: [
    [[0, -6.9, 36.5, 0], 9.05],
    [[0, -29.5, 7, -6.9], 9.05],
    [[29.9, -29.5, 36.5, -6.9], 9.05],
    [[0, -36.8, 36.5, -29.5], 9.05],
    [[28.85, -52.3, 36.5, -36.8], 9.05],
    [[6.5, -52.3, 13.15, -36.8], 6],
    [[6.5, -59.9, 42.5, -52.3], 9.05],
    [[6.5, -82, 13.15, -59.9], 9.05],
    [[35.25, -82, 42.5, -59.9], 9.05],
    [[6.5, -88.9, 42.5, -82], 9.05],
  ],
  towers: [
    [-0.35, -21.9, 2.3, -18.8],
    [34.2, -17.9, 36.95, -14.8],
    [34.9, -69.8, 37.6, -66.8],
    [25.3, -7.25, 28.3, -4.6],
  ],
  ways: [
    [[6.5, -50.8, 13.15, -45.2], 'u'],
    [[6.5, -44, 13.15, -38.6], 'u'],
    [[19, -59.9, 22, -52.3], 'v'],
    [[19, -36.8, 22, -29.5], 'v'],
  ],
}

// Every passage crosses a full range in one direction. Split at its two
// jambs. Separate rectangles avoid closing an inner court with a chord.
function split([u, v, U, V]: Rect, [a, b, A, B]: Rect): Rect[] {
  if (u === a && U === A && v < b && B < V)
    return [
      [u, v, U, b],
      [u, B, U, V],
    ]
  if (v === b && V === B && u < a && A < U)
    return [
      [u, v, a, V],
      [A, v, U, V],
    ]
  return [[u, v, U, V]]
}

function ground({ grid, ranges, towers, ways }: CourtPlan): OpenFloor {
  const rectangle = (at: Rect) => box(grid, ...at)
  let walls = ranges.map(([at]) => at)
  for (const [gap] of ways) walls = walls.flatMap((wall) => split(wall, gap))
  return {
    solid: [...walls, ...towers].map(rectangle),
    ceilings: ways.map(([gap]) => rectangle(gap)),
    walks: ways.map(([[u, v, U, V], along]): Vec2[] => {
      const x = (u + U) / 2,
        z = (v + V) / 2
      return along === 'u' ? [on(grid, u - 1, z), on(grid, U + 1, z)] : [on(grid, x, v - 1), on(grid, x, V + 1)]
    }),
  }
}

const courts = new Map([
  ['r3185', northCourt],
  ['r1999562', southCourt],
  ['r3183', eastCourt],
])
export const churchillFloors = new Map<Feature, OpenFloor>()
for (const site of region.buildings) {
  const plan = courts.get(site.id)
  if (plan && site.points.length === plan.corners) churchillFloors.set(site, ground(plan))
}
