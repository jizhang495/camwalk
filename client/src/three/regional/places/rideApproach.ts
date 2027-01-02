import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { arrow, board, column } from '../madingleyFurniture'
import {
  bend,
  dropped,
  kerb,
  lip,
  low,
  pairs,
  part,
  patch,
  project,
  road,
  seg,
  strip,
  stripe,
} from '../madingleyRoad'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { thicket, tuft } from '../ruralParts'
import plan, { beam, gate, gateYaw, lamps, london, londonYaw, parking, parkingYaw } from './plans/rideApproach'

// The last westbound turn before the M11 bridge. N Chadwick, Geograph
// 5352930, 14 January 2017. Omit the temporary traffic cones. Estimate the
// kerbs, dashed lines, lighting and London sign from the photograph and the
// mapped service drives. WSP's July 2025 engineering assessment of the CPPF
// alternative (§§2.9–2.10) confirms the lane split, gated drive, bridleway,
// P&R signs and widening to four lanes over a carriageway of about 14.2 m.
// Tree groups follow the EA 1 m last-return DSM.
const white = 'marking:#dbd9cc'
const north = pairs([
  -2633.1, -1139.974, -2613.89, -1133.81, -2592.23, -1127.65, -2567.27, -1119.34, -2531.47, -1109.31, -2507.23,
  -1100.17, -2470.19, -1088.92,
])
// The outer and inner edges of the slip road continue to the next mapped
// link. Only the inner one turns back east towards the Park & Ride.
const outer = bend([
  -2635.536, -1129.317, 0, -2632.61, -1128.48, 1.48, -2643.23, -1109.12, 0, -2656.88, -1078.87, 0,
])
const inner = bend([
  -2652.12, -1077.33, 0, -2637.91, -1106.61, 0, -2623.68, -1124.76, 11.45, -2596.37, -1115.54, 0, -2575.89,
  -1107.4, 0, -2532.03, -1094.41, 0, -2509.97, -1086.25, 0, -2472.79, -1075.11, 0,
])
function* carriageway(k: Kit) {
  pave(k, [...north, ...inner.slice().reverse(), ...outer.slice().reverse()], road, 'asphalt:#aaa9a3')
  // The disconnected paved verge extends past the back of the London sign.
  pave(k, [...part(outer, 0, 5.78), [-2634.84, -1124.61], beam[0]], 0.002, 'asphalt:#b1ada3')
  // Carry the drive surfaces over the grass strip to the flush kerb.
  // Keep the bridleway opposite the concrete drive and the High Cross footway.
  type Return = [at: Vec2, halfWidth: number, finish: string]
  for (const [line, side, drives] of [
    [
      north,
      -1,
      [
        [[-2614.26, -1134.08], 1.94, 'pavement:#b1ada4'],
        [[-2536.73, -1110.81], 1.23, 'gravel:#af987b'],
        [[-2506.11, -1099.81], 1.99, 'asphalt:#a6a59f'],
      ],
    ],
    [outer, 1, []],
    [
      inner,
      1,
      [
        [[-2611.62, -1120.7], 1.02, 'gravel:#ab9378'],
        [[-2475.16, -1076.47], 1.04, 'asphalt:#baa89d'],
      ],
    ],
  ] as [Vec2[], 1 | -1, Return[]][]) {
    const edge = dropped(
      line,
      drives.map(([p]) => p),
      2.09
    )
    terrain(k, () => {
      kerb(k, low(edge, 0.54), side)
      lip(k, low(edge, 0.33), side, 0.59, -0.019, 'grass:#859656')
      for (const [p, half, finish] of drives) {
        const s = project(line, p)
        const apron = part(line, s - half, s + half)
        if (side < 0) strip(k, apron, -0.86, -0.14, -0.004, 0.004, finish)
        else strip(k, apron, 0.14, 0.86, 0.004, -0.004, finish)
      }
    })
    yield
  }
  terrain(k, () => {
    const split = seg(-2593.4, -1118.81, -2625.52, -1129.69)
    stripe(k, split, 0, 0.125, white, 0.98, 1.05)
    stripe(k, seg(-2625.52, -1129.69, -2633.98, -1132.21), 0, 0.13, white)
    stripe(k, seg(-2593.4, -1118.81, -2576.44, -1111.55), 0, 0.13, white, 1, 1.02)
    arrow(k, -2613.71, -1123.86, 1.25, -1)
    arrow(k, -2612.6, -1127.78, 1.25, 0)

    // The centre line widens into a painted reservation opposite the turn.
    const turn = pairs([-2632.45, -1135.16, -2617.51, -1131, -2594.21, -1123.31, -2575.33, -1114.93])
    const lane = pairs([-2632.68, -1134.36, -2617.95, -1129.64, -2594.63, -1122.14, -2575.33, -1114.93])
    for (const line of [turn, lane]) stripe(k, line, 0, 0.121, white, 2.79, 1.78)
    const axis = pairs([-2575.33, -1114.93, -2531.22, -1101.8, -2508.53, -1093.2, -2471.49, -1082])
    stripe(k, axis, 0, 0.12, white, 3, 3)
    stripe(k, axis, 3.55, 0.11, white, 2, 4)
    stripe(k, axis, -3.55, 0.11, white, 2, 4)
    arrow(k, -2566.04, -1106.69, 1.28, -1)
    arrow(k, -2564.91, -1110.14, 1.28, 0)
    arrow(k, -2492.6, -1093.95, -1.89, -1)
    arrow(k, -2493.76, -1090.62, -1.89, 0)
    for (const [x, z, u, v, w] of [
      [-2630.91, -1128.8, -2619.52, -1125.42, 0.41],
      [-2617.22, -1126.42, -2604.81, -1122.49, 0.19],
      [-2599.1, -1119.55, -2588.41, -1116.3, 0.32],
      [-2563.8, -1114.1, -2539.2, -1105.8, 0.51],
      [-2517.15, -1091.81, -2503.4, -1087.21, 0.46],
    ])
      strip(k, seg(x, z, u, v), 0, w, patch, patch, 'asphalt:#949490')
  })
  yield
}

// A blue chevron on a white panel, held on two galvanised posts.
function direction(k: Kit) {
  k.at(london[0], 0, london[1], londonYaw, () => {
    const white = '#f3f1e9',
      blue = '#1658a3',
      steel = 'metal:#8d9290'
    for (const x of [-0.85, 0.85]) k.box(x, 1.02, -0.05, 0.087, 2.3, 0.08, steel)
    k.box(0, 1.56, 0, 2.59, 1.3, 0.083, steel)
    k.box(0, 1.56, 0.047, 2.55, 1.25, 0.017, white)
    k.box(0.226, 1.56, 0.062, 1.98, 1.12, 0.016, blue)
    for (const s of [-1, 1]) k.box(-0.985, 1.56 + 0.253 * s, 0.066, 0.092, 0.616, 0.016, blue, 0, 0, -s * 0.54)
    for (const [y, text] of [
      [1.78, 'London'],
      [1.32, 'M11'],
    ] as [number, string][])
      k.sign(0.23, y, 0.073, 1.75, 0.49, text, blue, white, 0, {
        font: 'Arial,sans-serif',
        height: 0.81,
        border: false,
      })
  })
}

function driveGate(k: Kit) {
  k.at(gate[0], 0, gate[1], gateYaw, () => {
    const steel = 'metal:#5d6861'
    for (const x of [0, 3.98]) k.box(x, 0.56, 0, 0.15, 1.44, 0.15, steel)
    for (const z of [-0.11, -3.81]) k.box(0, 0.69, z, 0.078, 0.96, 0.078, steel)
    for (const y of [0.25, 0.54, 0.83, 1.12]) k.box(0, y, -1.96, 0.052, 0.055, 3.76, steel)
    k.rod(0, 0.25, -0.14, 0, 1.11, -3.78, 0.031, steel, 7)
  })
}

const place: Place = {
  *paint(k) {
    yield* carriageway(k)
    terrain(k, () => {
      driveGate(k)
      direction(k)
      board(k, parking, parkingYaw, {
        w: 2.72,
        h: 1.12,
        foot: 1.34,
        back: '#25557a',
        lines: [
          ['Park & Ride', 0.49],
          ['←   Madingley Road', 0.38],
        ],
      })
      for (const p of lamps) column(k, ...p)
    })
    yield
    along(k, beam, 2.61, (size, i, last) => {
      const finish = 'metal:#9c9f9d'
      k.box(0, 0.56, 0, size + 0.04, 0.29, 0.04, finish)
      for (const y of [0.47, 0.65]) k.box(0, y, 0.036, size + 0.04, 0.076, 0.06, 'metal:#b2b4b3')
      for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
        k.box(x, 0.32, -0.065, 0.112, 0.88, 0.104, 'metal:#777c7a')
        if (i % 3 === 0) k.box(x, 0.58, 0.033, 0.043, 0.052, 0.018, '#ece9db')
      }
    })
    yield
    for (const [name, line, depth, height] of plan.walls) {
      if (name === 'beam') continue
      thicket(k, line, depth, height, { sprays: 4.6, rough: 0.24, size: 0.91 })
      yield
    }
    for (const [x, z, u, v, n] of [
      [-2630.49, -1114.53, -2624.31, -1121.16, 38],
      [-2619.79, -1121.94, -2614.68, -1120.18, 29],
      [-2608.93, -1118.82, -2592.47, -1113.56, 47],
      [-2587.79, -1131.53, -2568.99, -1125.38, 60],
      [-2524.1, -1109.43, -2509.4, -1104.97, 41],
    ])
      for (let i = 0; i < n; i++) {
        const t = i / n
        tuft(
          k,
          x + t * (u - x),
          z + t * (v - z) + 0.13 * ((i % 5) - 2),
          0.19 + (i % 4) * 0.085,
          ['#a39457', '#819047', '#8b9a49'][i % 3]
        )
      }
  },
}
export default place
