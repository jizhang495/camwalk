import type { Vec2 } from '../../../../geo'
import type { PlacePlan } from '../../places'
import {
  atChurch,
  aisleCount,
  banks,
  chapel,
  east,
  half,
  nave,
  stride,
  transept,
  yaw,
} from '../../trumpingtonChurchPlan'
import { plot } from '../../yardPlan'

// w184443573 between the two entrances off Grantchester Road. The
// churchyard continues south across the short mapped land-use boundary.
type Guard = NonNullable<PlacePlan['solids']>[number]
export const lamp: Vec2 = [-622.57, 3334.77]
export const board: Vec2 = [-624.99, 3335.27]
export const boardYaw = 2.41
export const gatePiers: Vec2[] = [
  [-581.86, 3330.39],
  [-583.7, 3333.78],
]

// Leaning tablets are groupings, not identified graves. Leave clear
// paths to both doors and around the west end (w1228738781).
export const stones: [number, number, number][] = [
  [-626.48, 3321.45, 1.06],
  [-625.41, 3322.69, 1.44],
  [-624.48, 3324.68, 1.04],
  [-620.66, 3321.11, 1.29],
  [-619.52, 3323.47, 0.76],
  [-618.26, 3324.84, 1.1],
  [-616.37, 3324.18, 0.98],
  [-613.32, 3323.13, 1.05],
  [-611.53, 3324.54, 1.24],
  [-609.31, 3327.55, 0.83],
  [-606.67, 3324.94, 0.97],
  [-605.85, 3327.64, 0.745],
  [-603.16, 3328.64, 1.2],
  [-600.64, 3333.18, 1.17],
  [-596.25, 3328.06, 1.23],
  [-594.17, 3328.97, 1.15],
  [-591.34, 3334.1, 0.78],
  [-591.28, 3337.95, 1.16],
  [-592.19, 3340.25, 1.07],
  [-602.17, 3333.29, 1.38],
  [-603.05, 3333.32, 0.98],
  [-602.36, 3340.12, 1.19],
  [-625.59, 3333.69, 1.18],
  [-627.13, 3335.48, 1.44],
  [-637.41, 3356.71, 1.02],
  [-634.56, 3360.42, 0.95],
  [-632.73, 3362.53, 1.18],
  [-629.27, 3355.77, 1.08],
  [-626.62, 3356.11, 0.91],
  [-625.28, 3356.72, 1.17],
  [-623.71, 3365.52, 0.88],
  [-622.36, 3367.58, 0.95],
  [-615.52, 3364.56, 1.08],
  [-612.73, 3363.84, 1.11],
  [-609.26, 3363.79, 1.34],
  [-606.76, 3365.84, 1.08],
]
function churchGuard(id: string, x: number, z: number, w: number, d: number, h: number): Guard {
  return [id, plot(atChurch(x, z), yaw, w, d), h]
}

const seats: Guard[] = []
for (const [x, n] of banks) {
  const length = (n - 1) * stride
  for (const s of [-1, 1]) {
    const side = (aisleCount(n, s) - 1) * stride
    seats.push(
      churchGuard('nave-' + x + '-' + s, x + length / 2, s * 1.903, length + 0.51, 2.12, 1.01),
      churchGuard('aisle-' + x + '-' + s, x + side / 2, s * 5.85, side + 0.51, 1.64, 1.01)
    )
  }
}

const plan = {
  bounds: [-644, 3313, -579, 3370],
  ways: ['w1228738779', 'w1228738780'],
  trees: [
    [-612.99, 3333.24, 6.49, 4.59, 'Taxus'],
    [-634.02, 3328.36, 10.8, 10.32, 'Taxus'],
    [-595.43, 3334.43, 2.27, 2.74, 'Taxus'],
    [-592.31, 3357.3, 14.76, 13.51],
    [-627.95, 3318.9, 11.19, 9.642, 'Taxus'],
    [-587.92, 3333.86, 10.22, 9.194, 'Taxus'],
  ],
  walls: [
    ['road', [[-640.37, 3318.94], [-623.47, 3314.28], [-580.83, 3328.21], gatePiers[0]], 0.44, 0.816],
    ['east', [gatePiers[1], [-598.45, 3365.7]], 0.42, 1.33],
    [
      'west',
      [
        [-641.51, 3323.19],
        [-642.5, 3340.5],
        [-641.22, 3357.21],
      ],
      0.37,
      1.21,
    ],
  ],
  solids: [
    ...gatePiers.map((p, i): Guard => ['gate-' + i, plot(p, 0, 0.623, 0.623), 1.88]),
    ['board', plot(board, boardYaw, 1.41, 0.18), 1.96],
    ['lamp', plot(lamp, 0, 0.23, 0.23), 3.16],
    ...stones.map(([x, z, h], i): Guard => ['stone-' + i, plot([x, z], yaw, 0.22, 0.64), h]),
    ...seats,
    churchGuard('organ', 1.92, 2, 1.43, 1.31, 2.53),
    churchGuard('font', 4.759, 5.82, 0.91, 0.91, 1.07),
    churchGuard('pulpit', 20.75, -2.26, 1.38, 1.38, 2.22),
    churchGuard('lectern', 20.979, 1.95, 0.72, 0.71, 1.47),
    churchGuard('chairs', 16.24, -10.141, 3.93, 0.45, 1.08),
    churchGuard('tomb', 19.78, -7.19, 2.98, 1.31, 1.12),
    churchGuard('altar', 33.13, 0, 1.16, 3.06, 1.25),
    ...[-1, 1].flatMap((s): Guard[] => [
      // The surveyed corner of the south chapel reaches the next
      // collision cell. The projections need their own footprints.
      churchGuard('chapel-west-' + s, transept + 0.283, s * (chapel + 0.316), 0.548, 0.632, 5.77),
      churchGuard('chapel-east-' + s, nave - 0.283, s * (chapel + 0.316), 0.548, 0.632, 5.77),
      churchGuard('chapel-return-' + s, nave + 0.325, s * (chapel - 0.281), 0.65, 0.558, 5.77),
      churchGuard('east-buttress-' + s, east + 0.42, s * (half - 0.344), 0.84, 0.682, 6.15),
      churchGuard('screen-' + s, 22.11, s * 1.63, 0.23, 1.53, 1.72),
      churchGuard('stalls-' + s, 25.8, s * 2.078, 6.28, 1.33, 1.19),
      churchGuard('rail-' + s, 31.47, s * 1.87, 0.11, 2.45, 0.74),
      churchGuard('gallery-' + s, 2.37, s * 1.316, 0.2, 0.2, 3.17),
    ]),
  ],
} satisfies PlacePlan
export default plan
