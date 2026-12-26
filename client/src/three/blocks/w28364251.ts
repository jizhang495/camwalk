import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { iron, lights, panel, pipe, quoin } from './pathologyCourt'

const brick = 'brick:#afb8c7'
const coping = 'stone:#8d806d'
const ashlar = 'portland:#d8bd8c'
const wood = '#6c4432'
const ivory = '#e4e4db'

function casements(k: Kit, x: number, y: number, w: number, h: number, n: number, z = 0) {
  // The metal lights have white edges inside much darker outer frames.
  const tall = h > 1.46
  lights(k, x, y, z, w, h, n, tall ? 2 : 1, ivory, y > 7 ? 'glass:#606f7d' : 'glass:#39434b')
  for (let i = 1; i < n; i++) {
    const p = x + (i / n - 0.5) * w
    if (n === 3) panel(k, p, y, z + 0.105, 0.111, h, ivory)
    panel(k, p, y, z + 0.118, 0.043, h, '#423c37')
  }
  if (tall) panel(k, x, y, z + 0.127, w, 0.039, '#423c37')
  k.box(x, y + h / 2 + 0.086, z + 0.071, w + 0.196, 0.092, 0.16, coping)
  k.box(x, y - h / 2 - 0.062, z + 0.065, w + 0.139, 0.077, 0.148, coping)
}

function pavilion(k: Kit, w: number, sideDoor = false) {
  k.box(0, 5.154, 0.029, w, 10.309, 0.089, brick)
  k.box(0, 10.349, -0.054, w + 0.066, 0.094, 0.384, coping)
  k.box(0, 9.261, 0.099, w + 0.138, 0.206, 0.365, coping)
  k.box(0, 9.157, 0.128, w + 0.117, 0.072, 0.341, iron)
  for (const s of [-1, 1]) quoin(k, s * (w / 2 - 0.255), 9.074, 0.072, brick)
  casements(k, 0, 8.263, 1.363, 1.217, 2, 0.078)
  casements(k, 0, 5.343, 1.364, 1.792, 2, 0.078)
  casements(k, 0, 2.765, 1.363, 0.938, 2, 0.078)
  if (sideDoor) {
    k.box(0.15, 1.012, 0.13, 1.577, 2.087, 0.149, '#382e29')
    for (const s of [-1, 1]) panel(k, 0.15 + s * 0.353, 1.037, 0.217, 0.668, 1.873, '#504039')
    k.box(0.122, 2.163, 0.249, 3.716, 0.062, 0.662, 'metal:#6b675f')
  }
}

function endDoor(k: Kit, main: boolean) {
  const timber = main ? wood : '#49352c'
  const w = main ? 1.529 : 1.93
  k.box(0, 1.67, 0.054, w, 3.243, 0.089, '#2d241e')
  for (const s of [-1, 1]) {
    const x = s * w * 0.226
    panel(k, x, 1.444, 0.113, w * 0.424, 2.511, timber)
    panel(k, x, 0.849, 0.126, w * 0.344, 1.014, '#39271f')
    panel(k, x, 0.849, 0.137, w * 0.3, 0.94, timber)
    lights(k, x, 2.082, 0.124, w * 0.353, 0.937, 2, main ? 3 : 2, main ? '#d4cfb5' : timber, 'glass:#293238')
    k.box(x, 1.423, 0.155, w * 0.372, 0.11, 0.077, timber)
  }
  k.box(0.057, 1.393, 0.182, 0.134, 0.051, 0.06, 'metal:#cbb88e')
  lights(k, 0, 3.004, 0.106, w - 0.205, 0.464, 3, 1, main ? '#c5c2b4' : timber, 'glass:#3f4a4e')
  k.box(0, -0.017, 0.079, w + 0.47, 0.47, 0.282, coping)
  if (main) {
    k.box(0, 3.94, 0.044, 5.167, 0.977, 0.121, ashlar)
    k.box(0, 3.963, 0.142, 4.472, 0.466, 0.092, 'portland:#ebd6b3')
    k.sign(0, 3.964, 0.201, 4.291, 0.425, 'PARASITOLOGY', 'transparent', '#796850', 0, {
      border: false,
      weight: 400,
      tracking: 0.276,
      font: 'Arial,sans-serif',
    })
    k.box(0, 3.475, 0.119, 5.18, 0.129, 0.195, coping)
    for (const s of [-1, 1]) {
      k.box(s * 0.964, 1.768, 0.102, 0.279, 3.394, 0.174, ashlar)
      k.box(s * 0.964, 3.035, 0.175, 0.141, 0.311, 0.109, '#e6e5df')
      lights(k, s * 1.784, 2.426, 0.062, 1.132, 1.674, 3, 4, '#3e332e', 'glass:#293236')
      k.box(s * 1.772, 1.514, 0.109, 1.639, 0.099, 0.2, ashlar)
      k.box(s * 2.45, 2.477, 0.087, 0.227, 1.848, 0.18, ashlar)
    }
  } else {
    k.box(0, 3.451, 0.089, 5.152, 0.128, 0.19, coping)
    for (const s of [-1, 1]) lights(k, s * 1.827, 2.805, 0.067, 0.668, 0.995, 1, 1, ivory)
  }
  casements(k, 0, 5.446, main ? 1.42 : 1.992, 1.754, main ? 2 : 3)
  casements(k, 0, 8.069, 2.081, 1.203, 3)
  for (const s of [-1, 1]) {
    casements(k, s * 1.857, 5.446, 0.667, 1.754, 1)
    if (!main) casements(k, s * 1.862, 8.069, 0.653, 1.203, 1)
  }
}

function south(k: Kit, w: number) {
  k.box(0, 6.529, 0.084, w, 0.207, 0.231, coping)
  k.box(0, 7.369, 0.048, w, 0.092, 0.145, coping)
  for (const s of [-1, 1]) {
    for (const y of [2.53, 5.423]) casements(k, s * 8.391, y, 0.708, 1.688, 1)
    for (const x of [1.27, 3.736, 6.378]) {
      casements(k, s * x, 5.423, 1.39, 1.688, 2)
      casements(k, s * x, 2.49, 1.39, 1.566, 2)
    }
    for (const x of [2.28, 6.913]) casements(k, s * x, 8.045, 1.932, 1.124, 3)
  }
  for (const x of [-4.89, 0, 4.89]) pipe(k, x, 8.914, 0.168)
}

function north(k: Kit) {
  // Boxed-out laboratory windows and flue runs opposite Anatomy.
  for (const x of [-6.241, 0, 6.241]) {
    k.box(x, 6.506, 0.196, 5.989, 4.522, 0.456, '#4c4944')
    casements(k, x, 5.34, 4.981, 1.682, 6, 0.427)
    casements(k, x, 7.874, 5.863, 1.38, 6, 0.427)
    casements(k, x, 2.212, 3.86, 1.761, 4)
    k.box(x, 6.427, 0.307, 6.164, 0.15, 0.59, iron)
    k.cyl(x - 3.133, 6.588, 0.326, 0.16, 0.16, 8.478, 'metal:#b7b9b6', 8)
    k.rod(x - 3.133, 10.741, 0.326, x - 3.133, 10.741, -0.869, 0.16, 'metal:#b7b9b6')
  }
}

export default {
  id: 'w28364251',
  name: 'Molteno Institute south elevation',
  view: [373.173, 318.948, 364.952, 299.125, 4.5],
  eaves: 10,
  roofRise: 0,
  roof: 'metal:#787776',
  wall: brick,
  facade(k, { x, z, w }) {
    k.box(0, 9.993, 0.019, w + 0.029, 0.119, 0.218, coping)
    k.box(0, 8.928, 0.04, w, 0.176, 0.157, coping)
    if (w > 25) {
      for (const s of [-1, 1]) k.at((s * (w - 3.645)) / 2, 0, 0, 0, () => pavilion(k, 3.645, z > 295 && s < 0))
      if (z > 295) south(k, w - 7.29)
      else north(k)
    } else if (x > 370) {
      const door = 0.836
      for (const s of [-1, 1]) {
        const wing = w / 2 - 2.578 - s * door
        k.at((s * (w - wing)) / 2, 0, 0, 0, () => pavilion(k, wing))
      }
      k.at(door, 0, 0, 0, () => endDoor(k, true))
    } else {
      // The west elevation is split at the door node by a slight bend.
      const side = x < 350 ? -1 : 1
      k.at(side * 1.287, 0, 0, 0, () => pavilion(k, w - 2.574))
      if (side < 0) k.at(w / 2, 0, 0.028, -0.024, () => endDoor(k, false))
      else pipe(k, -w / 2 + 2.64, 8.941, 0.163)
    }
    return true
  },
  extra(k) {
    k.at(361.59, 10, 293.15, 0.4, () => {
      k.box(0, 0.31, 0, 17.238, 0.651, 6.122, 'metal:#8c8e8e')
      k.box(-9.157, 0.467, -3.594, 1.772, 0.977, 1.827, 'metal:#7c8283')
    })
  },
} satisfies BuildingDetail
