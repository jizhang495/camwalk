import type { Vec2 } from '../../geo'
import { beside, fairAt } from './dollsClosePlan'
import type { Yard } from './yardPlan'

// Paving, plants and bins of Willow Walk and its service lane.
// The bed of tall leaves at the west end stands in the photographs of 26 December 2025
// (https://www.geograph.org.uk/photo/8226630) and of 2026
// (https://capturingcambridge.org/the-kite/willow-walk/willow-walk/). The bins in the lane are
// those of January 2021 on the same page. Their exact places are estimates.
const strip = (from: number, to: number, l: number, r: number): Vec2[] => [beside(from, l), beside(to, l), beside(to, r), beside(from, r)]
const lane = 'asphalt:#8f8d88'
const paving: NonNullable<Yard['paving']> = [
  ...[
    [680.4, 700],
    [700, 724],
    [724, 748],
    [748, 772],
    [772, 791.3],
  ].map(([a, b]) => ({ ring: strip(a, b, -1.7, 1.7), finish: lane })),
  // Through the arch to the pavement of Fair Street.
  { ring: [fairAt(16.42, -6.6), fairAt(16.42, -0.2), fairAt(19.42, -0.2), fairAt(19.42, -6.6)], finish: lane },
  { ring: [fairAt(16.3, -0.25), fairAt(16.3, 0.35), fairAt(19.55, 0.35), fairAt(19.55, -0.25)], finish: 'setts:#a39c8f' },
]
const bins: NonNullable<Yard['bins']> = (
  [
    [772.4, '#2f4a6e'],
    [773.2, '#26282a'],
    [776.6, '#26282a'],
    [777.4, '#2f4a6e'],
    [785.2, '#26282a'],
    [786, '#26282a'],
    [786.8, '#2f4a6e'],
  ] as const
).map(([x, tint]) => [...beside(x, -1.28), -0.06, tint])
export const yard: Yard = { paving, bins }
