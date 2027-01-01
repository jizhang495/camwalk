import type { Kit } from '../kit'
import { glazed, pitched, sheet, type P3 } from '../regional/placeParts'
import { houseOrigin, houseYaw } from '../regional/places/plans/bakeHouse'
import { panel } from '../wallPanel'
import { sashWindow, plainSash } from './sashWindow'
import type { BuildingDetail } from './types'

// 1 Grantchester Road. NHLE 1331859, Jo Edkins 21 November 2019.
// +X runs south along the six-window front. The date of the earlier
// photograph matters: a brick garden wall now screens the south end.
const brick = 'mixedStock:#b99576:#a38b70:0.69'
const red = 'brick:#bc8263:#ae967f:0.58'
const clay = 'agedClay:#574739'
const coping = 'honedStone:#ada18b'
const joinery = '#dedbd0'
const pipe = 'metal:#433f39'
const width = 16.52
const depth = 8.49
const parapet = 8.121

function stack(k: Kit, x: number, z: number, top: number, count: number) {
  const length = count * 0.287 + 0.274
  k.box(x, (7.167 + top) / 2, z, 0.688, top - 7.167, length, brick)
  for (const y of [top - 0.451, top - 0.116, top - 0.046]) k.box(x, y, z, 0.748, 0.101, length + 0.102, red)
  for (let j = 0; j < count; j++) {
    const u = z + (j - (count - 1) / 2) * 0.287
    k.cyl(x, top + 0.271, u, 0.105, 0.122, 0.568, 'plainClay:#9f6050', 9)
    k.cyl(x, top + 0.531, u, 0.128, 0.124, 0.057, 'plainClay:#8d5544', 9)
    k.cyl(x, top + 0.562, u, 0.087, 0.085, 0.021, '#443832', 8)
  }
}

// The EA survey shows a narrow lead flat behind two short tiled pitches.
function roof(k: Kit) {
  const lower: P3[] = [
    [0.137, 7.661, -0.17],
    [16.377, 7.661, -0.17],
    [16.377, 7.661, -8.31],
    [0.137, 7.661, -8.31],
  ]
  const upper: P3[] = [
    [2.618, 10.51, -3.096],
    [14.012, 10.51, -3.096],
    [14.012, 10.261, -5.66],
    [2.618, 10.261, -5.66],
  ]
  sheet(k, upper, 'metal:#827f79')
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    sheet(k, [lower[i], lower[j], upper[j], upper[i]], clay)
    k.rod(...lower[i], ...upper[i], 0.077, 'plainClay:#936e53', 6)
    k.rod(...upper[i], ...upper[j], 0.079, 'plainClay:#976e57', 6)
  }
  for (const x of [3.342, 6.728, 10.175, 13.731]) {
    k.at(x, -0.141, -1.381, 0, () => {
      k.box(0, 8.54, -0.625, 1.157, 1.243, 1.261, 'render:#d3c7ac')
      k.at(0, 0, -0.614, Math.PI / 2, () =>
        pitched(k, {
          w: 0.631,
          d: 0.593,
          eaves: 9.144,
          ridge: 9.521,
          finish: clay,
          wall: 'render:#d5cdb8',
          over: 0.081,
          verge: 0.075,
        })
      )
      plainSash(k, 0, 8.58, 0.011, 0.831, 0.932)
    })
  }
  // Two low, lead-capped dormers also show on the garden slope in
  // the 2010 appraisal, behind the higher parapet of the canted bay.
  for (const x of [5.867, 8.911]) {
    k.at(x, 0, -7.766, Math.PI, () => {
      k.box(0, 8.613, -0.563, 1.237, 1.146, 1.154, 'render:#d9d3c2')
      k.box(0, 9.184, -0.478, 1.341, 0.121, 1.351, 'metal:#615b4f')
      glazed(k, 0, 8.319, 0.962, 0.782, { frame: joinery, lights: 3, transom: 0.5 })
    })
  }
  stack(k, 0.166, -1.578, 12.041, 5)
  stack(k, 11.371, -4.136, 12.286, 10)
}

function entrance(k: Kit) {
  const door = 'enamel:#6b3531'
  k.box(4.796, 2.223, -0.164, 1.179, 2.484, 0.121, 'weatheredOak:#563e33')
  k.box(4.796, 2.226, -0.094, 1.009, 2.339, 0.061, door)
  for (const x of [4.584, 5.003]) {
    panel(k, x, 2.856, -0.049, 0.343, 0.578, 'glass:#393f42')
    for (const y of [1.497, 2.151]) k.box(x, y, -0.048, 0.352, 0.516, 0.043, door)
  }
  k.box(4.783, 1.943, -0.025, 0.269, 0.074, 0.049, pipe)
  k.box(4.405, 2.106, -0.014, 0.062, 0.113, 0.083, 'metal:#c8ad79')
  k.box(4.796, 3.956, 0.128, 0.046, 0.048, 0.286, pipe)
  k.cyl(4.796, 3.862, 0.225, 0.051, 0.161, 0.148, pipe, 8)
  k.cyl(4.796, 3.736, 0.225, 0.094, 0.046, 0.118, 'glass:#ddd3bc', 8)
  k.box(3.925, 0.346, 0.981, 4.364, 1.18, 2.034, red)
  k.box(3.925, 0.956, 0.981, 4.458, 0.122, 2.121, coping)
  for (let i = 0; i < 5; i++) {
    const h = 0.849 - 0.149 * i
    k.box(6.274 + i * 0.314, h / 2 - 0.082, 0.981, 0.319, h + 0.164, 1.618, coping)
  }
  for (const z of [0.222, 1.786]) {
    for (let i = 0; i < 6; i++) {
      const h = 0.992 - i * 0.149
      k.box(6.086 + i * 0.314, h + 0.425, z, 0.034, 0.922, 0.035, pipe)
    }
    k.rod(6.065, 1.854, z, 7.711, 1.086, z, 0.028, pipe, 6)
  }
}

function westFront(k: Kit) {
  const pier = (l: number, r: number, y: number, h: number) =>
    k.box((l + r) / 2, y + h / 2, -0.118, r - l, h, 0.236, brick)
  // The lower pair flanking the central sash are narrower than the others.
  for (const upper of [false, true]) {
    const bays = upper
      ? [2.081, 4.796, 7.611, 10.358, 12.974, 15.515]
      : [2.081, 4.796, 6.882, 8.342, 9.723, 12.974, 15.515]
    const base = upper ? 4.18 : -0.36
    const top = upper ? parapet : 4.18
    let left = 0
    for (const x of bays) {
      const door = !upper && x === 4.796
      const narrow = x === 6.882 || x === 9.723
      const sill = upper ? 4.826 : door ? 1.01 : 1.282
      const head = upper ? 6.787 : 3.46
      const w = door ? 1.167 : narrow ? 0.621 : 1.217
      const a = x - w / 2,
        b = x + w / 2
      pier(left, a, base, top - base)
      pier(a, b, base, sill - base)
      pier(a, b, head, top - head)
      left = b
      k.box(x, head + 0.194, 0.011, w + 0.487, 0.388, 0.052, red)
      for (const side of [-1, 1])
        k.box(x + side * (w / 2 + 0.089), (sill + head) / 2, 0.005, 0.178, head - sill, 0.041, red)
      if (door) entrance(k)
      else {
        sashWindow(k, x, (sill + head) / 2, -0.136, w, head - sill, narrow ? 2 : 3, joinery)
        k.box(x, sill - 0.062, -0.014, w + 0.133, 0.12, 0.281, coping)
      }
    }
    pier(left, width, base, top - base)
  }
  for (const x of [0.193, 16.277]) {
    k.cyl(x, 3.659, 0.127, 0.066, 0.066, 7.693, pipe, 8)
    k.box(x, 7.438, 0.127, 0.161, 0.172, 0.175, pipe)
    for (const y of [0.61, 3.72, 6.424]) k.box(x, y, 0.087, 0.156, 0.054, 0.206, pipe)
  }
}

function gardenSash(k: Kit, x: number, y: number, w: number) {
  plainSash(k, x, y, 0.014, w, 1.93)
  for (const side of [-1, 1]) {
    panel(k, x + (side * w) / 6, y, 0.077, 0.026, 1.844, joinery)
    panel(k, x, y + side * 0.48, 0.078, w - 0.079, 0.025, joinery)
  }
  k.box(x, y - 1.003, 0.025, w + 0.14, 0.097, 0.211, coping)
}

function rearBay(k: Kit) {
  const gault = 'stock:#ffe5b8:#cbbb94:0.7'
  const points = [
    [5.392, -8.49],
    [6.371, -10.13],
    [9.973, -10.13],
    [10.953, -8.49],
  ]
  for (let i = 0; i < 3; i++) {
    const [u, v] = points[i + 1],
      [x, z] = points[i]
    const w = Math.hypot(x - u, z - v)
    k.at((u + x) / 2, 0, (v + z) / 2, Math.atan2(v - z, x - u), () => {
      k.box(0, 3.877, -0.094, w, 8.47, 0.192, gault)
      k.box(0, 7.405, 0, w + 0.03, 0.145, 0.093, gault)
      k.box(0, 8.091, 0, w + 0.057, 0.077, 0.122, coping)
      for (const y of [2.34, 5.774]) gardenSash(k, 0, y, i === 1 ? 1.636 : 1.055)
    })
  }
  sheet(k, points.map(([x, z]): P3 => [x, 8.117, z]).reverse(), 'metal:#777776')
}

export default {
  id: 'w150904767',
  name: 'The Old Vicarage, Trumpington',
  view: [-584.562, 3343.285, -581.143, 3367.52, 5.3],
  wall: brick,
  roof: clay,
  eaves: parapet,
  roofRise: 2.389,
  mass(k, b) {
    if (b.points.length !== 4) return false
    k.at(houseOrigin[0], 0, houseOrigin[1], houseYaw, () => {
      k.box(width / 2, 3.8805, -(depth + 0.236) / 2, width, parapet + 0.36, depth - 0.236, brick)
      westFront(k)
      for (const s of [-1, 1]) {
        k.box(width / 2, 7.416, s > 0 ? 0.012 : -depth - 0.012, width + 0.103, 0.151, 0.135, brick)
        k.box(width / 2, parapet, s > 0 ? -0.077 : -depth + 0.077, width + 0.114, 0.079, 0.231, coping)
        k.at(s > 0 ? width : 0, 0, -depth / 2, (s * Math.PI) / 2, () => {
          k.box(0, 7.416, 0.016, depth, 0.151, 0.136, brick)
          k.box(0, parapet, -0.077, depth, 0.079, 0.222, coping)
          if (s < 0) {
            for (const x of [-1.449, -0.155]) {
              glazed(k, x, 5.045, 0.521, 1.189, { frame: joinery, lights: 2, transom: 0.515 })
              k.box(x, 6.319, 0.038, 0.85, 0.159, 0.089, red)
            }
            k.cyl(-0.739, 4.092, 0.103, 0.061, 0.061, 7.658, pipe, 7)
            k.rod(-0.739, 7.037, 0.103, 1.207, 7.289, 0.103, 0.057, pipe, 7)
          }
        })
      }
      k.at(width / 2, 0, -depth, Math.PI, () => {
        for (const x of [-6.46, -4.193, 4.013, 6.285])
          for (const y of [2.324, 5.816]) {
            gardenSash(k, x, y, 1.161)
            panel(k, x, y + 1.069, 0.014, 1.519, 0.199, red)
          }
      })
      rearBay(k)
      k.box(-1.69, 1.818, -2.891, 3.38, 4.332, 4.279, brick)
      k.at(-1.727, 0, -2.891, 0, () =>
        pitched(k, {
          w: 1.753,
          d: 2.14,
          eaves: 3.984,
          ridge: 5.576,
          hips: [1.667, 0],
          finish: clay,
          wall: brick,
          trim: pipe,
          over: 0.123,
        })
      )
      roof(k)
    })
    return true
  },
} satisfies BuildingDetail
