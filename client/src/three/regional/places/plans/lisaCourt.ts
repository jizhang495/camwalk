import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, plot, type Yard } from '../../yardPlan'

// Narrow passages connect the maisonette doors. The 2017 view shows
// the full-height gap on both sides of the middle gable. Treat the
// mapped outer edges there as the eaves. Keep the walls clear of
// w781135434 and w781135435, including the two turns at their centres.
// https://www.cheffins.co.uk/property-auctions/lot-view%2C10-lisa-crt-cambridge_4432.htm
export const westWalls: Vec2[] = [
  [2138.75, -2010.594],
  [2142.763, -2016.487],
  [2140.409, -2018.058],
  [2142.708, -2021.558],
  [2135.5, -2026.2],
  [2133.2, -2022.7],
  [2130.5, -2024.5],
  [2126.6, -2018.5],
]
export const linkWalls: Vec2[] = [
  [2143.596, -2008.707],
  [2147.727, -2014.921],
  [2146.009, -2016.127],
  [2150.465, -2022.717],
  [2146.869, -2025.248],
  [2142.3, -2018.7],
  [2144.475, -2017.182],
  [2140.282, -2010.905],
]
export const eastWalls: Vec2[] = [
  [2152, -2004],
  [2161.3, -2017.8],
  [2156.2, -2021.2],
  [2155.5, -2020],
  [2151.603, -2022.583],
  [2147.78, -2016.813],
  [2149.462, -2015.602],
  [2144.91, -2008.722],
]
export const lisaCourtWalls = {
  w130127361: { corners: 8, ring: westWalls.flat() },
  w781135430: { corners: 8, ring: linkWalls.flat() },
  w130127359: { corners: 8, ring: eastWalls.flat() },
}

// D10 B262. The pier and the end of the concrete panels frame a view
// of the doors. Break the screen at both mapped paths, w781135431
// and w781135432. Keep the service drive open behind the cars.
// https://www.onthemarket.com/details/19008960/
export const yaw = Math.atan2(-6, -3.9)
const at = frameAt([2130.5, -2024.5], yaw)
export const screens: Vec2[][] = [
  [at(-13.922, 1.113), at(-6.237, 1.53), at(-3.609, 1.912)],
  [at(0.58, 2.064), at(0.672, 0.932)],
]
export const pier = at(4.294, 1.819)
export const rail = [at(1.006, 1.761), pier, at(11.435, 1.037)]
export const cycle = at(1.984, 2.162)
export const bicycleYaw = yaw + Math.PI / 2 - 0.013
export const bench = at(10.871, -8.976)

// The older Cheffins photograph shows the paired concrete aprons,
// with a strip of loose aggregate up to the drain.
const patio = frameAt([2140.1, -2011], Math.atan2(-2.4, 3.6))
export const court: Yard = {
  paving: [
    {
      ring: [
        at(-1.513, 3.571),
        at(0.624, 3.389),
        at(0.673, 0.782),
        at(2.482, 0.763),
        at(2.546, -0.043),
        at(0.043, -0.051),
        at(-0.022, -3.264),
        at(-1.427, -3.326),
      ],
      finish: 'flags:#aaa28e',
    },
    {
      ring: [
        at(-1.173, 3.519),
        at(-0.139, 3.473),
        at(2.54, 2.636),
        at(2.457, 0.082),
        at(1.139, 0.123),
        at(1.098, 1.911),
        at(0.561, 2.191),
      ],
      finish: 'looseGravel:#968a6c',
      y: -0.017,
    },
    {
      ring: [at(9.027, 0.013), at(14.132, -0.014), at(14.322, -6.532), at(9.382, -6.571)],
      finish: 'aggregate:#9d968a',
    },
    {
      ring: [
        patio(-5.088, 1.096),
        patio(-0.857, 1.039),
        patio(0.217, -0.043),
        patio(4.191, -0.043),
        patio(5.238, -0.786),
        patio(11.008, -0.786),
        patio(11.041, 5.279),
        patio(-4.981, 5.247),
      ],
      finish: 'flags:#c0b7a6',
      y: -0.019,
    },
    {
      ring: [patio(-4.982, 5.157), patio(11.152, 5.193), patio(11.236, 11.791), patio(-5.028, 11.837)],
      finish: 'looseGravel:#b0a896',
      y: -0.049,
    },
    {
      ring: [at(12.617, -0.025), at(13.739, 4.87), at(16.935, 3.875), at(17.763, -21.814), at(12.458, -21.78)],
      finish: 'looseGravel:#908978',
      y: -0.045,
    },
  ],
  edges: [
    {
      kind: 'privet',
      line: [at(-11.66, 4.177), at(-3.29, 2.898)],
      height: 1.015,
      depth: 0.886,
      tint: '#455c2e',
    },
  ],
  shrubs: [
    [...at(-8.712, 2.107), 1.042, '#425432'],
    [...at(-3.946, 2.44), 0.663, '#694932'],
  ],
  cars: [
    { at: at(10.122, -3.629), yaw: yaw + 0.031, paint: 6, scale: 0.884 },
    { at: at(12.107, -3.677), yaw: yaw - 0.016, paint: 2, scale: 0.943 },
  ],
}
const guard = guards(court)
export default {
  bounds: [2117, -2038, 2150, -1994],
  homes: ['w130127361', 'w781135430', 'w130127359'],
  trees: [
    [...at(-6.833, 0.792), 9.172, 5.946, 'Acer'],
    [...at(-4.844, 0.738), 8.363, 4.751, 'Acer'],
    [...at(11.371, 0.691), 7.635, 4.453, 'Acer'],
  ],
  walls: [
    ...guard.walls,
    ['panel-1', screens[0], 0.136, 1.689],
    ['panel-2', screens[1], 0.136, 1.689],
    ['rail', rail, 0.119, 0.953],
  ],
  solids: [
    ...guard.solids,
    ...bushes(court),
    ['pier', plot(pier, yaw, 0.672, 0.559), 2.389],
    ['bike', plot(cycle, bicycleYaw, 0.589, 1.786), 1.052],
    ['table', plot(bench, yaw, 1.754, 1.493), 0.796],
  ],
} satisfies PlacePlan
