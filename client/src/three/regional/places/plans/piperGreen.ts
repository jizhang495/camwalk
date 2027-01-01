import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// The four pairs on each side of the green rise towards Osprey Drive.
// Follow the mapped party walls and carry a level parapet over each pair.
// The two halves have separate footings on this slope.
function pair(
  front: 1 | 3,
  ids: [string, string],
  a: Vec2,
  joint: Vec2,
  b: Vec2,
  back: Vec2,
  garden: [number, number],
  change: number,
  fence: number
) {
  return ids.map((id, i) => {
    const start = i === 0 ? a : joint
    const end = i === 0 ? joint : b
    const yaw = Math.atan2(start[1] - end[1], end[0] - start[0])
    const width = Math.hypot(end[0] - start[0], end[1] - start[1])
    const left = i === 0
    return {
      id,
      left,
      width,
      yaw,
      at: frameAt(start, yaw),
      door: width * (left ? 0.605 : 0.395),
      depth: garden[i],
      lift: (left ? change : -change) / 2,
      front,
      divider: left ? { at: frameAt(back, yaw)(0, -fence / 2), yaw, span: fence } : undefined,
    }
  })
}

export type House = ReturnType<typeof pair>[number]

// Plot depths stop at the near edges of the existing asphalt footways
// w500991132 and w500991133. Keep their full lengths and both junctions.
export const houses = [
  ...pair(
    3,
    ['w453557411', 'w453557415'],
    [-947.2, 3775.2],
    [-941.7, 3779.4],
    [-936.6, 3783.3],
    [-935.4, 3771.3],
    [3.09, 3.39],
    0.11,
    3.25
  ),
  ...pair(
    3,
    ['w453557410', 'w453557413'],
    [-934.8, 3784.5],
    [-929.8, 3788.5],
    [-924.8, 3792.4],
    [-923.4, 3780.4],
    [4.02, 4.23],
    0.133,
    4.27
  ),
  ...pair(
    3,
    ['w453557414', 'w453557408'],
    [-922.7, 3793.8],
    [-918.1, 3797.6],
    [-913.9, 3801.2],
    [-911.6, 3789.9],
    [4.79, 4.85],
    0.16,
    5.42
  ),
  ...pair(
    3,
    ['w453557407', 'w453557412'],
    [-912, 3803.3],
    [-907.4, 3807.2],
    [-903.1, 3810.8],
    [-901, 3799.6],
    [4.53, 4.57],
    0.2,
    6.01
  ),
  ...pair(
    1,
    ['w500991143', 'w500991142'],
    [-918, 3835.2],
    [-922.3, 3831.5],
    [-927, 3827.4],
    [-929.4, 3839.7],
    [2.26, 2.23],
    -0.157,
    3.12
  ),
  ...pair(
    1,
    ['w500991141', 'w500991140'],
    [-928.1, 3826.5],
    [-933.1, 3822.3],
    [-938.2, 3818.1],
    [-940.3, 3830.6],
    [2.28, 2.36],
    -0.193,
    3.21
  ),
  ...pair(
    1,
    ['w500991139', 'w500991138'],
    [-940.3, 3816.7],
    [-945.3, 3812.4],
    [-950.5, 3808],
    [-952, 3820.2],
    [2.75, 2.76],
    -0.21,
    3.57
  ),
  ...pair(
    1,
    ['w500991137', 'w500991136'],
    [-952.2, 3806.8],
    [-957.6, 3802],
    [-962.9, 3797.2],
    [-964.2, 3809.4],
    [2.91, 2.79],
    -0.178,
    3.06
  ),
]
export const garages = ['w694358293', 'w694358292', 'w694358291', 'w694358290']
export const dividers = houses.flatMap(({ divider }) => (divider ? [divider] : []))

// Cheffins, Renard Way, pp. 1 and 7. The picnic table sits on the
// joint between the two canopies, set back from the path.
const centre = houses[4]
export const picnic = centre.at(centre.width, 2.454)
// The short end, with the splayed legs, faces the path.
export const picnicYaw = centre.yaw + Math.PI / 2
// The views of Nos. 25 and 27 put the lamp behind the path, between
// the two porches. It throws light over the path towards the lawn.
export const lamp = houses[6].at(5.968, 3.264)

// Local +X follows the western row from No. 29 towards No. 43.
// Stakes and tree centres from the two walks and the lawn view.
// Leaf cover is seasonal. Keep the young trees small and upright.
export const greenYaw = houses[8].yaw
const green = houses[8].at
export const planting = [
  [-1.76, 10.05, 5.86, 1.93],
  [8.12, 7.74, 4.83, 1.693],
  [16.13, 7.89, 4.71, 1.475],
  [27.11, 7.71, 4.31, 1.766],
  [38.2, 7.51, 4.89, 1.581],
  [50.8, 7.14, 3.612, 1.388],
  [60.6, 6.61, 3.78, 1.522],
  [18.7, 18.49, 4.079, 1.534],
  [28.1, 19.25, 4.62, 1.622],
  [41.41, 20.23, 4.174, 1.377],
  [52.86, 19.72, 3.86, 1.313],
].map(([x, z, h, w]) => ({ at: green(x, z), h, w, stakes: [green(x, z - 0.341), green(x, z + 0.341)] }))
export const posts = Array.from({ length: 9 }, (_, i) => [
  green(-2.05 - i * 0.16, 7.48 + i * 1.578),
  green(62.38, 6.13 + i * 1.824),
]).flat()

type Solid = NonNullable<PlacePlan['solids']>[number]
const solids: Solid[] = [
  ['picnic', plot(picnic, picnicYaw, 1.499, 1.428), 0.747],
  ['lamp', plot(lamp, houses[6].yaw, 0.167, 0.167), 5.856],
]
dividers.forEach(({ at, yaw, span }, i) => solids.push(['garden-' + i, plot(at, yaw, 0.108, span), 1.758]))
posts.forEach((at, i) => solids.push(['post-' + i, plot(at, greenYaw, 0.136, 0.136), 0.739]))
planting.forEach(({ stakes }, i) =>
  stakes.forEach((p, j) => solids.push(['stake-' + i + '-' + j, plot(p, greenYaw, 0.078, 0.078), 0.887]))
)

export default {
  bounds: [-967, 3768, -896, 3843],
  homes: [...houses.map((h) => h.id), ...garages],
  trees: planting.map(({ at: [x, z], h, w }) => [x, z, h, w]),
  solids,
} satisfies PlacePlan
