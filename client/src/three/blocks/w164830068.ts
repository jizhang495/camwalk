import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { panel, stroke } from './botolphMasonry'
import { arch, gable, glazing, ketton, lamp, lead, oak, pale, weathered } from './kingsSouth'
import type { BuildingDetail } from './types'

// Wilkins' west end, including the library. The hall to the east has its
// own turrets and lanterns in w164708968. Use the same Ketton stone.
// https://historicengland.org.uk/listing/the-list/list-entry/1139452
// https://www.cambridge2000.com/cambridge2000/html/0007/P7071615.html
// https://www.cambridge2000.com/cambridge2000/html/0009/P9112484.html
const id = 'w164830068'
const eaves = 10.4
const slate = 'slate:#a4a0a1'
const foot = (k: Kit, x: number) => (k.scope === 'district' ? k.ground(x, 0.18) - buildingLevel(id) : 0)

function tracery(k: Kit, x: number, sill: number, head: number, w: number, n: number, pointed = false) {
  const h = head - sill,
    y = (head + sill) / 2,
    light = w / n
  const rise = pointed ? w * 0.327 : 0
  k.box(x, y, 0.023, w + 0.23, h + 0.168, 0.101, '#67594e')
  panel(k, x, y, 0.098, w, h, glazing, 0.96, 0.69)
  if (pointed) arch(k, x, head, 0.099, w, rise, glazing, ketton, 0.158)
  else k.box(x, head + 0.104, 0.101, w + 0.49, 0.139, 0.263, pale)
  for (let i = 0; i <= n; i++) {
    const u = x + (i / n - 0.5) * w
    const height = rise * Math.sqrt(1 - Math.abs((i * 2) / n - 1))
    const jamb = i === 0 || i === n
    k.box(u, y + height / 2, 0.126, jamb ? 0.125 : 0.091, h + height + 0.025, 0.147, jamb ? ketton : pale)
    if (i === n || !pointed) continue
    const mid = u + light / 2
    for (const s of [-1, 1]) {
      stroke(k, mid + s * light * 0.5, head - 0.184, mid + s * light * 0.34, head + 0.091, 0.202, 0.071, pale)
      stroke(k, mid + s * light * 0.34, head + 0.091, mid, head + light * 0.44, 0.202, 0.071, pale)
    }
  }
  if (!pointed) k.box(x, y + 0.32, 0.139, w, 0.107, 0.13, pale)
  k.box(x, sill - 0.075, 0.089, w + 0.317, 0.137, 0.267, ketton)
}

// The four broad octagons are solid below the band. The ribbed upper
// drums project further than the lower wall and rise above the oriels.
function turret(k: Kit, x: number) {
  const low = Math.min(0, foot(k, x) - 0.097)
  k.at(x, 0, -0.555, 0, () => {
    k.cyl(0, (4.52 + low) / 2, 0, 0.81, 0.81, 4.52 - low, ketton, 8, 0, Math.PI / 8)
    k.cyl(0, 8.139, 0, 0.988, 0.988, 7.375, ketton, 8, 0, Math.PI / 8)
    for (const h of [0.456, 4.06, 4.743, 9.761, 11.817, 12.014]) {
      const r = h < 4.3 ? 0.858 : 1.114
      k.cyl(0, h, 0, r, r, 0.147, weathered, 8, 0, Math.PI / 8)
    }
    for (let i = 0; i < 8; i++) {
      k.at(0, 0, 0, (i * Math.PI) / 4, () => {
        k.box(0, 12.23, 0.905, 0.524, 0.345, 0.328, ketton)
        if (i > 1 && i < 7) return
        panel(k, 0, 7.107, 0.927, 0.467, 4.215, '#928570', 0.61, 0.96)
        for (const s of [-1, 1]) {
          k.box(s * 0.301, 8.151, 0.932, 0.125, 6.714, 0.149, pale)
          stroke(k, 0, 9.336, s * 0.254, 8.934, 0.962, 0.116, pale)
        }
        panel(k, 0, 7.063, 0.947, 0.318, 3.912, ketton)
      })
    }
  })
}

function lattice(k: Kit, x: number, y: number, w: number, z: number) {
  panel(k, x, y, z, w, 0.492, '#5b5046')
  const n = Math.round(w / 0.754)
  for (let j = 0; j < n; j++) {
    const u = x + w * (j / n - 0.5)
    for (const s of [-1, 1]) stroke(k, u, y + s * 0.236, u + w / n, y - s * 0.236, z + 0.019, 0.09, pale)
  }
}

function oriel(k: Kit, x: number) {
  k.at(x, 0, 0, 0, () => {
    k.box(0, 2.042, -0.06, 4.731, 4.131, 0.191, ketton)
    k.at(0, 0, 0.001, 0, () => tracery(k, 0, 0.87, 3.611, 3.009, 3))
    k.box(0, 7.179, 0.293, 4.309, 6.262, 0.726, ketton)
    k.at(0, 0, 0.644, 0, () => tracery(k, 0, 5.189, 9.072, 2.896, 3))
    for (const s of [-1, 1]) {
      k.at(s * 2.409, 0, 0.346, s * 0.88, () => {
        k.box(0, 7.117, -0.047, 0.944, 5.978, 0.133, ketton)
        tracery(k, 0, 5.187, 9.068, 0.626, 1)
      })
    }
    for (const y of [4.062, 4.804, 9.832, 10.197]) k.box(0, y, 0.339, 4.619, 0.146, 0.855, weathered)
    lattice(k, 0, 4.436, 4.213, 0.687)
    for (const i of [-2, -1, 0, 1, 2]) k.box(i * 0.914, 10.475, 0.338, 0.511, 0.551, 0.739, ketton)
    k.at(0, 10.391, -0.593, 0, () => {
      gable(k, 0, 0, 4.288, 1.967, ketton)
      for (const s of [-1, 1]) {
        const a: [number, number, number] = [s * 2.144, 0, 0]
        const b: [number, number, number] = [0, 1.967, 0],
          c: [number, number, number] = [0, 1.367, -3.824]
        if (s > 0) k.tri(a, c, b, slate)
        else k.tri(a, b, c, slate)
      }
    })
  })
}

function lodge(k: Kit, w: number) {
  for (const y of [4.042, 4.813, 9.795, 10.173]) k.box(0, y, 0.068, w, 0.158, 0.243, y < 5 ? weathered : pale)
  for (const s of [-1, 1]) {
    for (const x of [7.324, 14.167]) turret(k, s * x)
    oriel(k, s * 10.789)
    tracery(k, s * 4.401, 0.982, 3.406, 1.928, 2)
    tracery(k, s * 4.401, 5.327, 8.571, 1.966, 2)
    k.box(s * 8.233, 0.473, 0.064, 13.423, 0.141, 0.207, weathered)
    k.box(s * 4.436, 10.627, 0.021, 4.568, 0.697, 0.299, ketton)
    for (let j = 0; j < 5; j++) panel(k, s * 4.436 + (j - 2) * 0.838, 10.632, 0.184, 0.419, 0.537, '#696255')
    k.box(s * 4.436, 11.029, 0.027, 4.51, 0.139, 0.378, pale)
    // The slender turrets either side of the central entrance.
    const x = 1.943 * s
    k.cyl(x, 6.412, -0.231, 0.47, 0.47, 12.962, ketton, 8, 0, Math.PI / 8)
    k.cyl(x, 0.473, -0.235, 0.509, 0.509, 0.141, weathered, 8, 0, Math.PI / 8)
    for (const y of [4.087, 4.807, 9.753, 12.466]) k.cyl(x, y, -0.223, 0.535, 0.535, 0.144, weathered, 8)
    for (const u of [-0.288, 0, 0.288]) k.box(x + u, 13.043, -0.22, 0.176, 0.438, 0.823, ketton)
    for (const offset of [3.9, 12.21]) {
      k.box(offset * s, 11.634, -5.631, 1.011, 2.887, 0.849, ketton)
      k.box(offset * s, 13.046, -5.631, 1.166, 0.219, 1.003, weathered)
      for (const u of [-0.251, 0.251]) k.cyl(offset * s + u, 13.451, -5.631, 0.143, 0.143, 0.677, '#aa7960', 8)
    }
  }
  oak(k, 0.151, foot(k, 0.151), 1.841, 3.372)
  lamp(k, -1.228, 3.518)
  k.box(0.151, 3.728, 0.118, 2.893, 0.174, 0.305, pale)
  k.box(0.151, 3.567, 0.123, 2.694, 0.127, 0.282, weathered)
  tracery(k, 0, 5.146, 8.228, 2.419, 3, true)
  k.box(0, 10.769, -0.046, 3.85, 0.919, 0.342, ketton)
  lattice(k, 0, 10.705, 3.202, 0.15)
  k.box(0, 11.194, 0.058, 3.712, 0.147, 0.427, pale)
  for (const i of [-1, 0, 1]) k.box(i * 1.031, 11.418, 0.061, 0.627, 0.356, 0.327, ketton)
}

// The paved w164848715 passes beneath the middle three arches. The
// footprint remains closed, so the approach stops at a dark iron grille.
function gate(k: Kit, x: number, w: number) {
  const base = foot(k, x) - 0.158
  panel(k, x, (2.169 + base) / 2, 0.051, w, 2.169 - base, '#231f1c')
  arch(k, x, 2.169, 0.055, w, 1.266, '#272522', weathered, 0.211)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.078, (base + 3.32) / 2, 0.093, 0.062, 3.32 - base, 0.087, lead)
    k.box(x + s * (w / 2 + 0.079), (2.229 + base) / 2, 0.046, 0.158, 2.229 - base, 0.229, weathered)
    for (let j = 1; j < 10; j++) {
      const u = j / 10,
        h = 2.174 + 1.218 * Math.sqrt(1 - u * u) * (1 - u * 0.23)
      panel(k, x + (s * w * u) / 2, (base + h) / 2, 0.074, 0.028, h - base, '#625b50')
    }
  }
  for (const y of [0.34, 1.342, 2.117]) k.box(x, y, 0.086, w, 0.057, 0.048, lead)
}

function library(k: Kit, w: number, front: boolean) {
  const n = front ? 7 : 6,
    step = w / n
  k.box(0, 4.184, 0.078, w, 0.194, 0.235, weathered)
  k.box(0, 4.348, 0.137, w + 0.027, 0.126, 0.305, pale)
  k.box(0, eaves - 0.524, 0.079, w + 0.023, 0.188, 0.324, weathered)
  k.box(0, eaves + 0.068, -0.094, w, 0.721, 0.389, ketton)
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5 - n / 2) * step
    tracery(k, u, 4.907, 8.149, 2.284, 3, true)
    for (const dx of [-1, 0, 1]) {
      const x = u + (dx * step) / 3
      if (front) panel(k, x, eaves + 0.069, 0.119, 0.328, 0.553, '#655f55')
      else k.box(x, eaves + 0.668, -0.037, step * 0.18, 0.527, 0.357, ketton)
    }
    if (front) {
      if (i >= 1 && i <= 3) gate(k, u, 3.421)
      else if (i === 4 || i === 6) {
        const x = i === 4 ? 5.453 : 12.277
        oak(k, x, foot(k, x), 1.362, 3.121)
      } else tracery(k, u, 0.931, 3.166, 2.158, 3)
    }
  }
  for (let i = 0; i <= n; i++) {
    const x = (i - n / 2) * step
    if (front) {
      k.box(x, 4.729, 0.048, 0.617, 9.683, 0.299, ketton)
      for (const h of [0.427, 3.81, 4.154, 8.469]) k.box(x, h, 0.07, 0.817, 0.141, 0.342, weathered)
    }
    k.cyl(x, front ? 10.738 : 10.093, 0.139, 0.173, 0.173, front ? 3.653 : 3.308, ketton, 8)
    k.cyl(x, front ? 12.366 : 11.544, 0.139, 0.247, 0.247, 0.146, weathered, 8)
    k.cyl(x, front ? 12.767 : 11.922, 0.139, 0.027, 0.213, 0.67, pale, 8)
  }
  if (front) k.box(0, eaves + 0.497, 0, w, 0.153, 0.493, pale)
  else {
    // The western return steps back from the smoothed face by 9 cm.
    k.at(-9.683, 0, -0.09, 0, () => tracery(k, 0, 0.891, 3.312, 1.937, 2))
    tracery(k, 10.378, 0.891, 3.312, 1.937, 2)
    // Follow the actual line of the passage from (-119.45,33.76) to
    // (-105.75,32.28), including the recess at its west pier.
    k.at(0.677, 0, -0.066, -0.006835, () => {
      k.box(0, 3.623, 0.146, 14.178, 0.539, 0.431, weathered)
      k.box(0, 3.931, 0.155, 14.361, 0.183, 0.554, pale)
      panel(k, 0, 1.584, 0.044, 13.819, 3.578, '#2f2b26')
      for (const y of [0.37, 1.343, 2.125]) k.box(0, y, 0.075, 13.818, 0.068, 0.048, lead)
      for (let i = -29; i <= 29; i++) panel(k, i * 0.23, 1.584, 0.071, 0.032, 3.578, '#625b50')
      for (const x of [-6.89, -2.297, 2.297, 6.89]) {
        k.cyl(x, 1.609, 0.029, 0.154, 0.209, 3.549, weathered, 10)
        k.box(x, 3.241, 0.062, 0.477, 0.207, 0.447, ketton)
      }
    })
  }
}

export default {
  id,
  name: 'Wilkins Library and Old Lodge, King’s College',
  view: [-152.447, -3.286, -149.523, 22.63, 5.316],
  wall: ketton,
  roof: slate,
  facade(k, { w, x, z, yaw }) {
    if (Math.cos(yaw) < -0.96 && w > 29) {
      if (x < -135) lodge(k, w)
      else library(k, w, true)
    } else if (Math.cos(yaw) > 0.96 && w > 30) {
      // The first ten metres of this wall meet the newer lodge.
      k.at(5.053, 0, 0, 0, () => library(k, w - 10.106, false))
    } else if (z > 36 && w > 26) {
      for (const u of [-11.351, -7.601, -3.907, 4.042, 7.711, 11.401]) {
        tracery(k, u, 1.137, 3.694, 1.919, 2)
        tracery(k, u, 5.94, 8.887, 1.978, 2)
      }
      oriel(k, 0)
      for (const y of [4.619, 9.848]) k.box(0, y, 0.032, w, 0.169, 0.249, pale)
      for (let i = -8; i <= 8; i++) k.box(i * 1.537, 10.728, 0, 0.867, 0.747, 0.472, ketton)
    } else if (x < -133 && x > -135 && z < 25) {
      for (const y of [0.781, 5.157]) tracery(k, 0, y, y + 2.71, 1.98, 2)
    } else if (x > -100 && z > 28.5) {
      oak(k, 0, foot(k, 0), 1.371, 2.971)
    }
    return true
  },
} satisfies BuildingDetail
