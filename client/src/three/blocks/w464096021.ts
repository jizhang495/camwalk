import { foundationLevel } from '../foundations'
import { rigid, terrain, type Kit } from '../kit'
import { recess, stationFront } from '../regional/cambridgeNorth'
import { panel } from '../wallPanel'
import { stationScreens } from './cambridgeNorthScreens'
import { bistro, counter, lining, shelves } from './displayJoinery'
import { charcoal, clear, silver } from './scienceParkOfficeParts'
import { glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const metal = 'metal:#b9c0c4',
  dark = 'metal:#30363b',
  tile = '#aaa9a2'
const soffit = 3.42,
  top = 7.02
type Screen = ReturnType<typeof stationScreens>

// The entrance at 11.02 m faces the footpath across the square.
// AccessAble records three automatic door pairs, a counter 6 m in
// and a line of gates straight ahead. All sit behind closed glass.
function concourse(k: Kit) {
  k.at(12.54, 0, 0, 0, () => {
    lining(k, 7.84, 3.26, 11.35, '#8c8d85', tile)
    for (const x of [-3.92, 2.52]) k.at(x, 0, 0.012, 0, () => glazing(k, 1.4, 3.24, 1, clear, dark))
    for (const x of [-1.68, 0, 1.68]) {
      k.at(x - 0.838, 0, -0.024, 0, () => glazing(k, 1.676, 3.25, 2, clear, dark))
      k.box(x, 2.415, 0.014, 1.676, 0.148, 0.107, dark)
      k.box(x, 0.161, 0.016, 1.676, 0.228, 0.061, silver)
      for (const offset of [-0.409, 0.409]) panel(k, x + offset, 1.034, 0.009, 0.62, 0.036, '#d9d9d3')
    }
    for (const x of [-2.84, -1.69, -0.54, 0.61, 1.76, 3.16]) {
      k.box(x, 0.46, -8.04, 0.26, 0.92, 1.08, silver)
      k.box(x, 0.952, -8.04, 0.28, 0.086, 1.16, dark)
      k.box(x, 0.79, -7.49, 0.117, 0.063, 0.019, 'light:#b2e5ba')
    }
    for (const x of [-2.27, -1.12, 0.035, 1.185, 2.46])
      k.box(x, 0.608, -8.02, 0.9, 0.392, 0.047, 'plateGlass:#869a9e')
    k.at(2.74, 0, -5.78, 0, () => counter(k, 1.95, '#575756', '#c3bdab'))
    for (const x of [1.22, 0.37]) {
      k.box(x, 1.02, -6.27, 0.79, 2.04, 0.66, 'metal:#686d73')
      panel(k, x, 1.36, -5.93, 0.5, 0.41, 'glass:#254d69')
      panel(k, x, 0.82, -5.93, 0.4, 0.062, dark)
    }
    k.box(0, 2.53, -6.12, 4.91, 0.86, 0.11, dark)
    for (const x of [-1.55, 0, 1.55])
      for (let j = 0; j < 4; j++) panel(k, x, 2.8 - 0.153 * j, -6.058, 1.21 - j * 0.07, 0.028, 'light:#ffb349')
  })
}

// A narrow counter and seating at Costa, with a separate studio
// at the far end of the screen. Fittings inside both are estimates.
function shops(k: Kit, width: number) {
  k.at(4.31, 0, 0, 0, () => {
    lining(k, 8.62, 3.26, 6.68, '#834541', '#8a735d')
    k.at(-4.31, 0, 0.012, 0, () => glazing(k, 8.62, 3.25, 7, clear, dark))
    k.at(-0.65, 0, -4.24, 0, () => counter(k, 4.93, '#7b2931', '#c9b89f'))
    k.at(-0.76, 0, -6.426, 0, () => shelves(k, 4.24, '#392b23', ['#efe6ce', '#914438', '#b79d70']))
    for (const x of [-2.7, 0.04]) k.at(x, 0, -1.42, 0.1, () => bistro(k, 'wood:#a8754f', '#732838'))
    k.box(-1.61, 0.535, 0.019, 5.4, 1.07, 0.04, '#722938')
    k.sign(2.89, 2.74, 0.076, 2.14, 0.42, 'COSTA', 'transparent', '#fffbee', 0, { tracking: 0.14, weight: 700 })
  })
  const start = 23.12,
    w = width - start
  k.at(start, 0, 0, 0, () => {
    k.at(0, 0, 0.012, 0, () => glazing(k, w, 3.25, 5, clear, dark))
    k.at(w / 2, 0, 0, 0, () => lining(k, w, 3.26, 7.34, '#505252', '#343333'))
    k.sign(w / 2, 2.51, -7.286, 2.77, 0.53, 'BCA FITNESS', 'transparent', '#e7e4d9', 0, {
      font: 'Arial,sans-serif',
    })
    for (const x of [1.33, 3.1, 4.87]) {
      k.box(x, 0.18, -2.67, 0.83, 0.27, 1.77, dark)
      for (const side of [-1, 1]) k.box(x + 0.33 * side, 0.83, -1.94, 0.055, 1.28, 0.061, silver)
      k.box(x, 1.43, -1.95, 0.78, 0.32, 0.134, dark, 0.19)
    }
  })
}

function lobby(k: Kit, width: number) {
  k.at(0, 0.145, -recess - 0.064, 0, () => {
    concourse(k)
    shops(k, width)
    k.box(19.79, 1.63, -0.075, 6.66, 3.26, 0.15, metal)
    for (let i = 0; i < 4; i++) {
      const x = 18.98 + i * 0.974
      k.box(x, 1.51, 0.026, 0.948, 1.81, 0.052, silver)
      panel(k, x, 1.51, 0.055, 0.855, 1.71, i === 3 ? '#50517e' : '#d2cec6')
      panel(k, x, 2.225, 0.058, 0.799, 0.159, i === 3 ? '#d0d4d0' : '#536580')
      for (let j = 0; j < 5; j++) panel(k, x, 1.975 - j * 0.091, 0.059, 0.64 - j * 0.038, 0.018, '#7b7872')
    }
    for (const y of [0.18, 2.31, 3.18]) k.box(width / 2, y, 0.047, width, 0.063, 0.061, charcoal)
    k.box(width / 2, 3.25, 0.034, width, 0.078, 0.144, dark)
    k.box(width / 2, -0.006, 0.016, width, 0.053, 0.112, metal)
  })
}

// Geograph 8438772 and 7759475. The fascia wraps the two short
// sides. Keep the two aperture sizes aligned with the bent panel joints.
function fascia(k: Kit, screen: Screen, width: number) {
  const bay = width / 33,
    h = top - soffit,
    y = (top + soffit) / 2
  k.box(width / 2, soffit + 0.12, -11.23, width - 0.097, 0.24, 22.36, metal)
  k.box(width / 2, 6.13, -11.23, width - 0.097, 0.25, 22.36, 'metal:#868b8c')
  k.box(width / 2, y, -0.088, width, h, 0.176, metal)
  for (const [a, b, pitch] of [
    [0, 11, 2],
    [11, 19, 1],
    [19, 33, 2],
  ])
    screen(((a + b) * bay) / 2, y, 0.006, (b - a) * bay, h, (b - a) * pitch, 4 * pitch)
  for (let i = 0; i <= 33; i++) k.box(i * bay, y, 0.024, 0.026, h, 0.043, silver)
  for (const level of [soffit + 0.014, top - 0.03])
    k.box(width / 2, level, 0.016, width + 0.071, 0.054, 0.09, silver)
  for (let i = 1; i < 4; i++) k.box(15 * bay, soffit + (h * i) / 4, 0.016, 8 * bay, 0.022, 0.028, silver)
  for (const side of [-1, 1]) {
    const x = side === 1 ? width : 0
    k.box(x - side * 0.086, y, -11.23, 0.172, h, 22.46, metal)
    screen(x + side * 0.006, y, -11.23, 22.46, h, 50, 8, (side * Math.PI) / 2)
    for (let i = 0; i <= 25; i++) k.box(x + side * 0.021, y, (-22.46 * i) / 25, 0.044, h - 0.027, 0.024, silver)
  }
  // Freestanding name and opposing arrows on the parapet.
  k.sign(3.89, top + 0.318, 0.03, 4.12, 0.65, 'Cambridge North', 'transparent', '#747e87', 0, {
    font: 'Arial,sans-serif',
    weight: 600,
    height: 0.85,
  })
  for (const u of [-1, 1]) {
    k.box(1.345, top + 0.303 + 0.085 * u, 0.024, 0.77, 0.042, 0.051, silver)
    k.box(1.345, top + 0.303 + 0.12 * u, 0.024, 0.492, 0.048, 0.063, silver, 0, 0, -0.51)
  }
  for (const x of [1.37, 2.27, 4.3, 5.71]) k.box(x, top + 0.048, -0.041, 0.039, 0.25, 0.06, dark)
  for (let i = 0; i < 12; i++)
    k.box(1.25 + i * 2.45, soffit - 0.01, -1.95, 0.238, 0.019, 0.216, 'light:#eee7d3')
}

// w1435215301 steps back twice. The roof above the stairs and
// the shorter wing on the right both stop below the lift head.
function stairs(k: Kit) {
  for (const [l, r, n, panes] of [
    [9.01, 16.94, 9.34, 7],
    [16.94, 23.95, 13.63, 6],
  ]) {
    const w = r - l,
      x = (l + r) / 2,
      d = 22.46 - n
    k.box(x, 8.18, -n - d / 2 - 0.08, w - 0.106, 4.04, d - 0.16, dark)
    k.at(l, 6.22, -n, 0, () => glazing(k, w, 3.95, panes, 'glass:#4e6880', charcoal))
    for (const y of [7.36, 9.91]) k.box(x, y, -n + 0.012, w, 0.076, 0.106, dark)
    k.box(x, 10.196, -n - d / 2, w + 0.12, 0.116, d + 0.16, silver)
    for (const sign of [-1, 1]) {
      const side = sign === 1 ? r : l
      k.box(side - sign * 0.025, 8.16, -n - d / 2 - 0.043, 0.05, 3.9, d - 0.086, metal)
    }
  }
  k.box(16.85, 11.16, -18.86, 4.49, 1.83, 4.58, 'metal:#858b8f')
  k.box(16.85, 12.139, -18.86, 4.61, 0.139, 4.72, silver)
  for (let i = 0; i < 5; i++) k.box(15.3 + i * 0.77, 11.16, -16.544, 0.044, 1.81, 0.06, 'metal:#787c7d')
}

// Keep the overhead crossing at train height. The original outline
// conflates these two spans with the ground-level stair enclosures.
function platforms(k: Kit, screen: Screen) {
  for (const [a, b, x] of [
    [22.46, 48.43, 11.03],
    [51.68, 64.16, 11.15],
  ]) {
    const d = b - a,
      mid = -(a + b) / 2
    k.box(x, 8.43, mid, 4.04, 4.04, d, metal)
    for (const side of [-1, 1]) {
      screen(x + side * 2.026, 8.43, mid, d, 3.72, 2 * Math.round(d / 0.89), 8, (side * Math.PI) / 2)
      for (let i = 1; i < Math.round(d / 0.89); i++)
        k.box(x + side * 2.038, 8.43, -a - i * 0.89, 0.054, 3.79, 0.037, silver)
    }
    k.box(x, 10.495, mid, 4.22, 0.139, d + 0.086, silver)
    k.box(x, 6.33, mid, 4.08, 0.17, d, dark)
  }
  for (const [left, n, depth] of [
    [-8.13, 48.43, 3.25],
    [-7.93, 64.16, 3.39],
  ]) {
    const mid = -n - depth / 2
    k.box(left + 14.43, 5.056, mid, 28.86, 10.814, depth, metal)
    k.box(left + 14.43, 10.52, mid, 28.97, 0.125, depth + 0.132, silver)
    k.box(left + 26.72, 11.38, mid, 3.74, 1.71, depth, 'metal:#858b8f')
    k.box(left + 26.72, 12.28, mid, 3.87, 0.11, depth + 0.136, silver)
    for (const side of [-1, 1]) {
      const z = mid + side * (depth / 2 + 0.008),
        yaw = side < 0 ? Math.PI : 0
      screen(left + 8.4, 6.945, z, 16.66, 6.86, 36, 16, yaw)
      k.at(left + 4.38, 0, z, yaw, () => k.box(0, 1.64, 0.021, 8.69, 3.29, 0.065, 'glass:#475c63'))
      for (let j = 0; j < 8; j++)
        k.box(left + 0.24 + j * 1.16, 1.64, z + side * 0.055, 0.052, 3.32, 0.056, dark)
      for (const height of [3.41, 6.89]) k.box(left + 14.43, height, z, 28.82, 0.062, 0.064, silver)
    }
  }
}

// The October 2026 and oblique March 2024 views show pale flags
// across w495036682 and up to the doors. This underlay leaves the
// mapped routes and their paving visible above it.
function forecourt(k: Kit, width: number) {
  const flags = 'flags:#d8cbb8'
  k.convexGround(
    [
      [-6.99, 40.18],
      [-0.08, 39.84],
      [11.02, 32.07],
      [11.02, 3.79],
      [-5.96, 3.19],
    ],
    -0.032,
    flags
  )
  k.convexGround(
    [
      [11.02, 32.07],
      [28.95, 19.51],
      [29.65, 3.66],
      [11.02, 3.79],
    ],
    -0.032,
    flags
  )
  k.convexGround(
    [
      [0, 3.4],
      [11.02, 3.79],
      [11.02, -recess],
      [0, -recess],
    ],
    -0.032,
    flags
  )
  k.convexGround(
    [
      [11.02, 3.79],
      [width, 3.661],
      [width, -recess],
      [11.02, -recess],
    ],
    -0.032,
    flags
  )
}

export default {
  id: 'w464096021',
  name: 'Cambridge North',
  aliases: ['Costa', 'BCA Fitness'],
  // Keep the public arrival at n1993437425 and face the recessed doors.
  view: [2716.5, -2226, 2740.93, -2216.91, 3.35],
  wall: metal,
  roof: 'metal:#858b8f',
  eaves: 10.58,
  roofRise: 0,
  mass(k, site) {
    const { origin, yaw, width } = stationFront(site)
    rigid(k, foundationLevel(site), () =>
      k.at(origin[0], 0, origin[1], yaw, () => {
        const screen = stationScreens(k)
        // Recess below w1435215304. The floor stays behind the doors.
        k.box(width / 2, -0.118, -13.04, width - 0.006, 0.49, 18.85, 'castConcrete:#a29e94')
        k.box(width / 2, 1.62, -18.94, width, 3.6, 7.04, metal)
        for (const x of [0.043, width - 0.043]) k.box(x, 1.61, -9.54, 0.105, 3.62, 11.8, metal)
        k.box(width / 2, 5.14, -22.35, width - 0.003, 3.76, 0.229, metal)
        k.box(21.26, 1.653, -24.755, 16.38, 3.6, 4.64, metal)
        k.box(21.26, 3.499, -24.755, 16.58, 0.12, 4.78, 'metal:#7e8283')
        lobby(k, width)
        fascia(k, screen, width)
        stairs(k)
        platforms(k, screen)
      })
    )
    if (k.scope === 'district') terrain(k, () => k.at(origin[0], 0, origin[1], yaw, () => forecourt(k, width)))
    return true
  },
} satisfies BuildingDetail
