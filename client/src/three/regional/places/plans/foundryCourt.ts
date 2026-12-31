import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, post, type Quad, type Yard } from '../../yardPlan'

// The court between the rear blocks of the Cam Foundry and the garden on their east side. Two
// pictures of February 2026 at https://www.accommodationforstudents.com/student-hall/3131 show
// slabs in yellow and grey, low concrete walls round the lawns, bollards, a slim lamp and young
// trees with several stems in the court, and round picnic tables on a lawn before a clipped
// hedge in the garden, with a row of tall bare trees behind it.
// The paths are on the map. The hedge and the tall trees are in the Environment Agency 1 m height
// survey of 11 December 2019, which reads bare twigs about 0.8 m too low. Trees stand up to 1.5 m
// from their measured place, clear of the paths. How many walls, lights and tables there are is
// an estimate.
const west: Vec2[] = [
  [2432.2, 740.9],
  [2418.7, 785.2],
]
const east: Vec2[] = [
  [2442.2, 744.1],
  [2431.5, 779.1],
]
/** Path east of the garden. */
const lane: Vec2[] = [
  [2474.8, 736],
  [2460.9, 796.7],
]
const grey = 'flags:#aaa49a',
  buff = 'flags:#c3a673',
  concrete = 'stone:#bdbab2'

export const yard: Yard = {
  paving: [
    {
      ring: [
        [2424.2, 736.4],
        [2447.6, 743],
        [2446.6, 747.2],
        [2441, 745.6],
        [2432.8, 742.6],
        [2428.4, 741.4],
      ],
      finish: grey,
    },
    {
      ring: [
        [2428.6, 741.2],
        [2433.1, 742],
        [2420.6, 783.2],
        [2425.6, 785],
        [2424.8, 788.6],
        [2414.4, 785.6],
      ],
      finish: grey,
    },
    {
      ring: [
        [2441.2, 744.2],
        [2447, 746],
        [2436, 783.6],
        [2434.8, 792],
        [2424.6, 788.8],
        [2430.4, 779],
      ],
      finish: buff,
    },
    // Terraces between the garden rooms.
    {
      ring: [
        [2453.4, 760.6],
        [2459, 762.1],
        [2457.4, 767.6],
        [2451.8, 766],
      ],
      finish: grey,
    },
    {
      ring: [
        [2449.6, 773.4],
        [2455.2, 775],
        [2453.6, 780.6],
        [2448, 779],
      ],
      finish: grey,
    },
  ],
  edges: [
    {
      kind: 'wall',
      line: [offset(west, 5, -1.5), offset(west, 13, -1.5), offset(west, 13, -3.4)],
      height: 0.42,
      tint: concrete,
      coping: concrete,
      depth: 0.46,
    },
    {
      kind: 'wall',
      line: [offset(east, 4, 3.2), offset(east, 4, 1.6), offset(east, 11.6, 1.6)],
      height: 0.42,
      tint: concrete,
      coping: concrete,
      depth: 0.46,
    },
    {
      kind: 'wall',
      line: [offset(west, 27.6, -1.5), offset(west, 34.6, -1.5)],
      height: 0.42,
      tint: concrete,
      coping: concrete,
      depth: 0.46,
    },
    {
      kind: 'wall',
      line: [offset(east, 27.4, 1.6), offset(east, 33.6, 1.6)],
      height: 0.42,
      tint: concrete,
      coping: concrete,
      depth: 0.46,
    },
    {
      kind: 'hedge',
      line: [offset(lane, 17.6, 3.6), offset(lane, 34, 3.6), offset(lane, 50.6, 3.6)],
      height: 1.65,
      tint: '#4b6637',
      depth: 0.95,
    },
  ],
  shrubs: [
    [2434.6, 746.4, 0.8, '#5d7f45'],
    [2430.8, 753.6, 0.7, '#7f9061'],
    [2430.4, 761.4, 0.7, '#4f7038'],
    [2424.8, 768.6, 0.8, '#5d7f45'],
    [2428.6, 774.4, 0.7, '#8c9a55'],
    [2461.2, 757.4, 0.8, '#4f7038'],
    [2456, 770.4, 0.7, '#5d7f45'],
  ],
}
/** Low lights beside the paths. */
export const lights: Vec2[] = [
  ...[2.5, 16.5, 24, 38.5].map((s) => offset(west, s, -1.35)),
  ...[1.6, 14.6, 25, 34.9].map((s) => offset(east, s, 1.35)),
]
export const lamp = offset(west, 20.6, -1.7)
export const tables: Vec2[] = [
  [2459.9, 765.6],
  [2457.4, 776.4],
  [2461.8, 754.8],
]
const guard = guards(yard)

// Fit the stems to their grilles in John Sutton’s views from Mill Road.
// https://www.geograph.org.uk/photo/6755407 (16 February 2021, western three)
// https://www.geograph.org.uk/photo/6227977 (4 August 2019, eastern two)
// Use the summer view to estimate the crowns. Replace the unsized map trees.
export const forecourtTrees: NonNullable<PlacePlan['trees']> = [
  [2393.06, 802.41, 4.55, 1.85], // n6316702203
  [2395.88, 803.4, 4.4, 1.7], // n6316702204
  [2398.68, 804.12, 4.4, 1.9], // n6316702205
  [2401.83, 805, 4.65, 1.8], // n6316702206
]

export default {
  bounds: [2413, 735, 2469, 793],
  trees: [
    // Young trees on the lawns.
    [2435.8, 750.6, 5.6, 3.4, 'Betula'],
    [2432.2, 757.2, 5.2, 3.2, 'Betula'],
    [2434.2, 761.8, 5.8, 3.4, 'Betula'],
    [2427.6, 767.4, 5.4, 3.2, 'Betula'],
    [2426.4, 775.6, 5.2, 3.2, 'Betula'],
    // The tall row between the hedge and the path.
    [2469.4, 751.2, 17.8, 8.6],
    [2465.2, 769.8, 20, 7],
    [2463.8, 775.8, 22, 7],
    [2462.6, 781.4, 13.6, 5.6],
    [2461.4, 786.6, 14.4, 5.2],
    [2457.6, 797.2, 13.4, 4.8],
    [2456.2, 803, 16.8, 6],
    // Along the lane to the north.
    [2438.4, 715, 16.7, 5.4],
    [2447.8, 718.4, 20.2, 6.4],
    [2456.4, 720.6, 13.8, 5],
    [2466.2, 730.4, 13.5, 5.4],
    [2450.8, 724.6, 9.2, 6.6],
    // Street trees on the pavement before the front block. Ginkgos on the map.
    [2407.7, 810.1, 6.6, 3.4],
    [2419.1, 813.7, 7.8, 4],
    [2441.1, 820.6, 7.9, 4.2],
    ...forecourtTrees,
  ],
  walls: guard.walls,
  solids: [
    ...guard.solids,
    ...lights.map((at, i): [string, Quad, number] => ['light-' + i, post(at, 0.18), 0.9]),
    ['lamp', post(lamp, 0.16), 5],
    ...tables.map((at, i): [string, Quad, number] => ['table-' + i, plot(at, 0.3, 1.5, 1.5), 0.8]),
  ],
} satisfies PlacePlan
