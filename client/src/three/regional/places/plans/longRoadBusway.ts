import { region } from '../../../../geo/region'
import { length } from '../../../roadPlan'
import type { PlacePlan } from '../../places'
import { offset, parallel, post } from '../../yardPlan'

export const entrance = 'w89356187'
export const bend = 'w135754544'
export const straight = 'w89333401'
export const path = 'w457227627'

// Hugh Venables, 19 Sep 2022, https://www.geograph.org.uk/photo/7358819
// The restriction faces buses from Hills Road. Its post stands between
// the double yellow lines and the shared path. Keep the crossing open.
const approach = region.roads.find((f) => f.id === entrance)!.points
export const sign = offset(approach, 16.9, 3.34)
// The corrugated barrier is on the opposite shoulder. Follow the bend
// past the mouth of the guideway. The far end is an estimate.
const axis = [
  approach[0],
  ...region.roads
    .find((f) => f.id === bend)!
    .points.slice()
    .reverse(),
]
export const barrier = [78, length(approach[0], approach[1]), 5].map((u) => offset(axis, u, -3.94))

// The permanent fence replaced the temporary lane closure in March 2024.
// John Sutton, https://www.geograph.org.uk/photo/7782422, 26 May 2024.
// Follow the east side of the path up to the apron. Stop short of the
// swing west to the separate cycle underpass below Long Road.
export const walk = region.roads.find((f) => f.id === path)!.points
export const distance = [0]
for (let i = 1; i < walk.length; i++) distance.push(distance[i - 1] + length(walk[i - 1], walk[i]))
export const end = distance.at(-1)! - 19.8
const startIndex = walk.findIndex(([, z]) => z < 2663)
export const start = distance[startIndex]
export const rail = 1.62

export default {
  ways: [entrance, bend, straight, path],
  walls: [
    ['divider', parallel(walk, start, end, rail), 0.075, 1.5],
    ['guard', barrier, 0.23, 0.72],
  ],
  solids: [['restriction', post(sign, 0.08), 3.16]],
} satisfies PlacePlan
