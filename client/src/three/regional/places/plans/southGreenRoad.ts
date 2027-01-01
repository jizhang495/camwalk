import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { bushes, guards, parked, plot, post, type Yard } from '../../yardPlan'

// Cambridge D04 B700 and B715. The Environment Agency 2022 TL4055 strip
// puts the lodge, courts and both house roofs about 4–5 m farther along
// the same street. Use the common mapped frame for walls and collisions.
// Increasing u goes from No. 9 towards No. 1. Positive v faces the field.
export const yaw = Math.atan2(-48.2, 22.7)
export const row = frameAt([-794.9, 1133.5], yaw)
export const pairs = [14.83, 25.78, 36.68, 47.74]
export const homes = pairs.flatMap((middle, i) =>
  [-1, 1].map((side, j) => ({
    number: 8 - i * 2 - j,
    entry: middle + side * 0.66,
    bay: middle + side * (i === 2 && j === 0 ? 2.94 : 3.15),
  }))
)
export const facing = { half: 1.28, front: 0.673, out: 0.84 }
export const lamp = row(30.68, 2.68)
export const seats = [18.01, 33.52, 40.11, 51.12]
export const passage = 31.25
export const lawn = 2.86

// Four pairs of low gardens share central paths. The lamp and the larger
// shrubs sit just inside the narrow edging. The whole frontage is open.
// The parking apron ends at the hedge, leaving the entire lane usable.
const border = (u: number, v: number, size: number, tint: string): NonNullable<Yard['shrubs']>[number] => [
  ...row(u, v),
  size,
  tint,
]
export const gardens: Yard = {
  edges: [
    {
      kind: 'privet',
      line: [row(-1.6, 13.04), row(37, 12.95), row(72.8, 12.85)],
      height: 1.01,
      depth: 0.68,
      tint: '#708345',
    },
    {
      kind: 'leaves',
      line: [row(72.8, 12.85), row(80.7, 12.94), row(89.35, 12.62)],
      height: 1.71,
      depth: 1.18,
      tint: '#5c7046',
    },
    { kind: 'hedge', line: [row(1.32, 1.84), row(3.74, 1.84)], height: 1.17, depth: 0.65, tint: '#687d41' },
    { kind: 'hedge', line: [row(5.31, 1.84), row(7.83, 1.84)], height: 1.17, depth: 0.65, tint: '#687d41' },
    {
      kind: 'board',
      line: [row(53.28, -0.21), row(54.16, -0.21), row(54.16, -1.79)],
      height: 1.73,
      tint: '#745d4b',
    },
  ],
  shrubs: [
    border(9.69, 1.08, 1.51, '#5d7439'),
    border(12.94, 1.66, 0.84, '#84984c'),
    border(16.98, 1.62, 0.65, '#907b4f'),
    border(19.77, 1.31, 1.16, '#84934d'),
    border(20.73, 1.82, 1.56, '#6a8344'),
    border(22.81, 1.93, 0.85, '#55763a'),
    border(24.15, 1.27, 0.79, '#758d45'),
    border(27.23, 1.39, 0.93, '#658345'),
    border(29.42, 1.76, 1.28, '#63733b'),
    border(30.08, 1.39, 0.86, '#677f41'),
    border(32.52, 1.94, 0.49, '#7a8a46'),
    border(36.69, 2.03, 0.77, '#778841'),
    border(38.41, 1.61, 0.68, '#809244'),
    border(39.43, 2.12, 0.52, '#77844e'),
    border(41.38, 2.14, 0.81, '#667c43'),
    border(42.48, 1.3, 1.55, '#59723f'),
    border(44.57, 1.64, 0.98, '#59753b'),
    border(45.85, 1.8, 0.78, '#55703d'),
    border(49.67, 1.55, 0.86, '#607a3b'),
    border(52.47, 1.17, 1.11, '#6f8049'),
  ],
  cars: [
    parked(row(11.25, 10.16), row(11.23, 3.45), 5, 0.94),
    parked(row(14.28, 10.13), row(14.01, 3.1), 2, 0.99),
    parked(row(23.71, 10.11), row(23.94, 15.72), 7, 0.98),
    parked(row(43.36, 10.06), row(43.71, 4.5), 1, 0.99),
    parked(row(58.82, 10.25), row(58.76, 4.5), 3, 0.93),
  ],
}
const yard = guards(gardens)
type Solid = NonNullable<PlacePlan['solids']>[number]
export default {
  bounds: [-809, 1133, -765, 1222],
  homes: ['w175266561', 'w175266562', 'w263621285', 'w263621286'],
  ways: ['w3997794'],
  unraised: ['w3997794'],
  // 2022 first returns and the approach in Geograph 2978149.
  // Locate stems under the crowns, outside the widened asphalt.
  trees: [
    [-769.46, 1216.4, 11.84, 8.91],
    [-754.83, 1216.44, 12.31, 8.42],
    [-773.3, 1209.12, 6.29, 6.83],
  ],
  walls: yard.walls,
  solids: [
    ...yard.solids,
    ...bushes(gardens),
    ...homes.map(
      ({ bay: x, number }): Solid => [
        'bay-' + number,
        [
          row(x - facing.half, 0),
          row(x + facing.half, 0),
          row(x + facing.front, facing.out),
          row(x - facing.front, facing.out),
        ],
        3.42,
      ]
    ),
    ...seats.map((u, i): Solid => ['bench-' + i, plot(row(u, 1.49), yaw, 1.37, 0.49), 0.87]),
    ['lamp', post(lamp, 0.2), 4.74],
    ['yew', plot(row(35.02, 1.81), yaw, 1.02, 1.04), 2.22],
  ],
} satisfies PlacePlan
