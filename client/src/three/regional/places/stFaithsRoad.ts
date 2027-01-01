import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { plainSash, sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import { foliage, leafSprays } from '../../plants'
import { arch } from '../adamsRoadParts'
import { pierced, rect, reveal, type Hole } from '../hostelParts'
import type { Place } from '../placePainters'
import { along, glazed, pave, pitched, sheet, shrub, stack } from '../placeParts'
import { paintYard, stand } from '../yardParts'
import {
  drives,
  field,
  grounds,
  house,
  houseYaw,
  leaves,
  mapSign,
  notices,
  prep,
  prepYaw,
  scrolls,
} from './plans/stFaithsRoad'

const white = '#f7f5e9',
  grey = '#cecac0',
  iron = 'enamel:#212228'
const brick = 'brick:#ffd8c3:#ebc49b:0.87',
  gauged = 'brick:#efad86:#c99e77:0.57'
const clay = 'agedClay:#695349',
  gault = 'stock:#fffff9:#dfd2b0:0.77'
const glass = 'glass:#566267'
const red = '#a71228'

// The front windows have fine white bars, segmental brick heads and two
// courses of projecting brick below the upper sashes.
function sash(k: Kit, o: Hole, tint = glass) {
  const [l, r, b, t] = o,
    w = r - l,
    x = (l + r) / 2
  reveal(k, o, 0.126, brick)
  sashWindow(k, x, (t + b) / 2, -0.108, w, t - b, 3, white, tint)
  k.box(x, b - 0.031, -0.018, w + 0.116, 0.087, 0.226, gauged)
  for (let i = -6; i <= 6; i++) {
    const u = i / 6
    k.box(
      x + u * w * 0.485,
      t + 0.166 - 0.079 * u * u,
      -0.026,
      0.214,
      w * 0.078,
      0.088,
      gauged,
      0,
      0,
      Math.PI / 2 - u * 0.22
    )
  }
  k.box(x, t - 0.011, -0.043, w, 0.104, 0.123, white)
  for (let j = -3; j <= 3; j++)
    k.box(
      x + (j * w) / 7,
      t + 0.057 - 0.008 * j * j,
      0.025,
      w / 7 + 0.008,
      0.095,
      0.049,
      white,
      0,
      0,
      -j * 0.07
    )
}

// The porch has four small arched heads above two more lights and the doorway.
// Three bars radiate from the leadwork immediately below each arch.
function fan(k: Kit, x: number, width: number, b: number, t: number) {
  const r = width / 2 - 0.022,
    spring = t - r - 0.056
  rect(k, x - r, x + r, b, t, -0.084, 'glass:#47504b')
  arch(k, x - r, x + r, spring, t, -0.012, 0.075, white)
  for (const s of [-1, 1]) k.box(x + s * r, (b + t) / 2, -0.016, 0.05, t - b, 0.097, white)
  for (let j = -1; j <= 1; j++) {
    const a = (j * Math.PI) / 4
    const u = x + r * Math.sin(a),
      y = spring + r * Math.cos(a),
      l = x + (j * r) / 2
    sheet(
      k,
      [
        [x - 0.009, spring, -0.041],
        [x + 0.009, spring, -0.041],
        [u + 0.009, y, -0.041],
        [u - 0.009, y, -0.041],
      ],
      grey
    )
    rect(k, l - 0.007, l + 0.007, b, spring, -0.042, grey)
  }
  for (const y of [b, (b + spring) / 2, spring]) rect(k, x - r, x + r, y - 0.01, y + 0.01, -0.038, grey)
}

function porch(k: Kit) {
  const lip = 2.62
  k.at(9.48, 0, lip, 0, () => {
    for (const s of [-1, 1]) {
      k.box(s * 1.712, 1.529, -1.31, 0.296, 3.985, 2.667, brick)
      k.box(s * 1.699, 0.32, -1.31, 0.347, 0.876, 2.753, gauged)
      k.box(s * 1.699, 0.801, -1.31, 0.376, 0.098, 2.77, gauged)
      k.at(s * 1.961, 0, -1.33, (s * Math.PI) / 2, () => {
        for (const u of [-0.407, 0.407]) {
          fan(k, u, 0.814, 0.996, 2.51)
          fan(k, u, 0.814, 2.51, 3.491)
        }
        for (const y of [0.96, 2.51, 3.495]) k.box(0, y, 0.022, 1.71, 0.073, 0.178, white)
      })
    }
    k.box(-0.74, 0.19, -0.057, 1.639, 1.526, 0.249, brick)
    for (const x of [-1.156, -0.382, 0.391, 1.162]) fan(k, x, 0.771, 2.52, 3.508)
    for (const x of [-1.156, -0.382]) fan(k, x, 0.771, 0.93, 2.51)
    for (const y of [2.51, 3.49]) k.box(0, y, 0.008, 3.169, 0.073, 0.163, white)
    k.box(-0.765, 0.934, 0.024, 1.55, 0.075, 0.154, white)
    arch(k, 0.083, 1.523, 1.758, 2.51, 0.018, 0.156, white)
    for (const x of [0.05, 1.548]) k.box(x, 0.905, 0.022, 0.071, 1.81, 0.17, white)
    // The school door remains shut inside the open outer porch.
    k.box(0.804, 1.14, -2.54, 1.47, 2.34, 0.176, white)
    k.box(0.804, 1.135, -2.43, 1.268, 2.19, 0.091, red)
    k.box(1.251, 1.065, -2.347, 0.037, 0.271, 0.067, 'metal:#b3a886')
    k.box(0, 0.036, -1.24, 3.5, 0.162, 2.88, 'stone:#b19e85')
    k.box(0, 3.756, -1.27, 3.724, 0.503, 2.68, brick)
    for (const h of [3.64, 3.941, 4.025]) k.box(0, h, -1.26, 3.846, 0.08, 2.756, gauged)
    k.at(0, 0, -1.293, Math.PI / 2, () =>
      pitched(k, {
        w: 1.33,
        d: 1.446,
        eaves: 4.056,
        ridge: 5.51,
        finish: clay,
        wall: gauged,
        trim: '#794a3b',
        over: 0.05,
        verge: 0.07,
      })
    )
    // The reddish squares in the tympanum form a triangular grid.
    for (let j = 0; j < 5; j++)
      for (let i = j - 4; i <= 4 - j; i++) {
        const x = i * 0.245,
          y = 4.192 + j * 0.245
        rect(k, x - 0.114, x + 0.114, y - 0.114, y + 0.114, 0.119, (j + i) % 2 ? '#88523c' : '#7e4631')
        k.box(x, y, 0.128, 0.09, 0.09, 0.015, '#9d634a', 0, 0, Math.PI / 4)
      }
    for (const s of [-1, 1])
      k.box(s * 0.75, 4.786, 0.143, 2.102, 0.116, 0.101, '#87533e', 0, 0, (-s * Math.PI) / 4)
    k.cyl(0, 5.571, 0.05, 0.038, 0.059, 0.316, '#a04e32', 7)
    k.ball(0, 5.724, 0.05, 0.068, 0.087, 0.068, '#97533b')
  })
}

// School House, w151769611. The survey separates a low service wing from
// the two tall roof ridges at the back. The porch, tiled slopes and blind
// panel at the right of the front follow the May 2025 photograph.
// https://www.geograph.org.uk/photo/8059094
function schoolHouse(k: Kit) {
  const openings: Hole[] = [
    [2.54, 4.012, 0.96, 3.33],
    [2.54, 4.012, 4.47, 6.72],
    [6.87, 8.36, 0.98, 3.31],
    [7.69, 8.87, 4.47, 6.7],
    [11.83, 13.33, 0.96, 3.32],
  ]
  pierced(k, [0, 15.65, -0.61, 7.28], openings, brick)
  openings.forEach((o, i) => sash(k, o, i ? 'glass:#556263' : 'glass:#5274ba'))
  for (const [y, h] of [
    [4.28, 0.12],
    [4.392, 0.072],
    [7.09, 0.131],
    [7.21, 0.084],
  ])
    k.box(7.82, y, 0.021, 15.66, h, 0.136, gauged)
  k.rod(6.66, 7.306, 0.16, 15.67, 7.306, 0.16, 0.078, 'metal:#e0dfda', 8)
  k.cyl(11.52, 3.53, 0.113, 0.062, 0.062, 7.482, white, 8)
  for (const x of [4.84, 14.33]) {
    k.box(x, 3.342, 0.058, 0.189, 0.18, 0.147, iron)
    k.box(x, 3.361, 0.135, 0.148, 0.096, 0.036, '#e1ded3')
  }
  // Left gable intersects the main roof above the first-floor sash.
  k.at(3.27, 0, -8.49, Math.PI / 2, () =>
    pitched(k, {
      w: 8.5,
      d: 3.27,
      eaves: 7.28,
      ridge: 10.956,
      finish: clay,
      wall: brick,
      trim: gauged,
      over: 0.043,
      verge: 0.05,
    })
  )
  sashWindow(k, 3.27, 8.846, 0.039, 0.964, 1.37, 3, white, 'glass:#667788')
  for (const s of [-1, 1]) k.box(3.27 + s * 1.626, 9.052, 0.13, 4.894, 0.175, 0.193, gauged, 0, 0, -s * 0.843)
  sheet(
    k,
    [
      [6.49, 7.21, 0.145],
      [15.83, 7.21, 0.145],
      [14.71, 10.907, -3.8],
      [3.27, 10.907, -3.8],
    ],
    clay
  )
  sheet(
    k,
    [
      [15.83, 7.21, 0.145],
      [15.83, 7.21, -7.86],
      [14.71, 10.907, -3.8],
    ],
    clay
  )
  sheet(
    k,
    [
      [14.71, 10.907, -3.8],
      [15.83, 7.21, -7.86],
      [3.27, 7.21, -7.86],
      [3.27, 10.907, -3.8],
    ],
    clay
  )
  k.box(9.154, 10.915, -3.782, 11.51, 0.141, 0.167, '#724d3b')
  // Narrow flat-roofed dormer up the slope from the second sash.
  k.box(8.18, 8.59, -2.57, 1.12, 1.81, 3.16, white)
  k.box(8.18, 9.54, -2.57, 1.235, 0.147, 3.28, 'metal:#867f76')
  sashWindow(k, 8.18, 8.65, -0.975, 0.912, 1.454, 3, white, 'glass:#87959a')
  stack(k, 5.71, -3.15, 8.21, 11.79, brick, 3)
  stack(k, 11.71, -6.09, 7.29, 11.45, brick, 2)
  // Rear ridges and secondary side openings are estimated from TL4555.
  k.box(7.824, 3.32, -8.754, 15.64, 7.921, 16.934, brick)
  k.at(12.336, 0, -12.92, Math.PI / 2, () =>
    pitched(k, {
      w: 7.14,
      d: 3.314,
      eaves: 7.24,
      ridge: 10.87,
      finish: clay,
      wall: brick,
      trim: '#a1735c',
      hips: [2.75, 1.1],
    })
  )
  k.box(12.336, 3.3, -18.47, 6.627, 7.908, 2.79, brick)
  k.box(7.813, 1.19, -21.56, 15.598, 3.055, 8.92, brick)
  k.box(7.813, 2.723, -21.56, 15.733, 0.149, 8.976, 'metal:#615d55')
  k.box(-3.12, 1.346, -17.041, 6.24, 3.766, 12.083, brick)
  k.at(-3.12, 0, -17.041, Math.PI / 2, () =>
    pitched(k, { w: 6.041, d: 3.12, eaves: 3.219, ridge: 6.861, finish: clay, wall: brick })
  )
  k.at(-3.12, 0, -11, 0, () => glazed(k, 0, 0.871, 2.031, 1.752, { lights: 3 }))
  for (const s of [-1, 1])
    k.at(s > 0 ? 15.651 : 0, 0, 0, (s * Math.PI) / 2, () => {
      rect(k, s < 0 ? -0.31 : 0, s < 0 ? 0 : 0.31, -0.625, 7.28, 0, brick)
      for (const u of [2.4, 6.77, 10.38, 14.82])
        for (const y of [2.13, 5.58]) {
          if ((s < 0 && u > 10 && y < 3) || (s > 0 && u === 2.4)) continue
          plainSash(k, s * u, y, 0, 1.35, 2.05)
        }
      if (s > 0)
        for (const y of [0.94, 4.45]) {
          k.box(2.4, y + 1.114, 0.29, 2.98, 2.315, 0.668, white)
          k.at(2.4, 0, 0.626, 0, () => glazed(k, 0, y, 2.72, 2.134, { lights: 4, transom: 0.55 }))
          k.box(2.4, y + 2.231, 0.4, 3.11, 0.152, 0.794, grey)
        }
    })
  k.at(7.83, 0, -26.021, Math.PI, () => {
    for (const x of [-6.36, -3.18, 0, 3.18, 6.36]) plainSash(k, x, 1.441, 0, 1.673, 1.47)
  })
  porch(k)
}

// Southfield, w135510564. Two steep front gables either side of the
// three-light dormer. The deeper southern bay is canted on both floors.
// https://www.geograph.org.uk/photo/7725407
function southfield(k: Kit) {
  const eaves = 8.08,
    ridge = 11.26,
    roof = 'slate:#87878a',
    stone = '#f6e1bf'
  const wall = (l: number, r: number, front: number, back: number, top = eaves) => {
    k.box((l + r) / 2, top / 2 - 0.32, (front + back) / 2, r - l, top + 0.64, front - back, gault)
  }
  wall(0, 21.37, -0.16, -7.76)
  wall(3.1, 21.35, -7.76, -12.61)
  wall(-1.58, 8.68, -11.62, -18.75, 2.96)
  k.at(3.55, 0, -15.18, 0, () =>
    pitched(k, { w: 5.13, d: 3.57, eaves: 2.96, ridge: 4.76, finish: roof, wall: gault, hips: [2.74, 2.86] })
  )
  k.at(10.69, 0, -6.31, 0, () =>
    pitched(k, {
      w: 10.7,
      d: 6.26,
      eaves,
      ridge,
      finish: roof,
      wall: gault,
      hips: [2.82, 0.66],
      trim: '#625954',
    })
  )
  wall(0, 5.29, 0, -0.24)
  wall(5.29, 8.03, 0.92, -0.33)
  wall(11.53, 14.13, 2.66, -0.24)
  wall(14.13, 14.81, 0.91, -0.29)
  wall(14.81, 21.73, 2.21, -0.25)
  for (const [x, z, d] of [
    [6.66, 0.92, 2.21],
    [18.27, 2.21, 3.46],
  ]) {
    k.at(x, 0, z, 0, () => {
      k.at(0, 0, -4.24, Math.PI / 2, () =>
        pitched(k, {
          w: 4.24,
          d,
          eaves,
          ridge,
          wall: gault,
          finish: roof,
          trim: '#574f46',
          over: 0.13,
          verge: 0.17,
        })
      )
      for (const s of [-1, 1])
        k.box(
          s * d * 0.5,
          (ridge + eaves) / 2 - 0.087,
          0.14,
          Math.hypot(ridge - eaves, d) + 0.18,
          0.118,
          0.117,
          stone,
          0,
          0,
          -s * Math.atan2(ridge - eaves, d)
        )
      k.box(0, 9.271, 0.044, 0.422, 0.68, 0.093, stone)
      for (const u of [-0.083, 0.083]) k.box(u, 9.268, 0.108, 0.065, 0.47, 0.045, '#655654')
      k.ball(0, 11.376, 0.123, 0.102, 0.194, 0.1, '#5a5047')
    })
  }
  // Tile cheeks and white three-part casement over the stair light.
  k.box(11.09, 8.877, -2.23, 2.44, 1.36, 3.293, 'metal:#747170')
  k.box(11.09, 9.541, -2.24, 2.61, 0.117, 3.47, 'metal:#5c5d58')
  k.at(11.09, 0, -0.574, 0, () => glazed(k, 0, 8.294, 2.178, 1.154, { lights: 3, transom: 0.71 }))
  stack(k, 2.8, -4.68, 8.62, 11.66, gault, 2)
  stack(k, 15.31, -5.84, 8.85, 11.8, gault, 3)
  for (const [x, z] of [
    [2.88, 0],
    [6.66, 0.92],
    [9.67, -0.16],
  ]) {
    k.at(x, 0, z, 0, () => {
      for (const b of [1.156, 4.921]) {
        plainSash(k, 0, b + 1.128, 0, 1.132, 2.256)
        k.box(0, b - 0.06, 0.055, 1.361, 0.109, 0.195, stone)
        for (let n = -3; n <= 3; n++)
          k.box(n * 0.197, b + 2.393 - n * n * 0.012, 0.02, 0.181, 0.245, 0.138, stone, 0, 0, -n * 0.092)
        if (x === 9.67) k.box(0, b + 1.128, 0.067, 0.045, 2.232, 0.045, white)
      }
    })
  }
  // Recessed fanlight behind the stone arch, over the bright red door.
  k.at(12.83, 0, 2.666, 0, () => {
    k.box(0, 1.491, 0.031, 1.481, 2.761, 0.05, red)
    for (const j of [-1, 1]) {
      for (const y of [0.971, 1.983]) k.box(0.329 * j, y, 0.07, 0.571, 0.833, 0.059, '#bb1c2b')
      k.box(0.941 * j, 1.525, 0.09, 0.298, 2.778, 0.264, stone)
      k.box(0.941 * j, 2.91, 0.113, 0.384, 0.131, 0.292, stone)
    }
    k.box(0, 2.868, 0.09, 1.694, 0.12, 0.102, white)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 12,
        b = ((i + 1) * Math.PI) / 12
      k.tri(
        [0, 2.915, 0.036],
        [0.92 * Math.cos(a), 2.915 + 0.92 * Math.sin(a), 0.036],
        [0.92 * Math.cos(b), 2.915 + 0.92 * Math.sin(b), 0.036],
        glass
      )
      const t = (a + b) / 2
      k.box(0.936 * Math.cos(t), 2.915 + 0.936 * Math.sin(t), 0.119, 0.31, 0.291, 0.211, stone, 0, 0, t)
    }
    k.box(0, 0.094, 0.172, 2.03, 0.222, 0.563, stone)
    k.at(0, 0, 0.14, 0, () => fan(k, 0, 1.286, 4.956, 6.933))
    k.box(0, 4.896, 0.084, 1.554, 0.117, 0.209, white)
    k.box(0, 8.076, -1.35, 2.952, 0.25, 3.02, 'metal:#67675d')
  })
  // The three sides of the canted bay return to the brick wall.
  const bay = [
    [16.47, 2.215],
    [17.08, 3.3],
    [19.07, 3.37],
    [20.09, 2.215],
  ]
  for (const [i, [x, z]] of bay.slice(1).entries()) {
    const [u, v] = bay[i],
      w = Math.hypot(x - u, z - v)
    k.at((u + x) / 2, 0, (z + v) / 2, Math.atan2(v - z, x - u), () => {
      k.box(0, 3.646, -0.088, w + 0.094, 8.368, 0.205, stone)
      for (const y of [0.66, 4.25, 7.759]) k.box(0, y, 0.053, w + 0.137, 0.213, 0.248, stone)
      for (const b of [1.076, 4.91]) {
        plainSash(k, 0, b + 1.136, 0.036, w - 0.184, 2.272)
        if (i === 1) k.box(0, b + 1.136, 0.122, 0.08, 2.277, 0.071, white)
        k.box(0, b - 0.059, 0.075, w - 0.037, 0.113, 0.209, white)
        for (const j of [-1, 1])
          k.box((j * w) / 4, b + 2.425, 0.089, w / 2 - 0.05, 0.135, 0.187, 'stone:#c3b59d', 0, 0, -j * 0.143)
      }
    })
  }
  sheet(
    k,
    [
      [16.47, 7.87, 2.153],
      [17.08, 7.87, 3.3],
      [19.07, 7.87, 3.37],
      [20.09, 7.87, 2.153],
    ],
    roof
  )
  // Secondary elevations and window divisions are estimated.
  for (const [x, z, a, wide] of [
    [21.36, -6.44, Math.PI / 2, 2.83],
    [11.96, -12.62, Math.PI, 2.97],
    [0, -3.8, -Math.PI / 2, 2.72],
  ]) {
    k.at(x, 0, z, a, () => {
      for (const u of [-wide, 0, wide]) for (const y of [2.21, 5.94]) plainSash(k, u, y, 0, 1.27, 2.124)
    })
  }
  k.at(3.55, 0, -18.76, Math.PI, () => {
    for (const x of [-3.27, 0, 3.27]) glazed(k, x, 0.866, 1.766, 1.42, { lights: 3 })
  })
}

// The 2006 gates have no continuous top rail. Narrow stems turn into loops,
// branching tips and a scattering of oil lamps at different heights.
// https://www.geograph.org.uk/photo/7856814
// https://www.geograph.org.uk/snippet/15190
function ironwork(k: Kit, span: number, index: number) {
  const left = -span / 2,
    n = 2 * Math.max(3, Math.round(span / 0.196)) + 1
  k.box(0, 0.085, 0, span, 0.034, 0.055, iron)
  for (const u of [left, -left]) {
    k.box(u, 0.94, 0, 0.048, 1.856, 0.058, iron)
    k.cyl(u, 1.902, 0, 0.054, 0.025, 0.045, iron, 7)
  }
  const twig = (l: number, b: number, r: number, t: number) => {
    const w = Math.hypot(r - l, t - b)
    k.box((l + r) / 2, (b + t) / 2, 0, w + 0.009, 0.019, 0.021, iron, 0, 0, Math.atan2(t - b, r - l))
  }
  for (let j = 1; j < n; j++) {
    const x = left + (span * j) / n
    const y = 0.414 + 0.058 * ((3 * Math.ceil(j / 2) + index) % 7)
    k.box(x, y / 2 + 0.047, 0, 0.018, y - 0.072, 0.021, iron)
    const side = j % 2 ? 1 : -1
    twig(x, y, x + side * 0.033, y + 0.126)
    twig(x + side * 0.033, y + 0.126, x + (side * span) / (2 * n), y + 0.161)
    if (j % 2 === 0) continue
    const start = x + span / (2 * n)
    const tall = 2.022 + 0.087 * ((3 * j + 7 * index) % 7)
    let u = start,
      t = y + 0.161
    for (let i = 1; i <= 12; i++) {
      const r = start + 0.138 * Math.sin(i * 1.08 + j + index) * Math.sin(i * 0.264)
      const h = y + 0.161 + ((tall - y - 0.161) * i) / 12
      twig(u, t, r, h)
      if (i === 6 || i === 9) {
        const s = (i + j) % 3 ? 1 : -1
        twig(r, h, r + 0.086 * s, h + 0.079)
        twig(r + 0.086 * s, h + 0.079, r + 0.137 * s, h + 0.212)
        k.cyl(r + 0.137 * s, h + 0.221, 0, 0.013, 0.054, 0.029, iron, 6)
      }
      u = r
      t = h
    }
    k.cyl(u, t, 0, 0.018, 0.088, 0.036, iron, 7)
    if ((j + index) % 3 === 0) {
      k.cyl(u, t + 0.032, 0, 0.022, 0.037, 0.054, iron, 7)
      k.cyl(start, 1.013, 0.017, 0.079, 0.037, 0.067, iron, 7)
      k.box(start, 1.063, 0.022, 0.133, 0.025, 0.11, iron)
    }
  }
}

function notice(k: Kit, title: string, label: string) {
  k.box(0, 0.63, 0, 0.069, 1.61, 0.066, 'metal:#bbbcb9')
  k.box(0, 1.303, 0.035, 0.684, 0.594, 0.052, 'enamel:' + red)
  k.sign(0, 1.409, 0.064, 0.661, 0.254, title, white, '#3d3a37', 0, { border: false })
  k.sign(0, 1.123, 0.064, 0.629, 0.137, label, 'transparent', white, 0, { border: false })
}

function line(k: Kit, a: Vec2, b: Vec2, w: number, tint = 'marking:#f6f4df') {
  along(k, [a, b], 5, (d) => k.box(0, 0.041, 0, d, 0.009, w, tint))
}

function entry(k: Kit) {
  const h = house,
    yellow = 'marking:#eec052'
  const court = [
    h(-4.72, 0.3),
    h(7.58, 0.29),
    h(7.58, 2.64),
    h(11.4, 2.64),
    h(11.4, 0.32),
    h(17.23, 0.32),
    h(17.03, 3.31),
    h(14.1, 4.22),
    h(13.92, 15.88),
    h(13.95, 18.7),
    h(6.38, 18.71),
    h(3.4, 14.4),
    h(-4.63, 12.9),
  ]
  pave(k, court, 0.016, 'asphalt:#918d85')
  pave(k, [h(6.4, 18.38), h(12.25, 18.38), h(11.96, 20.36), h(6.46, 20.46)], 0.018, 'asphalt:#8a857c')
  pave(k, [h(12.31, 18.64), h(13.96, 18.64), h(13.46, 23.48), h(11.03, 25.85)], 0.017, 'flags:#c9baa4')
  for (let i = 0; i <= 5; i++) {
    const v = 1.58 + i * 2.24
    line(k, h(-1.54, v), h(4.19, v), 0.071)
  }
  for (let i = 0; i < 5; i++) line(k, h(4.19, 1.61 + i * 2.24), h(4.19, 3.78 + i * 2.24), 0.071)
  for (const u of [11.83, 14.67, 16.84]) line(k, h(u, 0.63), h(u - 0.156, 3.16), 0.06)
  for (const v of [15.6, 17.82]) line(k, h(7.89, v), h(12.18, v), 0.08, yellow)
  for (let i = 0; i < 6; i++) line(k, h(7.97 + 0.671 * i, 15.6), h(8.64 + 0.67 * i, 17.82), 0.078, yellow)
  // Small white paired ramps on the mapped entrance. The crown of the
  // ribbon is just above the driveway surfacing.
  stand(k, h(9.71, 20.27), houseYaw, () => {
    for (const x of [-0.78, 0.78])
      for (const s of [-1, 1])
        k.tri(
          [x, 0.073, s * 0.067],
          [x - 0.25, 0.073, s * 0.426],
          [x + 0.25, 0.073, s * 0.426],
          'marking:#f5f1e4'
        )
  })
  for (const [l, r, v] of [
    [0.13, 7.21, 0.78],
    [11.61, 15.6, 0.74],
  ]) {
    along(k, [h(l, v), h(r, v)], 2.26, (w) => k.box(0, 0.014, 0, w, 0.191, 0.147, 'stone:#73716b'))
    for (let u = l + 0.44; u < r; u += 0.58)
      shrub(k, ...h(u, v - 0.32), 0.651 + 0.077 * Math.cos(u * 5.4), u % 1 < 0.5 ? '#a0b682' : '#839958')
  }
  shrub(k, ...h(8.12, 2.871), 0.89, '#446a2f')
  for (const u of [9.37, 11.29])
    stand(k, h(u, 2.91), houseYaw, () => {
      k.cyl(0, 0.212, 0, 0.182, 0.115, 0.328, '#708370', 8)
      k.ball(0, 0.43, 0, 0.198, 0.194, 0.17, 'foliage:#59793d')
    })
  stand(k, mapSign, houseYaw, () => {
    for (const s of [-1, 1]) k.box(s * 0.203, 0.724, 0, 0.048, 1.612, 0.052, grey)
    k.box(0, 1.424, 0, 0.692, 0.968, 0.069, 'enamel:' + red)
    k.sign(0, 1.799, 0.037, 0.553, 0.123, 'Site Map', 'transparent', white, 0, { border: false })
    k.box(0, 1.336, 0.039, 0.566, 0.68, 0.019, white)
    for (const s of [-1, 1])
      k.box(s * 0.124, 1.354, 0.055, 0.148, 0.365, 0.017, s > 0 ? '#dab8a7' : '#b1c39c', 0, 0, 0.235)
  })
}

// Gates 2 to 4 abut the board screen behind the pavement. Show the
// swung-open ironwork so all three mapped drives keep their access.
function serviceGate(k: Kit, i: number) {
  const { at, yaw } = drives[i]
  for (const p of leaves.slice(2 * i, 2 * i + 2))
    along(k, p, 2, (w) => {
      for (let j = 0; j <= 15; j++) {
        const x = w * (j / 15 - 0.5)
        const top = 1.926 + 0.241 * Math.sin((j * Math.PI) / 30)
        k.box(x, top / 2 + 0.063, 0, j && j < 15 ? 0.022 : 0.064, top - 0.11, 0.034, iron)
        if (j > 0)
          k.box(
            x - w / 30,
            top - 0.108,
            0,
            w / 15,
            0.038,
            0.038,
            iron,
            0,
            0,
            0.198 * Math.cos((j * Math.PI) / 30)
          )
      }
      for (const y of [0.129, 0.634, 0.698]) k.box(0, y, 0, w, 0.039, 0.052, iron)
    })
  if (i === 0) {
    stand(k, at(4.26, -8.043), yaw, () => {
      k.box(0, 1.324, 0, 0.389, 0.526, 0.038, 'enamel:' + red)
      k.sign(0, 1.419, 0.023, 0.381, 0.207, 'Gate 2', white, '#453d38', 0, { border: false })
    })
    stand(k, at(-2.12, -7.929), yaw, () => {
      k.box(0, 0.669, 0, 0.045, 1.411, 0.051, grey)
      k.box(0, 1.216, 0.019, 0.401, 0.321, 0.033, white)
      for (const [y, label] of [
        [1.239, 'PLEASE DRIVE'],
        [1.133, 'WITH CARE'],
      ] as const)
        k.sign(0, y, 0.043, 0.366, 0.088, label, 'transparent', '#4c4744', 0, { border: false })
    })
    for (let j = -2; j <= 2; j++) line(k, at(j * 0.748 - 0.195, -5.72), at(j * 0.748 + 0.195, -5.72), 0.065)
    stand(k, at(2.04, -5.96), yaw, () => {
      k.box(0, 0.576, 0, 0.392, 0.542, 0.04, white)
      k.box(0, 0.841, 0.021, 0.371, 0.02, 0.014, '#747672')
      k.sign(0, 0.713, 0.023, 0.329, 0.107, 'St Faith’s', 'transparent', '#545452', 0, { border: false })
      k.box(0, 0.583, 0.025, 0.346, 0.18, 0.014, '#a8afae')
      k.sign(0, 0.439, 0.03, 0.333, 0.091, 'Reception', 'transparent', '#555254', 0, { border: false })
      for (const x of [-0.196, 0.196]) k.box(x, 0.46, 0, 0.031, 0.913, 0.047, grey)
    })
  }
  if (i !== 2) return
  stand(k, at(-2.81, -8.033), yaw, () => {
    k.box(0, 1.231, 0, 1.221, 1.121, 0.092, 'enamel:' + red)
    k.sign(0, 1.498, 0.052, 1.179, 0.435, 'St Faith’s', white, '#26222b', 0, { border: false, font: 'Georgia' })
    for (const [y, t] of [
      [1.072, 'Independent School for'],
      [0.904, 'Girls and Boys aged 4–13'],
    ] as const)
      k.sign(0, y, 0.057, 1.097, 0.117, t, 'transparent', white, 0, { border: false })
  })
  stand(k, at(-1.909, -8.019), yaw, () => {
    k.box(0, 1.641, 0.075, 0.199, 0.394, 0.175, iron)
    for (const y of [1.552, 1.734])
      k.cyl(0, y, 0.174, 0.065, 0.065, 0.072, y < 1.6 ? 'light:#66e476' : '#60262b', 10, Math.PI / 2)
  })
  stand(k, at(2.249, -8.029), yaw, () => {
    k.box(0, 1.362, 0, 0.426, 0.815, 0.038, white)
    k.tri([-0.195, 1.497, 0.027], [0.195, 1.497, 0.027], [0, 1.753, 0.027], '#edba21')
    k.sign(0, 1.593, 0.031, 0.171, 0.174, '!', 'transparent', '#181512', 0, { border: false })
    k.sign(0, 1.343, 0.027, 0.393, 0.133, 'Pedestrians', '#edbc21', '#181512', 0, { border: false })
    k.sign(0, 1.131, 0.027, 0.393, 0.158, 'Proceed with care', red, white, 0, { border: false })
  })
  for (let j = -3; j <= 3; j++) line(k, at(j * 0.498, -8.29), at(j * 0.498, -8.92), 0.232)
  for (const z of [-10.55, -12.98]) line(k, at(-1.55, z), at(1.55, z), 0.073, 'marking:#d9ad48')
  for (const s of [-1, 1]) {
    line(k, at(s * 1.55, -10.55), at(-s * 1.55, -12.98), 0.069, 'marking:#d9ad48')
    line(k, at(s * 1.55, -6.23), at(-s * 1.55, -9.71), 0.071, 'marking:#ab6463')
  }
}

// These low boughs belong to the mapped trees on either side of each gate.
// Their undersides frame the drive at walking height in the July views.
function plant(k: Kit, [x, z]: Vec2, yaw: number, draw: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, draw))
}
function bough(k: Kit, a: Vec2, b: Vec2, h: number, size: number, colour: string) {
  const x = b[0] - a[0],
    z = b[1] - a[1]
  plant(k, a, 0, () => {
    const bark = 'bark:#5e4c3b',
      rand = rng(Math.round(x * 364 + z * 712)),
      leaves = foliage(colour)
    k.rod(0, h - 1.34, 0, x * 0.46, h - 0.03, z * 0.46, 0.093, bark, 6)
    k.rod(x * 0.46, h - 0.03, z * 0.46, x, h + 0.37, z, 0.059, bark, 6)
    for (const s of [-1, 1]) {
      const u = 0.79 * x - 0.186 * s * z,
        v = 0.79 * z + 0.186 * s * x
      k.rod(0.46 * x, h - 0.03, 0.46 * z, u, h + 0.48, v, 0.039, bark, 5)
      leafSprays(k, [u, h + 0.38, v], size * 0.359, leaves, rand, 143)
    }
    leafSprays(k, [x, h + 0.37, z], size * 0.373, leaves, rand, 167)
  })
}

function planting(k: Kit) {
  const h = house
  bough(k, h(4.47, 18.39), h(6.04, 10.66), 5.84, 3.52, '#476535')
  bough(k, h(4.47, 18.39), h(10.94, 14.59), 6.14, 4.98, '#425939')
  bough(k, h(14.73, 14.98), h(10.4, 9.87), 6.67, 3.98, '#55744b')
  bough(k, h(-3.84, 10.39), h(-1.74, 3.24), 4.41, 4.87, '#2f4d32')
  for (const x of [-3.62, -2.23, -1.21]) shrub(k, ...h(x, 1.19), 1.83, '#3b612f')
  for (const x of [16.69, 17.82, 19.36]) shrub(k, ...h(x, 0.17), 1.877, '#537844')
  // A climber trained up the centre post and over the outer arch.
  plant(k, h(9.26, 2.855), houseYaw, () => {
    k.rod(0, 0.21, 0, 0.102, 2.81, 0, 0.044, '#5b462c', 6)
    for (const [x, y] of [
      [0.03, 1.19],
      [0.13, 1.89],
      [0.07, 2.46],
      [0.73, 2.64],
      [1.154, 2.51],
      [-0.42, 2.46],
    ]) {
      k.rod(0.09, Math.min(2.48, y), 0, x, y + 0.33, 0.047, 0.019, '#745430', 5)
      leafSprays(k, [x, y + 0.392, 0.064], 0.412, foliage('#849d3a'), rng(Math.round(x * 130 + y * 627)), 70)
    }
  })
  shrub(k, ...h(8.57, 2.971), 1.148, '#365936')
  const [{ at: head }, , { at: south }] = drives
  bough(k, head(-3.9, -6.91), head(-2.23, -9.51), 3.71, 4.54, '#355333')
  bough(k, head(-3.48, -14.81), head(-0.08, -13.17), 4.24, 4.92, '#476534')
  bough(k, head(3.67, -10.21), head(3.34, -8.73), 3.86, 4.12, '#4c6d38')
  bough(k, head(6.78, -24.98), head(0.67, -21.16), 5.17, 6.69, '#3b5b2b')
  bough(k, head(-5.62, -31.31), head(-0.29, -27.28), 5.28, 7.17, '#455736')
  bough(k, south(-4.46, -15.32), south(-1.71, -10.47), 4.84, 4.97, '#4e6538')
  bough(k, south(3.79, -7.18), south(2.72, -8.83), 4.11, 4.57, '#33492f')
  bough(k, south(8.95, -13.51), south(3.76, -15.14), 5.14, 6.14, '#2a422e')
}

export default {
  homes: {
    w151769611(k) {
      const [x, z] = house(0, 0)
      k.at(x, 0, z, houseYaw, () => schoolHouse(k))
    },
    w135510564(k) {
      const [x, z] = prep(0, 0)
      k.at(x, 0, z, prepYaw, () => southfield(k))
    },
  },
  *paint(k) {
    entry(k)
    yield
    planting(k)
    yield
    for (const [i, rail] of scrolls.entries()) {
      along(k, rail, 5, (w) => ironwork(k, w, i))
      yield
    }
    notices.forEach((p, i) =>
      stand(k, p, houseYaw, () => notice(k, i ? 'Gate 2' : 'Gate 1', i ? 'Headmaster’s House' : 'School House'))
    )
    for (let i = 0; i < drives.length; i++) {
      serviceGate(k, i)
      yield
    }
    // Screen behind the hedge between the first two drives.
    along(k, field, 2.14, (w) => {
      k.box(0, 1.644, 0, w, 0.053, 0.055, iron)
      k.box(-w / 2, 0.889, 0, 0.082, 1.862, 0.082, iron)
      for (let j = 0; j < 13; j++) k.box(w * ((j + 0.5) / 13 - 0.5), 1.492, 0, 0.026, 0.642, 0.026, iron)
    })
    yield
    const p = prep
    pave(
      k,
      [
        p(0.8, 7.63),
        p(0.83, 0.44),
        p(5.29, 0.46),
        p(5.41, 1.336),
        p(11.32, 1.368),
        p(11.36, 2.79),
        p(15.91, 2.8),
        p(16.43, 6.68),
        p(12.73, 9.31),
        p(6.07, 9.36),
      ],
      0.016,
      'asphalt:#8d867e'
    )
    for (const u of [1.37, 2.61, 3.91, 8.23, 9.51, 10.77, 15.86, 16.97, 18.06, 19.24])
      shrub(k, ...p(u, u < 11 ? 0.49 : 3.939), 0.667, '#557444')
    yield* paintYard(k, grounds)
  },
} satisfies Place
