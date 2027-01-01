import type { Vec2 } from '../../../../geo'
import { boxAt, solids, type Thing } from '../../laidStreet'
import type { PlacePlan } from '../../places'
import { frameAt } from '../../solidSpans'

// D04 B661. Along the north wall of the toilets, then towards the car
// park. The EA TL4055 roof extends about two metres further south than
// w210068676. Keep the north path and the passage between the huts.
// https://panoramax.openstreetmap.fr/#focus=pic&pic=a00b6d45-a299-453a-b149-ef89675372a4
export const tilt = 0.155
export const at = frameAt([-179.5, 919.2], tilt)
export const toiletOutline = [at(0.97, 7.2), at(7.39, 7.2), at(7.39, 0.08), at(0.97, 0.08)]
export const lammasToiletsWall = { corners: 4, ring: toiletOutline.flat() }

// Rigid shift towards the measured ridge. The kiosk in the fountain
// view just clears the two doors and the hedge beside them.
export const croftersOutline: Vec2[] = [
  [-190.309, 932.042],
  [-185.309, 931.342],
  [-186.709, 922.342],
  [-191.609, 923.142],
]
export const croftersWall = { corners: 4, ring: croftersOutline.flat() }

// Benches and menu board at the serving hatch, on the wider apron
// between the kiosk and w1113730531. Leave the centre passage clear.
// https://camvalleyforum.uk/wp-content/uploads/2023/11/21486-CAMBRIDGE-redacted-final-bathing_water_application.pdf#page=21
export const tables = [at(-20.238, 1.807), at(-21.105, 7.034)]
export const seat = at(15.716, -33.207)
export const menu = at(-22.654, 5.846)
export const west = tilt - Math.PI / 2
export const menuYaw = west - 0.855
export const bins: Thing[] = [
  { at: at(-17.31, 2.563), yaw: west - 0.075, kind: 2 },
  { at: at(-17.346, 1.92), yaw: west + 0.114, kind: 0 },
]
export const hedge = [at(-11.058, 0.761), at(-7.126, 1.181), at(-6.119, 2.515)]

// w23207532 stays water for navigation. The existing access path
// r6410852 surrounds the summer pool on all four sides.
export const pool: Vec2[] = [
  [-193.67, 865.2],
  [-186.33, 910.09],
  [-171.04, 907.59],
  [-178.38, 862.72],
]
// Gaps between three masses of scrub on the west bank of the
// stream. The seat looks across the flags between the first two.
export const bank = [
  { line: [at(17.12, -53.34), at(17.29, -46.834), at(17.019, -38.112)], depth: 1.851, height: 2.42 },
  { line: [at(17.328, -28.895), at(17.7, -23.92), at(17.259, -20.526)], depth: 1.91, height: 2.09 },
  { line: [at(17.431, -17.816), at(17.217, -11.81), at(17.679, -6.548)], depth: 1.988, height: 2.94 },
]
export default {
  bounds: [-207, 857, -161, 933],
  walls: [
    ['kiosk', hedge, 0.924, 1.342],
    ...bank.map(({ line, depth, height }, i): [string, Vec2[], number, number] => [
      'bank-' + i,
      line,
      depth,
      height,
    ]),
  ],
  solids: [
    ...solids.bins(bins),
    ['stream-bench', boxAt(seat, west, 1.83, 0.594), 0.912],
    ['parasol', boxAt(tables[0], tilt, 2.082, 2.082), 1.899],
    ['seats', boxAt(tables[1], tilt + 0.111, 1.918, 1.918), 0.778],
    ['board', boxAt(menu, menuYaw, 0.697, 0.619), 1.047],
    ['fountain', boxAt(at(4.18, -0.102), tilt, 0.551, 0.357), 1.016],
  ],
  // EA first returns. Locate stems using the narrow gaps beside paths
  // and the trunks visible on both sides of Crofters. Crown widths and
  // the extent of the overhang are estimates.
  trees: [
    [-199.892, 920.382, 17.4, 9.54],
    [-193.735, 923.845, 10.95, 7.132],
    [-186.869, 935.604, 12.77, 8.84],
    [-176.793, 929.793, 15.63, 10.351],
    [-170.797, 930.38, 14.04, 8.363],
    [-196.495, 937.413, 9.21, 6.621],
    [-164.734, 907.764, 9.14, 7.181],
    [-164.476, 901.559, 12.35, 7.84],
    [-166.986, 892.265, 9, 6.381],
    [-169.702, 875.22, 10.72, 7.933],
    [-166.768, 888.739, 6.75, 4.41],
    [-168.799, 880.157, 8.54, 5.86],
    [-170.586, 865.925, 7.67, 7.23],
    [-206.691, 893.196, 8.09, 6.84],
    [-207.083, 875.201, 8.02, 6.754],
    [-208.034, 911.206, 7.47, 6.17],
    [-200.473, 860.551, 7.52, 5.463],
  ],
} satisfies PlacePlan
