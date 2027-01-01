import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, post, type Yard } from '../../yardPlan'

// Chesterton Primary, 149 Green End Road. The inner 41 m of the drive sets
// the axes, with the vehicle gate at n1413877555. Match the school sign
// and the two openings in Smb1001's 16 October 2022 photograph.
// https://commons.wikimedia.org/wiki/File:Chesterton_Primary_School,_Cambridge.jpg
export const yaw = Math.atan2(24.4, 32.8)
export const gate = frameAt([2019.3, -1958.2], yaw)
export const board = gate(-3.28, 2.03)
export const boardYaw = yaw + 0.15
export const lamp = gate(-3.26, -1.43)
export const callPost = gate(1.77, 2.98)
export const yard: Yard = {
  edges: [
    {
      kind: 'board',
      line: [gate(4.21, 0.06), gate(4.14, -13.6), gate(4.48, -40.65)],
      height: 1.78,
      tint: '#725b4e',
    },
    {
      kind: 'privet',
      line: [gate(-2.51, -0.66), gate(-2.63, -9.31), gate(-2.71, -17.82)],
      height: 1.02,
      depth: 1.26,
      tint: '#506636',
    },
    {
      kind: 'leaves',
      line: [gate(-3.15, -17.9), gate(-3.58, -29.5), gate(-3.47, -41.3)],
      height: 2.13,
      depth: 2.1,
      tint: '#53662d',
    },
    {
      kind: 'leaves',
      line: [gate(-2.73, 0.51), gate(-5.29, 0.79), gate(-5.91, 4.89)],
      height: 2.55,
      depth: 1.38,
      tint: '#596028',
    },
    { kind: 'privet', line: [gate(4.22, 0.54), gate(5.67, 2.61)], height: 2.57, depth: 1.17, tint: '#53672d' },
    {
      kind: 'leaves',
      line: [gate(5.36, -15.11), gate(5.45, -7.5), gate(5.73, 1.35)],
      height: 3.61,
      depth: 2.25,
      tint: '#6d7b36',
    },
  ],
  shrubs: [
    [...gate(-4.04, -1.21), 4.12, '#58642d'],
    [...gate(-5.64, 1.54), 3.36, '#676737'],
    [...gate(-3.65, 2.04), 0.67, '#76853e'],
    [...gate(-2.58, 1.23), 0.76, '#526034'],
    [...gate(4.38, 0.52), 1.55, '#566a2e'],
    [...gate(5.41, 2.72), 3.32, '#6f8631'],
    [...gate(5.69, -1.12), 4.46, '#748638'],
    [...gate(6.1, -5.91), 4.19, '#535f36'],
  ],
}
const enclosure = guards(yard)
export default {
  bounds: [1989, -1994, 2028, -1949],
  homes: ['w135922247'],
  // Public pavement across the dropped kerb. Both gates are closed in
  // the reference. No through route on the gated school service drive.
  ways: ['w127812303'],
  closed: ['w127812303'],
  walls: [...enclosure.walls, ['entrance', [gate(-3.84, 0), gate(4.23, 0)], 0.12, 1.72]],
  solids: [
    ...enclosure.solids,
    ...bushes(yard),
    ['board', plot(board, boardYaw, 2.06, 0.11), 1.91],
    ['intercom', post(callPost, 0.13), 1.11],
    ['lamp', post(lamp, 0.102), 4.55],
  ],
  // Individual trunks are estimates from separate crown lines in the
  // entrance photograph. Keep all stems off both paths and the road.
  trees: [
    [...gate(-5.24, 2.94), 9.2, 7.8],
    [...gate(-5.51, -5.17), 10.61, 10.1],
    [...gate(-4.53, -14.27), 9.32, 10.32],
    [...gate(-5.06, -22.72), 9.98, 10.97],
    [...gate(-4.91, -27.17), 7.42, 6.32],
    [...gate(-5.69, -36.98), 10.15, 8.02],
    [...gate(5.83, 0.48), 8.17, 6.94],
    [...gate(6.9, -7.84), 9.94, 8.36],
    [...gate(5.97, -17.08), 8.32, 7.84],
    [...gate(6.63, -25.37), 9.46, 10.26],
    [...gate(6.12, -32.5), 8.3, 7.13],
    [...gate(7.03, -40.89), 10.54, 9.21],
  ],
} satisfies PlacePlan
