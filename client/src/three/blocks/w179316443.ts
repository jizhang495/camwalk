import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched, sheet, stack, type P3 } from '../regional/placeParts'
import { entrance, run } from './grantchesterCottages'
import { plainSash, sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The three dormers, shutters and 1910 porch on the view across
// Grantchester Meadows. The lower wall is partly screened by a clipped hedge.
// https://www.geograph.org.uk/photo/5234104
// https://historicengland.org.uk/listing/the-list/list-entry/1331091
const width = 14.074
const depth = 7.931
const eaves = 6.142
const ridge = 9.574
const brick = 'gault:#988567'
const slate = 'slate:#5b5b52'
const clay = 'agedClay:#61443a'
const white = '#eee7d7'
const lead = 'metal:#47433e'
const bays = [3.449, 7.133, 10.641]

function mansard(k: Kit) {
  const profile = [
    [eaves - 0.217, 0.137],
    [8.439, -1.286],
    [ridge, -depth / 2],
    [8.439, -depth + 1.286],
    [eaves - 0.217, -depth - 0.137],
  ]
  for (let i = 1; i < profile.length; i++) {
    const [h, z] = profile[i - 1],
      [y, v] = profile[i]
    const a = -0.103,
      b = width + 0.103
    sheet(
      k,
      [
        [a, h, z],
        [b, h, z],
        [b, y, v],
        [a, y, v],
      ],
      clay
    )
    for (const x of [0, width]) k.tri([x, eaves - 0.22, -depth / 2], [x, h, z], [x, y, v], brick)
  }
  for (const z of [0.042, -depth - 0.042]) {
    k.box(width / 2, 5.866, z, width + 0.197, 0.132, 0.225, 'gault:#cbba9a')
    k.box(width / 2, 5.941, z, width + 0.233, 0.072, 0.25, lead)
  }
  k.box(width / 2, ridge, -depth / 2, width + 0.311, 0.134, 0.209, 'agedClay:#775645')
  for (const x of [0.353, width - 0.361]) stack(k, x, -depth / 2, 8.632, 10.183, brick, 2)
}

function dormer(k: Kit, x: number) {
  const h = 7.648
  k.box(x, 7.064, -1.149, 1.331, 1.176, 1.617, white)
  k.box(x, 7.113, -0.328, 1.139, 1.129, 0.078, 'glass:#494638')
  for (const s of [-1, 1]) {
    k.box(x + s * 0.555, 7.115, -0.265, 0.075, 1.138, 0.092, white)
    k.box(x, 7.105 + s * 0.538, -0.237, 1.184, 0.069, 0.103, white)
  }
  for (const u of [-0.283, 0, 0.283]) k.box(x + u, 7.108, -0.258, u ? 0.028 : 0.068, 1.056, 0.067, white)
  for (const y of [6.913, 7.284]) k.box(x, y, -0.241, 1.079, 0.029, 0.053, white)
  k.box(x, 6.531, -0.213, 1.281, 0.068, 0.231, white)
  k.at(x, 0, -1.147, Math.PI / 2, () =>
    pitched(k, {
      w: 0.807,
      d: 0.663,
      eaves: h,
      ridge: 8.381,
      over: 0.081,
      verge: 0.126,
      wall: brick,
      finish: clay,
      trim: lead,
    })
  )
}

function shuttered(k: Kit, x: number, y: number) {
  const frame = '#dcdacb'
  k.box(x, y, 0.009, 1.217, 1.837, 0.041, '#5c5649')
  sashWindow(k, x, y, 0.029, 1.108, 1.681, 3, white)
  k.box(x, y - 0.912, 0.073, 1.323, 0.089, 0.195, 'stone:#b9ac8c')
  for (const s of [-1, 1]) {
    const u = x + s * 0.844
    k.box(u, y, 0.038, 0.499, 1.792, 0.074, frame)
    for (const v of [-0.398, 0.409]) k.box(u, y + v, 0.088, 0.385, 0.711, 0.043, '#849086')
    for (let i = -3; i <= 3; i++) if (i) k.box(u, y + i * 0.221, 0.11, 0.364, 0.029, 0.018, '#a2afa3')
  }
}

function porch(k: Kit, x: number) {
  k.box(x, 1.214, 0.566, 2.047, 2.853, 1.136, brick)
  k.at(x, 0, 0.549, Math.PI / 2, () =>
    pitched(k, {
      w: 0.592,
      d: 1.022,
      eaves: 2.639,
      ridge: 3.243,
      over: 0.159,
      verge: 0.256,
      wall: brick,
      finish: slate,
      trim: lead,
    })
  )
  k.at(x, 0, 1.124, 0, () => entrance(k, 0, 0.136, '#47544a'))
  for (const s of [-1, 1]) k.box(x + s * 0.624, 2.883, 1.384, 1.467, 0.086, 0.104, white, 0, 0, -s * 0.53)
  k.box(x, 0.047, 1.323, 1.693, 0.177, 0.582, 'stone:#b5ab97')
}

function bay(k: Kit, x: number) {
  const sides: P3[] = [
    [-1.144, 0, 0],
    [-0.677, 0, 0.829],
    [0.677, 0, 0.829],
    [1.144, 0, 0],
  ]
  for (let i = 0; i < 3; i++) {
    const [a, , b] = sides[i],
      [u, , v] = sides[i + 1]
    const d = Math.hypot(a - u, b - v)
    k.at(x + (a + u) / 2, 0, (b + v) / 2, Math.atan2(b - v, u - a), () => {
      k.box(0, 1.097, -0.062, d + 0.036, 3.057, 0.142, brick)
      plainSash(k, 0, 1.785, 0.034, d - 0.178, 1.398)
      k.box(0, 2.634, 0.031, d + 0.139, 0.183, 0.192, white)
    })
    k.tri([x + a, 2.709, b], [x + u, 2.709, v], [x, 3.089, -0.027], slate)
  }
}

function wing(k: Kit, w: number) {
  const x = (width + w) / 2
  const d = 8.619
  k.box(x, 2.292, -d / 2, w - width + 0.021, 6.074, d, brick)
  k.at(x, 0, -d / 2, Math.PI / 2, () =>
    pitched(k, {
      w: d / 2,
      d: (w - width) / 2,
      eaves: 5.334,
      ridge: 7.613,
      over: 0.136,
      verge: 0.154,
      hips: [2.693, 2.343],
      wall: brick,
      trim: lead,
      finish: slate,
    })
  )
  shuttered(k, x, 4.156)
  plainSash(k, x, 1.675, 0.022, 1.041, 1.409)
  k.at(w, 0, 0, Math.PI / 2, () => {
    for (const u of [2.017, 4.314, 6.706])
      for (const y of [1.762, 4.081]) plainSash(k, u, y, 0.017, 0.959, 1.451)
  })
}

function rear(k: Kit) {
  // The highest ridge at the back runs west. The shallower additions
  // step down to a single-storey service range along the track.
  k.box(11.778, 2.632, -14.512, 7.995, 6.447, 13.239, brick)
  k.at(11.771, 0, -14.512, Math.PI / 2, () =>
    pitched(k, {
      w: 6.637,
      d: 3.992,
      eaves: 5.831,
      ridge: 8.544,
      over: 0.143,
      trim: lead,
      finish: clay,
      wall: brick,
    })
  )
  for (const z of [-12.83, -20.493]) stack(k, 11.715, z, 7.989, 9.472, brick, 2)
  k.at(7.771, 0, -21.042, -Math.PI / 2, () => {
    for (const u of [1.461, 4.527, 7.779, 10.744])
      for (const h of [1.648, 4.418]) plainSash(k, u, h, 0, 1.014, 1.331)
  })
  k.box(18.603, 1.261, -24.056, 5.872, 4.134, 12.681, brick)
  k.at(18.603, 0, -24.056, Math.PI / 2, () =>
    pitched(k, {
      w: 6.341,
      d: 2.936,
      eaves: 3.316,
      ridge: 5.178,
      over: 0.143,
      trim: lead,
      finish: clay,
      wall: brick,
    })
  )
  k.box(17.642, 1.268, -13.239, 3.731, 4.152, 9.31, brick)
  k.box(17.642, 3.409, -13.239, 3.971, 0.181, 9.576, slate)
  k.box(21.615, 1.386, -11.782, 4.476, 4.32, 3.517, brick)
  k.at(21.615, 0, -11.782, 0, () =>
    pitched(k, {
      w: 2.238,
      d: 1.755,
      eaves: 3.544,
      ridge: 5.164,
      over: 0.123,
      trim: lead,
      finish: clay,
      wall: brick,
    })
  )
  k.at(21.536, 0, -17.741, Math.PI / 2, () => {
    for (const [u, v] of [
      [1.485, 1.052],
      [5.538, 2.612],
      [10.172, 1.107],
    ]) {
      k.box(u, 1.241, 0.034, v, 2.611, 0.089, '#cecbbc')
      for (const s of [-1, 1]) k.box(u + (s * v) / 2, 1.248, 0.074, 0.071, 2.642, 0.062, lead)
      for (const y of [0.529, 2.034]) k.box(u, y, 0.098, v * 0.582, 0.053, 0.046, lead)
    }
  })
}

export default {
  id: 'w179316443',
  name: 'Merton House, Grantchester',
  view: [-1604.391, 2485.427, -1645.174, 2466.874, 4.551],
  wall: brick,
  roof: clay,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1646.021, 2464.132) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[4], p[5], (w) => {
        k.box(width / 2, (eaves - 0.862) / 2, -depth / 2, width, eaves + 0.862, depth, brick)
        mansard(k)
        for (const x of bays) {
          dormer(k, x)
          shuttered(k, x, 4.432)
        }
        k.box(width / 2, 3.026, 0.021, width, 0.242, 0.082, 'gault:#a69273')
        plainSash(k, bays[0], 1.797, 0.029, 1.109, 1.681)
        porch(k, bays[1])
        bay(k, bays[2])
        for (const x of [0.068, width - 0.112]) k.cyl(x, 2.609, 0.127, 0.052, 0.052, 6.276, lead, 8)
        k.at(0, 0, -depth, -Math.PI / 2, () => {
          for (const x of [1.747, 5.39]) for (const y of [1.767, 4.36]) plainSash(k, x, y, 0, 1.042, 1.445)
        })
        k.at(7.5, 0, -depth, Math.PI, () => {
          for (const x of [1.884, 5.417]) for (const y of [1.839, 4.47]) plainSash(k, x, y, 0, 1.118, 1.452)
        })
        wing(k, w)
        rear(k)
      })
    )
    return true
  },
} satisfies BuildingDetail
