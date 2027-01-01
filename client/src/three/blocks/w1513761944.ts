import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { onFacet } from '../regional/homeFronts'
import { glazed, pitched, sheet as slope, type P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D06 B784-01, RMJM's 1958–60 hall. Use the east wall (edge 11)
// as datum. EA TL4555 locates the shoulders of the raised centre,
// the three smaller gables and the line of the low entrance wing.
// https://www.cambridge2000.com/cambridge2000/html/0004/P4070576.html
const brick = coat('gault:#ac9070')
const slate = 'slate:#72737a'
const trim = 'matte:#faf9f3'
const pewter = 'metal:#5d666c'
const eaves = 2.72
const centre = 37.91
const half = 8.54
const high = 16.78

// The steep hips continue up to a slender spire and weather vane.
// Two courses meet along each diagonal, with a steeper upper pitch.
function lantern(k: Kit) {
  const rim: P3[] = [
    [-half, 7.51, 8.27],
    [0, 11.56, 8.27],
    [half, 7.51, 8.27],
    [half, 10.09, 0],
    [half, 7.51, -8.27],
    [0, 11.56, -8.27],
    [-half, 7.51, -8.27],
    [-half, 10.09, 0],
  ]
  const shoulder = rim.map(([x, y, z]): P3 => [x * 0.134, high - (high - y) * 0.134 - 0.49, z * 0.134])
  for (const [i, a] of rim.entries()) {
    const j = (i + 1) % rim.length
    slope(k, [a, rim[j], shoulder[j], shoulder[i]], slate)
    slope(k, [shoulder[i], shoulder[j], [0, high, 0]], slate)
  }
  k.cyl(0, 18.91, 0, 0.057, 0.469, 5.91, pewter, 8)
  k.cyl(0, 22.65, 0, 0.028, 0.028, 1.87, pewter, 6)
  k.rod(-0.403, 22.31, 0, 0.403, 22.31, 0, 0.025, pewter, 5)
  k.tri([-0.227, 22.69, 0], [-0.227, 23.14, 0], [0.275, 22.86, 0], pewter)
}

// White fins separate the coupled windows. The smaller folded
// gables span three lights. The tall centre spans five.
function lights(k: Kit, main: boolean) {
  const n = main ? 5 : 3,
    w = main ? half : 4.46,
    h = main ? 11.56 : 9.33,
    base = main ? 7.51 : 7.37,
    bay = main ? 2.84 : 2.53,
    rise = h - base
  const top = (x: number) => h - (rise * Math.abs(x)) / w
  const edge = (bay * n) / 2
  panel(k, -w, w, 3.72, base, 0, brick)
  k.tri([-w, base, 0], [w, base, 0], [0, h, 0], brick.tint)
  for (let i = 0; i < n; i++) {
    const x = bay * (i - (n - 1) / 2),
      l = x - bay / 2 + 0.197,
      r = x + bay / 2 - 0.197
    const tint = i % 2 ? 'streetWindow:#8298a7' : 'glass:#91aaba'
    slope(
      k,
      [
        [l, 4.938, 0.032],
        [r, 4.938, 0.032],
        [r, top(r), 0.032],
        [l, top(l), 0.032],
      ],
      tint
    )
    if (x === 0) k.tri([l, top(l), 0.032], [r, top(r), 0.032], [0, h, 0.032], tint)
    const mid = Math.min(top(l), top(r))
    const cap = top(x) - 0.06
    k.box(x, (4.92 + cap) / 2, 0.074, 0.066, cap - 4.92, 0.086, trim)
    for (const y of [4.98, 6.09, 7.12, 8.16, 9.21]) {
      if (y > mid - 0.22) break
      k.box(x, y, 0.08, bay - 0.279, 0.122, 0.1, trim)
    }
  }
  for (let i = 0; i <= n; i++) {
    const x = i * bay - edge,
      cap = top(x) - 0.033
    k.box(x, (4.83 + cap) / 2, 0.132, i === 0 || i === n ? 0.13 : 0.455, cap - 4.83, 0.278, trim)
  }
  k.box(0, 4.837, 0.152, 2 * edge + 0.24, 0.15, 0.324, trim)
  const over = main ? 0.823 : 0.604
  for (const d of [-1, 1]) {
    k.box(
      (d * w) / 2,
      (base + h) / 2 - 0.107,
      over / 2,
      Math.hypot(w, rise) + 0.07,
      main ? 0.392 : 0.256,
      over + 0.06,
      trim,
      0,
      0,
      -d * Math.atan2(rise, w)
    )
  }
}

function hall(k: Kit) {
  // End the longitudinal slopes behind the folds so the eaves
  // and gutters do not cut across the glazing.
  k.at(33.27, 0, -14.2, 0, () => {
    for (const d of [-1, 1]) {
      k.at(25.57 * d, 0, 0, (Math.PI * d) / 2, () => {
        panel(k, -6.45, 6.45, 2.61, 7.64, 0, brick)
        k.tri([-6.45, 7.64, 0], [6.45, 7.64, 0], [0, 10.09, 0], brick.tint)
      })
      k.at(0, 0, 0, d > 0 ? 0 : Math.PI, () => {
        slope(
          k,
          [
            [-25.8, 7.64, 6.45],
            [25.8, 7.64, 6.45],
            [25.8, 10.09, 0],
            [-25.8, 10.09, 0],
          ],
          slate
        )
      })
    }
  })
  k.at(centre, 0, -14.2, 0, () => lantern(k))
  for (const d of [-1, 1]) {
    const yaw = d > 0 ? 0 : Math.PI
    k.at(33.27, 0, -14.2 + d * 6.45, yaw, () => panel(k, -25.57, 25.57, 2.61, 7.64, 0, brick))
    k.at(centre, 0, -14.2 + d * 7.46, yaw, () => lights(k, true))
    for (const s of [-1, 1]) {
      // Close the short return behind the projecting central light.
      k.at(centre + s * half, 0, -14.2 + d * 6.91, (Math.PI * s) / 2, () =>
        panel(k, -0.56, 0.56, 3.52, 7.53, 0, brick)
      )
    }
    for (const x of [15.8, 24.72, 51.03]) {
      k.at(x, 0, -14.2 + d * 6.47, yaw, () => {
        for (const s of [-1, 1]) {
          const verge: P3 = [s * 4.46, 7.37, 0.603],
            apex: P3 = [0, 9.33, 0.603],
            valley: P3 = [0, 9.33, -4.52]
          slope(k, s > 0 ? [verge, valley, apex] : [verge, apex, valley], slate)
        }
        lights(k, false)
      })
    }
  }
}

// The old gym mezzanine and refurbished dining area are within
// the private envelope. Only the entrance has a glazed sightline.
function porch(k: Kit) {
  const metal = 'metal:#b5b7b5'
  k.box(0, 0.017, -2.16, 10.87, 0.159, 4.42, 'castConcrete:#cfbfaa')
  for (const d of [-1, 1]) {
    k.at(d * 4.836, 0, -2.098, (Math.PI * d) / 2, () => {
      sheet(k, -2.179, 2.179, 0.08, 2.65, 0, 'plateGlass:#a8bbc0')
      for (const x of [-2.09, 0, 2.09]) k.box(x, 1.358, 0, 0.174, 2.761, 0.177, trim)
      for (const y of [0.17, 2.49]) k.box(0, y, 0, 4.279, 0.118, 0.109, trim)
    })
  }
  // Keep a legible closed threshold at the mapped edge of the porch.
  sheet(k, -4.78, 4.78, 0.091, 2.688, -0.06, 'plateGlass:#9cafb7')
  for (let i = -4; i <= 4; i++) k.box(i * 1.106, 1.342, -0.024, 0.077, 2.527, 0.115, metal)
  for (const y of [0.18, 2.305, 2.582]) k.box(0, y, -0.012, 9.64, 0.12, 0.131, metal)
  for (const d of [-1, 1]) {
    k.box(d * 0.105, 1.16, 0.085, 0.049, 0.716, 0.104, pewter)
    k.box(d * 1.69, 1.189, 0.03, 1.074, 0.08, 0.034, trim)
  }
  k.box(0, 1.28, -4.119, 10.68, 2.73, 0.152, 'weatheredOak:#936844')
  k.box(0, 1.256, -4.021, 5.626, 2.512, 0.07, 'glass:#45535c')
  for (const x of [-2.76, -1.09, 0, 1.09, 2.76]) k.box(x, 1.264, -3.952, 0.088, 2.498, 0.097, pewter)
  k.box(0, 2.648, -3.432, 10.592, 0.142, 7.068, 'weatheredOak:#987b58')
  for (const x of [-2.72, 0, 2.72]) k.cyl(x, 2.545, -1.526, 0.175, 0.175, 0.082, '#fbeacb', 8)
  // The entrance ridge crosses the east eave, framed in white.
  const soffit = 'weatheredOak:#665143'
  k.tri([-4.17, 2.675, 0.253], [4.17, 2.675, 0.253], [0, 3.31, 0.253], soffit)
  k.box(0, 2.644, 0.182, 8.34, 0.087, 0.164, soffit)
  k.at(0, 0, -4.749, Math.PI / 2, () =>
    pitched(k, {
      w: 4.98,
      d: 5.183,
      eaves: 2.667,
      ridge: 4.977,
      over: 0.147,
      verge: 0.158,
      finish: slate,
      wall: 'render:#edece0',
      trim,
    })
  )
}

function east(k: Kit) {
  panel(k, 0, 45.61, -0.49, eaves, 0, brick)
  sheet(k, 1, 26.9, 1.835, 2.528, 0.033, 'streetWindow:#657780')
  for (let i = 0; i <= 32; i++) k.box(1 + (25.9 * i) / 32, 2.18, 0.066, 0.056, 0.742, 0.105, trim)
  for (const y of [1.812, 2.529]) k.box(13.95, y, 0.053, 26.04, 0.069, 0.09, trim)
  k.box(28.24, 1.186, 0.038, 1.74, 2.417, 0.094, trim)
  for (const d of [-0.408, 0.408])
    sheet(k, 28.24 + d - 0.364, 28.24 + d + 0.364, 0.246, 2.262, 0.091, 'glass:#4a5860')
  for (let i = 0; i < 5; i++) {
    const x = 31.096 + i * 3.181
    glazed(k, x, 0.246, 2.929, 2.174, {
      frame: pewter,
      lights: 2,
      glass: 'streetWindow:#4f616b',
      transom: 0.738,
      sill: 'castConcrete:#bfb3a1',
    })
    k.box(x, 0.842, 0.068, 2.922, 0.068, 0.075, trim)
    k.box(x - 1.587, 1.311, 0.12, 0.216, 2.75, 0.297, brick.tint)
  }
}

// The garden elevation has a sheltered walk with white posts,
// low glass and a short return to the office door.
function garden(k: Kit) {
  k.box(1.169, 1.169, 0.031, 1.917, 2.421, 0.089, pewter)
  for (const d of [-0.444, 0.444])
    sheet(k, 1.169 + d - 0.392, 1.169 + d + 0.392, 0.183, 2.222, 0.079, 'glass:#58686e')
  for (let i = 0; i < 5; i++) {
    const x = 2.81 + i * 3.159
    k.box(x, 1.258, 0.189, 0.192, 2.766, 0.17, trim)
    if (i === 4) break
    const mid = x + 1.58
    sheet(k, x + 0.16, x + 3.002, 0.365, 2.426, 0.027, 'streetWindow:#647884')
    k.box(mid, 1.4, 0.057, 0.067, 2.076, 0.085, pewter)
    for (const y of [0.355, 0.809, 2.012]) k.box(mid, y, 0.057, 2.918, 0.064, 0.09, trim)
  }
  k.box(8.99, 2.515, 0.186, 17.892, 0.191, 0.24, trim)
}

function base(k: Kit, ring: Vec2[]) {
  for (const [i, p] of ring.entries()) {
    // The porch replaces five short edges. The Chemistry Block
    // and adjoining offices share the two rear walls.
    if ((i >= 11 && i <= 15) || i === 3 || i === 20) continue
    onFacet(k, p, ring[(i + 1) % ring.length], (w) => {
      panel(k, 0, w, -0.49, eaves, 0, brick)
      if (i === 1) return garden(k)
      if (i === 2 || w < 5) return
      const n = Math.max(1, Math.round(w / 3.376))
      for (let j = 0; j < n; j++) {
        const x = (w * (j + 0.5)) / n
        if (i === 5 && j === 0) {
          k.box(x, 1.175, 0.018, 1.617, 2.398, 0.09, pewter)
          for (const d of [-0.383, 0.383])
            sheet(k, x + d - 0.335, x + d + 0.335, 0.243, 2.173, 0.077, 'glass:#627582')
        } else {
          k.box(x, 1.92, 0.037, 1.622, 1.097, 0.093, trim)
          for (const d of [-0.382, 0.382])
            sheet(k, x + d - 0.355, x + d + 0.355, 1.442, 2.395, 0.091, 'streetWindow:#677984')
        }
      }
    })
  }
}

function lowRoofs(k: Kit) {
  const wing = (x: number, z: number, w: number, d: number, h: number, across = false) => {
    k.at(x, 0, -z, across ? Math.PI / 2 : 0, () => {
      pitched(k, {
        w,
        d,
        eaves,
        ridge: h,
        finish: 'slate:#87847e',
        wall: brick.tint,
        over: 0.36,
        verge: 0.19,
        trim: pewter,
      })
    })
  }
  wing(42.65, 5.68, 42.65, 5.79, 4.914)
  wing(4.203, 15.46, 10.057, 4.24, 5.028, true)
  wing(33.94, 22.83, 26.44, 5.532, 4.82)
  wing(56.31, 16.88, 11.438, 4.136, 4.83, true)
  wing(26.02, 30.12, 7.938, 5.47, 4.82, true)
  wing(14.91, 31.67, 10.876, 3.87, 4.286)
}

export default {
  id: 'w1513761944',
  partOf: 'w648181527',
  name: 'Main Hall and Reception',
  view: [1523.295, 2515.894, 1471.53, 2540.6, 7.32],
  wall: brick.tint,
  roof: slate,
  eaves,
  roofRise: high - eaves,
  mass(k, b) {
    base(k, b.points)
    onFacet(k, b.points[11], b.points[12], () => {
      east(k)
      k.at(50.93, 0, 4.12, 0, () => porch(k))
      lowRoofs(k)
      hall(k)
    })
    return true
  },
} satisfies BuildingDetail
