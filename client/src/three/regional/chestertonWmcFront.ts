import { masonry, opening, panel, sheet, stroke } from '../blocks/botolphMasonry'
import { terrain, type Kit } from '../kit'
import { bikeAt, boardAt, door, lampAt, picnicAt, returns } from './chestertonWmcPlan'
import { basket, windowBox } from './mitreParts'
import { lightBicycle } from './stEdmundsCycles'

export const render = 'render:#a2abbd'
const lancets = [1.82, 3.3, 4.82, 6.3]

const black = '#1f2023'
const sill = 'stone:#3c3b3d'
const white = '#e9e7d9'
const iron = 'metal:#444952'
const joinery = 'board:#282226'

function line(k: Kit, points: [number, number][], depth: number, radius: number, tint: string) {
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i - 1],
      [u, v] = points[i]
    stroke(k, x, y, u, v, depth, 2 * radius, tint)
  }
}

// Separate pale steel letters on the boarded lancets. Leave the screens
// opaque, including in the playable front room.
function chapelLetters(k: Kit) {
  const c: [number, number][] = []
  for (let i = 0; i <= 13; i++) {
    const a = 0.57 + (i * (2 * Math.PI - 1.14)) / 13
    c.push([Math.cos(a) * 0.142 - 0.008, Math.sin(a) * 0.154])
  }
  const w: [number, number][] = [
    [-0.144, 0.15],
    [-0.079, -0.15],
    [0, 0.144],
    [0.078, -0.15],
    [0.143, 0.15],
  ]
  k.at(1.82, 4.37, 0, 0, () => line(k, c, -0.043, 0.02, white))
  k.at(3.3, 4.37, 0, 0, () => line(k, w, -0.043, 0.02, white))
  k.at(4.82, 4.37, 0, 0, () =>
    line(
      k,
      w.map(([x, y]) => [x, -y]),
      -0.043,
      0.02,
      white
    )
  )
  k.at(6.3, 4.37, 0, 0, () => line(k, c, -0.043, 0.02, white))
}

// Small cut metal aircraft are fixed either side of the left lancet.
function memorial(k: Kit, x: number, tilt: number) {
  const y = 2.717
  const at = (u: number, v: number): [number, number, number] => [
    x + u * Math.cos(tilt) - v * Math.sin(tilt),
    y + u * Math.sin(tilt) + v * Math.cos(tilt),
    0.032,
  ]
  for (const s of [-1, 1]) {
    sheet(k, at(-0.039, 0), at(-0.212, 0.348 * s), at(-0.135, 0.386 * s), at(0.119, 0.016 * s), black)
    sheet(k, at(-0.246, 0), at(-0.289, 0.09 * s), at(-0.249, 0.09 * s), at(-0.157, 0.017 * s), black)
  }
  sheet(k, at(-0.269, -0.017), at(0.261, -0.049), at(0.261, 0.049), at(-0.269, 0.017), black)
}

function chapelFittings(k: Kit) {
  memorial(k, 1.013, 0.335)
  memorial(k, 2.524, 3.728)
  for (const x of lancets) {
    k.box(x, 2.445, 0.06, 0.75, 0.061, 0.201, sill)
    k.box(x, 3.39, -0.041, 0.038, 0.155, 0.042, white)
    for (const y of [2.86, 3.26, 3.75, 4.77]) panel(k, x, y, -0.064, 0.581, 0.009, black)
  }
  // Date tablet, circular grille, crossed and scroll-shaped wall ties.
  k.rod(4.044, 5.79, -0.01, 4.044, 5.79, 0.05, 0.166, iron, 16)
  k.rod(4.044, 5.79, 0.041, 4.044, 5.79, 0.069, 0.141, black, 16)
  for (let i = -1; i <= 1; i++) {
    const y = 5.79 + i * 0.069
    k.rod(3.94, y, 0.071, 4.143, y, 0.071, 0.007, iron, 5)
    const x = 4.044 + i * 0.069
    k.rod(x, 5.687, 0.071, x, 5.894, 0.071, 0.007, iron, 5)
  }
  for (const s of [-1, 1]) {
    k.rod(3.728, 7.96 + s * 0.183, 0.056, 4.218, 7.96 - s * 0.183, 0.056, 0.028, iron, 5)
    const x = 4.034 + s * 2.47
    line(
      k,
      [
        [x - 0.137 * s, 5.99],
        [x - 0.091 * s, 6.067],
        [x, 6.057],
        [x + 0.071 * s, 5.846],
        [x + 0.141 * s, 5.83],
        [x + 0.208 * s, 5.896],
      ],
      0.039,
      0.015,
      iron
    )
  }
  k.box(4.044, 2.819, 0.055, 0.282, 0.221, 0.094, '#515775')
  k.box(4.044, 2.856, 0.106, 0.264, 0.137, 0.018, white)
  k.rod(4.046, 3.221, 0.006, 4.046, 3.221, 0.065, 0.148, iron, 16)
  k.rod(4.046, 3.221, 0.052, 4.046, 3.221, 0.081, 0.133, '#e5d4a3', 16)
  // Dark double leaf folded into the entrance. Keep the central opening clear.
  for (const s of [-1, 1]) {
    const x = door + s * 0.626
    k.box(x, 1.222, -0.431, 0.066, 2.311, 0.853, joinery)
    k.box(x - s * 0.047, 1.223, -0.576, 0.054, 0.264, 0.041, iron)
  }
  k.box(door, 2.363, -0.069, 1.347, 0.108, 0.238, joinery)
  k.box(4.048, 5.286, 0.019, 0.552, 0.447, 0.052, 'render:#aeb5c2')
  for (const [i, label] of ['WESLEYAN', 'CHAPEL', 'A.D. 1858'].entries())
    k.sign(4.048, 5.423 - i * 0.132, 0.049, 0.514, 0.106, label, 'transparent', black, 0, {
      border: false,
      weight: 600,
    })
  k.box(0.964, 1.998, 0.036, 0.97, 0.465, 0.072, '#dbcdb8')
  k.sign(0.964, 1.829, 0.078, 0.969, 0.126, "Chesterton Working Men's Club", '#7a3c32', white, 0, {
    border: false,
  })
  k.sign(0.964, 2.045, 0.078, 0.889, 0.121, 'FUNCTION ROOM', 'transparent', black, 0, { border: false })
  for (const x of [2.948, 5.02]) {
    k.box(x, 1.804, 0.032, 0.216, 0.338, 0.054, iron)
    k.box(x, 1.804, 0.065, 0.188, 0.298, 0.014, white)
    for (let i = 0; i < 5; i++)
      k.box(x, 1.734 + i * 0.04, 0.076, i % 2 ? 0.112 : 0.136, 0.011, 0.008, '#878074')
  }
  // The changing events board uses coloured leaves instead of dated advertisements.
  k.box(6.18, 1.57, 0.048, 1.651, 0.84, 0.091, '#544937')
  for (let i = 0; i < 5; i++) {
    const x = 5.546 + i * 0.316
    k.box(x, 1.572, 0.108, 0.301, 0.774, 0.032, ['#758352', '#b56274', '#537087', '#bf924e', '#805c52'][i])
    for (let j = 0; j < 2; j++) {
      const y = 1.4 + j * 0.311
      k.box(x, y, 0.133, 0.234, 0.254, 0.031, '#e7ddc1')
      k.box(x, y + 0.039, 0.155, 0.181, 0.103, 0.016, j ? '#716950' : '#534d43')
      k.box(x, y - 0.067, 0.155, 0.161, 0.019, 0.014, iron)
    }
  }
}
function infill(k: Kit, x: number, side: boolean) {
  const edge = '#3e4550'
  const half = side ? 0.326 : 0.299,
    spring = side ? 4.138 : 5.65,
    top = side ? 4.481 : 5.99
  if (side) {
    panel(k, x, 2.896, -0.075, 2 * half, 3.17, '#d5d2cb', 0.86, 1)
    for (const y of [2.13, 4.124]) panel(k, x, y, -0.063, 2 * half, 0.04, iron)
    k.box(x, 1.285, 0.022, 0.77, 0.063, 0.201, sill)
  } else panel(k, x, 4.23, -0.075, 2 * half, 3.52, '#17171f', 0.56, 1)
  // Infill over the black boards follows a pair of quarter arches.
  for (const s of [-1, 1]) {
    let l = x + s * half,
      y = spring
    for (let i = 1; i <= 6; i++) {
      const t = i / 6,
        r = x + s * half * (1 - t * t),
        v = spring + 0.283 * t * (1.55 - 0.55 * t)
      const a = Math.min(l, r),
        b = Math.max(l, r),
        p = s === 1 ? v : y,
        q = s === 1 ? y : v
      sheet(k, [a, p, 0], [b, q, 0], [b, top, 0], [a, top, 0], render)
      sheet(k, [a, p, 0], [a, p, -0.075], [b, q, -0.075], [b, q, 0], edge, 0.46, 0.74)
      l = r
      y = v
    }
  }
}

// The drive beside No. 176 affords a clear view of three pale boarded arches.
// Keep the continuous inner wall behind them and the later grey exterior.
// https://www.rightmove.co.uk/house-prices/details/6edd2b77-516d-4c76-a38f-f9487e4a291c
export function chapelSide(k: Kit) {
  k.box(0.135, 2.4, -7.38, 0.09, 5.49, 14.76, render)
  k.at(0, 0, -7.38, -Math.PI / 2, () => {
    const openings = [2.805, 5.076, 7.286].map((d) => opening(7.38 - d, 0.652, 1.311, 4.481, 0.075))
    masonry(k, 14.76, -0.345, 5.145, render, openings, '#54515a')
    for (const { x } of openings) infill(k, x, true)
    for (const x of [2.863, 7.125]) k.cyl(x, 2.431, 0.046, 0.039, 0.039, 4.998, iron, 7)
    k.rod(4.654, 2.826, 0.021, 4.437, 2.993, 0.359, 0.028, iron, 5)
    k.box(4.46, 3.054, 0.344, 0.171, 0.129, 0.278, '#cecbc2', 0.473)
  })
}

export function chapelFace(k: Kit) {
  // A straight-sided opening to the games room. Each lancet retains
  // the arched head above its separate timber infill.
  k.at(4, 0, 0, 0, () =>
    masonry(
      k,
      6.2,
      -0.28,
      5.99,
      render,
      [
        opening(door - 4, 1.36, 0.022, 2.413, 0.18),
        ...lancets.map((x) => opening(x - 4, 0.598, 2.47, 5.99, 0.075)),
      ],
      '#48505f'
    )
  )
  for (const x of lancets) infill(k, x, false)
  k.tri([0.9, 5.99, 0], [7.1, 5.99, 0], [4, 9.143, 0], render)
  for (const s of [-1, 1]) {
    const x = 4 + s * 3.45
    k.box(4 + s * 3.721, 2.685, -0.075, 0.559, 5.93, 0.262, render)
    k.box(4 + s * 3.275, 2.685, -0.08, 0.35, 5.93, 0.16, render)
    k.tri(
      [Math.min(x, 4 + s * 3.1), 5.65, 0],
      [Math.max(x, 4 + s * 3.1), 5.65, 0],
      [4 + s * 3.1, 5.99, 0],
      render
    )
    k.rod(x, 5.65, 0.003, 4, 9.143, 0.003, 0.035, 'stone:#686f7b', 5)
    k.cyl(4 + s * 3.63, 5.772, -0.071, 0.079, 0.124, 0.262, render, 4, 0, Math.PI / 4)
  }
  k.cyl(4, 9.185, -0.051, 0.088, 0.136, 0.264, render, 4, 0, Math.PI / 4)
  chapelLetters(k)
  chapelFittings(k)
}

function outsideSeat(k: Kit) {
  const timber = 'weatheredOak:#655447'
  for (let i = -2; i <= 2; i++) k.box(i * 0.122, 0.739, 0, 0.116, 0.055, 1.33, timber)
  for (const z of [-0.47, 0.47]) {
    k.box(0, 0.36, z, 1.263, 0.083, 0.081, timber)
    for (const s of [-1, 1]) k.rod(s * 0.126, 0.707, z, s * 0.513, -0.029, z, 0.056, timber, 4)
  }
  for (const s of [-1, 1]) for (const x of [0.452, 0.603]) k.box(x * s, 0.431, 0, 0.144, 0.069, 1.33, timber)
}

function notice(k: Kit) {
  const frame = '#579991'
  k.box(0, 0.522, 0.083, 0.55, 0.744, 0.035, black, -0.174)
  k.sign(0, 0.831, 0.064, 0.492, 0.084, 'CHESTERTON WMC', white, black, 0, { border: false })
  k.sign(0, 0.245, 0.165, 0.492, 0.087, 'GAMES ROOM', '#8d463b', white, 0, { border: false })
  for (const x of [-0.271, 0.271]) {
    for (const s of [-1, 1]) k.rod(x, 0.965, 0, x, 0, s * 0.198, 0.028, frame, 4)
  }
  k.box(0, 0.938, 0, 0.58, 0.056, 0.052, frame)
}

function column(k: Kit) {
  const zinc = 'metal:#808890'
  k.cyl(0, 0.796, 0, 0.074, 0.095, 1.704, zinc, 8)
  k.cyl(0, 4.454, 0, 0.043, 0.062, 5.681, zinc, 8)
  k.ball(0, 7.348, 0.125, 0.184, 0.114, 0.288, zinc)
  k.ball(0, 7.296, 0.128, 0.157, 0.104, 0.254, '#62666b')
}

export function forecourt(k: Kit, grade: (x: number, z: number) => number) {
  terrain(k, () =>
    k.convexGround(
      [
        [0.205, 3.32],
        [7.68, 3.32],
        [7.68, 0.005],
        [0.205, 0.005],
      ],
      0.032,
      'flags:#948876'
    )
  )
  for (const x of returns) {
    k.at(x, grade(x, 2.3), 0, 0, () => {
      k.box(0, 0.74, 1.15, 0.18, 1.765, 2.3, render)
      k.box(0, 1.651, 1.15, 0.216, 0.063, 2.3, sill)
      k.box(0, 0.808, 2.27, 0.4, 1.954, 0.38, render)
      k.box(0, 1.819, 2.27, 0.437, 0.087, 0.421, sill)
    })
  }
  k.at(door, grade(door, 0.3), 0, 0, () => {
    // Keep the two worn nosings shallow for the ground-following player.
    k.box(0, -0.026, 0.459, 1.525, 0.134, 0.804, 'stone:#867767')
    k.box(0, 0.054, 0.316, 1.501, 0.078, 0.623, 'stone:#ae9b84')
    k.box(0, 0.101, 0.094, 1.452, 0.063, 0.302, 'stone:#463b37')
    for (const z of [0.08, 0.96]) k.cyl(-0.85, 0.484, z, 0.021, 0.021, 1.01, iron, 6)
    k.rod(-0.85, 1.088, 0.01, -0.85, 0.98, 1.001, 0.027, iron, 6)
  })
  windowBox(k, 2.2, grade(2.2, 0.17) - 0.02, 0.96, 'stone:#7a7c81')
  for (const x of [2.501, 5.53]) basket(k, x, 1.751, 0.265)
  for (const [point, paint] of [
    [boardAt, notice],
    [picnicAt, outsideSeat],
    [lampAt, column],
  ] as const)
    k.at(point[0], grade(...point), point[1], 0, () => paint(k))
  k.at(bikeAt[0], grade(...bikeAt), bikeAt[1], -Math.PI / 2, () => lightBicycle(k, 3))
}
