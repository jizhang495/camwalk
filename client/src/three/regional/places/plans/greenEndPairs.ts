import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Quad, type Yard } from '../../yardPlan'

// D10 B185, from the north end of the Green End Road pairs
// towards the path at Kendal Way. Local +Z points out of each house.
// https://www.rightmove.co.uk/house-prices/details/440f5691-3e7f-40d8-8cd5-3730cec38f52
// https://www.rightmove.co.uk/house-prices/details/97ad1717-3503-4847-91c4-c0f1db3ad131
// https://www.rightmove.co.uk/house-prices/details/069b6d87-f2d8-408b-b849-d942951ef160
const brick = frameAt([2114.1, -2221.6], Math.atan2(5.3, 0.6))
const porch = frameAt([2111.2, -2196.6], Math.atan2(5.1, 0.6))
const gravelYaw = Math.atan2(5.5, 1)
const gravel = frameAt([2108.9, -2183.5], gravelYaw)
const fences = frameAt([2106.3, -2170.4], Math.atan2(6.2, 1.2))

// https://www.rightmove.co.uk/house-prices/details/58ea6de5-5762-4e62-b6e3-85db17f18e3c
// https://www.rightmove.co.uk/house-prices/details/64783bb4-0eea-4bd4-9499-2a2d6738bec0
export const ivyFront: [number, number] = [2100, -2140.5]
export const ivyYaw = Math.atan2(5.6, 1.2)
const paved = frameAt([2101.2, -2146.1], Math.atan2(5.7, 1.2))
const canopy = frameAt([2098.7, -2134.8], Math.atan2(5.7, 1.3))

// The narrow path and two stands below the grey bay at 123.
// https://www.rightmove.co.uk/house-prices/details/043d1ae6-fe26-4a7d-bfac-fdeec2963815
const turnYaw = Math.atan2(2.3, 6.5)
const turn = frameAt([2073.5, -2079.5], turnYaw)
export const hoops = [turn(3.438, 1.297), turn(5.487, 1.297)]
export const hoopYaw = turnYaw + Math.PI / 2

const garage = frameAt([2087.5, -2097.9], Math.atan2(4, 1.3))
const olive = '#526a34'
const deep = '#35502a'
export const gardens: Yard = {
  paving: [
    {
      ring: [brick(5.535, 0.184), brick(6.25, 0.184), brick(6.902, 7.839), brick(5.535, 7.839)],
      finish: 'aggregate:#bca37c',
      y: -0.004,
    },
    {
      ring: [gravel(1.215, 0.78), gravel(3.991, 0.78), gravel(3.991, 8.179), gravel(1.215, 8.179)],
      finish: 'flags:#b5a791',
      y: -0.004,
    },
    {
      ring: [gravel(4.14, 0.157), gravel(5.189, 0.157), gravel(5.189, 8.177), gravel(4.14, 8.177)],
      finish: 'asphalt:#8a8075',
      y: -0.004,
    },
    {
      ring: [garage(0.382, 0.12), garage(3.869, 0.12), garage(3.869, 9.923), garage(0.382, 9.923)],
      finish: 'aggregate:#b6a88a',
    },
    {
      ring: [turn(2.478, 0.776), turn(6.175, 0.776), turn(6.175, 6.391), turn(2.478, 6.391)],
      finish: 'aggregate:#bfaa81',
      y: -0.004,
    },
  ],
  edges: [
    { kind: 'palings', line: [brick(6.498, 0.436), brick(7.098, 7.293)], height: 0.914, tint: '#857663' },
    {
      kind: 'privet',
      line: [brick(-6.323, 0.996), brick(-6.266, 7.735)],
      height: 1.159,
      depth: 0.644,
      tint: olive,
    },
    {
      kind: 'privet',
      line: [porch(5.835, 0.97), porch(5.865, 7.653)],
      height: 1.419,
      depth: 0.741,
      tint: '#60772f',
    },
    { kind: 'board', line: [porch(0.038, 0.198), porch(0.055, 7.878)], height: 0.691, tint: '#86624a' },
    { kind: 'board', line: [gravel(6.774, 0.364), gravel(6.573, 7.988)], height: 1.083, tint: '#786656' },
    {
      kind: 'privet',
      line: [gravel(0.097, 0.531), gravel(0.094, 7.641)],
      height: 2.027,
      depth: 0.896,
      tint: deep,
    },
    { kind: 'board', line: [fences(7.051, 1.067), fences(7.048, 8.574)], height: 0.819, tint: '#7e7366' },
    { kind: 'board', line: [fences(0.053, 0.597), fences(0.038, 8.969)], height: 0.883, tint: '#7b6c57' },
    {
      kind: 'privet',
      line: [paved(0.012, 1.013), paved(0.048, 8.735)],
      height: 0.757,
      depth: 0.674,
      tint: olive,
    },
    {
      kind: 'privet',
      line: [paved(5.755, 1.164), paved(5.752, 8.832)],
      height: 1.882,
      depth: 0.733,
      tint: '#536423',
    },
    { kind: 'palings', line: [canopy(-2.664, 0.132), canopy(-2.722, 7.947)], height: 0.713, tint: '#6c7352' },
    { kind: 'board', line: [canopy(-2.656, -2.919), canopy(-1.251, -2.903)], height: 1.652, tint: '#5b4533' },
    {
      kind: 'privet',
      line: [turn(0.089, 1.448), turn(0.036, 12.972)],
      height: 1.354,
      depth: 0.747,
      tint: '#798143',
    },
    {
      kind: 'privet',
      line: [turn(6.771, 1.089), turn(6.687, 13.047)],
      height: 2.156,
      depth: 0.831,
      tint: deep,
    },
  ],
  shrubs: [
    [...brick(5.732, 1.141), 1.31, deep],
    [...brick(0.074, 4.186), 0.472, '#857937'],
    [...brick(0.163, 4.618), 0.392, olive],
    [...porch(5.965, 2.457), 0.843, '#966438'],
    [...porch(5.642, 4.264), 1.04, '#735939'],
    [...gravel(-5.94, 1.231), 1.245, '#677445'],
    [...fences(6.426, 0.984), 1.174, deep],
    [...canopy(0.432, 0.469), 0.402, '#6d3441'],
    [...canopy(2.187, 0.639), 0.41, '#7a3d48'],
    [...turn(4.497, 1.025), 0.84, olive],
  ],
  bins: [
    [...gravel(-0.447, 7.969), gravelYaw, '#1a4771'],
    [...canopy(-2.257, 7.484), ivyYaw, '#384a6c'],
  ],
  cars: [{ at: gravel(-2.594, 3.971), yaw: gravelYaw + 0.033, scale: 0.935, paint: 3 }],
}

const guard = guards(gardens)
export default {
  bounds: [2073, -2229, 2123, -2066],
  trees: [
    [...brick(7.849, 4.522), 5.642, 4.363],
    [...fences(7.171, 5.928), 6.894, 5.486],
    [...canopy(-4.056, 0.115), 6.774, 5.635],
  ],
  walls: guard.walls,
  solids: [
    ...guard.solids,
    ...bushes(gardens),
    ...hoops.map((point, i): [string, Quad, number] => [
      `stand-${i}`,
      plot(point, hoopYaw, 0.053, 0.768),
      0.805,
    ]),
  ],
} satisfies PlacePlan
