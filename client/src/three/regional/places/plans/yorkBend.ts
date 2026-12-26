import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { guards, offset, parked, type Yard } from '../../yardPlan'

// York Street at the bend: the paved standing beside the first pair of houses, with its fence and bins.
// Photograph and estimates are in ../yorkBend.ts.

/** South-west corner of the pair, metres north-west of its end wall, and metres back from its front. */
const at = (out: number, back: number): Vec2 => [
  1554 - 0.7466 * out + 0.6588 * back,
  -337.9 - 0.6652 * out - 0.7529 * back,
]
/** York Street from St Matthew's Gardens to New Street. */
export const axis: Vec2[] = [
  [1597.1, -291.7],
  [1594.1, -297],
  [1589.6, -303.1],
  [1579.6, -311.5],
  [1558.1, -326.3],
  [1548.1, -335.7],
  [1539.1, -349.3],
]
/** Cars at the kerb before the houses. How many stand there and their colours are made up.
 * The gates of the last pair are left free. */
const kerbside = (
  [
    [44.6, 4],
    [54, 0],
    [59.6, 5],
  ] as Vec2[]
).map(([s, paint]) => parked(offset(axis, s, 1.9), offset(axis, s + 1, 1.9), paint, 1 - (paint % 3) * 0.058))

export const yard: Yard = {
  paving: [
    {
      ring: [
        at(0.05, 0.1),
        at(0.05, 8.4),
        [1556.7, -347.7],
        [1550.2, -344.4],
        [1549.6, -341.3],
        [1551.8, -338.6],
      ],
      finish: 'asphalt:#a39f98',
      y: 0.01,
    },
  ],
  edges: [{ kind: 'board', line: [at(0.1, 8.45), [1557, -347.9]], height: 1.8, tint: '#6f6351' }],
  cars: [...kerbside, parked(at(1.75, 3.3), at(1.75, 0), 0, 0.98), parked(at(4.35, 3.7), at(4.35, 0), 5, 0.94)],
  bins: [
    [...at(0.55, 6.6), Math.atan2(-0.7466, -0.6652), '#24272b'],
    [...at(0.55, 7.35), Math.atan2(-0.7466, -0.6652), '#2f6b3c'],
  ],
}
/** Ivy on the front, metres from its left end. */
export const ivy = { at: at(-0.75, -0.02), yaw: Math.atan2(-0.6652, 0.7466) }
export default {
  bounds: [1536, -349, 1592, -296],
  ...guards(yard),
} satisfies PlacePlan
