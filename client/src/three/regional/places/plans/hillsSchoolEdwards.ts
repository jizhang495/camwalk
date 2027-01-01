import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { plot } from '../../yardPlan'

// Hills Road, moving north towards Luard Road. The garages and
// hedges sit on private ground behind the w566807935 footway.
export const axes = [
  Math.atan2(11.7, -4.6),
  Math.atan2(12.9, -4.9),
  Math.atan2(7.3, -2.7),
  Math.atan2(8.2, -2.9),
]
export const south = frameAt([1486.8, 2282.8], axes[0])
export const north = frameAt([1482.2, 2271.1], axes[1])
export const cream = frameAt([1475.4, 2250.9], axes[2])
export const end = frameAt([1472.7, 2243.6], axes[3])
export const bays = [
  [3.285, 10.33],
  [3.103, 10.101],
  [2.705, 0],
  [2.925, 0],
]
export const garage = [-3.751, -0.412, -3.173, 5.874]
export const double = [-6.415, -0.413, -9.819, 6.982]
export const link = [-0.412, 3.318, -14.592, 2.718]
export const low = [south(0.207, 2.117), south(5.401, 2.019)]
export const divider = [south(12.134, 1.771), south(12.251, 10.862)]
export const privet = [south(1.51, 11.369), north(8.518, 11.424)]
export const screen = [cream(7.853, 1.474), cream(7.888, 8.972)]
export const laurels = [cream(4.978, 9.98), end(5.937, 10.082)]

function bayBase(i: number, j = 0) {
  const at = [south, north, cream, end][i]
  const d = i < 2 ? 0.612 : 0.731
  return plot(at(bays[i][j], (d - 0.069) / 2), axes[i], i < 2 ? 4.193 : 4.482, d + 0.069)
}

function garageBase(i: number, box: number[]) {
  const [l, r, v, d] = box,
    at = i === 0 ? south : cream
  return plot(at((l + r) / 2, v - d / 2), axes[i], r - l, d)
}

export default {
  homes: ['w178351590', 'w178351589', 'w178351605', 'w178351603'],
  bounds: [1465, 2229, 1502, 2289],
  solids: [
    ['red-left', bayBase(0), 7.112],
    ['red-right', bayBase(0, 1), 7.112],
    ['brick-left', bayBase(1), 7.112],
    ['brick-right', bayBase(1, 1), 7.112],
    ['cream-bay', bayBase(2), 7.036],
    ['paired-bay', bayBase(3), 7.036],
    ['single', garageBase(0, garage), 2.368],
    ['double', garageBase(2, double), 2.436],
    ['garden-room', garageBase(2, link), 5.472],
  ],
  walls: [
    ['low-box', low, 0.742, 0.862],
    ['divider', divider, 0.939, 2.043],
    ['privet', privet, 1.27, 2.424],
    ['screen', screen, 0.734, 1.772],
    ['laurels', laurels, 1.514, 2.029],
  ],
  trees: [
    [...south(3.187, 9.587), 5.153, 2.398],
    [...cream(-2.031, 0.996), 6.553, 4.892],
    [...cream(5.839, 8.112), 4.444, 3.87],
    [...end(11.553, 4.581), 11.227, 7.871],
  ],
} satisfies PlacePlan
