import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { leafCard } from '../plants'
import { pitched, sheet } from '../regional/placeParts'
import { entrance, lights, lime, ridge, run, slope, stack, wall } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// White Cottage, High Street. https://www.geograph.org.uk/photo/5002410
// gives the three shuttered sashes and open porch. /6277567 and /6472385
// show the small end light and the square stack above the clipped yew.
const straw = 'thatch:#484038'
const cream = '#d5cebc'
const oak = '#705641'
const eaves = 4.373
const depth = 7.02
const high: Vec2 = [7.306, -depth / 2]
const low: Vec2 = [eaves, 0.428]

function porch(k: Kit) {
  entrance(k, 0, 0.078, '#715644')
  k.box(0, -0.073, 0.624, 1.519, 0.268, 1.265, 'brick:#a68367')
  for (const s of [-1, 1]) {
    const x = s * 0.686
    for (const z of [0.167, 1.112]) {
      k.box(x, 1.043, z, 0.106, 2.051, 0.113, oak)
      k.box(x, 0.169, z, 0.171, 0.249, 0.172, 'stone:#a49579')
    }
    k.box(x, 2.088, 0.634, 0.145, 0.136, 1.311, oak)
    k.rod(x, 1.765, 1.112, x, 2.083, 0.737, 0.049, oak, 5)
    // The gable is open, including the space above the tie.
    k.box(s * 0.385, 2.431, 1.227, 1.158, 0.117, 0.133, oak, 0, 0, -s * 0.799)
    k.box(s * 0.172, 2.354, 1.199, 0.483, 0.056, 0.076, oak, 0, 0, s * 0.784)
    k.rod(x, 0.048, 1.184, x + s * 0.042, 1.462, 1.219, 0.017, '#4c4731', 5)
    for (let i = 0; i < 13; i++) {
      const t = i / 12
      const a = x + 0.102 * Math.sin(4.4 * i) - s * Math.max(0, t - 0.78)
      const y = 0.256 + 1.908 * t
      leafCard(
        k,
        (u, v) => [a + 0.147 * u + s * 0.139 * v, y + 0.259 * v, 1.241 + 0.061 * u],
        i % 3 ? '#727639' : '#848341'
      )
    }
  }
  k.box(0, 2.104, 1.109, 1.425, 0.139, 0.103, oak)
  for (const s of [-1, 1]) {
    const points: [number, number, number][] = [
      [s * 0.882, 2.063, 1.326],
      [s * 0.882, 2.063, 0],
      [0, 2.949, 0],
      [0, 2.949, 1.326],
    ]
    sheet(k, s > 0 ? points : points.reverse(), 'agedClay:#735849')
    k.box(s * 0.836, 2.019, 0.641, 0.081, 0.107, 1.347, oak)
  }
  k.rod(0, 2.951, 0, 0, 2.951, 1.355, 0.058, '#887461', 7)
}

function facade(k: Kit, w: number) {
  wall(k, 1.54, w, eaves, 0.169)
  for (const x of [4.21, 7.31, 9.25, 12.12]) lights(k, x, 4.084, 1.088, 1.082, 4, cream)
  for (const x of [4.12, 7.27, 12.07]) {
    lights(k, x, 1.993, 1.178, 1.154, 4, cream)
    k.box(x, 2.075, 0.084, 1.459, 0.062, 0.168, '#a39880')
    for (const s of [-1, 1]) {
      // The right jamb of the central sash meets the porch.
      if (x === 7.27 && s === 1) continue
      k.box(x + s * 0.904, 1.417, 0.055, 0.521, 1.142, 0.092, '#aba392')
      k.box(x + s * 0.904, 1.417, 0.104, 0.448, 1.071, 0.036, '#c1b8a6')
    }
  }
  k.at(8.64, 0, 0, 0, () => porch(k))
  for (const [x, top, r] of [
    [10.37, 3.512, 0.054],
    [10.893, 2.121, 0.033],
  ]) {
    k.cyl(x, top / 2 - 0.082, 0.11, r, r, top + 0.17, cream, 8)
    for (let y = 0.52; y < top; y += 1.33) k.cyl(x, y, 0.11, r + 0.019, r + 0.019, 0.069, cream, 8)
  }
  k.rod(10.37, 3.488, 0.11, 10.34, 3.837, 0.504, 0.055, cream, 8)
  k.cyl(10.34, 4.12, 0.504, 0.055, 0.055, 0.571, cream, 8)
  k.cyl(10.893, 2.01, 0.11, 0.134, 0.065, 0.185, cream, 7)
}

function thatch(k: Kit, w: number) {
  const a = 1.273,
    b = w + 0.221
  function half(left: number, right: number, chimney: number) {
    slope(k, left, right, low, high, straw)
    ridge(k, left, right, low, high, chimney, true)
    // Cut ends expose the thickness of the covering beyond the plaster.
    for (const x of [left, right]) {
      const u = x === left ? x + 0.486 : x - 0.719
      const ends: [number, number, number][] = [
        [x, low[0] - 0.299, low[1]],
        [x, high[0] - 0.299, high[1]],
        [x, ...high],
        [x, ...low],
      ]
      sheet(k, x === left ? ends.reverse() : ends, 'thatch:#524a40')
      sheet(
        k,
        [
          [x, low[0] - 0.304, low[1]],
          [u, low[0] - 0.304, low[1]],
          [u, high[0] - 0.304, high[1]],
          [x, high[0] - 0.304, high[1]],
        ],
        '#4f463c'
      )
    }
  }
  half(a, b, 5.646)
  k.at(w, 0, -depth, Math.PI, () => half(w - b, w - a, w - 5.646))
  k.rod(a, high[0] + 0.053, high[1], b, high[0] + 0.053, high[1], 0.119, 'thatch:#5b5143', 8)
  stack(k, 5.646, high[1], 8.908, 2, 'stock:#c6af92')
  for (const side of [-1, 1]) {
    const mid = 5.646 + side * 0.158
    k.cyl(mid, 9.198, high[1], 0.106, 0.127, 0.273, '#ac7355', 8)
    k.cyl(mid, 9.32, high[1], 0.129, 0.129, 0.063, '#a15f43', 8)
    k.cyl(mid, 9.353, high[1], 0.093, 0.093, 0.013, '#49342e', 8)
  }
  // Set the stack behind the taper of the southern gable. The lower
  // courses of brickwork are hidden under the straw on the road side.
  const x = w - 0.765
  k.box(x, 7.237, high[1], 0.891, 2.367, 0.813, 'stock:#ae9f88')
  for (const y of [7.493, 8.074, 8.366]) k.box(x, y, high[1], 1.007, 0.109, 0.924, 'stock:#c9b79d')
  for (const s of [-1, 1]) {
    const z = high[1] + s * 0.212
    k.cyl(x, 8.777, z, 0.105, 0.135, 0.709, '#d1c5aa', 8)
    k.cyl(x, 9.103, z, 0.137, 0.137, 0.074, '#c2b99e', 8)
    k.cyl(x, 9.143, z, 0.091, 0.091, 0.019, '#443f37', 8)
  }
}

function gable(k: Kit, w: number) {
  wall(k, 0, w, eaves, 0.176)
  k.tri([0, eaves, 0], [w, eaves, 0], [w / 2, high[0] - 0.195, 0], lime)
}

export default {
  id: 'w179316487',
  name: 'The White Cottage, Grantchester',
  view: [-1536.289, 2722.419, -1527.049, 2717.788, 2.747],
  wall: lime,
  roof: straw,
  eaves,
  roofRise: high[0] - eaves,
  mass(k, b) {
    const p = b.points
    const grade = k.scope === 'district' ? k.ground(-1527.28, 2717.812) - foundationLevel(b) : 0
    k.at(0, grade, 0, 0, () => {
      run(k, p[7], p[0], (w) => {
        facade(k, w)
        thatch(k, w)
        k.at(1.54, 0, -depth, -Math.PI / 2, () => gable(k, depth))
        // Low lean-to on the left of the garden elevation.
        wall(k, 0, 1.54, 2.256, 0.169)
        k.tri([0, 2.256, 0], [1.54, 2.256, 0], [1.54, 3.483, 0], lime)
        lights(k, 0.87, 1.953, 0.817, 0.987, 4, cream)
        k.box(0.812, 2.89, -3.511, 2.487, 0.153, 7.494, 'agedClay:#6b5449', 0, 0, 0.673)
        k.at(5.495, 0, -depth, Math.PI, () => {
          wall(k, 0, 3.955, eaves)
          wall(k, 3.955, 5.261, 2.476)
          k.tri([3.955, 2.476, 0], [5.261, 2.476, 0], [3.955, 3.483, 0], lime)
        })
      })
      run(k, p[0], p[1], (w) => {
        gable(k, w)
        lights(k, 5.193, 3.752, 0.961, 0.541, 2)
        k.box(w / 2, 4.064, 0.049, w + 0.107, 0.136, 0.147, cream)
        k.cyl(3.307, 4.478, 0.118, 0.117, 0.113, 0.109, '#d0a83b', 6, Math.PI / 2)
      })
      run(k, p[1], p[2], (w) => {
        wall(k, 0, w, eaves)
        for (const x of [2.317, 5.432, 8.063]) lights(k, x, 3.914, 1.018, 0.908)
      })
      // The lower rear roof turns with the mapped wing. The precise
      // join and the openings away from High Street are estimates.
      for (let i = 2; i < 7; i++)
        run(k, p[i], p[i + 1], (w) => {
          wall(k, 0, w, i === 6 ? 2.29 : 2.607)
          if (i === 4 || i === 5) lights(k, w / 2, 2.118, 1.062, 0.988)
        })
      run(k, p[5], p[4], (w) =>
        k.at(w / 2, 0, 3.583, Math.PI / 2, () =>
          pitched(k, {
            w: 3.729,
            d: w / 2 + 0.261,
            eaves: 2.603,
            ridge: 3.984,
            wall: lime,
            finish: 'agedClay:#6e5949',
          })
        )
      )
      run(k, p[7], p[0], () => k.box(2.938, 2.624, -8.94, 5.15, 0.217, 4.272, 'metal:#6d6e68'))
    })
    return true
  },
} satisfies BuildingDetail
