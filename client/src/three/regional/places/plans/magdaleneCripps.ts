import type { Vec2 } from '../../../../geo'
import { yawOf } from '../../../roadPlan'
import { bedCorner, clockGable, court, gallerySide, tiers } from '../../magdaleneCrippsPlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, parallel, plot, type Quad, type Yard } from '../../yardPlan'

// The grounds of Cripps Court, Magdalene College, and the front gardens beside it.
//
// Seen: the terrace, tiers, pond, beds and front wall in the architects' photographs of 2005,
// https://find-an-architect.architecture.com/freeland-rees-roberts-architects/cambridge/cripps-court-magdalene-college-cambridge ,
// and on the college's page of June 2025, https://www.magd.cam.ac.uk/visitors-and-conferencing/conferences ;
// the wall and the gate on Magrath Avenue on 14 April 2008,
// https://www.geograph.org.uk/photo/783724 ; the rails, hedge and arched gate of Wentworth
// House on 18 February 2022, https://www.geograph.org.uk/photo/7103488 . The appraisal of
// Chesterton Road, 2016, lists dwarf walls with railings before Nos. 2 and 5.
// Mapped: walls, hedges, gates, lawns, the pond and every flight of steps.
// Measured: levels of the terrace and most walls in the Environment Agency 1 m survey of
// 11 December 2019.
// Estimates: the walls south of the road, the hedges before Nos. 5 to 11, and the planting.
// All gates stand open so that people can walk through.
export const gaultWall = 'gault:#bda883',
  oldWall = 'gault:#a3936f',
  coping = '#cdbf9f',
  pinkFlags = 'flags:#b9ab97',
  soil = 'aggregate:#5f5040',
  lawn = 'grass:#6d8a43'

const wall = (line: Vec2[], height: number, tint: string, depth = 0.33) =>
  ({ kind: 'wall', line, height, tint, depth, coping }) as const
const hedge = (line: Vec2[], height: number, depth = 0.8, tint = '#47603a') =>
  ({ kind: 'hedge', line, height, depth, tint }) as const

/** Dwarf wall with iron rails along Chesterton Road, between the piers of its gates. */
const street: Vec2[] = [
  [-57, -877.8],
  [-47.2, -886.2],
  [-36.4, -893.2],
  [-20.4, -902.6],
]
const bends = street.slice(1).reduce((sum, p, i) => [...sum, sum[i] + Math.hypot(p[0] - street[i][0], p[1] - street[i][1])], [0]) // prettier-ignore
const gates = [
  { at: bends[2], half: 1.65 },
  { at: bends[2] - 12.5, half: 0.8 },
  { at: bends[2] + 13.9, half: 1.1 },
].sort((a, b) => a.at - b.at)
const pier = 0.98
const reach = gates.map(({ at, half }): Vec2 => [at - half - pier, at + half + pier])
export const railings: Vec2[][] = [0, ...reach.map((r) => r[1])].map((from, i) =>
  parallel(street, from, reach[i]?.[0] ?? bends[3], 0)
)
const on = (s: number, r = 0) => parallel(street, s, s + 0.01, r)[0]
const turn = (s: number) => yawOf(on(s - 0.05), on(s + 0.05))
/** Brick piers with stone balls. */
export const piers = gates.flatMap(
  ({ at, half }) =>
  [-1, 1].map((t) => ({ at: on(at + t * (half + pier / 2)), yaw: turn(at + t * (half + pier / 2)), w: pier, high: 2.55, ball: true })) // prettier-ignore
)
/** Iron leaves, open towards the college. */
export const leaves = gates.flatMap(({ at, half }) =>
  [-1, 1].map((t) => {
    const s = at + t * (half - 0.03)
    return { from: on(s, 0.1), to: on(s, 0.1 - half), high: 2.05, shield: half > 1.5 }
  })
)

// Magrath Avenue: a tall wall, square piers with pointed caps and boarded leaves.
const lane: Vec2[] = [
  [-108.9, -917.1],
  [-72.2, -955.9],
  [-65.9, -962.9],
]
const laneAt = Math.hypot(36.7, 38.8)
const back = (s: number, r = 0) => parallel(lane, s, s + 0.01, r)[0]
export const backPiers = [-1, 1].map((t) => ({ at: back(laneAt + t * 2.05), yaw: yawOf(lane[0], lane[1]), w: 0.62, high: 2.55, ball: false })) // prettier-ignore
export const backLeaves = [-1, 1].map((t) => ({ from: back(laneAt + t * 1.68, 0.15), to: back(laneAt + t * 1.68, 1.8), high: 2.05 })) // prettier-ignore

/** Rails before Wentworth House, with an arch of iron over the gate. */
export const houseRails: Vec2[][] = [
  [
    [-11.4, -885.7],
    [-11.5, -886],
    [-17.0, -884.1],
  ],
  [
    [-18.2, -883.7],
    [-28.5, -879.6],
  ],
]
export const arch = { from: [-18.2, -883.7] as Vec2, to: [-17, -884.1] as Vec2, high: 2.3 }
/** Its garden leaf, pushed open against the hedge. */
export const gardenLeaves = [{ from: [-18.16, -883.62], to: [-17.8, -882.55], high: 1.4 }] as { from: Vec2; to: Vec2; high: number }[] // prettier-ignore
/** College gate beside the house, over the drive. */
export const drivePiers = [[-11.1, -885.5], [-6.3, -883.6]].map(([x, z]) => ({ at: [x, z] as Vec2, yaw: yawOf([-11.1, -885.5], [-6.3, -883.6]), w: 0.55, high: 2.2, ball: false })) // prettier-ignore
export const driveLeaves = [
  { from: [-10.75, -885.2], to: [-10.05, -883.0], high: 1.95 },
  { from: [-6.75, -883.6], to: [-6.0, -881.4], high: 1.95 },
] as { from: Vec2; to: Vec2; high: number }[]

const pond: Vec2 = [23.05, 4.6]
export const pondBox = { at: court(...pond), yaw: yawOf(court(0, 0), court(1, 0)), w: 3.2, d: 1.9 }
export const beds = [
  { u: [10.4, 13], v: [0.55, 2.5] },
  { u: [10.4, 13], v: [3.1, 5.2] },
] as { u: Vec2; v: Vec2 }[]
export const benches = [
  { at: gallerySide(8.6, 0.75), yaw: yawOf(gallerySide(0, 0), gallerySide(1, 0)) },
  { at: court(27.1, 1.0), yaw: yawOf(court(0, 0), court(1, 0)) },
]

export const yard: Yard = {
  paving: [
    // Slabs from the raised pavement to the walls and hedges of the front gardens.
    { ring: [...parallel(street, 0.2, bends[3], 0), ...parallel(street, 0.2, bends[3], 2.5).reverse()], finish: 'flags:#a8a59c', y: -0.055 }, // prettier-ignore
    { ring: [[-20.3, -902.6], [-11.4, -904.7], [-0.8, -907.2], [3.7, -908.3], [4.2, -906.2], [-0.2, -905.1], [-10.8, -902.6], [-19.6, -900.4]], finish: 'flags:#a8a59c', y: -0.055 }, // prettier-ignore
    // Service yard behind the ranges.
    {
      ring: [[-100.9, -909.6], [-108.6, -917.1], [-72.2, -955.5], [-65.9, -962.4], [-50, -945.9], [-54.5, -946.5], [-65.9, -937.3], [-70.5, -941.6]], // prettier-ignore
      finish: 'asphalt:#9b9489',
      y: -0.05,
    },
    // From the garden gate of Wentworth House to its door.
    { ring: [[-18.05, -884.05], [-17.05, -884.4], [-15.75, -880.15], [-16.75, -879.8]], finish: pinkFlags, y: -0.03 }, // prettier-ignore
    // Lawns between the auditorium and Edward's Court, with a paved edge.
    { ring: [[-28.9, -921.8], [-15.9, -931.8], [-20.4, -937.2], [-34.6, -926.7]], finish: pinkFlags, y: -0.05 }, // prettier-ignore
    { ring: [[-28.6, -923.4], [-17.6, -931.8], [-20.6, -935.4], [-32.4, -926.6]], finish: lawn, y: -0.035 }, // prettier-ignore
  ],
  edges: [
    // Beside the drive, up to the end of the rails.
    wall([[-68.7, -886.5], [-61.8, -881.3], [-57, -877.8]], 1.25, gaultWall, 0.3), // prettier-ignore
    ...railings.map((line, i) => {
      const long = line.slice(1).reduce((sum, p, j) => sum + Math.hypot(p[0] - line[j][0], p[1] - line[j][1]), 0) // prettier-ignore
      return hedge(parallel(line, 0.3, long - (i < 3 ? 0.5 : 0.2), -0.47), 1.6, 0.46)
    }),
    // Tall wall round the service yard, broken by the gate.
    wall([[-100.7, -909.3], [-109.7, -916.3], [-108.9, -917.1]], 1.9, oldWall), // prettier-ignore
    wall([[-108.9, -917.1], back(laneAt - 2.36)], 2.4, oldWall),
    wall([back(laneAt + 2.36), [-65.9, -962.9]], 2.1, oldWall), // prettier-ignore
    wall([[-65.9, -962.9], [-49.5, -945.7]], 1.8, oldWall), // prettier-ignore
    wall([[-39.1, -940.4], [-43.2, -944.2]], 2.1, gaultWall), // prettier-ignore
    wall([[0.2, -930], [-11.7, -943.6]], 1.8, oldWall), // prettier-ignore
    { kind: 'board', line: [[-64.1, -938.9], [-65.5, -940.2], [-59.3, -946.7]], height: 1.8, tint: '#8c8069' }, // prettier-ignore
    { kind: 'palings', line: [[-63.9, -893.9], [-63.25, -894.35]], height: 1.7, tint: '#8c8069' }, // prettier-ignore
    // Between the climbing path and the lower lawn.
    wall([court(14.55, 6.15), court(14.55, 12)], 1.15, gaultWall, 0.3),
    wall([court(14.7, 12.1), court(14.7, 23.4)], 0.62, gaultWall, 0.3),
    // Wentworth House and the garden behind it.
    hedge(parallel(houseRails[0], 0.6, 6, -0.75), 1.25, 0.6, '#54703f'),
    hedge(parallel(houseRails[1], 0.3, 11.6, -0.75), 1.25, 0.6, '#54703f'),
    wall([[-29.3, -879.3], [-19.1, -868.6], [-7.1, -859.4], [-4.9, -867.6], [11.2, -852.9]], 1.5, oldWall), // prettier-ignore
    wall([[-6.1, -883.3], [-5, -880.8], [-1.5, -877.5], [1.5, -877.3], [3.7, -878.2], [12.6, -881.6]], 1.2, oldWall), // prettier-ignore
    // In the angle where the end of Edward's Court stands back from the street.
    hedge(
      [
        [-16.3, -949.2],
        [-22.4, -955],
      ],
      1.3,
      0.8,
      '#54703f'
    ),
    // Before Nos. 5 to 11.
    wall([[-20.3, -902.7], [-19.95, -902.8]], 0.8, gaultWall, 0.28), // prettier-ignore
    wall([[-18.85, -903.05], [-16.4, -903.6], [-13.2, -904.35]], 0.8, gaultWall, 0.28), // prettier-ignore
    wall([[-12, -904.65], [-11.4, -904.8]], 0.8, gaultWall, 0.28), // prettier-ignore
    hedge([[-18.3, -908], [-16.5, -904.1]], 1.1, 0.5, '#54703f'), // prettier-ignore
    hedge([[-13.3, -909.7], [-11.5, -905.3]], 1.1, 0.5, '#54703f'), // prettier-ignore
    hedge([[-9.5, -905.5], [-1.5, -907.4]], 0.95, 0.6, '#54703f'), // prettier-ignore
    hedge([[0.1, -907.75], [3.7, -908.5]], 0.95, 0.6, '#54703f'), // prettier-ignore
  ],
  shrubs: [
    // Garden before the villas.
    [-50.8, -884.4, 0.9, '#6b8248'],
    [-43.4, -890.2, 0.8, '#7f8f58'],
    [-41.2, -891.8, 0.9, '#5d7f45'],
    [-33.4, -899.7, 1, '#5d7f45'],
    [-30.5, -898.2, 0.8, '#7f8f58'],
  ],
}
/** Plants on the terrace, in the corner bed and beside the tiers: size, then colour. */
export const plants: { at: Vec2; size: number; tint: string }[] = [
  ...[[15.4, 1.5], [17.2, 1.7], [18.3, 1.25], [16.3, 1.2]].map(([v, size], i) => ({ at: gallerySide(13.6 + (i % 2) * 1.1, v), size, tint: ['#465c38', '#5d7f45', '#6f8a45', '#4f6b41'][i] })), // prettier-ignore
  ...beds.flatMap(({ u, v }, j) =>
    Array.from({ length: 10 }, (_, i) => ({
      at: gallerySide(u[0] + 0.25 + (i % 5) * 0.52, v[0] + 0.4 + (i > 4 ? 0.95 : 0) + ((i * 7) % 3) * 0.12),
      size: 0.26 + ((i * 5 + j) % 4) * 0.06,
      tint: ['#7a8a5a', '#5f7844', '#8c9168', '#6b7f52'][(i + j) % 4],
    }))
  ),
  { at: gallerySide(12.6, 0.95), size: 1.7, tint: '#3f5a38' },
]
const { walls, solids } = guards(yard)
const leafLine = (name: string, list: { from: Vec2; to: Vec2; high: number }[]) =>
  list.map(({ from, to, high }, i): [string, Vec2[], number, number] => [name + '-' + i, [from, to], 0.1, high])
const pierBox = (name: string, list: typeof piers) =>
  list.map(({ at, yaw, w, high }, i): [string, Quad, number] => [name + '-' + i, plot(at, yaw, w, w), high])
const g = (u: Vec2, v: Vec2): Quad => [gallerySide(u[0], v[1]), gallerySide(u[1], v[1]), gallerySide(u[1], v[0]), gallerySide(u[0], v[0])] // prettier-ignore
export default {
  bounds: [-111, -964, 14, -852],
  ways: ['w137878678', 'w137878679', 'w137878680', 'w137878681', 'w137878682', 'w137878684', 'w137878685', 'w137878686', 'w137878687', 'w137878689', 'w137878690', 'w137878691', 'w137878693', 'w137878694', 'w137878695'], // prettier-ignore
  // Trees of the Fellows' Garden beside the lane, by the crowns of the same survey. Their kinds are not known.
  trees: [
    [-84, -825.5, 14.1, 9],
    [-90.5, -823.5, 12.5, 7.5],
    [-62.6, -836.6, 14.1, 9],
    [-62.4, -846.2, 11.5, 7],
    [-69.4, -844.4, 11.5, 7],
    [-9, -839.5, 15.7, 9.5],
    [-3.5, -861.2, 14.2, 8],
    [4.6, -855.2, 14, 8],
  ],
  walls: [
    ...walls,
    ...railings.map((line, i): [string, Vec2[], number, number] => ['street-' + i, line, 0.33, 2.1]),
    ...houseRails.map((line, i): [string, Vec2[], number, number] => ['house-' + i, line, 0.3, 1.5]),
    ...leafLine('leaf', leaves),
    ...leafLine('back-leaf', backLeaves),
    ...leafLine('drive-leaf', driveLeaves),
    ...leafLine('garden-leaf', gardenLeaves),
  ],
  solids: [
    ...solids,
    ...pierBox('pier', piers),
    ...pierBox('back-pier', backPiers),
    ...pierBox('drive-pier', drivePiers),
    // The corner bed and the parapets stand from the lower ground up past the terrace.
    ['corner-bed', g(bedCorner.u, bedCorner.v), 1.9, 'ground'],
    ['tier-end', g([tiers.end, tiers.end + 0.28], [tiers.near, 6]), 2, 'ground'],
    ['strip-wall', g([tiers.end + 0.28, 30.3], [tiers.near, tiers.near + 0.28]), 3, 'ground'],
    // Brick corners of the gable with the clock, on both sides of its entrance.
    ...[-1, 1].map((t): [string, Quad, number, 'deck'] => [
      'clock-' + t,
      plot(
        court(clockGable.at + t * 1.87, clockGable.out / 2),
        yawOf(court(0, 0), court(1, 0)),
        1.12,
        clockGable.out + 0.1
      ),
      3,
      'deck',
    ]),
    ['evergreen', plot(gallerySide(12.6, 0.95), 0, 1, 1), 1.6, 'deck'],
    ['pond', plot(pondBox.at, pondBox.yaw, pondBox.w, pondBox.d), 0.55, 'deck'],
    ...benches.map(({ at, yaw }, i): [string, Quad, number, 'deck'] => ['bench-' + i, plot(at, yaw, 1.6, 0.6), 0.9, 'deck']), // prettier-ignore
  ],
} satisfies PlacePlan
