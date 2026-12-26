import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import type { Vec2 } from '../../geo'
import { panel } from '../wallPanel'
import { laneFooting } from './caiusLane'
import { archedHead, gable, hopper, midpoint, onEdge, pitch } from './caiusCourts'

// Stair locations, paired stone flues, and the turn above the passage wall.
// https://www.cai.cam.ac.uk/sites/default/files/Caius_Meetings_Brochure_2026-27.pdf#page=15
// https://www.cai.cam.ac.uk/sites/default/files/hero-images/Senate%20House%20Passage.JPG
// https://www.colourmydays.com/travel/trinity-lane-and-senate-house-passage-cambridge/
const barnack = 'stone:#c9af89'
const weldon = 'stone:#dcc19c'
const pale = 'portland:#e1d6be'
const collyweston = 'slate:#8c8172'
const iron = 'metal:#2a2b2a'
const pipe = 'metal:#a4a5a5'
const ridge = 10.82

// Pointed lights in square frames. The staircase head stays the same
// height as the adjacent three-light set but has a single opening.
function casement(k: Kit, x: number, sill: number, n: number, tall = 1.492) {
  const step = n === 1 ? 0.623 : 0.555,
    w = n * step,
    spring = sill + tall - 0.232
  panel(k, x, sill + tall / 2, 0.015, w + 0.178, tall + 0.083, 'stone:#967c57')
  for (let i = 0; i < n; i++) {
    const u = x + step * (i + 0.5 - n / 2),
      half = step / 2 - 0.052
    const tint = i === 1 ? 'leaded:#454748' : 'leaded:#464e55'
    panel(k, u, (sill + spring) / 2, 0.027, 2 * half, spring - sill, tint)
    const foot = (s: number): [number, number, number] => [u + s * half, spring, 0.027]
    const shoulder = (s: number): [number, number, number] => [u + s * 0.78 * half, spring + 0.126, 0.027]
    const apex: [number, number, number] = [u, spring + 0.197, 0.027]
    k.tri(foot(-1), foot(1), apex, tint)
    k.tri(foot(1), shoulder(1), apex, tint)
    k.tri(foot(-1), apex, shoulder(-1), tint)
    panel(k, u, sill + 0.48 * tall, 0.039, 2 * half, 0.028, '#706654')
  }
  for (let i = 0; i <= n; i++) {
    const jamb = i === 0 || i === n
    k.box(
      x + (i - n / 2) * step,
      sill + tall / 2,
      0.076,
      jamb ? 0.137 : 0.094,
      tall,
      jamb ? 0.188 : 0.119,
      weldon
    )
  }
  k.box(x, sill + tall + 0.037, 0.072, w + 0.224, 0.114, 0.176, weldon)
  k.box(x, sill - 0.055, 0.091, w + 0.237, 0.133, 0.231, pale, 0.131)
}

function staircase(k: Kit, x: number, letter: 'I' | 'H', base: number) {
  k.at(x, 0, 0, 0, () => {
    casement(k, 0, 3.921, 1)
    panel(k, 0, 1.257, 0.025, 1.366, 2.514, weldon)
    panel(k, 0, 1.005, 0.044, 1.086, 2.01, '#33281f')
    archedHead(k, 0, 2.01, 0.044, 0.543, 0.364, 0.083, pale, '#261f18')
    for (const s of [-1, 1]) {
      k.box(s * 0.627, 1.049, 0.082, 0.178, 2.102, 0.209, pale)
      k.box(s * 0.666, 0.193, 0.088, 0.229, 0.386, 0.268, weldon)
      k.cyl(s * 1.472, (6.07 + base) / 2, 0.179, 0.051, 0.051, 6.07 - base, pipe, 8)
      for (const y of [0.59, 3.379, 5.231]) k.box(s * 1.472, y, 0.121, 0.179, 0.058, 0.235, pipe)
    }
    for (let i = -3; i <= 3; i++) panel(k, i * 0.132, 1.045, 0.055, 0.019, 1.929, '#221c17')
    k.box(0, 2.484, 0.083, 1.473, 0.132, 0.174, pale)
    k.box(0, (0.105 + base) / 2, 0.104, 1.228, 0.105 - base, 0.274, 'stone:#897a65')
    k.box(0.356, 1.098, 0.088, 0.072, 0.221, 0.041, iron)
    k.cyl(0.356, 1.114, 0.134, 0.042, 0.042, 0.089, 'metal:#a47a44', 8, Math.PI / 2)
    k.cyl(-0.626, 1.829, 0.211, 0.126, 0.126, 0.053, iron, 16, Math.PI / 2)
    if (letter === 'I') panel(k, -0.626, 1.83, 0.245, 0.027, 0.138, '#f4dfae')
    else {
      for (const s of [-1, 1]) panel(k, -0.626 + s * 0.04, 1.83, 0.245, 0.021, 0.138, '#f4dfae')
      panel(k, -0.626, 1.83, 0.245, 0.08, 0.022, '#f4dfae')
    }
    // Project the black bracket out from the stair over the court walk.
    k.box(0, 3.566, 0.129, 0.151, 0.298, 0.255, iron)
    k.rod(0, 3.645, 0.182, 0, 3.317, 1.197, 0.024, iron)
    k.rod(0, 3.463, 0.183, 0, 3.314, 1.201, 0.021, iron)
    k.cyl(0, 3.237, 1.205, 0.052, 0.248, 0.133, iron, 4)
    k.cyl(0, 2.984, 1.205, 0.206, 0.139, 0.383, 'glass:#b2ada0', 4)
    k.cyl(0, 2.76, 1.205, 0.158, 0.054, 0.096, iron, 4)
    for (let i = 0; i < 4; i++) {
      const dx = Math.cos((i * Math.PI) / 2),
        dz = Math.sin((i * Math.PI) / 2)
      k.rod(0.206 * dx, 3.159, 1.205 + dz * 0.206, 0.139 * dx, 2.803, 1.205 + dz * 0.139, 0.014, iron, 4)
    }
  })
}

function dormer(k: Kit, u: number, h: number) {
  k.at(u, h, -0.146, 0, () => {
    k.box(0, 1.007, -1.077, 1.725, 2.052, 2.154, barnack)
    casement(k, 0, 0.549, 2, 1.232)
    gable(k, 1.722, 2.033, 2.971, barnack, pale)
    pitch(k, [-0.861, -2.579], [-0.861, 0], [0, -2.579], [0, 0], 2.033, 2.971, collyweston)
    pitch(k, [0.861, 0], [0.861, -2.579], [0, 0], [0, -2.579], 2.033, 2.971, collyweston)
  })
}

// Square flues set diagonally on a shared stone stool, paired on the
// Passage gable and in groups of four on the long ridge.
function chimney(k: Kit, end: boolean) {
  const depth = end ? 0.825 : 1.487
  k.box(0, 10.438, 0, 1.493, 1.947, depth, weldon)
  k.box(0, 11.389, 0, 1.637, 0.168, depth + 0.167, pale)
  for (const x of [-0.358, 0.358]) {
    for (const z of end ? [0] : [-0.357, 0.357]) {
      k.box(x, 12.334, z, 0.452, 1.842, 0.452, pale, 0, Math.PI / 4)
      k.box(x, 13.203, z, 0.53, 0.141, 0.53, barnack, 0, Math.PI / 4)
      k.cyl(x, 13.367, z, 0.111, 0.12, 0.213, weldon, 8)
    }
  }
}

export default {
  id: 'w137017445',
  name: 'Gonville & Caius · West range of Caius Court',
  view: [-20.772, -200.026, -42.89, -200.311, 4.35],
  wall: barnack,
  roof: collyweston,
  // Willis and Clark give 20 feet to the eaves and 36 to the ridge.
  // The taller dormers raise the automatic survey's eaves estimate.
  eaves: 6.1,
  roofRise: 0,
  facade(k, face) {
    const { x, z, w, h } = face
    if ((x < -50 && z < -181) || (x < -45 && z < -216)) return true
    const base = laneFooting(k, 'w137017445', face)
    k.box(0, (0.368 + base) / 2, 0.039, w, 0.368 - base, 0.15, 'stone:#97886e')
    k.box(0, 0.384, 0.061, w, 0.091, 0.176, pale)
    if (z > -181) {
      // The blind wall between Bateman and the Gate of Honour has
      // openings only in the garret, either side of the chimney.
      panel(k, 0, 3.22, 0.012, w, 5.61, 'stone:#a79881')
      for (const side of [-1, 1]) {
        for (let i = 0; i < 12; i++) {
          const q = i % 2 === 0 ? 0.417 : 0.594
          panel(k, (side * (w - q)) / 2, 0.649 + i * 0.46, 0.023, q, 0.451, i % 2 ? weldon : barnack)
        }
        casement(k, side * 1.027, 6.871, 1, 1.367)
        k.box(side * 1.027, 8.362, 0.111, 1.037, 0.129, 0.263, weldon)
      }
      k.box(0, h - 0.074, 0.062, w, 0.159, 0.224, pale)
      gable(k, w, h, ridge, 'stone:#c7b496', weldon)
      k.at(0, 0, -0.546, 0, () => chimney(k, true))
      return true
    }
    k.box(0, 3.051, 0.049, w, 0.093, 0.174, pale)
    k.box(0, h - 0.154, 0.039, w, 0.177, 0.186, pale)
    k.box(0, h - 0.056, 0.112, w, 0.093, 0.141, pipe)
    if (x < -49) {
      // Master's Garden. Only this side has tall gabled dormers.
      for (const u of [1.686, 5.036, 8.91, 12.552, 16.672, 20.711, 24.73]) {
        for (const sill of [1.024, 3.912]) casement(k, u - w / 2, sill, 2)
      }
      for (const u of [1.686, 8.91, 12.552, 20.711]) dormer(k, u - w / 2, h)
      for (const u of [0.225, 10.667, 18.627, 26.158]) hopper(k, u - w / 2, h, base)
    } else {
      // The first set turns away from the main wall above the Gate wall.
      const openings = z > -190 ? [3.877] : z < -213 ? [2.173] : [4.89, 8.402, 11.901, 15.133, 21.787, 24.985]
      for (const u of openings) {
        for (const sill of [1.026, 3.921]) casement(k, u - w / 2, sill, 3)
      }
      if (w > 26) {
        staircase(k, 1.536 - w / 2, 'I', base)
        staircase(k, 18.482 - w / 2, 'H', base)
      }
    }
    return true
  },
  extra(k, { points: p }, h) {
    const north = midpoint(p[0], p[7]),
      bend = midpoint(p[3], p[6]),
      south = midpoint(p[4], p[5])
    const joint: Vec2 = [0.89 * north[0] + 0.11 * bend[0], 0.89 * north[1] + 0.11 * bend[1]]
    pitch(k, p[7], p[6], north, bend, h, ridge, collyweston)
    pitch(k, p[6], p[5], bend, south, h, ridge, collyweston)
    pitch(k, p[4], p[3], south, bend, h, ridge, collyweston)
    pitch(k, p[3], p[1], bend, joint, h, ridge, collyweston)
    pitch(k, p[1], p[0], joint, north, h, ridge, collyweston)
    onEdge(k, p[0], p[7], (w) => gable(k, w, h, ridge, barnack, weldon))
    onEdge(k, north, bend, (w) => {
      k.box(0, ridge, 0, w, 0.089, 0.193, pale)
      for (const u of [7.714, 19.917]) k.at(u - w / 2, 0, 0, 0, () => chimney(k, false))
    })
    onEdge(k, bend, south, (w) => k.box(0, ridge, 0, w, 0.089, 0.193, pale))
  },
} satisfies BuildingDetail
