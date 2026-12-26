import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { wallIvy } from '../regional/wallIvy'
import type { BuildingDetail } from './types'
import {
  ashlar,
  battlement,
  coping,
  dormer,
  drain,
  gault,
  hood,
  lancet,
  lead,
  lights,
  plinth,
  portal,
  stack,
  weathered,
} from './corpusCourts'

// New Court, looking north. The dais window breaks the wall line into
// five faces, four below facade()'s width cutoff. The solid ends turn
// back to the stair ranges. See P9062400 in the Cambridge 2000 archive.
const bay: Vec2[] = [
  [39.41, 96.21],
  [39.81, 97.7],
  [41.08, 98.52],
  [43.1, 98.14],
  [43.71, 97.02],
  [43.48, 95.49],
]
const leadRoof = 'slate:#89888a'
const rear = 'stock:#a69d90'
function hallLight(k: Kit, x: number, w: number, brick = false) {
  lancet(k, x, 4.148, w, 6.741, 2, lead, brick ? weathered : ashlar)
  k.box(x, 3.982, 0.091, w + 0.412, 0.198, 0.264, weathered, -0.285)
}

function pier(k: Kit, x: number, brick = false) {
  const material = brick ? weathered : ashlar
  k.box(x, 0.434, 0.081, 0.629, 0.907, 0.284, material)
  k.box(x, 2.203, 0.073, 0.481, 2.876, 0.271, material)
  k.box(x, 3.668, 0.072, 0.518, 0.372, 0.22, weathered, -0.435)
  k.box(x, 5.944, 0.062, 0.396, 4.559, 0.203, material)
  k.box(x, 8.228, 0.094, 0.452, 0.325, 0.219, weathered, -0.457)
  k.box(x, 9.514, 0.061, 0.32, 2.303, 0.184, material)
  k.box(x, 10.777, 0.074, 0.38, 0.323, 0.209, weathered, -0.386)
  if (brick) for (let i = 0; i < 4; i++) k.box(x, 4.513 + i * 1.619, 0.167, 0.162, 0.452, 0.024, rear)
}

function oriel(k: Kit) {
  for (let i = 1; i < bay.length; i++) {
    const [x, z] = bay[i - 1],
      [u, v] = bay[i]
    const w = Math.hypot(x - u, z - v)
    k.at((x + u) / 2, 0, (z + v) / 2, Math.atan2(z - v, u - x), () => {
      plinth(k, w)
      k.box(0, 3.804, 0.067, w, 0.159, 0.238, weathered)
      battlement(k, 0, 12.5, w, ashlar, 1)
      if (i === 1 || i === 5) return
      hallLight(k, 0, w - 0.351)
      lights(k, 0, 0.979, 0.663, 1.803, 1, weathered)
      hood(k, 0, 2.934, 0.663)
    })
    if (i < 5) {
      k.cyl(u, 5.719, v, 0.115, 0.151, 11.447, ashlar, 8)
      for (const y of [3.867, 8.19, 11.316]) k.cyl(u, y, v, 0.129, 0.181, 0.247, weathered, 8)
    }
  }
}

// Towards Old Court the buttresses and turret alternate stone and brick,
// with individual flues above the cornice.
function oldCourt(k: Kit, w: number) {
  k.box(0, 6.23, 0.008, w, 12.54, 0.06, rear)
  battlement(k, 0, 12.5, w, rear, 22)
  k.box(-9.752, 3.8, 0.082, 11.551, 0.105, 0.178, weathered)
  for (const x of [-14.659, -12.027, -9.383, -6.744, -4.11])
    k.box(x, 8.207, 0.071, 1.016, 0.118, 0.192, weathered)
  for (const [i, x] of [-13.34, -10.706, -8.061, -5.427].entries()) {
    hallLight(k, x, 1.498, true)
    if (i === 2) portal(k, x, 1.236, 2.709, 'gate', weathered)
    else {
      lights(k, x, 0.897, 1.138, 1.569, 2, weathered, 'glass:#68605c')
      hood(k, x, 2.594, 1.138)
    }
    if (i < 3) pier(k, x + 1.313, true)
    k.cyl(x, 13.08, 0.029, 0.17, 0.229, 2.539, coping, 8)
    k.cyl(x, 14.362, 0.029, 0.229, 0.222, 0.136, weathered, 8)
  }
  drain(k, -14.525, 12.113)
  if (k.scope === 'district')
    wallIvy(
      k,
      390,
      [
        [-10.167, 0.36],
        [-9.587, 0.235],
        [-9.183, 2.049],
        [-8.881, 2.767],
        [-8.119, 3.131],
        [-7.428, 2.719],
        [-6.933, 0.977],
        [-6.496, 0.106],
        [-6.338, 3.812],
        [-8.334, 3.446],
        [-11.112, 3.817],
        [-11.59, 2.842],
        [-10.357, 2.649],
      ],
      '#506335',
      { size: 0.496, each: 1, out: () => 0.07 }
    )
  for (const x of [2.82, 6.776, 10.69, 14.013]) {
    lancet(k, x, 9.606, 1.363, 1.984, 2, lead, weathered)
    dormer(k, x, 13.114, -0.482)
  }
}

function stairRange(k: Kit, w: number) {
  // D stair is the last opening before the oriel.
  const door = 5.153
  plinth(k, w, door)
  for (const y of [3.802, 8.173]) k.box(0, y, 0.084, w, 0.126, 0.213, weathered)
  battlement(k, 0, 12.5, w)
  for (const x of [-5.137, -1.727, 1.768, door]) {
    if (x === door) portal(k, x, 1.669, 2.994, 'board')
    else {
      lights(k, x, 1.02, 1.287, 1.797, 2, ashlar, 'glass:#4a4c54')
      hood(k, x, 2.934, 1.287)
    }
    lancet(k, x, 4.279, 1.434, 2.964, 2, lead)
    lancet(k, x, 8.678, 1.357, 2.313, 2, 'glass:#56525b')
    dormer(k, x, 13.11, -0.509)
  }
  for (const x of [-3.571, 3.527]) stack(k, x, -4.602, 14.12, 17.105, 1.119, ashlar)
  drain(k, 6.817, 12.092)
}

export default {
  id: 'w148880390',
  name: 'Corpus Christi dining hall from New Court',
  view: [38, 119, 41.8, 97, 7.2],
  wall: ashlar,
  roof: leadRoof,
  facade(k, { w, x, z }) {
    if (z > 96 && x < 39) stairRange(k, w)
    else if (z > 93 && x > 44) {
      plinth(k, w)
      battlement(k, 0, 12.5, w)
      k.box(0, 3.809, 0.067, w, 0.15, 0.231, weathered)
      for (const x of [-5.189, -2.712, 0, 2.712, 5.189])
        k.box(x, 8.148, 0.044, Math.abs(x) > 4 ? 0.553 : 1.036, 0.092, 0.152, weathered)
      for (const u of [-4.068, -1.356, 1.356, 4.068]) {
        hallLight(k, u, 1.486)
        lights(k, u, 0.974, 0.659, 1.815, 1, weathered)
        hood(k, u, 2.943, 0.659)
      }
      for (const u of [-2.712, 0, 2.712]) pier(k, u)
    } else if (z < 86 && w > 30) oldCourt(k, w)
    return true
  },
  extra(k) {
    oriel(k)
    // Keep the street-side octagon of w148880379 separate. At this end
    // the stairhall in w148880387 tucks against these two shafts.
    for (const [x, z, r] of [
      [55.291, 93.351, 0.895],
      [53.382, 83.327, 0.694],
    ]) {
      const old = z < 90
      k.cyl(x, 7.156, z, r, r, 14.344, old ? weathered : ashlar, 8, 0, Math.PI / 8 + 0.187)
      for (const y of [0.543, 3.863, 8.241, 11.99, 13.957, 14.373])
        k.cyl(x, y, z, r + 0.073, r + 0.077, 0.135, weathered, 8, 0, Math.PI / 8 + 0.187)
      if (old)
        for (const a of [Math.PI, Math.PI * 0.75, Math.PI * 1.25]) {
          k.at(x, 0, z, a + 0.187, () => {
            for (let i = 0; i < 7; i++) k.box(0, 8.753 + i * 0.787, r * 0.922, 0.241, 0.283, 0.023, gault)
          })
        }
    }
  },
} satisfies BuildingDetail
