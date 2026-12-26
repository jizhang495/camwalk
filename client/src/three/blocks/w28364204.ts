import { pantileUV, pitched, type P3 } from '../regional/placeParts'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { chalk, fan, iron, light, pairedDoor, panel } from './physiologyLabs'

// Former Low Temperature Research Station, D021. A steep tiled front,
// dormers on the northern wing and an open parapet on the southern arm.
const wall = 'stock:#b6a298'
const dress = 'portland:#d9ac72'
const pale = 'stone:#decbac'
const oak = '#372a2f'
const eaves = 9.177
const ridge = 12.32
const slate = 'slate:#995f50'
const lead = 'metal:#736b67'

// The shallow brick arch over a sash is filled. The central door
// has a much deeper curved stone band over a dark timber head.
function head(k: Kit, x: number, y: number, w: number, rise: number, trim: string, band: number, z: number) {
  const n = band > 0.2 ? 10 : 4
  function point(i: number, offset: number): P3 {
    const t = (i / n) * 2 - 1
    return [x + t * (w / 2 + offset * 0.58), y + (rise + offset) * (1 - t * t), z]
  }
  for (let i = 0; i < n; i++) {
    const a = point(i, 0),
      b = point(i + 1, 0),
      c = point(i, band),
      d = point(i + 1, band)
    k.tri(a, b, d, trim)
    k.tri(a, d, c, trim)
    k.tri([x, y, z], b, a, band > 0.2 ? oak : '#352e29')
  }
}

function windowBay(k: Kit, x: number, skipGround = false, flat = false) {
  for (const y of [0.838, 3.868, 6.849]) {
    if (y < 1 && skipGround) continue
    const h = y > 6 ? 1.681 : 1.752
    light(k, x, y, 1.082, h, flat ? 3 : 4, flat ? 4 : 5)
    if (y < 2) k.box(x, y - 0.073, 0.077, 1.4, 0.143, 0.195, pale)
    else panel(k, x, y - 0.054, 0.092, 1.33, 0.104, pale)
    if (!flat && y < 6) head(k, x, y + h, 1.122, 0.315, 'stock:#a4866b', 0.158, 0.083)
  }
}

function door(k: Kit, x: number, broad: boolean) {
  if (broad) {
    pairedDoor(k, x, 0.017, 1.513, 2.321, oak, 0.856)
    for (const s of [-1, 1]) {
      panel(k, x + s * 0.379, 1.742, 0.148, 0.039, 0.926, oak)
      panel(k, x + s * 0.379, 1.754, 0.152, 0.601, 0.038, oak)
      panel(k, x + s * 0.379, 0.161, 0.159, 0.704, 0.164, 'metal:#a49a88')
    }
  } else {
    k.box(x, 1.176, 0.05, 1.125, 2.333, 0.117, oak)
    k.at(x, 0, 0.081, 0, () => light(k, 0, 1.477, 0.926, 0.771, 3, 2, { paint: oak }))
    for (const s of [-1, 1]) panel(k, x + s * 0.233, 0.62, 0.124, 0.373, 0.79, '#49363b')
    k.box(x + 0.417, 1.067, 0.16, 0.038, 0.301, 0.052, 'metal:#b1a783')
  }
  const w = broad ? 1.598 : 1.166
  head(k, x, 2.341, w, 0.373, pale, 0.247, 0.149)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 + 0.09), 2.304, 0.103, 0.281, 0.168, 0.268, pale)
    k.box(x + s * (w / 2 + 0.1), 2.141, 0.114, 0.114, 0.213, 0.173, pale)
  }
  k.box(x, 0.064, 0.087, w + 0.419, 0.123, 0.268, pale)
}

function centre(k: Kit) {
  // Stepped masonry backing to the frontispiece. Flanking lights
  // continue the ground-floor window pattern through the stone frame.
  k.box(0, 5.497, 0.023, 5.424, 11.037, 0.11, wall)
  for (const s of [-1, 1]) {
    k.box(s * 2.537, 5.517, 0.061, 0.363, 11.097, 0.159, wall)
    k.box(s * 1.698, 1.464, 0.139, 1.289, 2.929, 0.145, dress)
    k.at(s * 1.645, 0, 0.142, 0, () => light(k, 0, 0.799, 0.573, 1.769, 2, 5, { sill: pale }))
    k.box(s * 1.115, 1.24, 0.135, 0.188, 2.428, 0.158, dress)
    k.box(s * 1.71, 2.983, 0.111, 1.466, 0.123, 0.265, lead)
  }
  k.at(0, 0, 0.057, 0, () => {
    pairedDoor(k, 0, 0.046, 1.691, 2.292, oak, 1.147)
    for (const s of [-1, 1]) {
      panel(k, s * 0.423, 1.611, 0.144, 0.037, 1.201, oak)
      for (const y of [1.366, 1.837]) panel(k, s * 0.423, y, 0.152, 0.742, 0.036, oak)
    }
  })
  head(k, 0, 2.35, 2.057, 0.477, dress, 0.652, 0.213)
  k.ball(0, 2.751, 0.264, 0.069, 0.129, 0.072, '#efe8da')
  // Two triplets around the old shield and scrollwork.
  k.box(0, 6.354, 0.092, 2.241, 5.143, 0.157, dress)
  k.at(0, 0, 0.149, 0, () => {
    for (const x of [-0.692, 0, 0.692]) {
      light(k, x, 3.865, 0.563, 1.726, 2, 5)
      light(k, x, 6.914, 0.563, 1.768, 2, 4)
    }
    for (const y of [3.766, 5.727, 6.785, 8.866]) k.box(0, y, 0.051, 2.503, 0.128, 0.23, pale)
    panel(k, 0, 6.263, 0.057, 2.02, 0.847, '#6b685b')
    for (const s of [-1, 1]) {
      k.cyl(s * 0.655, 6.248, 0.129, 0.244, 0.244, 0.143, pale, 12, Math.PI / 2)
      k.cyl(s * 0.655, 6.248, 0.205, 0.116, 0.116, 0.044, lead, 10, Math.PI / 2)
    }
    k.box(0, 6.376, 0.147, 0.586, 0.463, 0.181, 'stone:#dac28d')
    k.tri([-0.293, 6.154, 0.237], [0, 5.922, 0.237], [0.293, 6.154, 0.237], 'stone:#dac28d')
  })
  k.box(0, 9.19, 0.061, 5.135, 0.148, 0.343, lead)
  k.at(0, 0, 0.091, 0, () => light(k, 0, 9.821, 1.267, 1.017, 2, 1, { sill: pale }))
  k.tri([-2.328, 11.015, 0.097], [2.328, 11.015, 0.097], [0, 13.793, 0.097], wall)
  for (const s of [-1, 1]) k.box(s * 1.169, 12.419, 0.054, 3.698, 0.139, 0.244, lead, 0, 0, -s * 0.876)
  k.box(0, 12.032, 0.1, 0.359, 0.359, 0.052, '#4d3934', 0, 0, Math.PI / 4)
}

function courtRoof(k: Kit, w: number) {
  // Individual raised pantile rolls along the steep west pitch.
  const count = Math.round(w / 0.29)
  const tile = 'pantile:#a58d83',
    depth = 3.45
  const slope = Math.hypot(depth, ridge - eaves)
  const edge = (u: number, lift: number, top: boolean): P3 => [
    (u / count - 0.5) * w,
    (top ? ridge : eaves) + lift,
    top ? -depth : 0.052,
  ]
  for (let i = 0; i < count * 2; i++) {
    const a = i / 2,
      b = (i + 1) / 2,
      dy = i % 2 ? 0.041 : 0
    const l = edge(a, dy, false),
      r = edge(b, 0.041 - dy, false)
    const L = edge(a, dy, true),
      R = edge(b, 0.041 - dy, true)
    const u = pantileUV(a, 0),
      v = pantileUV(b, 0),
      U = pantileUV(a, slope),
      V = pantileUV(b, slope)
    k.tri(l, r, R, tile, [u, v, V])
    k.tri(l, R, L, tile, [u, V, U])
  }
  k.box(0, (eaves + ridge) / 2, -7.728, w, ridge - eaves, 8.556, slate)
  k.box(0, (eaves + ridge) / 2, -13.697, w, 0.173, 4.646, slate, -0.741)
  for (const s of [-1, 1]) {
    k.at((s * w) / 2, 0, -depth, (s * Math.PI) / 2, () => {
      k.tri([Math.min(0, -s * depth), eaves, 0], [Math.max(0, -s * depth), eaves, 0], [0, ridge, 0], wall)
    })
    k.rod((s * w) / 2, eaves, 0.18, (s * w) / 2, ridge + 0.092, -depth, 0.106, pale, 6)
  }
}

function rainwater(k: Kit, x: number) {
  k.box(x, eaves / 2, 0.112, 0.085, eaves, 0.096, iron)
  k.box(x, eaves - 0.294, 0.123, 0.364, 0.224, 0.178, iron)
}

function northArm(k: Kit) {
  // The steep lower pitch tucks up behind the green dormer cheeks.
  k.box(0.477, 10.688, -0.918, 16.339, 0.159, 3.638, slate, 1.012)
  k.box(0.477, 11.098, -3.614, 16.339, 2.296, 3.487, slate)
  for (let i = 0; i < 6; i++) {
    const x = -5.706 + i * 2.561
    windowBay(k, x, i === 0)
    // Dormers with green metal cheeks rise straight out of the parapet.
    k.box(x, 10.21, -2.625, 1.556, 2.151, 4.594, 'metal:#638677')
    k.box(x, 11.275, -1.791, 1.643, 0.089, 3.167, lead)
    k.at(x, 0, -0.301, 0, () => light(k, 0, 9.334, 1.198, 1.837, 4, 5))
  }
  door(k, -5.703, true)
  for (const x of [-4.479, 3.277]) rainwater(k, x)
  k.at(7.675, 0, -6.728, 0, () =>
    pitched(k, {
      w: 16.464,
      d: 6.765,
      eaves,
      ridge,
      finish: slate,
      wall,
      trim: lead,
      hips: [0, 3.562],
      over: 0.116,
    })
  )
}

function southArm(k: Kit, w: number) {
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * 2.764
    windowBay(k, x)
    for (let j = 0; j < 5; j++) panel(k, x + 0.304 * (j - 2), 9.533, 0.023, 0.139, 0.464, '#412e28')
  }
  k.box(0, 9.515, -0.086, w, 0.667, 0.196, wall)
  k.box(0, 9.873, -0.041, w + 0.086, 0.128, 0.252, lead)
  rainwater(k, 8.104)
}

const model: BuildingDetail = {
  id: 'w28364204',
  name: 'Sir William Hardy courtyard',
  view: [372.753, 266.291, 388.11, 259.38, 5.935],
  wall,
  eaves,
  roofRise: 0,
  roof: 'slate:#75685d',
  facade(k, { x, z, w }) {
    if (z > 257 && z < 265 && x < 390) {
      centre(k)
      courtRoof(k, w)
      for (const s of [-1, 1]) {
        for (const u of [4.738, 7.504]) windowBay(k, s * u)
        rainwater(k, s * 6.255)
      }
    } else if (x > 374 && x < 380 && z < 260) northArm(k)
    else if (z > 270 && z < 275 && x < 385) southArm(k, w)
    else if (x < 370) {
      for (const u of [-4.821, -1.376, 1.931, 4.767]) windowBay(k, u, u === -1.376)
      door(k, -1.376, false)
      k.at(0, 0, 0.166, 0, () => fan(k, 0, 10.076, 1.597, 0.694, pale, 5, chalk))
    } else if (z > 279 && x < 380) {
      for (const u of [-5.303, -2.598, 0.061, 2.719, 5.336]) windowBay(k, u, u === -2.598 || u === 2.719)
      door(k, -2.598, false)
      door(k, 2.719, true)
      rainwater(k, 3.991)
      k.at(0, 0, -3.68, 0, () =>
        pitched(k, {
          w: 7.043,
          d: 3.62,
          eaves,
          ridge: 11.242,
          wall,
          finish: slate,
          trim: lead,
          hips: [2.11, 2.11],
        })
      )
    } else {
      const count = Math.max(1, Math.round((w - 0.491) / 3.034))
      for (let i = 0; i < count; i++) windowBay(k, w * ((i + 0.5) / count - 0.5), false, x > 399 && w > 20)
      if (w > 15) rainwater(k, w / 2 - 0.48)
    }
    k.box(0, eaves - 0.178, 0.041, w + 0.133, 0.201, 0.222, 'brick:#735346')
    k.box(0, eaves - 0.034, 0.092, w + 0.127, 0.104, 0.166, lead)
    k.box(0, 0.173, 0.021, w, 0.361, 0.102, pale)
    return true
  },
}
export default model
