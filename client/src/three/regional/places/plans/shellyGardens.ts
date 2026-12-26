import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, parked, type Edge, type Yard } from '../../yardPlan'

// Back gardens of 1 to 7 Shelly Row between the houses and the lane behind them, the bank
// beside No. 8 and the cars of Albion Yard. The ends of the gardens follow the party lines
// of shellyPlan.ts and the mapped lane w90297327. Trees and tall shrubs stand where the
// Environment Agency survey of 11 December 2019 shows crowns. No photograph shows the
// gardens, so fences, terraces, sheds and beds are illustrative.

/** Party lines from No. 1 to No. 7: at the rear wall, then at the lane. */
const lines: [Vec2, Vec2][] = [
  [[-340.1, -893.6], [-331.3, -902.4]],
  [[-344.9, -898.3], [-336.75, -907.05]],
  [[-349.5, -902.9], [-341.39, -911.01]],
  [[-353.8, -909.2], [-345.23, -915.56]],
  [[-357.7, -914.9], [-348.71, -921.32]],
  [[-361.1, -920.9], [-352.37, -927.38]],
  [[-364.6, -926.2], [-355.4, -932.3]],
] // prettier-ignore
const last: Vec2[] = [
  [-368.5, -931.9],
  [-361.9, -934.8],
  [-355.4, -933.5],
]
const between = ([a, b]: [Vec2, Vec2], t: number): Vec2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
/** Share of the garden along its first party line, then across to the next. */
const spot = (i: number, t: number, u: number): Vec2 => {
  const next: [Vec2, Vec2] = i < 6 ? lines[i + 1] : [last[0], last[1]]
  return between([between(lines[i], t), between(next, t)], u)
}
const block = (i: number, t0: number, t1: number, u0: number, u1: number) => [spot(i, t0, u0), spot(i, t0, u1), spot(i, t1, u1), spot(i, t1, u0)]
const terraces = ['flags:#b9b1a1', 'brick:#8d6c5b', 'flags:#a8a59c', 'aggregate:#b9ab92', 'flags:#c2b59d', 'pavers:#b98f7c', 'flags:#b0a898'],
  boards = ['#8a7558', '#7d6c56', '#96836a', '#6f6351', '#a08a68', '#86745c', '#7a6a55'],
  soil = 'grass:#8b8a5c'

const yard: Yard = {
  paving: lines.flatMap((_, i) => [
    { ring: block(i, 0, i === 6 ? 0.34 : 0.2 + (i % 3) * 0.05, 0.02, 0.98), finish: terraces[i] },
    ...(i < 6 ? [{ ring: block(i, 0.2 + (i % 3) * 0.05, 0.98, 0.06, 0.2), finish: terraces[i] }] : []),
    ...(i < 6 ? [{ ring: block(i, 0.33, 0.97, 0.8, 0.98), finish: soil, y: -0.036 }] : []),
  ]),
  edges: [
    ...lines.map(([a, b], i): Edge => ({ kind: 'board', line: [i ? between([a, b], 0.02) : a, b], height: 1.65 + (i % 3) * 0.1, tint: boards[i] })),
    { kind: 'board', line: last, height: 1.75, tint: boards[2] },
    // Foot of the gardens along the lane
    ...lines.slice(1).map(([, b], i): Edge => ({
      kind: i === 2 ? 'hedge' : 'board',
      line: i === 1 ? [lines[1][1], [-343.5, -913.05], b] : [lines[i][1], b],
      height: 1.8,
      tint: i === 2 ? '#557a3f' : boards[(i + 3) % 7],
    })),
    { kind: 'board', line: [lines[6][1], last[2]], height: 1.75, tint: boards[2] },
    { kind: 'hedge', line: [[-376.7, -933.6], [-370.1, -937], [-366.4, -939.6]], height: 1.2, tint: '#5f8045', depth: 0.8 }, // prettier-ignore
  ],
  sheds: [
    { at: spot(1, 0.86, 0.7), yaw: -2.33, size: [2.1, 1.6, 1.75, 2.1], walls: 'matte:#7a6650', roof: 'matte:#4a4a48' },
    { at: spot(3, 0.86, 0.68), yaw: -2.25, size: [2.2, 1.7, 1.75, 2.15], walls: 'matte:#6c6d5d', roof: 'matte:#4a4a48' },
    { at: spot(4, 0.87, 0.66), yaw: -2.2, size: [2, 1.5, 1.7, 2], walls: 'matte:#85705a', roof: 'matte:#50504d' },
  ],
  shrubs: lines.flatMap((_, i) =>
    [0.38, 0.52, 0.66, 0.8].flatMap((t, j): [number, number, number, string][] => {
      const n = i * 5 + j * 3
      if (i === 6 && j > 1) return []
      if ([1, 3, 4].includes(i) && j === 3) return []
      const [x, z] = spot(i, t, 0.87)
      return [[x, z, 0.7 + (n % 5) * 0.17, ['#5d7f45', '#6f8a45', '#4f7038', '#8c9a55', '#7f9061', '#8fa24d'][n % 6]]]
    })
  ),
  // Bins under the windows of Nos. 8 to 10, https://www.geograph.org.uk/photo/1569186 (November 2009)
  bins: [
    [-382.6, -944.74, -1.146, '#27405f'],
    [-382.31, -944.1, -1.146, '#2f4a3a'],
    [-380.89, -940.96, -1.146, '#232628'],
    [-380.62, -940.37, -1.146, '#27405f'],
    [-379.28, -937.41, -1.146, '#2f4a3a'],
  ],
  cars: [
    parked([-394.6, -904.3], [-391, -902.6], 3, 0.96),
    parked([-396.4, -907.4], [-392.6, -905.7], 0, 0.94),
    parked([-389.4, -893.9], [-385.6, -892.1], 2, 0.96),
  ],
}
export { yard }
const { walls, solids } = guards(yard)

export default {
  bounds: [-400, -943, -328, -886],
  trees: [
    [-350.9, -913.1, 8.6, 5.4],
    [-346.3, -907.8, 5.4, 3.6],
    [-344.6, -912.2, 3.5, 2.4],
    [-341.7, -900.2, 3.6, 2.6],
    [-338.7, -896.4, 4.4, 3],
    [-392, -899.4, 4.7, 3.4],
  ],
  walls,
  solids,
} satisfies PlacePlan
