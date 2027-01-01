import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { foliage, leafyShrub, leafSprays } from '../plants'
import { panel } from '../wallPanel'
import { glazed, houseDoor, pitched, sheet, stack, type P3 } from './placeParts'

// The two rendered houses on the west bend. Jo Edkins, 18 April 2019.
// Use the newer white joinery and tile finish at No.18 from Bidwells
// CAM240284. The aerial view also shows the rear range and studio.
const lime = 'render:#f1ebd3'
const buff = 'mixedStock:#ffdfb3:#b9aa92:0.64'
const ink = '#292827'
const slate = 'slate:#706e69'
const painted = '#eeeae1'
const cover = 'thatch:#585149'
const cut = 'thatch:#403b33'
const crest = 'thatch:#655c51'
const board = 'weatheredOak:#302e2a'
const tiles = 'plainClay:#b17a53'

function light(k: Kit, x: number, y: number, w: number, h: number, n: number, frame = painted) {
  glazed(k, x, y, w, h, { frame, lights: n, transom: 0.506, sill: frame })
  for (const t of [0.256, 0.756]) panel(k, x, y + h * t, 0.046, w - 0.053, 0.024, frame)
}

function boards(k: Kit, x: number, w: number, h: number) {
  k.box(x, (h - 0.337) / 2, 0.019, w, h + 0.337, 0.05, board)
  for (let i = 0; i < h / 0.165; i++) panel(k, x, i * 0.165, 0.047, w, 0.017, '#151516')
}

function westGable(k: Kit) {
  k.tri([-2.55, 2.873, 0], [2.55, 2.873, 0], [0, 6.843, 0], lime)
  for (const side of [-1, 1]) {
    k.box(side * 1.28, 4.763, 0.038, 4.683, 0.161, 0.145, ink, 0, 0, -side * 0.971)
    k.box(side * 0.253, 5.494, 0.021, 0.157, 0.141, 0.053, ink)
    for (const p of [0.92, 2.179]) k.box(side * p, 2.814, 0.098, 0.069, 0.191, 0.219, ink, 0.33)
  }
  k.box(0, 2.913, 0.11, 5.173, 0.061, 0.368, 'metal:#554c43')
  light(k, 0, 3.197, 0.802, 1.144, 4)
}

const dormers = [3.539, 8.493, 13.357]

function dormer(k: Kit, x: number) {
  k.at(x, 0, 0.013, 0, () => {
    k.box(0, 3.442, -0.721, 1.377, 1.333, 1.439, lime)
    light(k, 0, 3.027, 1.226, 0.987, 2)
    k.at(0, 0, -0.666, Math.PI / 2, () =>
      pitched(k, {
        w: 0.679,
        d: 0.742,
        eaves: 4.041,
        ridge: 4.811,
        finish: 'agedClay:#91613f',
        wall: lime,
        over: 0.063,
        verge: 0.054,
        trim: '#7d654a',
      })
    )
    // The small, tiled outfalls either side are distinct from the
    // thicker reed sweep that meets them halfway up the cheeks.
    for (const side of [-1, 1]) {
      const a = side * 0.688,
        b = side * 0.931
      const tile: P3[] = [
        [a, 2.891, 0.498],
        [b, 2.891, 0.498],
        [b, 4.109, -0.539],
        [a, 4.109, -0.539],
      ]
      sheet(k, side > 0 ? tile : tile.reverse(), 'agedClay:#83563b')
      const lip: P3[] = [
        [a, 2.891, 0.498],
        [b, 2.891, 0.498],
        [b, 2.819, 0.498],
        [a, 2.819, 0.498],
      ]
      sheet(k, side > 0 ? lip.reverse() : lip, cut)
    }
  })
}

// Carry the thick lip over the verge, round the low eaves and into the
// dormer cuts. All dimensions, including UVs on the roof, are in metres.
function thatch(k: Kit) {
  const left = -0.367,
    right = 16.207,
    mid = -2.55
  for (const side of [-1, 1]) {
    function strip(a: number, b: number, low: number, high: number, y: number, h: number, tint: string) {
      const z = mid + side * low,
        v = mid + side * high
      const points: P3[] = [
        [a, y, z],
        [b, y, z],
        [b, h, v],
        [a, h, v],
      ]
      sheet(k, side < 0 ? points.reverse() : points, tint)
    }
    const drop = (a: number, b: number) => {
      strip(a, b, 3.162, 3.082, 2.93, 3.126, cover)
      strip(a, b, 3.082, 1.572, 3.126, 5.071, cover)
      strip(a, b, 3.158, 3.162, 2.768, 2.93, cut)
      strip(a, b, 2.424, 3.158, 2.754, 2.768, cut)
    }
    let start = left
    if (side > 0)
      for (const x of dormers) {
        drop(start, x - 0.866)
        // Continue the thatch behind the dormer gable and close the
        // exposed sides of the eaves down to the tiled outfalls.
        strip(x - 0.866, x + 0.866, 2.493, 1.572, 3.885, 5.071, cover)
        for (const sign of [-1, 1]) {
          const u = x + sign * 0.866
          const cheek: P3[] = [
            [u, 2.768, 0.608],
            [u, 2.93, 0.612],
            [u, 3.126, 0.532],
            [u, 3.885, -0.057],
            [u, 3.543, -0.126],
            [u, 2.754, -0.126],
          ]
          sheet(k, sign > 0 ? cheek : cheek.reverse(), cut)
        }
        start = x + 0.866
      }
    drop(start, right)
    strip(left, right, 1.572, 0, 5.071, 6.979, cover)
    strip(left, right, 0.66, 0.675, 6.194, 6.374, cut)
    strip(left, right, 0.675, 0.16, 6.374, 7.073, crest)
    // Raised points at both gables. Finish the thick ends even below
    // the ridge, since the first approach is almost along the road.
    for (const x of [left, right]) {
      const end = x < 0 ? -0.017 : 15.857,
        inward = x < 0 ? 1 : -1
      const point = (d: number, y: number): P3 => [x, y, mid + side * d]
      sheet(k, [point(3.162, 2.768), point(3.162, 2.93), point(0, 6.979), point(0, 6.51)], cut)
      sheet(k, [point(3.162, 2.768), point(0, 6.51), [end, 6.51, mid], [end, 2.768, mid + side * 3.162]], cut)
      const peak: P3 = [end + inward * 0.494, 7.617, mid]
      sheet(k, [point(0.085, 6.991), [end + inward * 1.082, 6.994, mid + side * 0.144], peak], crest)
      sheet(k, [point(0.085, 6.991), point(0.547, 6.484), peak], crest)
    }
  }
  k.rod(left, 7.021, mid, right, 7.021, mid, 0.162, crest, 10)
}

export function thatchedCottage(k: Kit) {
  k.box(7.92, 1.296, -2.55, 15.84, 3.195, 5.1, lime)
  boards(k, 7.92, 15.84, 1.716)
  k.at(0, 0, 0.057, 0, () => {
    for (const x of [3.504, 7.318, 12.37]) light(k, x, 0.966, 1.059, 1.048, 3)
    for (const x of [1.987, 8.83, 13.871]) {
      k.box(x, 1.054, 0, 0.881, 1.957, 0.055, '#e4e1d4')
      k.box(x, 2.064, 0.019, 0.992, 0.088, 0.158, 'stone:#afa995')
      k.box(x, 0.041, 0.132, 0.953, 0.142, 0.317, 'stone:#ada38d')
      k.box(x + 0.29, 1.014, 0.044, 0.043, 0.091, 0.048, 'metal:#898579')
    }
  })
  for (const side of [-1, 1]) {
    k.at(side < 0 ? 0 : 15.84, 0, -2.55, (side * Math.PI) / 2, () => {
      boards(k, 0, 5.1, 1.716)
      westGable(k)
      for (const x of [-1.203, 0.756])
        k.at(x * side, 0, 0.051, 0, () => glazed(k, 0, 1.521, 0.302, 0.666, { lights: 1 }))
    })
  }
  for (const x of dormers) dormer(k, x)
  thatch(k)
  k.at(5.978, 0, -2.561, Math.PI / 2, () => stack(k, 0, 0, 6.316, 8.117, 'stock:#aa9880', 2))
  // Lower, boarded return on the garden side in the oblique photograph.
  k.box(7.92, 1.006, -6.265, 15.84, 2.568, 2.33, board)
  sheet(
    k,
    [
      [15.957, 2.315, -7.514],
      [-0.118, 2.315, -7.514],
      [-0.118, 2.983, -4.96],
      [15.957, 2.983, -4.96],
    ],
    slate
  )
  for (const x of [0, 15.84]) {
    sheet(
      k,
      [
        [x, 2.289, -7.43],
        [x, 2.927, -5.1],
        [x, 2.289, -5.1],
      ],
      board
    )
  }
  k.at(7.92, 0, -7.43, Math.PI, () => {
    for (const x of [-5.551, -1.739, 3.112, 6.183]) glazed(k, x, 0.925, 1.016, 1.012, { transom: 0.57 })
  })
}

function vine(k: Kit) {
  const wood = 'bark:#534331',
    rand = rng(150904762),
    green = foliage('#7e9246')
  k.rod(4.858, 0, 0.235, 4.619, 1.893, 0.199, 0.053, wood, 6)
  for (const x of [1.03, 3.12, 4.605, 6.253, 8.842]) {
    k.rod(4.619, 1.882, 0.199, x, 2.659, 0.151, 0.031, wood, 6)
    for (let j = 0; j < 3; j++) {
      const u = x - 0.539 + j * 0.537,
        y = 2.479 + rand(0.331)
      k.rod(x, 2.659, 0.151, u, y, 0.223, 0.018, wood, 5)
      leafyShrub(k, [u, y - 0.397, 0.235], 0.887, 0.965, green, { seed: rand(6), cards: 28 })
      leafSprays(k, [u, y, 0.264], 0.529, green, rand, 34)
    }
  }
}

function rearWing(k: Kit) {
  const frame = 'weatheredOak:#30261e'
  k.box(3.6, 2.213, -7.969, 5.48, 5.031, 4.182, buff)
  k.at(3.6, 0, -6.543, Math.PI / 2, () =>
    pitched(k, {
      w: 3.517,
      d: 2.74,
      eaves: 4.696,
      ridge: 7.326,
      over: 0.172,
      verge: 0.101,
      wall: 'herringbone:#d8bc96',
      finish: 'agedClay:#926849',
      trim: frame,
    })
  )
  k.at(3.6, 0, -10.06, Math.PI, () => {
    panel(k, 0, 3.51, 0.016, 5.414, 2.414, 'herringbone:#ffe4b6')
    for (let i = -6; i <= 6; i++) {
      const start = 2.32,
        top = 7.265 - Math.abs(i) * 0.429
      k.box(i * 0.446, (start + top) / 2, 0.061, 0.084, top - start, 0.081, frame)
    }
    for (const y of [2.318, 4.695]) k.box(0, y, 0.068, 5.46, 0.091, 0.092, frame)
    k.box(0, 6.061, 0.067, 2.817, 0.088, 0.101, frame)
    for (const side of [-1, 1]) k.box(side * 1.663, 3.501, 0.073, 3.02, 0.073, 0.083, frame, 0, 0, side * 0.842)
    light(k, 0.57, 0.827, 1.656, 1.107, 3, ink)
    k.at(0, 0, 0.11, 0, () => light(k, 0, 3.461, 0.833, 1.135, 2, ink))
  })
}

export function datedCottage(k: Kit) {
  const trim = 'weatheredOak:#564633'
  k.box(6.94, 2.233, -2.939, 13.88, 5.028, 5.878, buff)
  k.box(6.94, 2.208, -0.004, 13.88, 5.061, 0.074, lime)
  k.box(6.94, 0.133, 0.028, 13.887, 0.913, 0.081, 'render:#414242')
  k.at(6.94, 0, -2.939, 0, () =>
    pitched(k, {
      w: 6.94,
      d: 2.939,
      eaves: 4.766,
      ridge: 7.422,
      finish: tiles,
      wall: lime,
      over: 0.162,
      verge: 0.097,
      trim,
    })
  )
  for (const side of [-1, 1]) {
    const x = side < 0 ? -0.011 : 13.891
    k.box(x, 2.222, -2.939, 0.039, 5.053, 5.878, lime)
    k.box(x, 0.134, -2.939, 0.067, 0.914, 5.878, 'render:#414242')
  }
  k.at(0, 0, 0.052, 0, () => {
    for (const [x, w, n] of [
      [2.863, 1.447, 4],
      [8.297, 1.865, 5],
      [11.869, 0.985, 3],
    ]) {
      light(k, x, 3.188, w, 1.045, n)
      light(k, x, 0.832, w, 1.229, n)
    }
    light(k, 6.073, 3.146, 0.389, 1.117, 1)
    houseDoor(k, 5.849, 0.082, 'enamel:#353a36', trim)
    k.cyl(9.957, 2.271, 0.095, 0.055, 0.055, 4.723, 'metal:#393a37', 8)
    vine(k)
  })
  k.at(9.873, 0, -5.878, Math.PI, () => {
    for (const y of [1.059, 3.556]) {
      light(k, -2.202, y, 1.974, 0.937, 4, ink)
      light(k, 1.856, y, 0.784, 0.931, 2, ink)
    }
    houseDoor(k, 0, 0.027, 'enamel:#423a35', trim)
  })
  rearWing(k)
  const chimney = 'brick:#8a654f:#997e61:0.64'
  k.box(2.611, 6.823, -3.071, 1.491, 1.575, 1.399, chimney)
  for (const x of [2.243, 2.985])
    for (const z of [-2.732, -3.449]) {
      k.at(x, 0, z, Math.PI / 4, () => {
        k.box(0, 7.821, 0, 0.484, 1.187, 0.48, chimney)
        k.box(0, 8.394, 0, 0.537, 0.151, 0.557, chimney)
        k.cyl(0, 8.693, 0, 0.104, 0.119, 0.521, 'plainClay:#a85e43', 8)
      })
    }
  stack(k, 13.57, -3.103, 6.685, 7.881, buff, 1)
}

export function studio(k: Kit) {
  k.box(0, 1.114, 0, 6.043, 2.89, 7.36, board)
  k.at(0, 0, 0, Math.PI / 2, () =>
    pitched(k, {
      w: 3.68,
      d: 3.021,
      eaves: 2.556,
      ridge: 5.532,
      finish: 'plainClay:#835844',
      wall: board,
      over: 0.136,
      verge: 0.134,
      trim: ink,
    })
  )
  k.at(0, 0, -3.68, Math.PI, () => {
    boards(k, 0, 6.043, 2.552)
    for (const side of [-1, 1]) {
      k.box(side * 0.459, 3.12, 0.027, 0.823, 1.166, 0.044, 'glass:#47595a')
      sheet(
        k,
        [
          [side * 0.048, 3.68, 0.052],
          [side * 1.091, 3.68, 0.052],
          [side * 0.048, 4.886, 0.052],
        ],
        'glass:#47595a'
      )
    }
    k.at(0, 0, 0.063, 0, () => glazed(k, 0, 0.198, 3.973, 1.923, { lights: 4, frame: ink }))
  })
}
