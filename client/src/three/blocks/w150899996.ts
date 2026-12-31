import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { envelope, louvres } from '../regional/babbageParts'
import { sheet } from '../regional/placeParts'
import { frameAt } from '../regional/solidSpans'
import { yawOf } from '../roadPlan'
import { panel, windowGlass } from '../wallPanel'
import { pendant } from './greenStreetFittings'
import type { BuildingDetail } from './types'

// The 2018 extension infills the old entrance and projects beyond the mapped
// brick wall. Scale the architect's plan to the 46 m length of the old office.
// https://www.consarc.co.uk/wp-content/uploads/2020/01/Consarc_Bidwells-HQ-web-1.pdf
const wall = 'brick:#855d51:#907c6a:0.6',
  frame = 'metal:#30353c',
  steel = 'metal:#babfc1',
  fascia = 'castConcrete:#d6d4cb',
  roof = 'metal:#717881',
  oak = 'weatheredOak:#d1ac7d',
  clear = 'plateGlass:#b9d4dc',
  navy = 'enamel:#101c43',
  height = 10.1

function lettering(k: Kit) {
  k.box(0, 0, -0.05, 2.02, 0.77, 0.1, navy)
  k.sign(0, -0.123, 0.011, 1.57, 0.225, 'BIDWELLS', 'transparent', '#f4f5f4', 0, {
    border: false,
    tracking: 0.19,
    font: 'Arial,sans-serif',
    weight: 500,
  })
  for (const [x, y, w, a] of [
    [0, 0.216, 0.37, 0.26],
    [0.099, 0.168, 0.32, 1.05],
    [-0.092, 0.118, 0.234, -0.63],
  ])
    k.box(x, y, 0.012, w, 0.03, 0.025, '#cce5ed', 0, 0, a)
}

// Narrow paired lights, a blue metal kick panel and the taller zinc-clad
// dormer directly above. Compress the framing on the less visible returns.
function strip(k: Kit, x: number, i: number, front = false) {
  for (const [floor, mid] of [1.71, 4.97, 8.38].entries()) {
    if (front && floor === 0 && (i === 4 || i === 5)) continue
    const top = floor === 2
    if (top) k.box(x, 8.56, 0.093, 1.43, 2.91, 0.235, frame)
    const z = top ? 0.221 : 0.039
    panel(k, x, mid, z, 1.11, 2.44, frame)
    windowGlass(
      k,
      x,
      mid + 0.203,
      z + 0.012,
      0.968,
      1.87,
      i,
      !floor,
      floor === 0 ? 'glass:#443f3f' : 'glass:#4b5e6d'
    )
    panel(k, x, mid - 0.217, z + 0.025, 1.02, 0.069, frame)
    panel(k, x, mid - 0.957, z + 0.024, 0.974, 0.397, 'enamel:#60717c')
    if (front) {
      for (const side of [-1, 1]) k.box(x + side * 0.537, mid, z + 0.031, 0.066, 2.44, 0.144, frame)
      k.box(x, mid - 1.21, z + 0.046, 1.12, 0.064, 0.15, frame)
      if (top) k.box(x, 9.98, z - 0.029, 1.53, 0.21, 0.34, frame)
    }
  }
}

function courses(k: Kit, w: number) {
  for (const y of [3.34, 6.62]) k.box(w / 2, y, 0.027, w, 0.675, 0.095, fascia)
  k.box(w / 2, 8.43, 0.037, w, 2.95, 0.092, 'ribbedMetal:#969da4')
  for (const y of [3, 3.675, 6.991, 9.875]) panel(k, w / 2, y, 0.092, w, 0.067, frame)
  k.box(w / 2, -0.076, 0.012, w, 0.99, 0.079, fascia)
}

function chair(k: Kit, x: number, z: number, yaw: number, seat: string) {
  k.at(x, 0, z, yaw, () => {
    for (const s of [-1, 1]) {
      k.box(s * 0.268, 0.139, 0, 0.063, 0.274, 0.55, frame)
      k.box(s * 0.357, 0.568, 0, 0.119, 0.339, 0.684, '#506270')
      k.box(s * 0.346, 0.994, -0.31, 0.137, 0.733, 0.255, '#526576', -0.13)
    }
    k.box(0, 0.393, 0, 0.688, 0.211, 0.681, seat)
    k.box(0, 0.846, -0.287, 0.61, 0.956, 0.179, seat, -0.13)
  })
}

// The picture window gives a clear sightline past the window seat, pendant
// and meeting table to the small screen at the back of the room.
function lounge(k: Kit) {
  k.box(12.4, 0.081, -2.29, 7.18, 0.26, 4.56, 'weatheredOak:#867265')
  k.box(12.4, 1.66, -4.35, 7.19, 3.03, 0.09, 'render:#d6c7af')
  k.box(8.87, 1.66, -2.24, 0.071, 3.03, 4.37, 'render:#dad8cf')
  k.box(12.4, 3.08, -2.26, 7.21, 0.143, 4.52, '#eae7df')
  k.at(0, 0.205, 0, 0, () => {
    chair(k, 10.91, -0.684, 1.2, '#789790')
    chair(k, 12.83, -0.704, -1.24, '#788e8b')
    k.box(13.42, 0.762, -2.61, 2.07, 0.077, 0.884, oak)
    for (const x of [12.64, 14.2]) k.box(x, 0.362, -2.61, 0.071, 0.74, 0.78, frame)
    k.box(13.77, 1.39, -4.225, 1.02, 0.59, 0.085, frame)
    panel(k, 13.77, 1.39, -4.175, 0.93, 0.51, '#7b9db0')
    pendant(k, 13.26, -2.55, 2.87, 1.92, frame)
  })
}

// In the 2020 fit-out photos the oak treads and ribs run across a double-
// height opening behind the corner doors. The upper gallery remains private.
function stairHall(k: Kit) {
  // Clip the floor at the diagonal entrance, leaving the outer steps clear.
  const floor = 'weatheredOak:#9c825f'
  k.box(28.6, -0.05, -1.095, 25.2, 0.524, 6.69, floor)
  k.box(30.2, -0.05, 3.85, 22, 0.524, 3.2, floor)
  sheet(
    k,
    [
      [16, 0.212, 2.25],
      [19.2, 0.212, 5.45],
      [19.2, 0.212, 2.25],
    ],
    floor
  )
  k.box(28.58, 3.39, -4.32, 25.18, 6.44, 0.11, 'render:#e6dbcb')
  k.box(28.58, 0.293, -4.25, 25.18, 0.16, 0.053, '#75675c')
  // Recess the rear doorway between two oak pilasters.
  k.box(20.74, 1.384, -4.198, 1.67, 2.349, 0.112, oak)
  panel(k, 20.74, 1.36, -4.129, 1.49, 2.259, '#83735f')
  panel(k, 20.74, 1.72, -4.118, 1.16, 0.975, 'glass:#49494b')
  k.box(21.321, 1.126, -4.084, 0.043, 0.278, 0.077, steel)
  for (const x of [20.19, 21.68, 23.17]) {
    k.cyl(x, 2.694, -2.86, 0.008, 0.008, 0.618, frame, 5)
    k.ball(x, 2.361, -2.86, 0.094, 0.108, 0.094, 'light:#ffe4ac')
  }
  for (let i = 0; i < 17; i++) {
    const x = 22.27 + i * 0.284
    k.box(x, 0.295 + i * 0.188, -1.13, 0.296, 0.204, 1.51, oak)
    k.box(x, 0.378 + i * 0.188, -0.348, 0.288, 0.035, 0.035, steel)
  }
  for (const z of [-1.95, -0.31]) {
    k.rod(22.07, 1.21, z, 27.2, 4.56, z, 0.045, steel, 8)
    sheet(
      k,
      [
        [22.27, 0.39, z],
        [26.83, 3.398, z],
        [26.83, 4.21, z],
        [22.27, 1.196, z],
      ],
      clear
    )
    for (let i = 0; i < 5; i++) k.box(22.27 + 1.14 * i, 0.798 + i * 0.752, z, 0.041, 1.033, 0.041, steel)
  }
  for (let j = 0; j < 16; j++) {
    const x = 23.54 + j * 0.258
    k.box(x, 1.67, -2.57, 0.11, 2.94, 0.137, oak)
    k.box(x, 3.08, -1.49, 0.11, 0.136, 2.28, oak)
  }
  k.box(24.88, 3.32, 2.73, 17.82, 0.265, 5.43, '#dddad4')
  k.box(28.58, 6.66, 0.53, 25.2, 0.37, 9.82, '#e2dfda')
  k.at(0, 3.46, 0, 0, () => {
    chair(k, 17.26, 2.83, -0.57, '#80986e')
    chair(k, 19.19, 3.33, 0.67, '#718757')
    k.cyl(18.1, 0.517, 3.63, 0.396, 0.396, 0.054, oak, 12)
    k.box(18.1, 0.256, 3.63, 0.071, 0.516, 0.071, frame)
    pendant(k, 18.13, 3.65, 3.01, 1.97, frame)
  })
  for (const x of [20.9, 28.7, 33.21]) {
    k.box(x, 1.72, 0.78, 0.231, 3.13, 0.231, '#ede8df')
    k.box(x + 0.76, 0.943, 2.84, 1.83, 0.083, 0.91, oak)
    for (const s of [-1, 1]) k.box(x + 0.765 + s * 0.71, 0.58, 2.84, 0.079, 0.761, 0.73, frame)
  }
  for (const y of [3.142, 6.458])
    for (const x of [17.81, 20.63, 23.74, 27.11, 30.22]) k.box(x, y, 2.73, 0.77, 0.035, 0.334, 'light:#ffebc8')
}

// One horizontal steel transom follows the whole extension, including
// the soffit over the diagonal door. The top band has much finer cap bars.
function curtain(k: Kit, w: number, face: 'front' | 'return' | 'end') {
  const front = face === 'front',
    lobby = face === 'return',
    count = front ? 24 : 5,
    start = front ? 3.2 : 0,
    stop = lobby ? 2.25 : w
  windowGlass(k, w / 2, 8.754, -0.042, w, 2.691, 5, false, 'glass:#456883')
  for (let i = 0; i <= count; i++) k.box((i * w) / count, 8.782, 0, 0.047, 2.749, 0.097, frame)
  for (let i = 0; i < 4; i++) k.box(w / 2, 7.103 + i * 0.1, 0.078, w + 0.2, 0.058, 0.294, frame)
  for (const y of [3.25, 6.751]) {
    k.box(w / 2, y, -0.021, w + 0.08, 0.59, 0.17, fascia)
    for (const side of [-1, 1]) k.box(w / 2, y + side * 0.31, 0.042, w + 0.165, 0.051, 0.267, frame)
  }
  const span = front ? 6 : 1
  for (const upper of [false, true]) {
    const y = upper ? 5.02 : 1.593,
      h = upper ? 2.87 : 2.698,
      left = upper ? 0 : start,
      right = upper ? w : stop
    const detail = front ? (upper ? 4.21 : 10.5) : lobby ? w : 0
    if (detail > left)
      panel(k, (left + Math.min(detail, right)) / 2, y, -0.057, Math.min(detail, right) - left, h, clear)
    if (detail < right)
      windowGlass(k, (detail + right) / 2, y, -0.059, right - detail, h, 2, !upper, 'glass:#364956')
    for (let i = 0; i <= count; i++) {
      const x = (w * i) / count
      if (x < left || x > right) continue
      const heavy = front && i % 4 === 2
      k.box(x, y, heavy ? 0.035 : 0.003, heavy ? 0.142 : 0.066, h + 0.055, heavy ? 0.273 : 0.11, frame)
    }
    if (!lobby)
      for (let i = 0; i < span; i++) {
        const x = front ? 3.675 + i * 4.2 : w * 0.5
        if (x - 0.48 < left) continue
        k.at(x, 0, 0.012, 0, () => louvres(k, 0, y, 0.96, h - 0.017, 28, 'metal:#484b4f'))
      }
  }
  k.box((start + stop) / 2, -0.133, 0, stop - start, 0.734, 0.16, fascia)
}

// The approach has four broad risers, handrails and a low ramp running
// alongside the glass. The regional plan closes these raised surfaces.
function entry(k: Kit) {
  k.at(17.6, 0, 3.85, -Math.PI / 4, () => {
    k.box(0, 0.225, -0.791, 3.18, 0.02, 1.43, '#484344')
    panel(k, 0, 1.58, -0.038, 3.38, 2.75, clear)
    for (const s of [-1, 1]) {
      k.box(s * 1.965, 1.566, -0.036, 0.604, 2.777, 0.253, frame)
      for (const x of [0.039, 0.799, 1.593]) k.box(s * x, 1.568, 0.022, 0.063, 2.716, 0.099, frame)
      k.box(s * 0.13, 1.332, 0.109, 0.044, 0.546, 0.102, steel)
      panel(k, s * 0.61, 1.29, 0.081, 0.108, 0.143, '#eeede6')
      k.box(s * 2.208, -0.148, 1.721, 0.18, 0.78, 1.602, fascia)
      for (const z of [0.96, 2.37]) k.cyl(s * 2.087, z > 0.99 ? 0.177 : 0.648, z, 0.027, 0.027, 1.039, steel, 7)
      k.rod(s * 2.087, 1.17, 0.96, s * 2.087, 0.696, 2.37, 0.035, steel, 8)
    }
    for (const y of [0.248, 2.893]) k.box(0, y, 0.038, 3.49, 0.071, 0.133, frame)
    k.box(0, -0.175, 0.52, 4.57, 0.777, 1.08, fascia)
    for (let i = 0; i < 4; i++) {
      k.box(0, -0.184 - 0.082 * i, 1.247 + i * 0.358, 4.236, 0.751 - i * 0.164, 0.36, fascia)
      k.box(0, 0.164 - 0.164 * i, 1.42 + i * 0.358, 4.225, 0.031, 0.04, 'metal:#737578')
    }
    for (const x of [-0.79, 0, 0.79]) k.cyl(x, 2.942, 0.693, 0.095, 0.095, 0.028, 'light:#ffefca', 9)
  })
  k.box(22.94, -0.216, 6.184, 8.19, 0.826, 1.48, fascia)
  k.box(29.15, -0.408, 6.184, 4.29, 0.69, 1.47, fascia, 0, 0, -0.121)
  for (let i = 0; i <= 5; i++) k.cyl(18.91 + i * 1.595, 0.67, 6.922, 0.022, 0.022, 1.02, steel, 6)
  for (const y of [0.47, 0.78, 1.181]) k.rod(18.91, y, 6.922, 26.89, y, 6.922, y > 1 ? 0.029 : 0.009, steel, 6)
  k.at(26.42, 0, 8.18, -0.63, () => {
    k.box(0.021, 0.31, -0.187, 1.71, 1.548, 0.224, frame)
    k.at(0, 0.728, 0, 0, () => lettering(k))
    k.box(1.019, 0.728, -0.042, 0.052, 0.771, 0.116, 'enamel:#668fc2')
  })
}

function headquarters(k: Kit, site: Feature) {
  const p = site.points,
    yaw = yawOf(p[17], p[0]),
    at = frameAt(p[17], yaw)
  // Cut a real recess for the visible rooms. Retain the old cranked wing
  // and setbacks elsewhere, even on the elevations away from the forecourt.
  const points = [p[17], at(8.81, 0), at(8.81, -4.52), at(41.2, -4.52), at(41.2, 0), ...p.slice(4, 17)]
  envelope(
    k,
    { ...site, points },
    9.91,
    wall,
    ({ w }, i) => {
      if (i < 4 || w < 2.7) return
      k.at(-w / 2, 0, 0, 0, () => {
        courses(k, w)
        const n = Math.max(1, Math.round(w / 2.4))
        for (let j = 0; j < n; j++) strip(k, ((j + 0.5) * w) / n, j)
      })
    },
    roof
  )
  k.at(p[17][0], 0, p[17][1], yaw, () => {
    k.box(12.4, 6.464, -2.26, 7.2, 6.91, 4.52, wall)
    for (const [x, w] of [
      [9.628, 1.646],
      [14.64, 2.72],
    ])
      k.box(x, 1.469, -0.104, w, 3.12, 0.208, wall)
    k.box(11.865, 0.411, -0.107, 2.836, 0.252, 0.214, wall)
    panel(k, 11.865, 1.744, -0.069, 2.84, 2.414, clear)
    for (const x of [10.425, 13.304]) k.box(x, 1.74, 0.034, 0.183, 2.535, 0.325, frame)
    for (const y of [0.537, 2.951]) k.box(11.865, y, 0.028, 3.047, 0.141, 0.364, frame)
    courses(k, 16)
    for (let i = 0; i < 7; i++) strip(k, 0.94 + i * 2.345, i, true)
    k.at(6.65, 3.32, 0.139, 0, () => lettering(k))
    lounge(k)
    stairHall(k)
    k.at(16, 0, 5.45, 0, () => curtain(k, 25.2, 'front'))
    k.at(16, 0, 0, -Math.PI / 2, () => curtain(k, 5.45, 'return'))
    k.at(41.2, 0, 5.45, Math.PI / 2, () => curtain(k, 5.45, 'end'))
    for (const x of [16, 41.2]) k.box(x, 3.66, 0.069, 0.33, 7.34, 0.327, frame)
    k.box(19.01, 3.069, 1.17, 6.06, 0.253, 8.52, '#d9d6cf')
    k.box(34.15, 3.069, 1.17, 14.11, 0.246, 8.52, '#d9d6cf')
    k.box(16, 1.55, -2.24, 0.158, 2.97, 4.46, 'render:#ded2bf')
    k.box(28.58, 9.99, 0.433, 25.17, 0.224, 9.93, roof)
    k.box(26.11, 10.58, -4.06, 9.28, 1.68, 6.17, 'ribbedMetal:#777d81')
    entry(k)
  })
  return true
}

export default {
  id: 'w150899996',
  name: 'Bidwell House',
  aliases: ['Bidwells'],
  view: [-383.64, 3460.77, -367.84, 3461.54, 4.86],
  wall,
  roof,
  eaves: height,
  roofRise: 0,
  mass: headquarters,
} satisfies BuildingDetail
