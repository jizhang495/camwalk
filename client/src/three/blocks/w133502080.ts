import type { Kit } from '../kit'
import { paintBlockPlan } from '../regional/homeBlockPaint'
import { blockPlans } from '../regional/homeBlockPlan'
import { along } from '../regional/wallFrame'
import { panel } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 161 Mill Road. X runs east from the door, -Z towards the yard.
// PEr FYI's street photograph, the 2025 existing plan and the operator's
// numbered machine guide are linked in the site notes.
const blue = 'enamel:#184580'
const ink = '#143a6a'
const ivory = '#eee9dc'
const steel = 'metal:#a5a7a7'
const chrome = 'metal:#dfddd9'
const dark = '#262d32'
const sans = { font: 'Arial,sans-serif', weight: 900, border: false, height: 0.83 }
const door = 3.447
const floor = 0.14
const head = 2.98

function shopfront(k: Kit) {
  // The louvred strip stops at the left door jamb. The outermost pane
  // has a higher opaque apron, hiding the end of the first washer.
  for (const [left, right, sill, top] of [
    [-2.64, -1.55, 1.27, 2.39],
    [-1.55, -0.47, 0.48, 2.39],
    [-0.47, 0.47, 0.41, 2.08],
    [0.47, 1.44, 0.48, 2.08],
  ]) {
    const x = (left + right) / 2
    const w = right - left
    k.box(x, (sill - 0.18) / 2, -0.04, w, sill + 0.18, 0.14, blue)
    k.box(x, (sill + floor) / 2, 0.034, w - 0.1, sill - floor - 0.093, 0.019, left < -2 ? '#ccc5bb' : '#1a3970')
    k.box(x, sill, -0.03, w, 0.055, 0.19, blue)
    panel(k, x, (top + sill) / 2, -0.035, w - 0.05, top - sill, 'plateGlass:#b5c5c7')
    k.box(left, 1.24, -0.025, 0.073, 2.36, 0.19, blue)
  }
  k.box(1.44, 1.24, -0.025, 0.079, 2.36, 0.19, blue)
  k.box(0.485, 2.235, -0.035, 1.936, 0.32, 0.135, ink)
  for (let i = 0; i < 6; i++) k.box(0.485, 2.11 + i * 0.05, 0.038, 1.93, 0.029, 0.05, blue, 0.35)
  for (const x of [-0.38, 0.38]) k.box(x, 1.23, -0.03, 0.101, 1.74, 0.117, blue)
  k.box(0, 2.038, -0.03, 0.84, 0.107, 0.12, blue)
  k.box(0, 1.16, -0.025, 0.85, 0.144, 0.161, blue)
  for (const z of [-0.134, 0.083]) k.box(0, 1.16, z, 0.75, 0.086, 0.064, 'metal:#8e8771')
  k.box(0, 0.036, 0.067, 1, 0.2, 0.29, 'castConcrete:#a8a59e')
  k.sign(0, 1.904, -0.024, 0.36, 0.087, 'OPEN', 'transparent', dark, 0, sans)
  k.sign(0, 1.787, -0.024, 0.54, 0.102, '7AM–9PM', 'transparent', dark, 0, sans)
  k.box(0.935, 1.46, -0.059, 0.626, 0.871, 0.019, '#eee1c1')
  for (const [i, text] of ['WASH', '& DRY', 'YOUR', 'DUVET', 'HERE'].entries())
    k.sign(0.935, 1.784 - 0.162 * i, -0.046, 0.57, 0.167, text, 'transparent', ink, 0, sans)
  // Pale inset fascia with raised blue lettering and a little crown.
  k.box(-0.6, 2.682, -0.002, 4.19, 0.622, 0.303, blue)
  k.box(-0.6, 2.685, 0.156, 4.12, 0.55, 0.02, ivory)
  k.box(0.505, 2.685, 0.17, 0.022, 0.556, 0.025, blue)
  k.box(-0.6, 2.995, 0.077, 4.25, 0.043, 0.302, 'metal:#727d88')
  k.sign(-0.901, 2.68, 0.173, 2.682, 0.237, 'MONARCH   COIN   LAUNDRY', 'transparent', ink, 0, {
    ...sans,
    raised: true,
  })
  k.sign(0.99, 2.68, 0.173, 0.32, 0.145, '161', 'transparent', '#856e4f', 0, sans)
  for (const s of [-1, 0, 1])
    k.tri(
      [-2.51 + s * 0.067, 2.649, 0.177],
      [-2.386 + s * 0.067, 2.649, 0.177],
      [-2.448 + s * 0.139, 2.784, 0.177],
      ink
    )
  k.box(-2.448, 2.615, 0.176, 0.232, 0.033, 0.02, ink)
}

function drum(k: Kit, y: number, radius: number, largeWasher = false) {
  const disc = (z: number, r: number, depth: number, tint: string) =>
    k.cyl(0, y, z, radius * r, radius * r, depth, tint, 18, Math.PI / 2)
  disc(0.02, 1, 0.05, dark)
  disc(0.052, 0.949, 0.034, chrome)
  disc(0.069, 0.793, 0.012, '#13181d')
  disc(0.076, 0.688, 0.008, 'glass:#34444f')
  k.box(-radius * 0.86, y, 0.097, 0.124, 0.056, 0.07, chrome)
  k.box(-radius * 0.86, y, 0.134, 0.073, 0.026, 0.009, '#bb3836')
  if (largeWasher) {
    k.box(radius, y, 0.064, 0.044, radius * 1.85, 0.111, steel)
    for (const s of [-1, 1]) k.box(0, y + s * 0.121, 0.105, 2 * radius, 0.041, 0.027, chrome)
  }
}

function controls(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.019, w, 0.178, 0.04, dark)
  k.box(x - 0.11 * w, y, 0.042, w * 0.54, 0.124, 0.012, '#43474b')
  k.box(x - 0.18 * w, y + 0.022, 0.051, 0.087, 0.033, 0.009, '#9db388')
  k.box(x + 0.324 * w, y, 0.048, 0.066, 0.138, 0.024, chrome)
  k.box(x + 0.324 * w, y + 0.018, 0.065, 0.01, 0.064, 0.017, '#19191d')
}

// Washer banks step round the private staircase. Width and height
// change with capacity, but the controls face the same central aisle.
function washers(k: Kit, x: number, start: number, count: number, w: number, h: number) {
  for (let i = 0; i < count; i++)
    k.at(x, 0, -start - w * (i + 0.5), Math.PI / 2, () => {
      k.box(0, 0.079, -0.409, w, 0.158, 0.786, dark)
      k.box(0, (h + 0.137) / 2, -0.404, w - 0.009, h - 0.137, 0.808, steel)
      k.box(0, h - 0.156, 0.006, w - 0.018, 0.205, 0.019, '#e3dfd4')
      k.box(0, h, -0.404, w - 0.004, 0.041, 0.827, chrome)
      controls(k, 0.15 * w, h - 0.156, 0.609 * w)
      drum(k, h * 0.481, 0.35 * w, w > 0.8)
    })
}

function dryers(k: Kit) {
  for (let i = 0; i < 5; i++)
    k.at(1.284, 0, -6.95 + 0.752 * i, -Math.PI / 2, () => {
      k.box(0, 0.901, -0.526, 0.744, 1.802, 1.052, '#ebe7db')
      k.box(0, 0.104, 0, 0.734, 0.208, 0.025, dark)
      drum(k, 0.942, 0.332)
      controls(k, 0, 1.582, 0.62)
    })
  // D6 and D7 share a cabinet with two adjacent controls. D8 is a single.
  for (const x of [0.724, 1.795])
    k.at(x, 0, -2.314, 0, () => {
      k.box(0, 1.066, -0.588, 1.062, 2.132, 1.176, '#f3f0e7')
      k.box(0, 0.095, 0, 1.046, 0.19, 0.047, dark)
      if (x < 1) {
        for (const y of [0.618, 1.655]) drum(k, y, 0.403)
        for (const s of [-1, 1]) controls(k, s * 0.242, 1.132, 0.474)
      } else {
        drum(k, 1.031, 0.433)
        controls(k, 0, 1.791, 0.882)
        for (let i = 0; i < 4; i++) k.box(0, 0.434 + i * 0.026, 0.004, 0.976, 0.014, 0.016, dark)
      }
    })
}

function room(k: Kit) {
  // The return on the right is the open yard. The rear passage widens
  // again on the left after clearing the private stair from Sedgwick St.
  const wall = 'render:#eeeade'
  for (const [x, z, width, depth] of [
    [-0.415, -3.735, 5.77, 7.37],
    [-1.7, -9.205, 3.2, 3.57],
  ]) {
    k.box(x, -0.063, z, width, 0.126, depth, '#d9c6a9')
    k.box(x, 2.66, z, width, 0.132, depth, ivory)
    for (const s of [-1, 1]) {
      const side = x + s * (width / 2 - 0.057)
      k.box(side, 1.3, z, 0.114, 2.603, depth, wall)
      k.box(side - s * 0.061, 0.85, z, 0.014, 1.7, depth, '#e0ded4')
    }
  }
  // Pale square floor tiles laid diagonally through the front aisle.
  for (let offset = -7; offset < 5.48; offset += 0.54) {
    const a = Math.max(0, offset + 0.1)
    const b = Math.min(5.48, offset + 7.3)
    for (const side of [-1, 1]) {
      const mid = (a + b) / 2
      k.box(
        -0.42 + side * (mid - 2.74),
        0,
        offset - mid,
        (b - a) * Math.SQRT2,
        0.005,
        0.007,
        '#ad9f88',
        0,
        (side * Math.PI) / 4
      )
    }
  }
  // Internal reveals of the solid brick piers beside the shop.
  k.box(-2.94, 1.31, -0.104, 0.6, 2.62, 0.19, wall)
  k.box(1.934, 1.31, -0.104, 0.99, 2.62, 0.19, wall)
  k.box(1.07, 1.3, -7.385, 2.495, 2.602, 0.124, wall)
  k.box(-1.7, 1.3, -10.936, 3.097, 2.602, 0.108, wall)
  k.box(-2.756, 1.293, -5.455, 1.015, 2.586, 2.91, wall)
  k.box(-1.498, 1.031, -10.857, 0.98, 2.062, 0.08, ink)
  k.box(-1.498, 0.994, -10.803, 0.871, 1.988, 0.028, '#dbccb3')
  k.cyl(-1.837, 1.01, -10.76, 0.03, 0.03, 0.067, chrome, 8, Math.PI / 2)
  k.box(-1.501, 1.29, -3.956, 0.189, 2.58, 0.171, blue)
  k.box(-1.501, 2.039, -3.866, 0.164, 0.211, 0.019, '#d69a3e')
  k.box(-1.501, 1.818, -3.867, 0.16, 0.16, 0.02, ivory)
  k.cyl(-1.501, 1.818, -3.851, 0.058, 0.058, 0.016, '#b24631', 12, Math.PI / 2)
  k.box(-0.4, 2.489, -3.956, 5.533, 0.252, 0.208, ivory)
  for (const [x, d] of [
    [-0.76, 1.81],
    [-0.77, 5.635],
    [-1.44, 8.925],
  ]) {
    k.box(x, 2.543, -d, 0.168, 0.104, 1.75, '#aeadac')
    k.box(x, 2.484, -d, 0.137, 0.041, 1.64, '#f9f7ef')
  }
  k.box(-0.219, 0.007, -0.558, 1.637, 0.014, 0.944, '#363534')
  k.box(-2.09, 0.008, -2.16, 0.748, 0.016, 3.557, '#394052')
  k.box(-1.949, 0.008, -9.038, 0.815, 0.016, 3.33, '#364358')
  washers(k, -2.336, 0.326, 4, 0.897, 1.218)
  washers(k, -1.417, 4.141, 3, 0.679, 1.074)
  washers(k, -2.332, 7.052, 2, 0.78, 1.17)
  washers(k, -2.332, 8.68, 3, 0.68, 1.073)
  dryers(k)
  k.box(-2.776, 1.366, -3.145, 0.119, 0.254, 0.179, '#c15b62')
  k.cyl(-2.642, 1.35, -3.514, 0.045, 0.064, 0.222, '#e9bb4d')
  k.cyl(-2.642, 1.482, -3.514, 0.028, 0.03, 0.043, '#c33427')

  // Soap vending unit between W7 and W8. Folding table in the rear room.
  k.box(-1.967, 0.839, -6.538, 0.537, 1.678, 0.536, blue)
  k.box(-1.691, 1.255, -6.538, 0.029, 0.693, 0.478, ivory)
  k.box(-1.67, 0.789, -6.538, 0.064, 0.138, 0.37, dark)
  k.box(-1.665, 1.12, -6.53, 0.061, 0.084, 0.263, steel)
  k.sign(-1.668, 1.428, -6.538, 0.431, 0.105, 'DETERGENT', 'transparent', ink, Math.PI / 2, sans)
  k.box(-0.53, 0.914, -9.362, 0.637, 0.052, 2.004, '#cb9e66')
  for (const d of [8.462, 10.23])
    for (const x of [-0.78, -0.284]) k.box(x, 0.444, -d, 0.037, 0.888, 0.037, dark)
  // A turquoise basket on W1 and short waiting bench in the east window.
  k.box(1.635, 0.436, -0.538, 1.297, 0.064, 0.484, '#bc8754')
  for (const x of [1.084, 2.184]) k.box(x, 0.202, -0.538, 0.042, 0.404, 0.398, dark)
  k.at(-2.817, 1.239, -0.924, 0.273, () => {
    for (const y of [0.018, 0.11, 0.23])
      for (const s of [-1, 1]) {
        k.box(0, y, s * 0.166, 0.471, 0.029, 0.021, '#4ca99f')
        k.box(s * 0.226, y, 0, 0.02, 0.029, 0.342, '#4ca99f')
      }
    for (const s of [-1, 1])
      for (let i = -3; i <= 3; i++) k.box(i * 0.075, 0.122, s * 0.165, 0.027, 0.224, 0.016, '#56b6ad')
  })
}

const model: BuildingDetail = {
  id: 'w133502080',
  name: 'Monarch Coin Laundry',
  aliases: ['161 Mill Road', 'Monarch Coin Op Laundrette'],
  view: [1832.9, 696.84, 1835.8, 689.35, 2.8],
  eaves: 5.85,
  roofRise: 2.05,
  mass(k, site) {
    const plan = blockPlans.get(site.id)!
    const [main, ...rest] = plan.volumes
    // Keep the original roof, upper lights and brick courses. The regional
    // wall painter can cut a plain opening without fitting any joinery.
    const walls = main.walls.map((wall) => {
      const upper = wall.openings.filter((o) => o.floor > 0)
      if (wall.source.includes(5)) {
        const shop = { ...wall.openings[0], letter: 'O', floor: 0, x: door - 0.6, w: 4.08, top: head }
        return { ...wall, openings: [...upper, shop] }
      }
      if (wall.source.includes(4)) {
        const stairs = wall.openings.filter((o) => o.letter === 'd').map((o) => ({ ...o, x: 9.39 }))
        return { ...wall, openings: [...upper, ...stairs] }
      }
      return wall
    })
    const options = { ...main.options, arch: false }
    paintBlockPlan(k, {
      ...plan,
      options: { ...plan.options, canopy: 'none' },
      volumes: [{ ...main, walls, options }, ...rest],
    })
    along(k, site.points[5], site.points[0], () =>
      k.at(door, 0, 0, 0, () => {
        shopfront(k)
        k.at(0, floor, 0, 0, () => room(k))
      })
    )
    return true
  },
}
export default model
