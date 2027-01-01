import type { OpenFloor } from '../../homePlan'
import { boxAt } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { axis, type Range } from './ansteyFarm'

export const yard = axis([-505.95, 3324.35], -0.0227)
export const school = axis([-524.3, 3334.9], yard.yaw)

export const house = {
  main: [-0.253, 4.214, -12.474, 1.119],
  bay: [0.614, 3.339, 1.119, 1.704],
  wing: [4.214, 7.931, -12.474, -8.063],
  porch: [4.214, 5.665, -5.258, -3.156],
  flue: [-0.635, -0.253, -2.04, -1.207],
  far: [7.931, 8.246, -10.743, -9.875],
} satisfies Record<string, Range>

export const nursery = {
  south: [2.171, 13.241, -4.323, 1.397],
  north: [2.171, 13.241, -11.506, -4.323],
  hall: [6.249, 10.856, -21.923, -11.506],
  rear: [2.166, 6.249, -28.531, -11.506],
  lean: [10.856, 13.15, -17.333, -11.506],
} satisfies Record<string, Range>

// The domestic porch and chimney breasts project beyond the two main
// walls. Keep their footprints with the rest of the closed private house.
function closed(frame: typeof yard, sections: Range[]): OpenFloor {
  return {
    solid: sections.map(([l, r, b, f]) => boxAt(frame.at((l + r) / 2, (b + f) / 2), frame.yaw, r - l, f - b)),
    walks: [],
    ceilings: [],
  }
}
export const churchLaneGround = new Map<string, OpenFloor>([
  ['w150907261', closed(yard, Object.values(house))],
  ['w150904768', closed(school, Object.values(nursery))],
])

const p = yard.at
// Follow the inside of the mapped bend, behind the 1.88 m footway.
export const boundary = [
  p(-4.014, 12.013),
  p(2.573, 10.179),
  p(9.767, 5.984),
  p(12.327, 3.304),
  p(13.542, 2.033),
  p(23.039, -7.905),
]
export const wicket = boundary.slice(3, 5)
export const side = [p(-2.467, -11.573), p(-2.471, 2.314), p(-2.469, 10.941)]
export const hedgeSouth = [p(2.143, 9.686), p(9.483, 5.475), p(11.835, 2.98)]
export const hedgeEast = [p(13.36, 1.353), p(22.663, -8.295)]
export const walkSouth = [p(5.849, -3.491), p(8.136, -2.083), p(10.877, 1.118), p(12.031, 2.916)]
export const walkNorth = [p(5.857, -5.119), p(9.168, -3.342), p(12.069, 0.097), p(13.25, 1.836)]
export const rails = [school.at(-2.841, -11.514), school.at(-2.834, -5.398)]
export const schoolWall = [school.at(4.47, 1.885), school.at(12.397, 1.634)]

export default {
  bounds: [-528, 3312, -482, 3338],
  homes: [...churchLaneGround.keys()],
  trees: [
    [...p(4.315, 7.644), 9.47, 6.014],
    [...p(8.394, 5.276), 7.14, 4.427],
    [...school.at(-3.45, -13.57), 5.17, 4.071],
  ],
  walls: [
    ['nursery', schoolWall, 0.272, 0.931],
    ['rails', rails, 0.124, 1.464],
    ['west-edge', side, 0.463, 1.904],
    ['hedge-south', hedgeSouth, 0.765, 1.819],
    ['hedge-east', hedgeEast, 0.648, 1.983],
    ['path-south', walkSouth, 0.392, 0.713],
    ['path-north', walkNorth, 0.392, 0.713],
    ['garden', boundary.slice(0, 4), 0.287, 1.084],
    ['gate', wicket, 0.131, 1.187],
    ['garden-east', boundary.slice(4), 0.287, 1.084],
  ],
} satisfies PlacePlan
