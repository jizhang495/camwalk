import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// Face Grantchester Street, measuring north from the corner at Merton
// Street. The EA 1 m composite shows the same offset along the street
// as at Merton. Keep the overall run between the mapped neighbours.
// https://www.geograph.org.uk/photo/6458193
// https://www.geograph.org.uk/photo/5054749
const at = frameAt([-504.2, 968.6], Math.atan2(32.3, 0.5))
export const back = -9.06
export const main = [at(0, 0), at(36.545, 0), at(37.267, back), at(0, back)]
export const gable = { width: 5.382, front: -1.518, rear: -13.331 }

// Start, end, wall, eaves, ridge. The last roof turns slightly at
// w174752197, whose full mapped footprint and pavement line survive.
type Roof = [number, number, number, number, number]
export const runs: Roof[] = [
  [gable.width, 10.57, -1.806, 6.32, 8.89],
  [10.57, 26.54, -1.091, 8.47, 10.09],
  [26.54, 31.62, -0.36, 5.948, 8.09],
  [31.62, 36.545, 0.224, 5.948, 8.09],
]

function bay(centre: number, wide: number, z: number) {
  const h = wide / 2,
    out = 0.857
  const line: Vec2[] = [
    [centre - h, z],
    [centre - h + 0.637, z + out],
    [centre + h - 0.637, z + out],
    [centre + h, z],
  ]
  return { centre, line }
}
// The outer bay returns project from the same walls as the three
// parapets. The lower cottage at the north end stands further forward.
export const bays = [
  bay(12.305, 2.791, runs[1][2]),
  bay(19.302, 2.827, runs[1][2]),
  bay(23.093, 2.79, runs[1][2]),
  bay(29.894, 2.651, runs[2][2]),
]

// Garden wings step down behind the three-storey houses. Each pair of
// heights gives the garden eaves and the junction with the main roof.
export const wings: [number, number, number, number, number][] = [
  [10.58, 15.18, -14.34, 6.228, 8.442],
  [17.2, 21.09, -11.6, 2.704, 3.385],
  [23.14, 25.57, -13.84, 3.09, 3.62],
  [28.19, 32.74, -12.4, 4.41, 5.512],
  [32.74, 34.93, -13.94, 4.49, 5.23],
]
const line: Vec2[] = [
  [0, gable.front],
  [gable.width, gable.front],
]
for (const [l, r, z] of runs) {
  line.push([l, z])
  for (const bay of bays) if (bay.centre > l && bay.centre < r) line.push(...bay.line)
  line.push([r, z])
}
line.push([37.267, back])
for (let i = wings.length - 1; i >= 0; i--) {
  const [l, r, d] = wings[i]
  if (wings[i + 1]?.[0] !== r) line.push([r, back])
  line.push([r, d], [l, d])
  if (wings[i - 1]?.[1] !== l) line.push([l, back])
}
line.push([gable.width, back], [gable.width, gable.rear], [0, gable.rear])
export const grantchesterWestWalls = {
  w193317206: { corners: 25, ring: line.flatMap(([x, z]) => at(x, z)) },
}

// Close the corner against the end of the private Merton Street
// fence. Keep the opening in front of the recessed entrance.
const kerb = (x: number) => at(x, 0.44 + x * 0.0193)
export const corner = [at(-2.96, -5.47), kerb(-1.87), kerb(5.859)]
export const wallEnd = [kerb(7.248), kerb(10.54)]
export const border = [at(-2.38, -4.659), at(-1.58, -0.121), at(5.594, 0.062)]
// The appraisal records low brick walls in front of Grantchester
// Terrace. Keep the three entrances clear, including the paired paths.
// https://www.cambridge.gov.uk/media/e2zlk1ns/south-newnham-neighbourhood-plan-street-appraisal-area-a.pdf#page=9
export const terraceWalls = [
  [kerb(10.54), kerb(14.191)],
  [kerb(15.647), kerb(16.184)],
  [kerb(17.641), kerb(24.788)],
]
export const planting = [at(11.08, 0.281), at(13.672, 0.314)]
export default {
  homes: ['w193317206', 'w174752197'],
  bounds: [-511, 943, -502, 973],
  walls: [
    ['corner', corner, 0.231, 1.022],
    ['return', wallEnd, 0.231, 1.022],
    ['border', border, 0.59, 1.679],
    ['south', terraceWalls[0], 0.221, 0.493],
    ['pier', terraceWalls[1], 0.221, 0.493],
    ['north', terraceWalls[2], 0.221, 0.493],
  ],
} satisfies PlacePlan
