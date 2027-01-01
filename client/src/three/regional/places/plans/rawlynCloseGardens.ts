import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { wayFrame } from '../../sturtonEdges'
import { bushes, guards, post, type Quad, type Yard } from '../../yardPlan'

// Positive distances face out of the door. These positions follow the
// numbered photographs at 4, 5, 10, 14 and 15. The end garage beside 1
// predates the later rear extension application, which is not modelled.
// https://planindex.co.uk/planning-applications/cambridge/20-03284-hful
const site = (a: Vec2, b: Vec2) => {
  const point = wayFrame([a, b])
  return Object.assign((u: number, v: number) => point(u, v).at, { yaw: Math.atan2(a[1] - b[1], b[0] - a[0]) })
}
export const one = site([2953.4, -831.3], [2959.5, -831.9])
export const yellow = site([3001.5, -811.9], [2995.2, -811.3])
export const flat = site([2970, -833.1], [2976.2, -833.6])
export const porch = site([3047.6, -816.4], [3041.1, -815.8])
export const north = site([3010.1, -836.7], [3016.3, -837.2])
const road = site([3059.7, -830.1], [2969, -820.8])
// Gate posts flank a lower run of brickwork capped with patterned blocks.
export const screens = [
  [porch(0.15, 0.17), porch(0.16, 5.78)],
  [porch(0.16, 5.78), porch(3.33, 5.88)],
  [porch(9.27, 0.47), porch(9.32, 5.89)],
] satisfies [Vec2, Vec2][]
export const posts = [screens[1][1], screens[2][1]]
// Seen beyond the verge in the June 2015 picture from 10. The base
// projects beside the outer pillar at 14, behind the footway.
// https://www.rightmove.co.uk/house-prices/details/b16755a5-f39d-4e6b-9596-9137766ffed8
export const lamp = { at: road(23.2, -6.34), yaw: road.yaw, height: 4.79 }
const tarmac = 'asphalt:#9c958b'
export const yard: Yard = {
  edges: [
    {
      kind: 'wall',
      line: [one(-3.59, -2.99), one(-3.51, -7.79)],
      height: 0.61,
      depth: 0.17,
      tint: 'brick:#bf8b60',
    },
    {
      kind: 'privet',
      line: [one(-3.48, -3.12), one(-3.46, -7.44)],
      height: 1.84,
      depth: 0.37,
      tint: '#83a150',
    },
    { kind: 'board', line: [one(-0.79, -8.41), one(0, -8.41)], height: 1.86, tint: '#857861' },
    { kind: 'board', line: [yellow(6.21, 0.14), yellow(6.24, 5.74)], height: 1.15, tint: '#7d9079' },
    {
      kind: 'wall',
      line: [flat(-2.61, 0.43), flat(-2.61, 1.75)],
      height: 2.54,
      depth: 0.145,
      tint: 'render:#d7d0bc',
    },
    { kind: 'board', line: [flat(1.31, 1.89), flat(1.24, 5.76)], height: 0.98, tint: '#a64930' },
    { kind: 'board', line: [north(6.19, 0.09), north(6.25, 5.12)], height: 0.75, tint: '#805937' },
    ...screens.map((line) => ({
      kind: 'wall' as const,
      line,
      height: 0.63,
      depth: 0.18,
      tint: 'brick:#c79569:#956344:0.32',
    })),
  ],
  sheds: [
    {
      at: one(-2.12, -10.56),
      yaw: one.yaw,
      size: [2.61, 4.37, 2.33, 3.39],
      walls: 'render:#e8e6e1',
      roof: '#6b5144',
      door: '#e3e5de',
    },
  ],
  paving: [
    {
      ring: [one(-3.45, -2.96), one(-3.36, -8.61), one(0.03, -8.61), one(0.01, 0.83), one(-3.24, -2.36)],
      finish: 'asphalt:#bdb9af',
      y: -0.019,
    },
    {
      ring: [yellow(-2.67, 0.07), yellow(0.13, 0.07), yellow(1.49, 6.41), yellow(-2.78, 6.41)],
      finish: tarmac,
      y: -0.017,
    },
    {
      ring: [yellow(2.52, 0.17), yellow(6.19, 0.17), yellow(6.19, 5.74), yellow(4.91, 5.71)],
      finish: 'aggregate:#bca68b',
      y: -0.018,
    },
    {
      ring: [yellow(2.344, 0.06), yellow(2.47, 0.06), yellow(4.94, 5.69), yellow(4.71, 5.75)],
      finish: 'flags:#bb7d6a',
      y: -0.016,
    },
    {
      ring: [flat(-2.71, 0.62), flat(0.61, 0.52), flat(0.73, 6.19), flat(-2.63, 6.02)],
      finish: 'asphalt:#b9afa0',
      y: -0.017,
    },
    {
      ring: [porch(3.18, 0.21), porch(9.23, 0.18), porch(9.18, 6.32), porch(4.65, 6.42), porch(3.04, 3.11)],
      finish: tarmac,
      y: -0.017,
    },
  ],
  shrubs: [
    [...flat(2.39, 2.55), 1.21, '#6e8d47'],
    [...flat(2.57, 3.22), 1.72, '#789440'],
    [...flat(3.07, 3.84), 1.94, '#70933c'],
    [...flat(4.35, 4.35), 2.11, '#63853f'],
    [...flat(5.51, 4.71), 2.72, '#689846'],
    [...yellow(5.57, 1.4), 0.49, '#749744'],
    [...north(2.27, 0.64), 0.59, '#962f35'],
    [...north(3.17, 0.59), 0.46, '#80983e'],
  ],
  bins: [
    [...flat(-1.98, 1.36), flat.yaw + 0.13, '#3d4143'],
    [...flat(-1.03, 1.41), flat.yaw - 0.08, '#305588'],
  ],
}
const fixed = guards(yard)
export default {
  bounds: [2948, -845, 3048, -811],
  trees: [
    // Council works schedule 2569, sheets 93–94, Rawlyn Close.
    // Tree tags identify the species and neighbouring homes. The
    // offset and size of each crown are estimates. In the June 2015
    // view the two nearest service trees stand clear of the drives.
    // https://cambridge.gov.uk/media/wptjq1k2/schedule-2569-cambridge-city-council.pdf#page=94
    [...road(12.34, 3.83), 6.33, 4.64, 'Gleditsia'],
    [...road(13.51, -3.83), 5.95, 4.41, 'Betula'],
    [...road(32.18, 3.83), 8.16, 6.07, 'Gleditsia'],
    [...road(34.13, -3.83), 6.61, 5.42, 'Sorbus'],
    [...road(38.57, 3.83), 6.14, 4.51, 'Sorbus'],
    [...road(47.31, -3.83), 5.87, 4.35, 'Sorbus'],
    [...road(55.02, -3.83), 6.73, 4.17, 'Betula'],
    [...road(67.81, -3.83), 6.88, 4.29, 'Betula'],
    [...road(65.99, 3.83), 6.87, 4.48, 'Sorbus'],
    [...road(82.77, 3.83), 6.57, 4.53, 'Sorbus'],
    [...road(86.24, -3.83), 6.11, 4.21, 'Sorbus'],
    [...road(78.17, -7.64), 5.54, 4.98, 'Koelreuteria'],
  ],
  walls: fixed.walls,
  solids: [
    ...fixed.solids,
    ...bushes(yard),
    ['lamp', post(lamp.at, 0.18), lamp.height],
    ...posts.map((at, j): [string, Quad, number] => ['pier-' + j, post(at, 0.28), 1.12]),
  ],
} satisfies PlacePlan
