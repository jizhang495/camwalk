import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  lights,
  opening,
  pipe,
  sill,
  slope,
  verge,
  wall,
  type Bands,
  type Opening,
  type Site,
} from '../regional/gwydirParts'
import { coat, panel, sheet } from '../regional/homeFinish'
import { shopDoors } from '../regional/newmarketStores'
import { facultyBlock } from './aruCampus'
import { clearPane } from './norfolkJoinery'
import type { BuildingDetail } from './types'

const casing = '#ede9db'
const brick = coat('brick:#a35943')
const gault = coat('gault:#cbaf86')
const blue = 'metal:#1a345a'
const graphite = 'metal:#2a2f33'
const bands: Bands = [
  [2.306, brick],
  [5.608, gault],
  [5.818, brick],
  [8.753, gault],
  [8.946, brick],
  [14.5, gault],
]
const left = 13.618,
  right = 19.39
const middle = (left + right) / 2,
  offset = 1.224

// Cream stock brick above the darker base. The toothed red jambs also
// turn onto the short sides of the stair tower.
function quoins(k: Kit, w: number, high: number) {
  for (const side of [0, w]) {
    const d = side === 0 ? 1 : -1
    panel(k, side + d * 0.103 - 0.109, side + d * 0.103 + 0.109, 2.303, high, 0.018, brick)
    const n = Math.floor((high - 2.31) / 0.427)
    for (let i = 0; i < n; i++) {
      const y = 2.305 + i * 0.427
      panel(k, side + d * 0.241 - 0.058, side + d * 0.241 + 0.058, y, y + 0.214, 0.024, brick)
    }
  }
}

// On the passage the lower lights have pale folding grilles, visible
// through the sash. The residents' rooms behind remain private.
function bedroom(k: Kit, o: Opening) {
  lights(k, o, { frame: casing, parts: 1, transom: o.low + (o.low < 1 ? 0.863 : 1.062) })
  sill(k, o, casing, 0.056, 0.061, 0.089)
  if (o.low > 1) {
    panel(k, o.x - o.w / 2 - 0.045, o.x + o.w / 2 + 0.045, o.top, o.top + 0.134, 0.013, brick)
    return
  }
  for (let i = -2; i <= 2; i++) {
    const x = o.x + i * 0.208
    sheet(k, x - 0.009, x + 0.009, o.low + 0.059, o.top - 0.058, -o.deep + 0.016, '#bbbaaa')
    for (const y of [o.low + 0.453, o.low + 1.119])
      for (const s of [-1, 1]) {
        const u = x + s * 0.088
        k.tri([x, y - 0.231, -0.073], [u - 0.007, y, -0.073], [u + 0.007, y, -0.073], '#c1bdac')
        k.tri([x, y + 0.231, -0.073], [u + 0.007, y, -0.073], [u - 0.007, y, -0.073], '#c1bdac')
      }
  }
}

function wings(k: Kit, s: Site) {
  for (const [start, end, xs, heights] of [
    [
      0,
      left,
      [1.528, 3.839, 6.613, 9.089, 11.888],
      [
        [0, 9.673],
        [0.353, 9.37],
        [11.84, 9.37],
        [left, 11.248],
      ],
    ],
    [
      right,
      s.width,
      [20.296, 22.791, 24.441, 27.783, 30.468, 32.277],
      [
        [0, 11.253],
        [1.78, 9.37],
        [s.width - right, 9.37],
      ],
    ],
  ] as [number, number, number[], Vec2[]][]) {
    const ops = xs.flatMap((x) =>
      [0.436, 3.506, 6.658].map((y) => opening(x - start, 1.097, y, y + 1.462, 0.108))
    )
    wall(k, s, [start, 0], [end, 0], { tops: heights, bands, ops }, (w) => {
      for (const o of ops) bedroom(k, o)
      const x = start ? 0.088 : w - 0.099
      pipe(k, x, -0.633, 10.988, 0.071, graphite, 0.061)
      const a = start ? 1.76 : 0.34,
        b = start ? w : 11.86
      k.box((a + b) / 2, 9.354, 0.087, b - a, 0.137, 0.194, graphite)
      for (let x = a + 0.31; x < b; x += 0.641) k.box(x, 9.225, 0.125, 0.066, 0.154, 0.315, '#834632')
    })
  }

  // The visible end gable has one high opening and a bank of three
  // lower windows. The short return at the far end retains its door.
  const face: Vec2[] = [
    [0, 9.44],
    [5.406, 14.084],
    [10.689, 9.546],
  ]
  const ops = [1.77, 5.422, 8.899].flatMap((x) =>
    [0.439, 3.489].map((y) => opening(x, 1.197, y, y + 1.62, 0.108))
  )
  const stair = opening(5.403, 1.284, 6.758, 11.354, 0.142)
  wall(k, s, s.ring[5], s.ring[6], { tops: face, bands, ops: [...ops, stair] }, (w) => {
    quoins(k, w, 9.407)
    verge(k, face, 0.052, graphite, 0.094, 0.182)
    for (const o of ops) bedroom(k, o)
    lights(k, stair, { frame: casing, parts: 2, bars: 4 })
    for (const d of [-1, 1]) k.box(stair.x + d * 0.717, 8.971, 0.013, 0.159, 5.363, 0.06, brick.tint)
  })
}

// University photographs of the entrance hall show the tile border,
// two off-white columns, the dark blue boards and a lift opposite.
// https://www.aru.ac.uk/student-life/accommodation/accommodation-in-cambridge/swinhoe-hall
function lobby(k: Kit, y: number) {
  const edge = '#315070'
  k.box(0, y - 0.064, -2.591, 5.728, 0.129, 5.169, '#c9c0a9')
  k.box(0, 2.648, -2.591, 5.728, 0.112, 5.169, '#b6b2a7')
  k.box(0, 1.136, -5.118, 5.74, 3.269, 0.149, '#a6886c')
  for (const s of [-1, 1]) {
    k.box(2.809 * s, 1.133, -2.591, 0.112, 3.172, 5.16, '#938776')
    k.box(1.889 * s, 1.139, -2.964, 0.296, 3.192, 0.293, casing)
    k.box(1.912 * s, y + 0.004, -2.426, 0.107, 0.012, 4.805, edge)
    k.box(1.688 * s, 1.283, -5.011, 1.405, 1.064, 0.041, blue)
    for (let i = -1; i <= 1; i++) {
      const x = 1.691 * s + i * 0.377
      k.box(x, 1.416, -4.989, 0.323, 0.349, 0.014, i ? '#dfd5bf' : '#bd8155')
    }
    k.box(0.361 * s, 0.787, -5.025, 0.696, 2.199, 0.108, 'metal:#929492')
    k.box(0.911 * s, 2.579, -2.758, 1.211, 0.048, 0.329, 'light:#ffffec')
  }
  // The glazed internal door and noticeboard are also visible at
  // a shallow angle through the paired outer leaves.
  k.at(-2.748, 0, -1.442, Math.PI / 2, () => {
    k.box(0, y + 1.107, 0.019, 1.833, 2.214, 0.034, '#654d38')
    k.box(0, y + 1.072, 0.046, 1.715, 2.143, 0.027, 'glass:#46535a')
    for (const x of [-0.83, 0, 0.83]) k.box(x, y + 1.073, 0.078, 0.065, 2.138, 0.064, casing)
    k.box(0, y + 0.702, 0.079, 1.703, 0.082, 0.061, casing)
    k.box(1.627, 1.174, 0.042, 0.979, 1.113, 0.062, blue)
    for (const x of [1.417, 1.829]) k.box(x, 1.259, 0.083, 0.34, 0.493, 0.024, '#d3c3a9')
  })
  k.box(0, y + 0.004, -4.754, 3.811, 0.012, 0.104, edge)
  k.box(-1.317, 0.384, -4.69, 0.769, 1.369, 0.377, 'metal:#ac3430')
  k.box(-1.317, 0.877, -4.485, 0.236, 0.199, 0.045, '#d7ccb4')
}

function hood(k: Kit) {
  // Three steel frames. The lower ends stand in the planted beds
  // either side of the walk. The upper pitches are glazed.
  for (const z of [0.132, 0.998, 1.86]) {
    for (const d of [-1, 1]) {
      const dy = 3.055,
        dx = d * 1.991
      k.box(dx / 2, 1.6465, z, 0.121, Math.hypot(dx, dy), 0.141, blue, 0, 0, Math.atan2(dx, dy))
      if (z > 1.8)
        k.box(
          dx / 2,
          1.6465,
          z + 0.083,
          0.065,
          Math.hypot(dx, dy),
          0.047,
          'metal:#9fa5a4',
          0,
          0,
          Math.atan2(dx, dy)
        )
    }
  }
  for (const d of [-1, 1]) {
    k.box(1.051 * d, 1.561, 0.952, 0.127, 0.174, 1.936, blue)
    k.box(0.531 * d, 2.372, 0.972, 0.041, 1.931, 1.896, clearPane, 0, 0, Math.atan2(d * 1.064, 1.611))
  }
  k.box(0, 3.164, 0.962, 0.148, 0.115, 1.913, blue)
}

function doorTower(k: Kit, s: Site) {
  const z = offset,
    a: Vec2 = [left, z],
    b: Vec2 = [right, z]
  const y = s.grade(middle, z + 0.128) + 0.01
  const w = right - left
  const gable: Vec2[] = [
    [0, 11.257],
    [w / 2, 14.287],
    [w, 11.25],
  ]
  const doors = opening(w / 2, 2.134, y, 1.987, 0.095)
  const stair = opening(w / 2, 2.97, 3.566, 12.907, 0.147)
  wall(k, s, a, b, { tops: gable, bands, ops: [doors, stair] }, () => {
    quoins(k, w, 11.223)
    shopDoors(k, doors, casing, y + 2.001)
    sheet(k, w / 2 - 1.061, w / 2 + 1.061, y + 0.04, y + 0.76, -0.035, casing)
    lights(k, stair, { frame: casing, parts: 4, glass: 'glass:#62717a' })
    for (const base of [5.011, 8.173, 11.338])
      for (let j = -2; j < 2; j++) {
        const x = w / 2 + j * 0.715 + 0.033
        sheet(k, x, x + 0.667, base, Math.min(base + 1.667, stair.top - 0.029), -0.081, 'metal:#cecbbf')
      }
    // The two outer casements stand open below the first opaque strip.
    for (const d of [-1, 1]) {
      const x = w / 2 + d * 1.066
      k.at(x, 0, 0, 0, () => {
        k.box(0, 4.298, 0.095, 0.65, 1.35, 0.026, clearPane, -0.302)
        for (const dx of [-0.321, 0.321]) k.box(dx, 4.298, 0.095, 0.038, 1.353, 0.043, casing, -0.302)
        k.box(0, 3.659, 0.297, 0.679, 0.044, 0.063, casing, -0.302)
      })
    }
    for (const x of [w / 2 - 1.639, w / 2 + 1.639]) panel(k, x - 0.092, x + 0.092, 2.303, 12.459, 0.018, brick)
    verge(k, gable, 0.109, graphite, 0.138, 0.216)
    k.box(w - 0.653, 1.627, 0.038, 0.754, 0.758, 0.065, casing)
    k.box(w - 0.653, 1.627, 0.083, 0.723, 0.729, 0.042, '#243e65')
    k.sign(w - 0.653, 1.523, 0.117, 0.692, 0.176, 'Swinhoe House', 'transparent', '#e7e3d8', 0, {
      border: false,
    })
    k.cyl(w - 1.095, 2.465, 0.112, 0.131, 0.131, 0.461, 'metal:#696969', 9)
    k.at(w / 2, 0, 0, 0, () => {
      lobby(k, y)
      hood(k)
    })
  })
  wall(k, s, [left, 0], a, { tops: 11.258, bands })
  wall(k, s, b, [right, 0], { tops: 11.25, bands })
  for (const x of [left, right]) {
    const h = x === left ? 11.258 : 11.25
    slope(
      k,
      s,
      [
        [x, h, -0.02],
        [middle, 14.295, -0.02],
        [middle, 14.295, z + 0.16],
        [x, h, z + 0.16],
      ],
      coat('slate:#5f626a'),
      h
    )
  }
}

export default {
  id: 'w135077613',
  name: 'Swinhoe House',
  view: [1139.194, 98.271, 1149.593, 113.311, 3.7743],
  mass(k, site) {
    return facultyBlock(k, site, 7, [5, 7], (s) => {
      wings(k, s)
      doorTower(k, s)
    })
  },
} satisfies BuildingDetail
