import type { Kit } from '../kit'
import { counter, shelves } from './displayJoinery'
import { paradeRoom, plate } from './paradeDisplays'
import type { BuildingDetail } from './types'

// 13 King's Parade. The ticket office and shop share a single stepped entrance.
// https://www.kings.cam.ac.uk/accessibility-guide
// https://www.alumni.cam.ac.uk/benefits/camcard/kings-college-shop
// https://historicengland.org.uk/listing/the-list/list-entry/1099908
const red = 'brick:#cc8664'
const pale = '#e1cdb2'
const ivory = '#fff6df'
const oak = '#70422d'
const dark = '#382720'
const ink = '#222f40'
const gilt = '#f3d493'
const sides = [-1, 1]

function upper(k: Kit, w: number, h: number) {
  for (const s of sides) {
    for (let i = 0; i < 26; i++) {
      const width = i % 2 ? 0.208 : 0.337
      k.box((s * (w - width)) / 2, h - (i + 0.5) * 0.326, 0.041, width, 0.308, 0.115, pale)
    }
  }
  for (const [y, height] of [
    [5.26, 2.06],
    [8.18, 1.91],
    [11.03, 1.66],
  ]) {
    for (const x of [-1.54, 0, 1.54]) {
      k.box(x, y, 0.035, 1.261, height + 0.261, 0.1, pale)
      k.box(x, y, 0.094, 1.055, height, 0.052, 'glass:#576069')
      for (const s of sides) {
        k.box(x + s * 0.522, y, 0.139, 0.069, height, 0.073, ivory)
        k.box(x, y + (s * height) / 2, 0.142, 1.102, 0.071, 0.074, ivory)
      }
      k.box(x, y, 0.136, 0.029, height, 0.045, ivory)
      k.box(x, y, 0.151, 1.097, 0.081, 0.076, ivory)
      k.box(x, y - height / 2 - 0.1, 0.117, 1.38, 0.145, 0.227, pale)
    }
  }
  // Carved bargeboards follow the steep west gable.
  const rise = 2.93
  const half = w / 2
  k.tri([-half, h, 0.01], [half, h, 0.01], [0, h + rise, 0.01], red)
  for (const s of sides) {
    const angle = s * Math.atan(half / rise)
    k.box((s * half) / 2, h + rise / 2, 0.072, 0.227, Math.hypot(half, rise) + 0.33, 0.313, dark, 0, 0, angle)
    for (let i = 1; i < 12; i++) {
      k.ball(s * ((half * i) / 12 - 0.08), h + rise * (1 - i / 12) - 0.08, 0.176, 0.128, 0.128, 0.065, oak)
    }
  }
  k.cyl(0, h + rise, 0.208, 0.051, 0.069, 1.194, dark)
  k.ball(0, h + rise + 0.59, 0.208, 0.079, 0.131, 0.079, dark)
}

function gifts(k: Kit, x: number, span: number) {
  const covers = ['#885267', '#99bace', '#37456f', '#c79856', '#eae1bf']
  k.box(x, 0.303, 0.179, span, 0.605, 0.362, oak)
  k.box(x, 0.305, 0.366, span - 0.158, 0.419, 0.042, dark)
  k.box(x, 0.305, 0.392, span - 0.222, 0.355, 0.032, oak)
  k.box(x, 1.476, 0.341, span, 1.762, 0.009, plate)
  for (const y of [0.643, 1.042]) {
    k.box(x, y, -0.039, span, 0.048, 0.732, pale)
    for (let i = -3; i <= 3; i++) {
      const u = x + 0.213 * i
      const colour = covers[(3 + i + (x < 0 ? 0 : 2)) % 5]
      if (y > 1 && x > 0) {
        k.cyl(u, y + 0.11, 0.208, 0.092, 0.07, 0.172, colour)
        k.cyl(u, y + 0.191, 0.208, 0.093, 0.093, 0.021, gilt)
      } else {
        k.box(u, y + 0.177, 0.24, 0.195, 0.301, 0.073, colour, -0.13)
        k.box(u, y + 0.257, 0.275, 0.133, 0.031, 0.015, ivory, -0.13)
      }
    }
  }
  for (let i = -3; i <= 3; i++) {
    const u = x + 0.239 * i
    const y = 2.006 + 0.019 * i * i
    k.box(u, y, 0.279, 0.255, 0.016, 0.014, gilt, 0, 0, 0.153 * i)
    k.tri(
      [u - 0.111, y - (0.019 * (2 * i - 1)) / 2, 0.281],
      [u, y - 0.209, 0.281],
      [u + 0.111, y + (0.019 * (2 * i + 1)) / 2, 0.281],
      i % 2 ? '#c08da8' : ink
    )
  }
  // A miniature west front of the Chapel on the guidebook stand.
  if (x < 0) {
    k.box(x, 1.366, -0.16, 1.193, 0.284, 0.374, dark)
    k.box(x, 1.529, -0.16, 1.22, 0.047, 0.401, gilt)
    k.box(x, 1.719, -0.155, 0.884, 0.339, 0.282, pale)
    for (let j = -3; j <= 3; j++) {
      k.box(x + 0.117 * j, 1.727, -0.003, 0.072, 0.211, 0.031, ink)
      k.box(x + 0.117 * j, 1.898, -0.155, 0.059, 0.037, 0.285, ivory)
    }
    for (const s of sides) {
      k.box(x + 0.46 * s, 1.769, -0.155, 0.091, 0.437, 0.284, pale)
      k.cyl(x + 0.46 * s, 2.052, -0.045, 0.004, 0.059, 0.129, gilt, 6)
    }
    k.box(x, 1.146, -0.177, 0.958, 0.157, 0.21, oak)
    k.sign(x, 1.375, 0.039, 1.071, 0.176, 'KING’S COLLEGE', 'transparent', gilt, 0, { border: false })
  }
  k.box(x, 2.588, 0.224, span, 0.484, 0.262, ink)
  for (const [i, label] of ['BOX OFFICE', 'TICKETS & GIFTS'].entries()) {
    k.sign(x, 2.706 - i * 0.228, 0.365, span - 0.105, 0.207, label, ink, ivory, 0, {
      height: 0.85,
      weight: 400,
      tracking: 0.052,
      border: false,
    })
  }
}

function visitorCentre(k: Kit, w: number) {
  paradeRoom(k, w, 2.668, 6.61, 0.063, '#e5d4b7', 'weatheredOak:#b48458')
  const books = [ink, '#904451', '#697b4e', '#7faca7', gilt]
  k.at(-2.18, 0, -2.51, Math.PI / 2 + 0.063, () => shelves(k, 3.6, oak, books, 5))
  k.at(1.76, 0, -4.85, 0.063 - Math.PI / 2, () => shelves(k, 2.57, oak, books))
  // Keep a clear sightline down the left side of the ticket desk.
  k.at(0.503, 0, -3.69, 0, () => counter(k, 2.196, oak, dark))
  k.sign(0.37, 0.55, -3.366, 1.264, 0.312, 'BOX OFFICE', ink, gilt)
  k.box(-1.43, 1.135, -6.583, 1.291, 2.27, 0.058, dark)
  k.at(0.42, 0, -6.387, 0, () => shelves(k, 2.112, dark, books))
  // Stepped racks of face-out guides and college cards.
  k.box(1.49, 0.327, -1.38, 1.061, 0.654, 0.841, oak)
  for (let j = 0; j < 3; j++) {
    const z = -1.097 - j * 0.263
    const y = 0.676 + j * 0.148
    k.box(1.49, (0.654 + y) / 2, z, 1.061, y - 0.654, 0.262, pale)
    for (let i = 0; i < 4; i++) {
      const x = 1.49 + (i - 1.5) * 0.255
      k.box(x, y + 0.14, z, 0.226, 0.28, 0.066, books[(i + j) % books.length], -0.18)
      k.box(x, y + 0.207, z + 0.026, 0.171, 0.041, 0.013, ivory, -0.18)
    }
  }
}

export default {
  id: 'w1036521057',
  shopOpenings: [{ from: [19.26, -69.32], to: [18.88, -64.01], head: 2.83 }],
  name: 'King’s College Visitor Centre',
  view: [13.68, -67.08, 19.07, -66.665, 3.18],
  wall: red,
  facade(k, { x, w, h }) {
    if (x > 20) return false
    upper(k, w, h)
    k.at(0, 0.162, 0, 0, () => visitorCentre(k, w))
    k.box(0, 3.26, 0.177, w, 0.86, 0.369, ink)
    for (const y of [2.863, 3.692]) k.box(0, y, 0.199, w, 0.099, 0.43, dark)
    k.sign(0, 3.411, 0.378, w - 0.446, 0.338, 'KING’S COLLEGE', ink, ivory, 0, {
      height: 0.96,
      weight: 400,
      tracking: 0.088,
      border: false,
    })
    k.sign(0, 3.073, 0.378, w - 0.446, 0.247, 'VISITOR CENTRE', ink, gilt, 0, {
      height: 0.94,
      weight: 400,
      tracking: 0.154,
      border: false,
    })
    k.box(0, 0.081, 0.208, 1.334, 0.162, 0.501, pale)
    k.box(0, 1.45, 0.141, 1.104, 1.82, 0.009, plate)
    k.box(0, 0.358, 0.147, 1.119, 0.408, 0.152, oak)
    k.box(0, 2.583, 0.172, 1.084, 0.477, 0.145, oak)
    k.sign(0, 2.588, 0.259, 0.624, 0.289, 'Nº 13', dark, gilt)
    k.rod(0.382, 0.955, 0.262, 0.382, 1.368, 0.262, 0.026, 'metal:#e7c683')
    for (const y of [0.993, 1.33]) k.box(0.382, y, 0.195, 0.047, 0.047, 0.145, 'metal:#e7c683')
    for (const s of sides) {
      const span = w / 2 - 0.854
      gifts(k, s * (0.641 + span / 2), span)
      for (const u of [0.549, w / 2 - 0.106]) {
        k.box(s * u, 1.416, 0.183, 0.212, 2.832, 0.381, oak)
        k.box(s * u, 1.421, 0.384, 0.124, 2.838, 0.058, dark)
      }
    }
    return true
  },
} satisfies BuildingDetail
