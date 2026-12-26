import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, plot, type Quad, type Yard } from '../../yardPlan'
import { thick } from './millcroftCourt'

// Before Dutch's Corner and along the path of Holland Place. Seen on
//   https://www.geograph.org.uk/photo/7359847 (9 December 2022) and
//   https://www.geograph.org.uk/photo/7189905 (2 June 2022):
// the old ginkgo on the corner, the bus shelter with its green roof, a bench, two bins and a
// black display beside the tree. They keep their order there, but the map leaves less pavement
// than the pictures show, so all of them stand where people can still pass. The low brick
// beds before the eastern bays have no room at all and are left out.
// The boards on the west side of the path and the young trees behind them follow the drawings
// of the architect, https://cdcstudio.co.uk/projects/dutchs-corner. The gardens of the two
// town houses behind them are estimates.
// Ginkgos of Mill Road: places from the map, heights from the photographs of 2020 to 2022.

/** The path from its bend at the car park to the north. */
const path: Vec2[] = [
  [2055.1, 730.1],
  [2073.1, 679.3],
]
const on = (s: number, r: number) => offset(path, s, r)
const boards = '#6f5f4c'

export const yard: Yard = {
  paving: [
    // Terraces and the path between the two gardens of the town houses.
    {
      ring: [
        [2045.8, 714.4],
        [2049.2, 715.6],
        [2045.6, 725],
        [2042.3, 723.8],
      ],
      finish: 'flags:#b9b1a1',
    },
    // Corners between the car park and the pavement of Ross Street.
    {
      ring: [
        [2030.05, 722.4],
        [2031, 720],
        [2032.5, 720.6],
        [2031.45, 723],
      ],
      finish: 'asphalt:#8d8a87',
      y: 0.012,
    },
    {
      ring: [
        [2024.85, 733.5],
        [2025, 732.3],
        [2025.9, 732.1],
        [2025.3, 733.5],
      ],
      finish: 'asphalt:#8d8a87',
      y: -0.012,
    },
  ],
  edges: [
    {
      kind: 'palings',
      line: [on(18.1, -1.28), on(15.6, -1.9), on(3, -1.9), [2042.6, 724.6]],
      height: 1.75,
      tint: boards,
    },
    { kind: 'board', line: [[2044.9, 717.2], on(8.8, -1.85)], height: 1.7, tint: '#8a7558' },
    {
      kind: 'board',
      line: [
        [2047.6, 709.6],
        [2050.6, 708.8],
      ],
      height: 1.7,
      tint: '#8a7558',
    },
  ],
  shrubs: [
    [2050.4, 712.4, 0.9, '#5d7f45'],
    [2054.6, 714, 1, '#6f8a45'],
    [2052.2, 718.2, 0.8, '#b5788c'],
    [2050.4, 722.4, 0.9, '#5d7f45'],
    [2048, 725.2, 0.8, '#7f9061'],
    [2055.6, 721.4, 0.8, '#4f7038'],
  ],
  bins: [
    [2027.4, 731.55, 0.36, '#33373a'],
    [2028.1, 731.8, 0.36, '#2d5f9a'],
    [2028.8, 732.05, 0.36, '#3f6b45'],
  ],
}
const yaw = -0.05
export const stop = { at: [2028.6, 753.3] as Vec2, yaw }
export const display = { at: [2023.05, 749.2] as Vec2, yaw: -0.75 }
export const seat = { at: [2025.1, 753.1] as Vec2, yaw }
export const litter: Vec2[] = [
  [2022.7, 747.7],
  [2022.5, 747],
]
const guard = guards(yard)
const small = ([x, z]: Vec2, half: number): Quad => plot([x, z], 0, half * 2, half * 2)

export default {
  bounds: [2020, 707, 2063, 755],
  trees: [
    [2023.1, 751.9, 14, 8.4, 'Ginkgo'],
    [1942.8, 736.1, 13.6, 6.8, 'Ginkgo'],
    // Before Unity Court, up to a metre and a half from the place on the map, so that people pass
    // between them and the shops, clear of the planters.
    [1899.6, 718.6, 9.6, 5.4, 'Ginkgo'],
    [1911.8, 723.6, 10.8, 6, 'Ginkgo'],
    [2215.8, 758.2, 6.4, 3.6],
    // Behind the boards of the path.
    ...[5.4, 9, 13.2, 17, 23.4, 29.8, 36.4, 42.6].map((s, i): [number, number, number, number] => [
      ...on(s, -2.9 - (i % 2) * 0.3),
      4.2 + (i % 3) * 0.5,
      2.2,
    ]),
    // Gardens east of the houses.
    [2077.8, 716.4, 5.7, 4.8],
    [2085.6, 715.5, 7, 7],
    [2093, 725.4, 8.9, 5.6],
    [2075, 732.6, 8.2, 4],
  ],
  walls: guard.walls,
  solids: [
    ...guard.solids,
    ...thick(yard),
    ['stop', plot([stop.at[0], stop.at[1] - 0.3], yaw, 4, 0.8), 2.4],
    ['display', plot(display.at, display.yaw, 1.1, 0.3), 2.6],
    ['seat', plot(seat.at, yaw, 1.8, 0.5), 0.8],
    ...litter.map((at, i): [string, Quad, number] => ['litter-' + i, small(at, 0.28), 1.1]),
  ],
} satisfies PlacePlan
