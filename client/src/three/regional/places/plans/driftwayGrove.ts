import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B696. Measure east from the bend in the Driftway, w44960948.
const yaw = Math.atan2(-14.5, 47.4)
export const at = frameAt([-386.2, 859.2], yaw)

// The old four corners put a house wall 90 cm from the axis of the lane.
// EA TL4055, 1 m composite and the 2013 Newnham Croft appraisal p.55:
// a narrower north wing with its near corner set back from the road.
// The remaining two wings and the west porch face the garden.
// https://www.greatercambridgeplanning.org/media/5hpl4d2j/newnham-croft-conservation-area-appraisal.pdf#page=55
const home = frameAt(at(40.82, 2.963), yaw + 0.086)
export const grove = [
  home(0, 19.5),
  home(3.179, 19.5),
  home(3.902, 20.443),
  home(5.816, 20.443),
  home(6.521, 19.5),
  home(6.88, 19.5),
  home(6.88, 13.43),
  home(7.418, 13.43),
  home(7.418, 8.529),
  home(9.062, 8.529),
  home(9.062, 5.711),
  home(7.418, 5.711),
  home(7.418, 5.33),
  home(6.33, 5.33),
  home(6.33, 0),
  home(0, 0),
  home(0, 5.33),
  home(0.356, 5.33),
  home(0.356, 8.634),
  home(-0.954, 8.634),
  home(-0.954, 10.426),
  home(0.356, 10.426),
  home(0.356, 13.43),
  home(0, 13.43),
]
export const groveWall = { corners: 4, ring: grove.flat() }

// The private boundary w209774098 and the clipped hedgerow on the park
// side of the lane. The only gap opposite these walls is in the private
// frontage, west of the high wall. Keep the public path w209786211 clear.
export const highWall = [at(9.84, 2.763), at(24.751, 2.585), at(35.412, 2.71), home(0, 0.088)]
export const gardenReturn = [at(5.522, 2.931), at(9.137, 9.813), at(16.59, 24.391)]
export const greenReturn: Vec2[] = [gardenReturn[2], [-377.985, 898.84], [-378.635, 910.573]]
export const greenLine: Vec2[] = [
  [-377.031, 890.1],
  [-377.343, 898.48],
  [-377.67, 906.48],
]
export const drive = [gardenReturn[0], highWall[0]]
export const eastWall = [home(6.33, 0.191), at(48.61, 2.804), at(50.239, 3.026), at(52.588, 3.443)]
export const northHedge = [
  at(-1.433, -4.69),
  at(8.331, -4.323),
  at(22.004, -3.689),
  at(32.831, -3.527),
  at(42.716, -3.745),
  at(48.519, -3.627),
  at(57.64, -2.46),
]
export const eastHedge = [eastWall.at(-1)!, at(54.843, 3.924), at(59.384, 4.648), at(63.498, 5.484)]
export default {
  bounds: [-388, 853, -326, 911],
  ways: ['w44960948'],
  unraised: ['w44960948'],
  homes: ['w209774044'],
  walls: [
    ['lane', highWall, 0.366, 2.453],
    ['west', gardenReturn, 0.129, 1.92],
    ['green', greenReturn, 0.121, 1.847],
    ['screen', greenLine, 1.377, 1.934],
    ['drive', drive, 0.131, 1.929],
    ['return', eastWall, 0.284, 1.97],
    ['park', northHedge, 1.191, 1.205],
    ['meadow', eastHedge, 0.945, 1.312],
  ],
  // EA first returns support mature trees behind both boundaries.
  // Heights and crown widths are sampled. The stems are estimates.
  trees: [
    [-364.1, 862.17, 13.06, 10.417],
    [-383.985, 870.071, 12.53, 6.841],
    [-375.931, 868.304, 11.63, 6.193],
    [-369.937, 868.879, 12.09, 6.328],
    [-374.165, 876.36, 17.56, 11.507],
    [-369.283, 880.504, 16.2, 8.63],
    [-373.398, 884.386, 15.68, 6.73],
    [-365.982, 876.44, 13.24, 6.164],
    // Along the west fence and above the southern hipped wing.
    [-376.241, 889.38, 5.21, 4.374],
    [-367.07, 900.781, 12.76, 8.591],
    [-351.908, 897.12, 16.61, 9.428],
    [-344.176, 899.029, 18.73, 11.544],
    [-350.919, 906.929, 20.12, 12.191],
    [-345.108, 905.217, 20.35, 10.578],
    // Across the green and at the next bend in the Driftway.
    [-336.769, 852.64, 13.612, 9.739],
    [-331.621, 856.491, 10.998, 7.473],
    [-309.139, 865.589, 11.805, 7.229],
    [-324.284, 875.8, 9.845, 6.346],
    [-320.351, 872.084, 11.405, 8.197],
    [-318.281, 878.243, 12.179, 7.402],
    [-312.791, 891.175, 11.271, 6.287],
    [-308.91, 893.38, 10.032, 6.149],
  ],
} satisfies PlacePlan
