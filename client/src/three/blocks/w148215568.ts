import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { bronze, deck, edge, lead, precast } from './queensWest'
import type { BuildingDetail } from './types'

const glass = 'glass:#455664'
const joint = '#988e81'
const bay = 6.8
const wall = 4.2
const depth = 14.16
const eave = 7.46

// Infill between the two white beams at each level. The centre of every
// third panel joint coincides with a round column below.
function spandrel(k: Kit, w: number, count: number, y: number) {
  k.box(0, y, -0.185, w, 0.56, 0.18, '#533e35')
  for (const h of [-0.355, 0.355]) k.box(0, y + h, -0.14, w, 0.25, 0.34, precast)
  for (let n = 0; n <= 3 * count; n++) {
    const end = !n || n === 3 * count
    const width = end ? 0.36 : n % 3 ? 0.098 : 0.65
    k.box((n / (3 * count) - 0.5) * (w - 0.36), y, -0.13, width, 0.5, 0.3, precast)
  }
}

function pitchedRoof(k: Kit, index: number) {
  // Patent glazing slopes back under a triangular louvre at each end of
  // each vault. Clip the lead cheeks at those slopes, leaving the valley
  // itself full length.
  const half = bay / 2,
    rise = 2.76,
    mid = depth / 2
  const inset = 1.45
  const pitch = Math.atan2(rise, half)
  const slope = Math.hypot(half, rise)
  for (const s of [-1, 1]) {
    k.at(0, 0, s * mid, s === 1 ? 0 : Math.PI, () => {
      k.tri([-half, 0, 0], [half, 0, 0], [half / 2, rise / 2, -inset], 'glass:#8599a9')
      k.tri([-half, 0, 0], [half / 2, rise / 2, -inset], [-half / 2, rise / 2, -inset], 'glass:#8599a9')
      k.tri([-half / 2, rise / 2, -inset], [half / 2, rise / 2, -inset], [0, rise, -inset], bronze)
      const rake = Math.atan2(rise / 2, inset)
      for (let i = -4; i <= 4; i++) {
        const f = Math.min(1, 2 - Math.abs(i) * 0.41)
        k.box(
          0.697 * i,
          rise * 0.25 * f + 0.018,
          (-inset * f) / 2,
          0.043,
          0.052,
          Math.hypot(inset, rise / 2) * f,
          bronze,
          rake
        )
      }
      k.box(0, rise / 2, -inset, bay / 2, 0.08, 0.14, lead)
      for (const side of [-1, 1]) {
        k.box((side * half) / 4, rise * 0.75, -inset, slope / 2 + 0.08, 0.14, 0.24, lead, 0, 0, -side * pitch)
      }
      for (let n = 1; n <= 4; n++)
        k.box(0, rise / 2 + 0.196 * n, -inset + 0.04, half - 0.49 * n, 0.045, 0.089, 'metal:#766e65')
    })
  }
  for (const s of [-1, 1]) {
    const x = s * half
    const a: [number, number, number] = [x, 0, mid],
      b: [number, number, number] = [x, 0, -mid]
    const p: [number, number, number] = [x / 2, rise / 2, mid - inset],
      q: [number, number, number] = [x / 2, rise / 2, inset - mid]
    const top: [number, number, number] = [0, rise, mid - inset],
      back: [number, number, number] = [0, rise, inset - mid]
    const face = (u: typeof a, v: typeof a, w: typeof a) =>
      s < 0 ? k.tri(u, v, w, lead) : k.tri(w, v, u, lead)
    face(a, p, b)
    face(b, p, q)
    face(p, top, q)
    face(q, top, back)
    // Only the two outer pitches show their long seams at eye level.
    if ((index === 0 && s < 0) || (index === 3 && s > 0)) {
      for (let n = -5; n <= 5; n++)
        k.box(x / 2, rise / 2 + 0.022, 1.115 * n, slope, 0.042, 0.036, 'metal:#84919d', 0, 0, -pitch * s)
    }
  }
  k.box(0, rise, 0, 0.13, 0.105, depth - inset * 2 + 0.15, lead)
}

// The two glass-backed squash courts are visible from Lyon Court.
// Use one pane in front of physical floors, side walls and service lines.
function courts(k: Kit) {
  const width = 6.68
  for (const centre of [21.18, 27.86]) {
    k.box(centre, 1.095, -6.93, width, 0.1, 13.57, '#bf996e')
    k.box(centre, 3.89, -13.61, width, 5.6, 0.12, 'plaster:#ded6bf')
    for (const y of [1.59, 2.93, 5.73]) {
      k.box(centre, y, -13.535, width, 0.058, 0.024, '#a44335')
    }
    for (const x of [-3.265, 3.265]) {
      k.box(centre + x, 3.9, -6.93, 0.144, 5.6, 13.56, 'plaster:#d8cfb9')
      k.box(centre + 0.976 * x, 4.68, -8.62, 0.024, 0.056, 10.1, '#a44335', 0.217)
    }
    k.box(centre, 1.154, -8.12, 6.6, 0.012, 0.05, '#a44335')
    k.box(centre, 1.154, -5.84, 0.05, 0.012, 4.6, '#a44335')
    k.box(centre, 2.6, -0.162, width, 2.91, 0.022, 'plateGlass:#a0b0ba')
    for (let i = -2; i <= 2; i++) {
      k.box(centre + i * 1.336, 2.57, -0.135, 0.064, 2.8, 0.102, bronze)
    }
  }
  for (const x of [17.84, 24.52, 31.2]) k.box(x, 2.58, -0.13, 0.16, 2.8, 0.116, bronze)
  for (const y of [1.19, 1.36, 3.51, 3.835]) k.box(24.52, y, -0.12, 13.38, 0.086, 0.115, bronze)
}

function gallery(k: Kit) {
  // Grade rises almost a metre between the west corner and Cripps Court.
  // The map stops at the column line. Compress the lower gallery to a
  // shallow reveal and keep the upper glazing recessed behind the deck.
  k.box(19.71, 0.385, -0.928, 23.02, 1.41, 1.856, precast)
  // Local court paving at the double doors is 0.57 m above the datum,
  // well below the floor of the courts at the other end.
  k.box(6.2, 0.196, -0.939, 4, 1.02, 1.838, precast)
  k.box(6.2, 0.526, 0.073, 2.19, 0.194, 0.279, 'stone:#c8beaa')
  k.box(6.2, 0.666, -0.059, 2.125, 0.104, 0.239, 'stone:#dfd6c4')
  k.box(17.8, 3.91, -1.41, 27.2, 0.16, 3.56, precast)
  k.box(11, 3.91, -8.63, 13.6, 0.16, 10.87, precast)
  k.box(13.03, 2.46, -0.307, 9.66, 2.94, 0.29, precast)
  for (let i = 0; i < 5; i++) k.box(13, 1.46 + i * 0.49, -0.158, 9.6, 0.021, 0.018, joint)
  k.box(6.2, 2.25, -0.323, 4, 3.24, 0.32, 'glass:#383f43')
  for (const x of [4.3, 5.18, 6.2, 7.22, 8.1]) k.box(x, 2.262, -0.128, 0.092, 3.097, 0.11, bronze)
  for (const y of [0.76, 1.017, 3.155, 3.78]) k.box(6.2, y, -0.117, 4, 0.09, 0.129, bronze)
  for (const x of [6.026, 6.374]) k.box(x, 1.83, -0.017, 0.039, 0.63, 0.063, 'metal:#cac1a9')
  for (let i = 0; i <= 4; i++) {
    const x = wall + 0.3 + 6.65 * i
    k.cyl(x, 1.82, -0.072, 0.303, 0.303, 4.1, precast, 16)
  }
  k.box(17.8, 5.14, -0.948, 27.02, 1.94, 0.12, glass)
  k.box(17.8, 6.22, -1.3, 27.1, 0.09, 1.04, glass, 0.754)
  for (let n = 0; n <= 26; n++) {
    const x = 4.54 + n * 1.02
    k.box(x, 5.11, -0.88, 0.051, 1.61, 0.098, bronze)
    k.box(x, 6.244, -1.3, 0.056, 0.124, 1.08, bronze, 0.754)
  }
  k.box(17.8, 5.86, -0.896, 26.9, 0.084, 0.087, bronze)
  k.box(17.8, 4.076, -0.617, 27.2, 0.3, 2.037, precast)
  k.box(17.8, 6.63, -0.85, 27.2, 0.19, 1.8, precast)
  k.at(17.8, 0, 0.39, 0, () => spandrel(k, 27.25, 4, 4.425))
  for (const x of [4.333, 31.267]) k.box(x, 4.433, 0.195, 0.256, 0.93, 0.409, precast)
  k.at(17.8, 0, 0, 0, () => spandrel(k, 27.25, 4, 6.98))
  k.box(17.8, 5.39, -0.23, 27.03, 0.049, 0.052, bronze)
  for (let i = 0; i <= 9; i++) k.box(4.36 + i * 2.98, 5.1, -0.23, 0.046, 0.61, 0.046, bronze)
}

function returnWall(k: Kit, west: boolean) {
  const w = depth
  k.box(0, 1.77, -0.19, w, 4.32, 0.36, west ? precast : 'portland:#bcb9af')
  if (!west) for (let j = 0; j < 6; j++) k.box(0, 0.71 + 0.51 * j, -0.005, w, 0.027, 0.021, joint)
  k.box(0, 5.689, -0.28, w, 1.97, 0.31, west ? 'glass:#536963' : precast)
  if (west) {
    for (let n = -3; n <= 3; n++) k.box(n * 1.967, 5.7, -0.107, 0.057, 1.86, 0.094, bronze)
    k.box(0, 5.56, -0.024, w, 0.053, 0.049, bronze)
    for (let i = -4; i <= 4; i++) k.box(i * 1.674, 5.15, -0.018, 0.036, 0.86, 0.058, bronze)
  } else {
    for (let n = 0; n < 4; n++) k.box(0, 5.12 + n * 0.39, -0.1, w, 0.03, 0.093, joint)
    for (const x of [-6.7, -0.51, 6.54]) k.cyl(x, 1.86, -0.196, 0.303, 0.303, 4.21, precast, 16)
  }
  for (const x of [-6.73, 0, 6.73]) k.cyl(x, 5.76, -0.27, 0.269, 0.269, 1.94, precast, 16)
  spandrel(k, w, 2, 4.425)
  spandrel(k, w, 2, 6.98)
}

// Photographed on the western approach. End the visible ramp inside
// the footprint. The lower car park itself is outside the walking mesh.
function rampEntrance(k: Kit, w: number) {
  const stone = 'portland:#dedbd0'
  k.box(0, 2.72, -0.2, w, 0.57, 0.47, stone)
  for (const s of [-1, 1]) {
    k.box(s * (w / 2 - 0.22), 1.06, -0.19, 0.45, 2.84, 0.43, stone)
    k.box(s * (w / 2 - 0.35), 1.14, -3.1, 0.22, 2.64, 5.84, '#696860')
  }
  k.box(0, 2.51, -3.05, w - 0.56, 0.21, 5.74, '#453c36')
  k.box(0, 1.16, -5.89, w - 0.5, 2.66, 0.2, '#232321')
  k.box(0, -0.04, -3, w - 0.53, 0.21, 6.1, '#514d42')
  k.box(0, 0.078, -0.065, w - 0.7, 0.041, 0.17, 'metal:#767374')
  // The photographed hinged barrier is shut at the collision line.
  k.box(0, 0.686, -0.06, w - 0.87, 1.176, 0.086, 'metal:#b5b8af')
  for (const y of [0.154, 1.257]) k.box(0, y, 0.018, w - 0.808, 0.104, 0.125, 'metal:#818784')
  for (const x of [-1.346, 0.03, 1.346]) k.box(x, 0.713, 0.028, 0.078, 1.139, 0.118, 'metal:#888e8b')
  for (let i = 0; i < 3; i++) {
    k.cyl(
      -w / 2 + 0.48,
      1.45 - i * 0.14,
      -1.41 - i * 1.69,
      0.087,
      0.087,
      0.056,
      '!#dba560',
      10,
      0,
      0,
      Math.PI / 2
    )
  }
}

function annex(k: Kit, outline: Vec2[], h: number, ramp = false) {
  deck(k, outline, h, 'metal:#88877c')
  for (let i = 0; i < outline.length; i++) {
    edge(k, outline[i], outline[(i + 1) % outline.length], (w) => {
      if (ramp && i === outline.length - 1) return rampEntrance(k, w)
      k.box(0, h / 2 - 0.2, -0.105, w + 0.06, h + 0.42, 0.229, precast)
      k.box(0, h + 0.045, -0.09, w + 0.083, 0.1, 0.33, 'stone:#d5cebf')
      for (let y = 0.5; y < h - 0.1; y += 0.52) k.box(0, y, 0.01, w, 0.021, 0.019, joint)
    })
  }
}

export default {
  id: 'w148215568',
  name: 'Lyon Court squash courts and Bowett Room',
  view: [-272.158, 228.591, -281.734, 211.628, 4.65],
  wall: precast,
  roof: lead,
  eaves: eave,
  roofRise: 2.76,
  mass(k) {
    // South-west corner looking along the court. The low changing rooms
    // turn the corner to the Grove and the covered car park ramp behind.
    k.at(-295.38, 0, 219.4, Math.atan2(15.44, 27.35), () => {
      annex(
        k,
        [
          [0, 0],
          [4.26, 0],
          [4.26, -14.13],
          [2.23, -14.2],
          [0.68, -12.95],
          [-0.15, -10.92],
        ],
        3.13
      )
      annex(
        k,
        [
          [8.44, -14.02],
          [27.33, -14.02],
          [27.33, -14.35],
          [26.73, -15.47],
          [25.28, -17.02],
          [23.36, -17.5],
          [8.42, -17.7],
        ],
        2.95,
        true
      )
      k.box(3.5, 3.62, -7.28, 1.86, 0.089, 11.8, 'glass:#617687', 0, 0, 0.542)
      for (let i = 0; i <= 13; i++) k.box(3.5, 3.664, -1.44 - 0.9 * i, 1.886, 0.089, 0.045, bronze, 0, 0, 0.542)
      k.box(17.8, 7.28, -depth / 2, 27.2, 0.35, depth, precast)
      k.box(17.8, 0.39, -7.82, 26.82, 1.29, 12.38, precast)
      gallery(k)
      courts(k)
      k.at(wall, 0, -depth / 2, -Math.PI / 2, () => returnWall(k, true))
      k.at(31.4, 0, -depth / 2, Math.PI / 2, () => returnWall(k, false))
      k.at(17.8, 0, -depth, Math.PI, () => {
        // Stop inside both returns, including the recessed upper panels.
        k.box(0, 3.51, -0.288, 26.84, 7.75, 0.32, precast)
        for (const y of [3.67, 5.25, 5.67, 6.09]) k.box(0, y, -0.123, 26.81, 0.028, 0.035, joint)
        for (let n = -2; n <= 2; n++) k.box(n * 6.69, 5.7, -0.093, 0.34, 1.87, 0.19, precast)
        spandrel(k, 27.25, 4, 4.425)
        spandrel(k, 27.25, 4, 6.98)
      })
      for (let i = 0; i < 4; i++) k.at(7.6 + i * bay, eave, -depth / 2, 0, () => pitchedRoof(k, i))
    })
    return true
  },
} satisfies BuildingDetail
