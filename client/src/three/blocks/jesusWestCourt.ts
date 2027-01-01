import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { chair, table, upright } from '../regional/girtonReading'
import { bottles, stool } from '../regional/millTownRooms'
import { cup } from '../regional/shopProps'
import type { Hole } from '../regional/wesleyRanges'
import { panel, sheet, type Point } from './botolphMasonry'
import { bakes, espresso } from './botolphCoffee'
import { bistro, lining } from './displayJoinery'
import { spray } from './planting'

// Through the glass at West Court. Heights start at the Forum floor or café deck.
// The interiors are visual only. No change to the exterior access rules.
const plaster = '#ece5d3',
  white = '#f7f4ec',
  oak = '#b67c49',
  ash = '#d2a469',
  brass = 'metal:#bf975d'

/** Return the light plaster to the inside of the tall dark window frames. */
export function hallWall(k: Kit, l: number, r: number, windows: Hole[]) {
  const band = (a: number, b: number, low: number, high: number) =>
    k.box((a + b) / 2, (low + high) / 2, -0.18, b - a, high - low, 0.08, plaster)
  let left = l
  for (const h of windows) {
    band(left, h.l, 0, h.high)
    if (h.low > 0) band(h.l, h.r, 0, h.low)
    left = h.r
  }
  band(left, r, 0, windows[0].high)
  band(l, r, windows[0].high, 3.58)
}

function doubleDoors(k: Kit) {
  k.box(0, 1.08, 0, 1.94, 2.16, 0.1, '#94603c')
  for (const s of [-1, 1]) {
    k.box(s * 0.46, 1.046, 0.045, 0.903, 2.09, 0.035, oak)
    for (const y of [0.61, 1.61]) panel(k, s * 0.206, y, 0.065, 0.155, 0.67, 'glass:#433a32')
    k.box(s * 0.122, 1.087, 0.097, 0.031, 0.34, 0.035, 'metal:#cecbc2')
  }
  k.box(0, 2.32, 0.024, 0.34, 0.162, 0.065, '#32815b')
}

// A white tie beam with diagonal struts and the little spots beneath it.
// Local X runs up the north pitch, then down to the central valley.
function truss(k: Kit) {
  k.box(6.85, 3.37, 0, 13.39, 0.134, 0.11, white)
  const tie = (x: number, y: number, u: number, h: number) => {
    const turn = Math.atan2(h - y, u - x)
    k.box((x + u) / 2, (y + h) / 2, 0, Math.hypot(u - x, h - y), 0.078, 0.08, white, 0, 0, turn)
  }
  for (const [x, y] of [
    [2.4, 4.08],
    [4.75, 4.72],
    [7.1, 5.39],
    [9.2, 4.87],
    [11.3, 4.36],
  ]) {
    tie(x, 3.39, x, y)
    if (x !== 7.1) tie(x < 7.1 ? x + 2.35 : x - 2.1, 3.39, x, y)
  }
  for (const x of [2.2, 6.85, 11.5]) {
    k.cyl(x, 3.21, 0, 0.064, 0.064, 0.19, 'metal:#b2b4b1', 8)
    k.cyl(x, 3.111, 0, 0.052, 0.052, 0.014, 'light:#ffefcd', 8)
  }
}

// The college now markets the glazed room as Elena Hall. The cabaret
// photograph shows roller blinds and planted troughs at the orchard windows.
// https://www.jesus.cam.ac.uk/conferences-and-events/events/elena-hall
function orchardWindow(k: Kit, bay: Hole) {
  const x = (bay.l + bay.r) / 2,
    bottom = bay.high - 0.77
  panel(k, x, (bay.high + bottom) / 2, -0.261, bay.r - bay.l, bay.high - bottom, '#c4c2b7')
  k.box(x, bottom, -0.262, 2.02, 0.033, 0.036, '#99978e')
  k.box(x, 0.189, -0.535, 1.88, 0.358, 0.393, '#373733')
  for (let j = -1; j <= 1; j++)
    leafyShrub(k, [x + 0.59 * j, 0.358, -0.54], 0.5, j ? 0.48 : 0.554, foliage(j ? '#677f43' : '#748c50'), {
      seed: Math.round(x * 4) + j,
      cards: 15,
      sides: 5,
    })
}

function cabaret(k: Kit) {
  const steel = 'metal:#b6b9b6'
  // Accessible table height 71 cm. Leave an aisle facing the screen.
  for (const x of [2.62, 6.74, 10.68, 14.67])
    for (const v of [2.42, 5.65, 8.9]) {
      k.cyl(x, 0.702, -v, 0.766, 0.766, 0.036, '#393939', 20)
      for (const a of [-1, 1])
        for (const b of [-1, 1]) upright(k, x + 0.41 * a, 0.347, -v + 0.41 * b, 0.034, 0.674, steel)
      for (const yaw of [-1.97, -0.72, 0.53, 1.78]) {
        const turn = yaw + Math.sin(x + v) * 0.074
        k.at(x + Math.sin(turn), 0.01, Math.cos(turn) - v, turn + Math.PI, () => chair(k, '#cfcec7', steel))
      }
    }
  k.box(7.6, 1.98, -13.317, 3.88, 2.23, 0.063, '#383a3c')
  panel(k, 8.6, 1.98, -13.279, 3.795, 2.146, '#e9e7df')
  k.box(8.66, 0.528, -11.94, 0.7, 1.042, 0.392, ash)
  k.box(8.66, 1.054, -11.95, 0.753, 0.051, 0.502, '#383738')
}

function uplight(k: Kit, x: number) {
  k.box(x, 2.46, 0.082, 0.193, 0.21, 0.16, white)
  for (const y of [2.35, 2.57]) k.box(x, y, 0.09, 0.18, 0.012, 0.128, 'light:#fff1d3')
}

export function forumHall(k: Kit, northWindows: Hole[]) {
  // Pale floorboards apparent through the lower panes.
  const timber = ['#b58755', '#c19864', '#bd9061', '#b88e59', '#c49762']
  for (let i = 0; i < 80; i++) {
    const z = -0.16 - i * 0.166
    sheet(
      k,
      [0.19, 0.01, z],
      [17.68, 0.01, z],
      [17.68, 0.01, z - 0.166],
      [0.19, 0.01, z - 0.166],
      timber[i % 5]
    )
  }
  k.box(8.94, 1.98, -13.41, 17.5, 3.96, 0.1, plaster)
  panel(k, 8.94, 1.98, -13.356, 17.46, 3.96, '#d6cec0', 0.56, 0.96)
  k.box(17.65, 1.79, -6.8, 0.1, 3.58, 13.3, plaster)
  k.at(17.6, 0, -6.87, -Math.PI / 2, () => {
    panel(k, 0, 1.785, 0.004, 13.2, 3.57, '#dbd4c8', 0.56, 0.96)
    doubleDoors(k)
    for (const x of [-3.13, 1.73]) {
      uplight(k, x)
      k.box(x, 1.722, 0.041, 1.32, 0.096, 0.08, oak)
    }
  })
  k.at(13.42, 0, -13.36, 0, () => doubleDoors(k))
  // Sloping soffits, with plaster infill at each gable.
  for (const [v, y, end, high] of [
    [0.15, 3.51, 7.1, 5.47],
    [7.1, 5.47, 13.45, 3.92],
  ]) {
    sheet(k, [0.2, y, -v], [0.2, high, -end], [17.68, high, -end], [17.68, y, -v], plaster)
    for (const x of [0.36, 17.59])
      sheet(k, [x, 3.48, -v], [x, 3.48, -end], [x, high, -end], [x, y, -v], plaster)
  }
  for (const x of [3.2, 6.55, 9.9, 13.25, 16.6]) k.at(x, 0, 0, Math.PI / 2, () => truss(k))
  for (const v of [3.68, 9.83])
    for (const side of [-0.21, 0.21]) k.box(9.9, 3.282, -v + side, 13.6, 0.045, 0.041, white)
  for (const h of northWindows) {
    orchardWindow(k, h)
    k.at(h.l - 0.675, 0, -0.22, Math.PI, () => uplight(k, 0))
  }
  k.at(0, 0, -13.36, 0, () => {
    for (const x of [3.2, 11.4, 15.65]) uplight(k, x)
  })
  cabaret(k)
  k.at(20.3, 0, -0.14, 0, () => {
    lining(k, 2.94, 2.82, 3.81, plaster, '#b49979')
    k.at(0, 0, -3.77, 0, () => doubleDoors(k))
  })
}

// The Roost Café Bar sits on a paved deck. The oak chairs and the long
// slatted sofa backs are especially clear from the east end of the terrace.
// https://www.jesus.cam.ac.uk/sites/default/files/image_gallery/jesus_college_website_pictures-5.jpg
function sofa(k: Kit) {
  k.box(0, 0.26, 0, 1.65, 0.12, 0.71, ash)
  k.box(0, 0.78, -0.368, 1.65, 0.077, 0.063, ash)
  for (let i = -5; i <= 5; i++) panel(k, i * 0.14, 0.51, -0.369, 0.061, 0.52, ash)
  for (const s of [-1, 1]) {
    k.box(s * 0.381, 0.37, 0.023, 0.751, 0.122, 0.606, '#49433c')
    k.box(s * 0.381, 0.588, -0.25, 0.748, 0.39, 0.135, '#565048', -0.156)
    k.box(s * 0.788, 0.648, -0.016, 0.06, 0.06, 0.68, ash)
    for (const v of [-1, 1]) k.box(s * 0.788, 0.32, v * 0.294, 0.053, 0.64, 0.054, ash, -v * 0.12)
  }
}

function lamp(k: Kit, x: number, z: number) {
  k.cyl(x, 0.032, z, 0.162, 0.194, 0.041, '#6b5947', 8)
  k.cyl(x, 0.7, z, 0.018, 0.018, 1.326, brass, 6)
  k.cyl(x, 1.4, z, 0.175, 0.207, 0.244, 'light:#ffe8bf', 12)
}

function sittingArea(k: Kit, x: number, w: number) {
  k.box(x, 0.023, 4.06, w + 1.06, 0.018, 2.088, '#515b5e')
  for (const s of [-1, 1]) k.at(x + (s * w) / 2, 0.032, 4.06, (-s * Math.PI) / 2, () => sofa(k))
  k.box(x, 0.424, 4.06, 0.79, 0.018, 1.095, '#85956c')
  k.box(x, 0.063, 4.06, 0.781, 0.041, 1.093, oak)
  k.box(x, 0.249, 4.06, 0.772, 0.332, 0.029, '#7a8d92')
  k.box(x, 0.249, 4.06, 0.024, 0.332, 1.09, '#889ba2')
}

// A stair in the middle of the link, with the separate lift against the west
// bay. Only the balustrades and platform head show above this closed floor.
function stairGuard(k: Kit) {
  for (const z of [1.3, 2.52]) {
    k.box(9.89, 1.045, z, 4.53, 0.047, 0.068, oak)
    for (let i = 0; i <= 34; i++) panel(k, 7.65 + i * 0.132, 0.518, z, 0.031, 1.014, '#b59c77')
  }
  k.box(9.89, 0.02, 1.91, 4.52, 0.014, 1.23, '#372d27')
  k.box(12.13, 1.045, 1.91, 0.066, 0.047, 1.22, oak)
  for (let i = 0; i < 9; i++) k.box(12.13, 0.521, 1.421 + i * 0.124, 0.032, 1.022, 0.025, brass)
  k.box(15.47, 0.069, 1.88, 1.88, 0.107, 1.235, '#928e84')
  for (const z of [1.29, 2.46]) {
    k.box(15.47, 0.649, z, 1.88, 1.076, 0.05, '#c2b69e')
    k.box(15.47, 1.209, z, 1.92, 0.051, 0.084, brass)
  }
}

export function roost(k: Kit) {
  // The published ground plan has three sofa groups and seven tables.
  for (const [x, w] of [
    [4.08, 2.18],
    [9.91, 3.61],
    [15.65, 2.16],
  ])
    sittingArea(k, x, w)
  for (const x of [3.41, 5.19, 8.13, 9.98, 11.83, 14.68, 16.55]) {
    k.at(x, 0.012, 6.18, 0, () => bistro(k, ash, '#d5b07b'))
    k.at(x, 0.012, 6.78, Math.PI, () => chair(k, ash, oak))
  }
  for (const x of [5.936, 7.84, 11.91, 14.46]) lamp(k, x, 2.863)
  for (const x of [6.72, 13.09]) {
    k.cyl(x, 0.264, 3.21, 0.212, 0.179, 0.502, '#666a68', 9)
    leafyShrub(k, [x, 0.49, 3.21], 0.54, 1.16, foliage('#638440'), { cards: 24, sides: 5 })
  }
  stairGuard(k)
  k.at(5.52, 0.012, 0.77, -0.37, () => {
    chair(k, '#80913e', oak)
    k.box(0, 0.92, -0.247, 0.554, 0.377, 0.113, '#7d923e', -0.126)
  })
}

// Wrapped snacks in the two-tier stand pictured on the counter.
function snackStand(k: Kit) {
  for (const x of [-0.43, 0.43]) k.box(x, 0.127, 0, 0.026, 0.254, 0.26, ash)
  for (const [y, z] of [
    [0.011, 0.086],
    [0.174, -0.057],
  ]) {
    k.box(0, y, z, 0.84, 0.022, 0.143, ash)
    k.box(0, y + 0.032, z + 0.077, 0.84, 0.05, 0.015, ash)
    for (let i = 0; i < 8; i++) {
      const ink = ['#954235', '#3e6569', '#af9138', '#654538'][Math.floor(i / 2)]
      k.box(-0.361 + 0.103 * i, y + 0.076, z - 0.011, 0.096, 0.129, 0.021, ink, -0.31)
    }
  }
}

// Inside the Webb Building. The published ground plan distinguishes the café
// counter from the glazed pavilion. Both are seen through the original openings.
// https://www.jesus.cam.ac.uk/sites/default/files/image_gallery/jesus_college_website_pictures-4.jpg
function coffeeBar(k: Kit) {
  // Oak boards, a brass edge and foot rail. The top is 1.12 m above the floor.
  k.box(9.7, 0.066, -5.14, 8.8, 0.132, 0.77, '#8e724f')
  for (const [l, r, rows] of [
    [5.27, 9.94, 5],
    [9.94, 11.4, 3],
    [11.4, 14.13, 5],
  ]) {
    const mid = (l + r) / 2
    for (let j = 0; j < rows; j++) {
      const y = 0.226 + 0.19 * j
      k.box(mid, y, -5.14, r - l, 0.187, 0.84, '#a57c5b')
      // Grain runs along each horizontal board. V follows its length.
      const face = (x: number, v: number): Point => [x, y + v, -4.716]
      const a = face(l, -0.093),
        b = face(r, -0.093),
        c = face(r, 0.093),
        d = face(l, 0.093)
      const finish = j % 2 ? 'weatheredOak:#c69568' : 'weatheredOak:#c99e79'
      k.tri(a, b, c, finish, [
        [y, l],
        [y, r],
        [y + 0.186, r],
      ])
      k.tri(a, c, d, finish, [
        [y, l],
        [y + 0.186, r],
        [y + 0.186, l],
      ])
    }
    if (rows === 5) k.box(mid, 1.1, -5.14, r - l + 0.033, 0.04, 0.91, brass)
    else k.at(mid, 0.702, -4.982, 0, () => bakes(k))
  }
  k.rod(5.35, 0.125, -4.58, 14.05, 0.125, -4.58, 0.023, brass, 6)
  for (let j = 0; j < 8; j++) k.box(5.5 + j * 1.2, 0.125, -4.671, 0.031, 0.043, 0.193, brass)
  k.box(9.7, 0.46, -6.87, 8.87, 0.92, 0.63, ash)
  k.box(9.7, 1.21, -7.14, 8.87, 0.58, 0.033, 'glass:#6b7a71')
  for (let j = 0; j < 24; j++)
    k.box(
      5.445 + j * 0.37,
      2.28,
      -6.963,
      0.363,
      1.56,
      0.39,
      j % 3 ? 'weatheredOak:#dfa96e' : 'weatheredOak:#ca8d55'
    )
  k.at(8.32, 0.92, -6.81, 0, () => espresso(k, 'enamel:#34463f'))
  k.box(6.77, 2.18, -6.73, 0.565, 1.24, 0.062, '#363630')
  k.sign(6.77, 2.66, -6.696, 0.531, 0.125, 'Coffee MENU', '#363630', '#f4eadd', 0, { border: false })
  for (let i = 0; i < 6; i++) panel(k, 6.77, 2.461 - i * 0.136, -6.696, i % 2 ? 0.32 : 0.4, 0.017, white)
  bottles(k, 12.38, 1.12, -5.03, 6)
  k.at(8.65, 1.12, -5.01, 0, () => snackStand(k))
  for (const x of [6.96, 7.19]) {
    k.cyl(x, 1.31, -5.04, 0.032, 0.042, 0.38, brass, 6)
    k.rod(x, 1.455, -5.033, x, 1.443, -5.153, 0.025, '#353537', 6)
  }
}

// Upside-down glasses hang from a brass rack over the counter.
function glassRack(k: Kit) {
  for (const z of [-5.27, -4.91]) {
    for (const y of [1.96, 2.41]) k.box(9.68, y, z, 8.59, 0.021, 0.021, brass)
    for (let j = 0; j <= 6; j++) k.box(5.39 + 1.43 * j, 2.55, z, 0.019, 1.2, 0.019, brass)
  }
  for (let j = 0; j <= 6; j++) k.box(5.39 + 1.43 * j, 2.41, -5.09, 0.024, 0.025, 0.366, brass)
  for (let j = 0; j < 44; j++) {
    const x = 5.55 + j * 0.19
    k.box(x, 2.41, -5.09, 0.021, 0.018, 0.36, brass)
    for (const z of j % 3 ? [-5] : [-5.16, -5]) {
      panel(k, x, 2.353, z, 0.016, 0.104, '#d2ddd9')
      cup(k, x, 2.24, z, 0.031, 0.057, 0.139, 'glass:#bcc8c6', 5)
    }
  }
}

export function webbCafe(k: Kit) {
  // The transverse beams align with the three bays on the garden wall.
  // The pale parquet in the counter room stops at the pavilion brickwork.
  // Suggest the short timbers in runs from the doorways to the counter.
  k.box(10.45, -0.034, -3.58, 16.19, 0.068, 7.16, '#c49561')
  const floor = ['#cb9b63', '#d5a768', '#cf9f6a', '#c69662', '#d2a372']
  for (let i = 0; i < 30; i++) {
    const z = -0.17 * i
    for (let j = 0; j < 5; j++) {
      const a = 2.45 + 3.2 * j,
        b = a + 3.2,
        tint = floor[(i * 2 + j * 3) % floor.length]
      sheet(k, [a, 0.003, z], [b, 0.003, z], [b, 0.003, z - 0.17], [a, 0.003, z - 0.17], tint, 0.94, 1)
    }
  }
  k.box(10.45, 3.189, -3.766, 16.19, 0.098, 6.784, white)
  panel(k, 10.45, 1.58, -7.15, 16.2, 3.16, plaster, 0.41, 0.86)
  for (const x of [2.39, 18.51]) k.box(x, 1.58, -3.595, 0.065, 3.16, 7.17, plaster)
  for (const x of [5.94, 8.94, 11.96, 14.96]) k.box(x, 3.061, -3.68, 0.265, 0.166, 6.92, white)
  for (const x of [4.28, 7.44, 10.45, 13.48, 16.57])
    for (const z of [-5.98, -3.87, -1.44]) k.cyl(x, 3.136, z, 0.056, 0.056, 0.018, 'light:#ffefd4', 8)
  coffeeBar(k)
  glassRack(k)
  // Keep the two entrances clear between the three garden bays.
  for (const x of [8.68, 10.36, 12.06]) k.at(x, 0, -2.386, 1.18, () => bistro(k, white, white))
  k.cyl(6.076, 0.265, -1.617, 0.254, 0.198, 0.53, '#48453e', 12)
  for (const s of [-1, 0, 1]) {
    const h = s ? 1.368 + s * 0.112 : 1.82
    k.rod(6.076, 0.493, -1.617, 6.076 + s * 0.17, h, -1.617, 0.016, '#656235', 6)
    spray(k, 6.076 + s * 0.17, h, -1.617, 0.366)
  }
  k.at(16.28, 0, -4.74, 0, () => table(k, 1.84, 0.68, oak, ash, 1.05))
  for (const x of [15.71, 16.32, 16.93]) stool(k, x, -4.236, oak, ash)
  k.box(18.465, 1.095, -6.08, 0.088, 2.19, 1.31, '#653e33')
  for (const z of [-4.34, -3.14, -1.94]) {
    k.box(18.447, 1.886, z, 0.064, 0.453, 0.569, oak)
    k.box(18.408, 1.886, z, 0.021, 0.384, 0.493, white)
    k.box(18.395, 1.886, z, 0.012, 0.271, 0.39, '#627261')
  }
}
