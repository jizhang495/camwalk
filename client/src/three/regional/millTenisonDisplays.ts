import type { Kit } from '../kit'
import { panel, strip } from './millPanels'

// Window fittings for the short run from Mawson Road to Tenison Road.
// Adapted from the earlier Mill Road interiors to fit the shallower rooms.
const steel = 'metal:#b9c4c4'
const brass = 'metal:#bc924f'
const chalk = '#f5ebd4'
const iron = '#282326'
const sides = [-1, 1]

// Each broad leaf bends away from its stem. The mixed shades keep
// the vine legible through the window, even in the dark barber shop.
function leaf(k: Kit, x: number, y: number, z: number, u: number, v: number, size: number) {
  const light = u > 0 ? '#81994c' : '#628147'
  const length = Math.hypot(u, v)
  for (const side of sides) {
    const edge: [number, number, number] = [
      x + 0.4 * u - (side * size * v) / length,
      y + 0.4 * v + (side * size * u) / length,
      z + size * 0.36,
    ]
    const mid: [number, number, number] = [x + u * 0.52, y + v * 0.48, z + size]
    const paint = side > 0 ? light : '#365631'
    k.tri([x, y, z], edge, mid, paint)
    k.tri(mid, edge, [x + u, y + v, z + size * 0.29], paint)
  }
}

export function trailingVine(k: Kit, x: number, y: number, z: number, side: number) {
  for (const branch of [-1, 1]) {
    const u = x + 0.095 * branch
    const v = y - (side === branch ? 0.6 : 0.33)
    strip(k, u, y, u + branch * 0.043, v, z, 0.01, '#64804c')
    const n = side === branch ? 9 : 5
    for (let j = 0; j < n; j++) {
      const size = 0.062 - 0.0028 * j
      leaf(
        k,
        u + (branch * 0.043 * j) / n,
        y + ((v - y) * j) / n,
        z,
        (j % 2 ? 2 : -2) * size,
        -size * ((j % 3) + 1),
        size
      )
    }
  }
}

// Terracotta, glazed pots and succulents at 82. A few of the same plants
// sit in the windows either side. The rim keeps the soil below the leaves.
export function planter(k: Kit, x: number, floor: number, z: number, r: number, i: number, stem = 0) {
  const colour = ['#bc683e', chalk, '#729493', '#deac5c', '#8f553d'][i % 5]
  const top = floor + 1.5 * r
  k.cyl(x, floor + r * 0.7, z, r * 0.93, r * 0.68, 1.4 * r, colour, 8)
  k.cyl(x, top - r * 0.1, z, r, r, r * 0.24, colour, 8)
  k.cyl(x, top, z, 0.87 * r, 0.87 * r, 0.06 * r, '#463126', 8)
  if (stem) {
    k.rod(x, top, z, x + 0.037, top + stem, z, 0.016, '#755035', 5)
    for (let j = 0; j < 15; j++) {
      const t = 1 - j / 24
      const size = r * (0.48 + (j % 3) * 0.08)
      const dx = (j % 2 ? 1 : -1) * size * (1.2 + (j % 5) * 0.54)
      k.at(x + 0.037 * t, top + stem * t, z, 0.524 * Math.sin(2.4 * j + i), () =>
        leaf(k, 0, 0, 0, dx, size * (1.47 - j * 0.19), size)
      )
    }
    return
  }
  if (i % 4 === 0) {
    k.cyl(x, top + r, z, 0.33 * r, 0.25 * r, 2 * r, '#41633c', 7)
    k.cyl(x + r * 0.42, top + r * 0.82, z, r * 0.21, r * 0.15, r, '#6b853e', 6, 0, 0, -0.41)
    k.box(x, top + 2.05 * r, z, 0.31 * r, 0.24 * r, 0.29 * r, '#e68478')
    return
  }
  // Fold a pair of green faces about the midrib of each leaf.
  for (let j = 0; j < 8; j++) {
    const angle = i + j * 2.4
    const h = r * (1.24 + (j % 4) * 0.39)
    const u = r * (1.55 - (j % 4) * 0.23) * Math.cos(angle)
    const v = r * (1.55 - (j % 4) * 0.23) * Math.sin(angle)
    for (const s of sides)
      k.tri(
        [x, top, z],
        [x + u, top + h, z + v],
        [x + 0.69 * u - s * 0.31 * v, top + h * 0.52, z + 0.69 * v + s * 0.31 * u],
        (j + s + 1) % 3 ? '#416238' : '#829443'
      )
  }
}

// Three styling stations at each barber. The mirror wall is at z=0.
// Brass frames and brush pots at Piero's, cool strip lights and pomade
// tins at the darker studio. Positions and upholstery are estimates.
export function stylingChair(k: Kit, studio: boolean, turn: number) {
  const trim = studio ? steel : brass
  const frame = studio ? iron : brass
  const leather = studio ? '#68382c' : '#303033'
  const wood = studio ? '#805336' : '#d7cabc'
  k.box(0, 0.43, 0.156, 0.85, 0.81, 0.29, wood)
  k.box(0, 0.87, 0.19, 0.96, 0.07, 0.37, studio ? '#49362a' : chalk)
  k.box(0, 1.55, 0.048, 0.89, 1.29, 0.074, frame)
  panel(k, 0, 1.55, 0.089, 0.78, 1.17, 'glass:#92a5a9')
  for (const s of sides) {
    k.box(s * 0.41, 1.55, 0.095, 0.024, 1.19, 0.018, studio ? 'light:#ddf5ff' : 'light:#ffe6bc')
    k.box(s * 0.2, 0.68, 0.31, 0.1, 0.019, 0.028, trim)
    k.cyl(s * 0.32, 0.966, 0.24, 0.049, 0.056, 0.122, s > 0 ? iron : '#8d512f', 8)
    if (studio || s > 0) k.cyl(s * 0.32, 1.047, 0.24, 0.043, 0.043, 0.04, trim, 8)
    else
      for (const n of [-1, 0, 1])
        k.cyl(-0.32 + n * 0.026, 1.09, 0.24, 0.011, 0.011, 0.194, brass, 5, 0, 0, -0.21 * n)
  }
  k.at(0, 0.025, 1.02, turn, () => {
    k.cyl(0, 0.035, 0, 0.232, 0.266, 0.07, trim, 10)
    k.cyl(0, 0.233, 0, 0.077, 0.077, 0.335, trim, 8)
    k.box(0, 0.48, 0, 0.54, 0.16, 0.49, leather)
    k.box(0, 0.766, 0.239, 0.534, 0.49, 0.11, leather, 0.12)
    k.box(0, 0.83, 0.315, 0.147, 0.434, 0.023, trim, 0.12)
    k.box(0, 1.081, 0.28, 0.31, 0.13, 0.122, leather)
    for (const s of sides) {
      k.box(s * 0.278, 0.583, 0, 0.04, 0.251, 0.139, trim)
      k.box(s * 0.278, 0.73, 0, 0.073, 0.055, 0.398, leather)
      k.rod(s * 0.15, 0.406, -0.158, s * 0.15, 0.173, -0.38, 0.016, trim, 5)
    }
    k.box(0, 0.152, -0.38, 0.401, 0.041, 0.17, iron)
  })
}

export function hairCare(k: Kit, studio: boolean) {
  k.box(0, 0.57, 0, 0.82, 1.09, 0.24, studio ? '#463931' : '#bfaf9a')
  for (let j = 0; j < 2; j++) {
    const y = 1.15 + j * 0.36
    k.box(0, y - 0.018, 0, 0.88, 0.036, 0.28, studio ? iron : chalk)
    for (let i = 0; i < 5; i++) {
      const x = (i - 2) * 0.155
      const colour = ['#708a88', '#b4763c', chalk, '#93484a'][j + Math.floor(i / 2)]
      const h = studio && !j ? 0.098 : 0.187 + (i % 2) * 0.04
      k.cyl(x, y + h / 2, 0, 0.053, 0.06, h, colour, 7)
      k.cyl(x, y + h + 0.017, 0, h < 0.1 ? 0.058 : 0.031, 0.04, 0.034, studio ? iron : brass, 7)
      panel(k, x, y + h * 0.53, 0.061, 0.061, 0.046, chalk)
    }
  }
}

// A little backlit menu. The actual small print is unknown.
export function menuPanel(k: Kit, x: number, y: number, z: number, w: number, accent: string) {
  k.box(x, y, z, w, 0.66, 0.046, iron)
  panel(k, x, y + 0.207, z + 0.025, w - 0.075, 0.146, accent)
  for (let j = 0; j < 4; j++) {
    const width = w * (0.35 + 0.084 * ((j + 1) % 3))
    panel(k, x - 0.39 * w + width / 2, y + 0.041 - j * 0.086, z + 0.026, width, 0.019, chalk)
    panel(k, x + w * 0.32, y + 0.041 - j * 0.086, z + 0.026, w * 0.091, 0.021, '#edc68f')
  }
}

export function mezze(k: Kit, x: number, z: number, tint: string) {
  k.cyl(x - 0.062, 0.789, z, 0.16, 0.118, 0.038, chalk, 10)
  k.cyl(x - 0.09, 0.823, z, 0.106, 0.096, 0.03, '#e6bf72', 9)
  for (let j = -1; j <= 1; j++)
    k.box(x - 0.031, 0.859, z + j * 0.047, 0.121, 0.043, 0.041, j ? '#985131' : '#6c9142', 0, 0.09)
  k.cyl(x + 0.184, 0.813, z + 0.085, 0.066, 0.051, 0.086, '#bb633f', 8)
  k.cyl(x + 0.184, 0.856, z + 0.085, 0.057, 0.057, 0.008, tint, 8)
}
