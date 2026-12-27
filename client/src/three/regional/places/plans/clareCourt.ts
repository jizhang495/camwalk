import type { Vec2 } from '../../../../geo'
import { yawOf } from '../../../roadPlan'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'
import { guards, plot, type Quad, type Yard } from '../../yardPlan'

// The grounds of Castle Court, Clare College, between Castle Mound and Chesterton Lane.
//
// Seen: in 2025 in the college magazine,
// https://stories.clare.cam.ac.uk/ClareNews2025-hidden-gem-clare/ : the drive round an oval
// bed with two trees, big round stones along the lawn, lamps with globes, an old tree on
// the lawn, the brick wall beside Castlebrae, a bench before Braeside, and the paved court
// of Castle House with its chessmen. The wall on Chesterton Lane, tall in the west and low
// in the east, on 31 March 2000,
// http://www.cambridge2000.com/cambridge2000/html/0003/P3310389.html . The bed and the red
// brick edging before Castle House on 22 April 2005,
// http://www.cambridge2000.com/cambridge2000/html/2005/P4224933e.html .
// Mapped: the lines of the walls, fences and the hedge behind St Giles.
// Measured: most trees and the height of that hedge in the Environment Agency 1 m survey of
// 11 December 2019.
// Estimates: the heights of the other walls, the shrubs, the old tree, the places of the
// lamps and stones, and how the chessmen stand.
const greyBrick = 'gault:#9d947e',
  oldBrick = 'gault:#a08d6b',
  redBrick = 'brick:#94614c',
  stoneCap = '#aaa294'

const saints = frameAt([-93.5, -852.9], yawOf([-93.5, -852.9], [-85, -860.2]))
const house = frameAt([-204.3, -829.4], yawOf([-204.3, -829.4], [-194.9, -819.5]))
const wall = (line: Vec2[], height: number, tint: string, depth = 0.33) =>
  ({ kind: 'wall', line, height, tint, depth, coping: stoneCap }) as const

const bed: Vec2[] = [house(-18.9, 4.1), house(-7.6, 4.1), house(-7.6, 5.7), house(-18.9, 5.5)]
export const yard: Yard = {
  paving: [
    // The drive and the space before Castlebrae. The mapped lawns lie on top of it.
    {
      ring: [
        [-103.9, -844.8],
        [-105.4, -846],
        [-121.5, -859.1],
        [-130.2, -858.7],
        [-135.8, -861],
        [-166.6, -831.2],
        [-165.2, -839],
        [-153.1, -849.5],
        [-158.3, -855],
        [-157, -858.6],
        [-150, -864.9],
        [-146.6, -862.7],
        [-145, -864.5],
        [-146.8, -868.8],
        [-145, -871.9],
        [-141.3, -877.2],
        [-139.8, -881],
        [-139.7, -883.6],
        [-131, -878.4],
        [-123.4, -878.4],
        [-120.7, -882.3],
        [-118.6, -879.7],
        [-119.6, -872],
        [-121.8, -865],
        [-121.5, -861.1],
        [-101.8, -845.4],
      ],
      finish: 'asphalt:#a39a8c',
      y: -0.055,
    },
    // Pavers in the court of Castle House.
    {
      ring: [
        [-213, -855.4],
        [-206.5, -863.2],
        [-197.5, -857.2],
        [-189.5, -856.1],
        [-181.2, -855.2],
        [-179.2, -847.4],
        [-187.6, -840],
        [-192.4, -836],
        [-203, -843.6],
      ],
      finish: 'pavement:#b3a287',
      y: -0.055,
    },
    { ring: bed, finish: 'aggregate:#6c5b48', y: -0.02 },
    // Bark along the front of Braeside, up to the path.
    {
      ring: [
        [-155.5, -894.6],
        [-151.8, -897.6],
        [-148.6, -900.3],
        [-147.6, -898.2],
        [-148.4, -894.6],
        [-152.4, -892],
      ],
      finish: 'aggregate:#6c5b48',
      y: -0.045,
    },
  ],
  edges: [
    // Chesterton Lane, with openings for the drive and for the steps of both houses.
    wall([[-100.2, -845.75], [-97.2, -847.8], [-94.3, -849.9]], 1.75, greyBrick), // prettier-ignore
    wall([[-91.75, -851.7], [-82.7, -857.9]], 1.1, greyBrick), // prettier-ignore
    wall([[-80.7, -859.25], [-78.2, -860.9], [-66, -871]], 1.1, greyBrick), // prettier-ignore
    wall([[-117.6, -832], [-131.3, -813.3], [-132.9, -810.4]], 1.8, greyBrick), // prettier-ignore
    // Behind Castle House, and along the foot of the mound.
    wall([[-227.5, -850.9], [-223, -854.9], [-220.8, -853.1], [-208, -867.6], [-206.5, -866.5]], 2.3, oldBrick), // prettier-ignore
    wall([[-189.2, -859.1], [-174.8, -865.1], [-167.9, -871.2], [-163.1, -882.7], [-164.3, -938.1], [-160.4, -946.1]], 2.3, oldBrick), // prettier-ignore
    // Red brick between Castlebrae and Braeside.
    wall([[-152.3, -888.1], [-155.3, -893.9]], 1.15, redBrick), // prettier-ignore
    // Area wall of the south wing of Castle End.
    wall([[-114.1, -894.6], [-116.4, -894.5], [-116.2, -880.5], [-113.9, -880.4]], 0.95, 'gault:#bfa070', 0.24), // prettier-ignore
    { kind: 'board', line: [[-138.7, -819.7], [-131.6, -813.6]], height: 1.6, tint: '#7d6f5b' }, // prettier-ignore
    { kind: 'board', line: [[-147.3, -820.2], [-150.2, -817.1]], height: 1.6, tint: '#7d6f5b' }, // prettier-ignore
    { kind: 'hedge', line: [[-155.4, -814.1], [-167.6, -829.6]], height: 2.2, tint: '#4c6338', depth: 0.8 }, // prettier-ignore
    { kind: 'hedge', line: [[-169.6, -831.2], [-184.4, -819.4], [-198, -811]], height: 3.1, tint: '#4c6338', depth: 0.9 }, // prettier-ignore
    // Evergreens between the lane and the bays of 9 and 11.
    { kind: 'leaves', line: [saints(1.1, 1.36), saints(10.6, 2)], height: 1.7, tint: '#41543a', depth: 0.75 },
    // Raised bed before Castle House.
    ...bed.map((p, i) => wall([p, bed[(i + 1) % 4]], 0.45, redBrick, 0.24)),
  ],
  shrubs: [
    [...saints(-3.4, -0.4), 1.9, '#31452f'],
    [...saints(-5.2, -0.9), 2.5, '#354a32'],
    [...saints(-7.2, -1.1), 2.1, '#3d5236'],
    ...[-18, -16.4, -14.9, -12.8, -11, -9.4, -8.3].map((x, i): [number, number, number, string] => [
      ...house(x, 4.8),
      0.9 + 0.25 * (i % 3),
      ['#5c7a40', '#7a8f4c', '#4f6b41'][i % 3],
    ]),
    // Along the front of Braeside and round Castlebrae.
    [-154.2, -893.6, 0.8, '#74904a'],
    [-152, -894.6, 0.9, '#5d7f45'],
    [-150.3, -896, 0.7, '#8a9a55'],
    [-149.6, -898.6, 0.8, '#5d7f45'],
    [-142.9, -874.9, 1.1, '#49603c'],
    [-142.4, -877, 1.5, '#4f6b41'],
    [-140.4, -878.9, 1.3, '#49603c'],
    [-145.2, -885.1, 0.8, '#8a9a55'],
    [-148.2, -886.8, 0.9, '#74904a'],
    // At the wall of the court, with two clumps of tall leaves.
    [-200.5, -859.4, 1.6, '#7f8f58'],
    [-204, -862.2, 2, '#6c8450'],
    [-207, -864.6, 1.7, '#4f6b41'],
    [-209.9, -862.2, 1.9, '#5d7f45'],
    [-216, -857.9, 1.5, '#4f6b41'],
    [-186.6, -859.1, 1.3, '#5d7f45'],
    [-183.4, -860.3, 1.6, '#4f6b41'],
  ],
}

/** Sides of the chess board, and the squares of each. */
export const chess = {
  at: [-197.6, -847.3] as Vec2,
  yaw: yawOf([-204.3, -829.4], [-194.9, -819.5]),
  square: 0.62,
}
const board = frameAt(chess.at, chess.yaw)
export const boardPoint = (file: number, rank: number) =>
  board((file - 3.5) * chess.square, (rank - 3.5) * chess.square)
const men = [0, 1, 6, 7].flatMap((rank) =>
  Array.from({ length: 8 }, (_, file): [string, Quad, number] => [
    `chess-${file}-${rank}`,
    plot(boardPoint(file, rank), chess.yaw, 0.32, 0.32),
    0.8,
  ])
)

/** Big smooth stones where the lawn meets the drive. */
export const stones: { at: Vec2; yaw: number; w: number }[] = [
  { at: [-137.9, -880.7], yaw: 0.5, w: 1.35 },
  { at: [-135.2, -879.2], yaw: 0.6, w: 1.5 },
  { at: [-132.2, -877.7], yaw: 0.35, w: 1.25 },
  { at: [-129.1, -876.9], yaw: 0.1, w: 1.4 },
]
export const lamps: Vec2[] = [
  [-137.4, -877.6],
  [-149, -899.3],
  [-149.4, -889.6],
  [-122.9, -862.7],
]
export const bench = { at: [-153.5, -895.6] as Vec2, yaw: yawOf([-155.9, -894.7], [-152.2, -897.9]) }

const { walls, solids } = guards(yard)
export default {
  bounds: [-229, -947, -65, -808],
  trees: [
    [-142, -849, 14.6, 8],
    [-147.4, -848.6, 9, 5.5],
    [-142.3, -854.2, 8.8, 4],
    [-158, -846, 12.2, 8],
    [-125.2, -857.6, 8.3, 5],
    [-154, -831, 8.2, 8],
    [-152.6, -819.6, 7.5, 4],
    // The crown at the west end of St Giles' reaches about Y 29 above the
    // Cam in the EA first-return composite. Spread and stem are estimates.
    [-156.4, -827.4, 20.7, 14],
    [-155.2, -836.2, 5.9, 6],
    [-137.9, -846.4, 6.8, 3],
    [-161, -822, 4.6, 3],
    [-133, -859, 4.6, 3],
    // Two trees on the oval bed.
    [-127.4, -867.4, 9.4, 5, 'Robinia'],
    [-132.6, -868.2, 8.4, 4.5, 'Robinia'],
    [-130.3, -897, 17, 13, 'Platanus'],
    [-97.7, -899.7, 15.2, 7],
    [-76, -880, 6.3, 4],
    [-78.6, -862.7, 3.9, 2.5],
    [-102, -849.4, 4.3, 3],
    [-161.7, -906, 5.8, 3],
    [...house(-13.8, 4.9), 5.5, 3, 'Betula'],
  ],
  // The steps up to both doors of 9 and 11 Chesterton Lane.
  closed: ['w139269856', 'w139269859'],
  walls,
  solids: [
    ...solids,
    ...men,
    ...yard.shrubs!.flatMap(([x, z, size], i): [string, Quad, number][] =>
      size < 1.1 ? [] : [['shrub-' + i, plot([x, z], 0, size * 0.68, size * 0.68), size * 0.85]]
    ),
    // The area under the balcony of Castle End, behind its wall.
    ['area', [[-116.3, -894.4], [-113.9, -894.5], [-113.7, -880.6], [-116.1, -880.5]], 2.2], // prettier-ignore
    ...stones.map(({ at, yaw, w }, i): [string, Quad, number] => [
      'stone-' + i,
      plot(at, yaw, w, w * 0.62),
      0.45,
    ]),
    ...lamps.map((p, i): [string, Quad, number] => ['lamp-' + i, plot(p, 0, 0.16, 0.16), 3.6]),
    ['bench', plot(bench.at, bench.yaw, 1.6, 0.56), 0.9],
  ],
} satisfies PlacePlan
