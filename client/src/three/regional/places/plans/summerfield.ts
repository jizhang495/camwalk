import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { offset, plot } from '../../yardPlan'

// w1113730529 from Church Rate Walk towards the white cottages. Positive
// offsets face the garden. The two gates lead to the recessed side doors.
const axis: Vec2[] = [
  [-411.9, 636.2],
  [-437.1, 633.7],
  [-482.6, 631.2],
]
export const lane = (s: number, right: number) => offset(axis, s, right)
export const yaw = Math.atan2(2.5, -25.2)
export const piers = [1.89, 4.09, 12.99, 15.18].map((s) => lane(s, 1.39))
export const garden = [piers[1], piers[2]]
// The gate leaves turn into the garden, outside the walking line.
export const leaves = [
  [lane(3.91, 1.54), lane(3.69, 2.62)],
  [lane(15.01, 1.56), lane(14.87, 2.63)],
]
export const shrubs = [lane(15.49, 1.98), lane(18.85, 2.06)]
// Inside the 4 m strip between the carriageway axis and w29203008.
export const south = [lane(4.5, -3.24), lane(19.9, -2.83), lane(25.32, -3.05), lane(39.8, -3.05)]
export const cycles = [
  { at: lane(8.32, 0.98), angle: yaw + 0.028, colour: '#894985' },
  { at: lane(10.61, 0.98), angle: yaw - 0.056, colour: '#c4ab51' },
  { at: lane(16.54, 1), angle: yaw + 0.079, colour: '#475464' },
]

const solids: NonNullable<PlacePlan['solids']> = []
for (const [i, p] of piers.entries()) solids.push(['pier-' + i, plot(p, yaw, 0.43, 0.43), 1.48])
// Include both mudguards and the ends of the handlebar grips.
for (const [i, cycle] of cycles.entries())
  solids.push(['cycle-' + i, plot(cycle.at, cycle.angle, 1.88, 0.5), 1.11])

const ways = ['w1113730529']
export default {
  bounds: [-453, 625, -412, 641],
  ways,
  unraised: ways,
  walls: [
    ['garden', garden, 0.25, 1.23],
    ['gate-1', leaves[0], 0.045, 1.1],
    ['gate-2', leaves[1], 0.045, 1.1],
    ['shrubs', shrubs, 1.17, 2.36],
    ['hedge', south, 0.64, 1.73],
  ],
  trees: [[...lane(12.9, 3.41), 4.52, 4.21]],
  solids,
} satisfies PlacePlan
