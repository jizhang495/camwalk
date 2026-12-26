import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import { solidShrub } from '../../solidSpans'
import { guards, type Quad, type Yard } from '../../yardPlan'

// Grounds of the single buildings on the south-east side of Gisborne Road: the end of the
// road with the forecourt of Hawkes House, the corner garden of 66 Perne Avenue and the
// drive to 35. ../gisborneCorners.ts draws them and names the photographs.
type Frame = (along: number, out: number) => Vec2
/** Metres along a line and to the right of it. */
const frame =
  ([x, z]: Vec2, [p, q]: Vec2): Frame =>
  (along, out) => {
    const d = Math.hypot(p - x, q - z)
    const [u, v] = [(p - x) / d, (q - z) / d]
    return [x + u * along - v * out, z + v * along + u * out]
  }
/** Hawkes House: southwards along its west front, then out towards the road. */
export const hawkes = frame([2159.5, 1504], [2156.5, 1512.6])
/** Gisborne Road from the corner of Perne Avenue, and Perne Avenue eastwards from there. */
const road = frame([2174, 1467.3], [2241.4, 1391.3])
const avenue = frame([2174, 1467.3], [2375.1, 1541.7])
/** The garden wall turns here, on the back of both footways. */
const back = 6
export const side = (along: number, out = back) => road(along, out)
const front = (along: number, out = 5.75) => avenue(along, -out)

const clay = '#8b6554'
const wall = (line: Vec2[]): NonNullable<Yard['edges']>[number] => ({
  kind: 'wall',
  line,
  height: 0.5,
  tint: 'gault:#b3a485',
  coping: 'matte:' + clay,
})
const boards = (line: Vec2[], height = 1.7, tint = '#8b867b') => ({
  kind: 'palings' as const,
  line,
  height,
  tint,
})
const privet = '#55713f'

/** Tarmac at the end of the road, in the frame of Hawkes House. */
export const head: Vec2[] = [
  [-1.2, 12.6],
  [-2.6, 10.2],
  [-2.2, 7],
  [0, 5.2],
  [2.7, 4.7],
  [5.2, 3.9],
  [6.8, 3.6],
  [9.2, 4.55],
  [10.4, 6.2],
  [10.6, 9],
  [10.5, 14.2],
  [7.4, 15.7],
  [3, 15.8],
]
/** Kerb between the tarmac and the gravel. */
export const kerb = head.slice(2, 9)
export const gravel: Vec2[] = [
  [3.6, 4.45],
  [5.2, 3.9],
  [6.8, 3.6],
  [9.2, 4.55],
  [10.4, 6.2],
  [10.6, 5],
  [10.6, 0],
  [6.2, 0],
  [6.2, -3.6],
  [4.4, -3.6],
  [4.4, 0],
  [3.1, 1.6],
]
export const lawn: Vec2[] = [
  [-1.6, 6.2],
  [0, 5.2],
  [2.7, 4.7],
  [3.6, 4.45],
  [3.1, 1.6],
  [4.3, 0],
  [-0.3, 0],
  [-1.6, 0.4],
]
/** Clear way from the drive to the door of 35. */
const drive = [60.5, 69.5]

export const yard: Yard = {
  paving: [
    // Garden of 66 behind its wall, the path to the door and the strip along the fence.
    {
      ring: [side(24.8), side(25.2, 9.5), [2199.4, 1457], [2199.9, 1470.4], front(25.6), front(11.5), side(11)],
      finish: 'grass:#a9bb7c',
      y: 0.004,
    },
    {
      ring: [front(19.05, 5.3), front(20.55, 5.3), [2196.5, 1465], [2195.1, 1464.6]],
      finish: 'pavers:#b3aa9b',
      y: 0.012,
    },
    // From the end of the road to the wide door of the low building.
    {
      ring: [
        [2141.6, 1509.15],
        [2137.2, 1507.7],
        [2140.9, 1503.6],
        [2144.2, 1505.2],
      ],
      finish: 'asphalt:#b5b0a7',
      y: 0.004,
    },
    // Drive and front garden of 35.
    {
      ring: [side(drive[0], 5.3), side(drive[1], 5.3), [2227.7, 1421.8], [2224.2, 1430.6]],
      finish: 'aggregate:#b9a98c',
      y: 0.01,
    },
    {
      ring: [side(55.6, 4.6), side(drive[0], 4.6), [2224.2, 1430.6], [2223, 1433.4]],
      finish: 'grass:#a9bb7c',
      y: 0.006,
    },
    {
      ring: [side(drive[1], 4.6), side(73.2, 4.6), [2228.5, 1420], [2227.7, 1421.8]],
      finish: 'grass:#a9bb7c',
      y: 0.006,
    },
  ],
  edges: [
    // Low gault wall round the corner with a gap for the path of 66.
    wall([front(25.4), front(20.7)]),
    wall([front(18.9), front(11.5), side(11), side(24.6)]),
    // Grey boards along the back garden.
    boards([side(24.8), side(55.2)]),
    boards([side(24.9), [2194.4, 1454.3]]),
    { kind: 'hedge', line: [side(55.8), side(drive[0] - 0.4)], height: 1.5, tint: privet, depth: 0.8 },
    { kind: 'hedge', line: [side(drive[1] + 0.4), side(71.6)], height: 1.5, tint: privet, depth: 0.8 },
    boards([side(55.5), [2222.6, 1433.9]], 1.7, '#85765f'),
    // Tall hedge on the right of the forecourt and the ivy-grown fence on the left.
    { kind: 'hedge', line: [hawkes(10.75, 0.3), hawkes(11, 5.6)], height: 2.5, tint: '#5a7a40', depth: 1 },
    boards([hawkes(-1.5, 5.6), hawkes(-1.35, 0.6)], 1, '#a5824f'),
    boards([hawkes(-1.3, 0.4), hawkes(-1.1, -21)], 1.7, '#85765f'),
    // Hedges round the courtyard garden, from the survey.
    { kind: 'hedge', line: [hawkes(10.5, -8.6), hawkes(11, -18.6)], height: 1.8, tint: privet, depth: 0.9 },
    { kind: 'hedge', line: [hawkes(5, -21.4), hawkes(11, -19.6)], height: 2.3, tint: privet, depth: 1.5 },
  ],
  sheds: [
    {
      // Low store beside the bungalow, from the survey. A fence of the next garden closes its
      // end to the road, so the door is on the other side.
      at: [2229.8, 1417.65],
      yaw: 1.19,
      size: [2.3, 4.7, 2.25, 2.4],
      walls: 'matte:#a39a88',
      roof: 'matte:#6b6a66',
    },
  ],
}

/** Telephone cabinets in front of the wall: place, width and colour. */
export const cabinets: [at: Vec2, wide: number, tint: string][] = [
  [side(15.6, 5.64), 0.72, '#8e999c'],
  [side(16.5, 5.64), 0.6, '#3e5a48'],
]
/** Clipped laurel before the brick panel of 66: its line, depth and height. */
export const laurel = { line: [side(10.8, 9.4), side(16.6, 8.4)] as Vec2[], depth: 2, height: 1.75 }
/** Looser shrubs further north. */
export const shrubs: [at: Vec2, size: number, tint: string][] = [
  [side(18, 7.3), 1.7, '#7c8450'],
  [side(20, 7.2), 1.8, '#6c7d48'],
  [side(22.2, 7.1), 1.5, '#5f7a45'],
  [[2198, 1467.6], 1, '#6d8450'],
  [[2192, 1467.2], 0.9, '#64804a'],
]
/** Square to Gisborne Road, looking at it. */
export const facing = Math.atan2(-0.748, -0.6635)
const { walls, solids } = guards(yard)

export default {
  bounds: [2135, 1413, 2233, 1523],
  trees: [
    // Apple tree on the lawn of Hawkes House.
    [...hawkes(0.9, 3.2), 3.6, 3.6, 'Malus'],
    // From the survey: behind the east gable, and at the west end of the low building.
    [...hawkes(1.4, -23.4), 5.6, 3.8],
    [2129.6, 1508.4, 5.8, 3.6],
  ],
  walls: [...walls, ['laurel', laurel.line, laurel.depth, laurel.height]],
  solids: [
    ...solids,
    ...shrubs.flatMap(([at, size], i) =>
      solidShrub('shrub-' + i, at, 1.2 * size, 0.95 * size).map(
        ({ id, points, height }): NonNullable<PlacePlan['solids']>[number] => [id, points as Quad, height]
      )
    ),
    ...cabinets.map(([[x, z]], i): NonNullable<PlacePlan['solids']>[number] => [
      'cabinet-' + i,
      [
        [x - 0.3, z - 0.3],
        [x + 0.3, z - 0.3],
        [x + 0.3, z + 0.3],
        [x - 0.3, z + 0.3],
      ],
      1.24,
    ]),
  ],
} satisfies PlacePlan
