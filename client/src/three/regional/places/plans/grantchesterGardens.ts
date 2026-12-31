import type { PlacePlan } from '../../places'
import { frameAt, type Frame } from '../../solidSpans'

// The garden fronts turn with the road at Millers Cottages. The open
// timber porches project beyond the map, but the doors stay closed.
// https://www.geograph.org.uk/photo/5002410 and /4716706.
export const white = frameAt([-1528, 2709.2], Math.atan2(-15.4, 1.7))
export const millers = frameAt([-1525.3, 2734.3], Math.atan2(-18.6, 1.6))

function covered(at: Frame, s: number) {
  const cap: [number, number, number[]] = [
    2.282,
    2.866,
    [...at(0, 0), ...at(0, 1.63), ...at(s * 1.826, 1.63), ...at(s * 1.826, 0)],
  ]
  return {
    corners: 8,
    // A straight edge retains the mapped solid alongside the posts.
    cuts: [[7, 0]],
    columns: [0.092, ...at(s * 0.143, 1.322), ...at(s * 1.639, 1.322)],
    above: [cap],
  }
}

const hood: [number, number, number[]] = [
  2.034,
  3.017,
  [...white(7.76, 0), ...white(7.76, 1.329), ...white(9.52, 1.329), ...white(9.52, 0)],
]
export const gardenWalls = {
  w179316487: {
    corners: 8,
    cuts: [[7, 0]],
    columns: [
      0.134,
      ...white(7.954, 1.112),
      ...white(9.326, 1.112),
      ...white(7.954, 0.167),
      ...white(9.326, 0.167),
    ],
    above: [hood],
  },
  w200837811: covered(frameAt([-1522.8, 2739.3], Math.atan2(-4, 0.5)), 1),
  w200837896: covered(frameAt([-1521.9, 2747], Math.atan2(-3.7, 0.4)), -1),
}

export const yew = [white(13.737, 0.924), white(15.863, 0.943), white(15.882, -1.043)]
export const back = [white(0.682, 0.426), white(0.786, 5.523), white(8.105, 5.48)]
export const wicket = [back[2], white(9.265, 5.477)]
export const garden = [wicket[1], white(15.587, 5.462)]
export const picks = [garden[1], white(15.71, 2.27)]
export const returnHedge = [picks[1], white(16.006, 1.316)]
export const north = [millers(-1.318, -2.688), millers(-1.391, 4.858), millers(5.595, 4.124)]
export const south = [millers(6.686, 4.007), millers(11.224, 3.533)]
export const end = [millers(12.355, 3.414), millers(18.823, 2.317), millers(18.986, 0.064)]
export const northGate = [north[2], south[0]]
export const southGate = [south[1], end[0]]
export default {
  bounds: [-1536, 2707, -1520, 2755],
  walls: [
    ['yew', yew, 1.277, 3.734],
    ['north', back, 0.783, 1.277],
    ['wicket', wicket, 0.108, 1.021],
    ['low', garden, 0.74, 0.776],
    ['pickets', picks, 0.093, 0.86],
    ['return', returnHedge, 0.772, 1.279],
    ['first', north, 0.784, 1.393],
    ['central', south, 0.803, 1.233],
    ['last', end, 0.855, 1.459],
    ['gate1', northGate, 0.101, 1.047],
    ['gate2', southGate, 0.101, 1.047],
  ],
} satisfies PlacePlan
