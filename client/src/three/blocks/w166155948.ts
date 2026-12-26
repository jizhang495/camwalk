import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import {
  arris,
  battlement,
  cill,
  dormer,
  face,
  ketton,
  lead,
  lights,
  oakArch,
  parapetRing,
  shaft,
  slope,
} from './trinityGreatCourt'
import type { BuildingDetail } from './types'

// King Edward's Tower and the stair turrets as seen across Great Court.
// https://www.cambridge2000.com/cambridge2000/html/0001/P1010020.html
// https://www.cambridge2000.com/cambridge2000/html/0012/PC283021.html
const ashlar = 'stone:#d8c8a8'
const chalk = 'rubble:#fff4dc'
const gilt = '#ebca72'
const blue = '#324270'
const red = '#922d26'
const metal = 'metal:#747c81'
const octagon = Math.PI / 8

function clock(k: Kit) {
  const dial = '#231f1b'
  const rim = (r: number, z: number, colour: string) => k.cyl(0, 0, z, r, r, 0.041, colour, 32, Math.PI / 2)
  rim(1.399, 0, gilt)
  rim(1.376, 0.029, dial)
  rim(1.119, 0.056, gilt)
  rim(1.093, 0.087, dial)
  rim(0.759, 0.113, gilt)
  rim(0.678, 0.143, 'metal:#b59c6b')
  const hours = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  hours.forEach((label, h) => {
    const a = (Math.PI * h) / 6
    const project = (u: number, v: number): [number, number, number] => [
      u * Math.cos(a) + v * Math.sin(a),
      v * Math.cos(a) - u * Math.sin(a),
      0.127,
    ]
    // Upright strokes and oblique pairs lie on the black chapter ring.
    function stroke(lo: number, hi: number) {
      const bottom = 0.79,
        top = 1.069
      k.tri(project(lo - 0.016, bottom), project(lo + 0.016, bottom), project(hi + 0.016, top), gilt)
      k.tri(project(lo - 0.016, bottom), project(hi + 0.016, top), project(hi - 0.016, top), gilt)
    }
    const width = (l: string) => (l === 'I' ? 0.069 : 0.173)
    let cursor = -Array.from(label).reduce((sum, l) => sum + width(l), 0) / 2
    for (const l of label) {
      const x = cursor + width(l) / 2
      if (l === 'I') stroke(x, x)
      else for (const side of [-1, 1]) stroke(l === 'V' ? x : x - side * 0.068, x + side * 0.068)
      cursor += width(l)
    }
    for (let j = -2; j <= 2; j++) {
      const u = j * 0.124,
        d = j === 0 ? 0.037 : 0.013
      const top = j === 0 ? 1.349 : 1.211
      k.tri(project(u - d, 1.132), project(u + d, 1.132), project(u, top), gilt)
    }
  })
  function hand(turn: number, len: number, w: number) {
    const a = turn * 2 * Math.PI
    k.box(len * Math.sin(a) * 0.42, len * Math.cos(a) * 0.42, 0.201, w, len, 0.04, dial, 0, 0, -a)
    k.box(len * Math.sin(a) * 0.42, len * Math.cos(a) * 0.42, 0.223, w * 0.57, len, 0.023, gilt, 0, 0, -a)
  }
  hand(51 / 60, 1.24, 0.097)
  hand(11.85 / 12, 0.812, 0.118)
  rim(0.094, 0.251, gilt)
}

function shield(k: Kit, x: number, y: number, width: number, colour: string) {
  const d = 0.267
  const r = width / 2
  panel(k, x, y + 0.145 * r, d, width, 1.531 * r, gilt)
  k.tri([x - r, y - 0.617 * r, d], [x, y - 1.35 * r, d], [x + r, y - 0.617 * r, d], gilt)
  for (const s of [-1, 1]) {
    panel(k, x + s * r * 0.465, y + 0.462 * r, d + 0.016, r * 0.849, 0.693 * r, s < 0 ? colour : red)
    panel(k, x + s * r * 0.465, y - 0.256 * r, d + 0.016, r * 0.849, 0.599 * r, s > 0 ? colour : red)
    k.tri(
      [x + s * r * 0.465 - 0.067, y + 0.541 * r, d + 0.029],
      [x + s * r * 0.465, y + 0.217 * r, d + 0.029],
      [x + s * r * 0.465 + 0.067, y + 0.541 * r, d + 0.029],
      gilt
    )
  }
}

// A pale robed figure against the dark back of a shallow stone niche.
function niche(k: Kit) {
  const shade = 'stone:#9d8053'
  panel(k, 0, 7.012, 0.213, 1.098, 1.896, shade)
  k.cyl(0, 7.933, 0.19, 0.559, 0.559, 0.082, shade, 12, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.box(s * 0.599, 7.266, 0.204, 0.124, 2.39, 0.267, ketton)
    k.cyl(s * 0.45, 8.727, 0.202, 0.033, 0.212, 0.41, ketton, 6)
    k.rod(s * 0.139, 7.479, 0.376, s * 0.221, 7.093, 0.463, 0.087, arris, 7)
  }
  k.box(0, 6.042, 0.199, 1.463, 0.172, 0.599, ketton)
  k.box(0, 8.496, 0.213, 1.535, 0.172, 0.541, ketton)
  k.cyl(0, 6.693, 0.333, 0.126, 0.262, 1.077, arris, 8)
  k.cyl(0, 7.317, 0.333, 0.223, 0.153, 0.381, arris, 8)
  k.ball(0, 7.673, 0.338, 0.141, 0.181, 0.131, arris)
  k.cyl(0, 7.845, 0.327, 0.168, 0.135, 0.136, ketton, 8)
  shield(k, 0, 5.414, 0.749, blue)
  shield(k, 0, 8.879, 0.464, blue)
}

function lantern(k: Kit) {
  // Three airy tiers. Each polygon has two posts per face. The bell and
  // central mast are visible through the open sides above the lower roof.
  for (const [y, r, h] of [
    [16.331, 1.927, 1.592],
    [18.207, 1.247, 1.234],
    [19.513, 1.194, 1.151],
  ]) {
    k.cyl(0, y, 0, r + 0.134, r + 0.124, 0.151, metal, 8, 0, octagon)
    k.cyl(0, y + h, 0, r + 0.15, r + 0.095, 0.157, metal, 8, 0, octagon)
    for (let i = 0; i < 8; i++) {
      k.at(0, 0, 0, (Math.PI * i) / 4, () => {
        for (const x of [0, r * Math.sin(octagon)]) {
          const z = r * Math.cos(octagon)
          k.box(x, y + h / 2, z, 0.099, h, 0.099, metal)
          k.box(x, y + h - 0.139, z, 0.163, 0.168, 0.161, metal)
        }
      })
    }
  }
  k.cyl(0, 17.007, 0, 0.309, 0.621, 0.915, 'metal:#75633e', 10)
  k.cyl(0, 18.066, 0, 1.259, 2.096, 0.337, metal, 8, 0, octagon)
  k.cyl(0, 18.698, 0, 0.085, 0.085, 4.321, metal, 8)
  k.cyl(0, 20.916, 0, 0.562, 1.343, 0.422, metal, 8, 0, octagon)
  k.cyl(0, 21.256, 0, 0.174, 0.559, 0.282, metal, 8, 0, octagon)
  k.cyl(0, 21.823, 0, 0.081, 0.237, 0.877, lead, 8)
  k.cyl(0, 22.842, 0, 0.034, 0.127, 1.291, gilt, 7)
  k.ball(0, 23.517, 0, 0.133, 0.133, 0.133, gilt)
  k.tri([0, 23.502, 0], [0.531, 23.314, 0], [0.49, 23.713, 0], gilt)
  k.tri([0, 23.502, 0], [-0.297, 23.661, 0], [0, 23.774, 0], gilt)
}

function stairs(k: Kit, p: Vec2[], front: number) {
  for (let a = front + 2; a >= front - 2; a--) {
    face(k, p[a], p[a - 1], (w) => {
      panel(k, 0, 3.865, 0.021, w, 7.883, ashlar)
      k.box(0, 0.346, 0.021, w + 0.105, 1.041, 0.236, ketton)
      for (const y of [0.866, 3.834]) k.box(0, y, 0.056, w + 0.146, 0.105, 0.253, cill)
      if (a !== front) return
      for (const bottom of [1.842, 6.287]) lights(k, 0, bottom, 0.379, 0.903, 1)
      k.cyl(0, 4.616, 0.11, 0.314, 0.314, 0.153, arris, 12, Math.PI / 2)
      k.cyl(0, 4.616, 0.196, 0.243, 0.243, 0.019, '#29302d', 12, Math.PI / 2)
      panel(k, 0, 4.616, 0.221, 0.392, 0.051, arris)
    })
  }
  face(k, p[front], p[front - 1], () => {
    const r = 1.248
    k.at(0, 0, -r * Math.cos(octagon), 0, () => {
      shaft(k, r, 7.718, 18.5, ashlar)
      for (const y of [8.619, 14.004, 18.148]) k.cyl(0, y, 0, r + 0.065, r + 0.034, 0.123, cill, 8, 0, octagon)
      for (const y of [10.067, 15.211]) {
        k.at(0, 0, r * Math.cos(octagon), 0, () => {
          lights(k, 0, y, 0.429, 1.066, 1)
          k.box(0, y + 1.227, 0.033, 0.939, 0.097, 0.332, ketton)
        })
      }
      parapetRing(k, r, 18.463, ashlar)
    })
  })
}

function tower(k: Kit, p: Vec2[]) {
  face(k, p[16], p[15], (w) => {
    // The 7.8 m eaves belong to King's Hostel. Carry just the tower over
    // the shared survey roof between the library and the chapel gable.
    k.box(0, 11.767, -2.832, 7.935, 8.056, 5.664, ashlar)
    k.box(0, 15.699, -2.832, 8.068, 0.146, 5.829, ketton)
    for (const z of [0, -5.664]) {
      k.at(0, 0, z, z === 0 ? 0 : Math.PI, () => battlement(k, 6.047, 15.758, 4))
    }
    for (const s of [-1, 1]) {
      k.at(s * 3.969, 0, -2.832, (s * Math.PI) / 2, () => battlement(k, 5.664, 15.758, 4))
      k.at(s * 3.563, 0, -5.272, 0, () => {
        shaft(k, 0.924, 11.887, 17.566, ashlar)
        parapetRing(k, 0.924, 17.552, ashlar)
      })
    }
    // The small carved diamonds below the pierced merlons pick out
    // the clock cornice above the neighbouring parapets.
    for (let i = -6; i <= 6; i++) {
      const u = i * 0.418
      k.box(u, 15.527, 0.113, 0.213, 0.213, 0.11, ketton, 0, 0, Math.PI / 4)
    }
    panel(k, 0, 3.789, 0.022, w, 7.945, ashlar)
    oakArch(k, 0, 2.073, 2.763, 1.777)
    for (const y of [4.805, 8.521, 12.548, 15.347]) k.box(0, y, 0.071, w + 0.274, 0.132, 0.267, cill)
    for (const s of [-1, 1]) {
      lights(k, s * 1.691, 5.985, 1.147, 1.74, 2, ketton, true)
      lights(k, s * 1.42, 13.261, 0.983, 1.437, 2, ketton, true)
      shield(k, s * 1.699, 5.124, 0.84, s === 1 ? '#dfb04e' : blue)
      shield(k, s * 1.779, 11.348, 0.596, blue)
    }
    lights(k, 0, 9.663, 2.228, 1.63, 4, ketton, true)
    niche(k)
    k.at(0, 12.117, 0.343, 0, () => clock(k))
    k.at(0, 0, -2.888, 0, () => lantern(k))
  })
  // The last short return of the library cornice is on this footprint.
  // Carry it over the hostel eaves to the western stair turret.
  face(k, p[0], p[21], (w) => {
    k.box(0, 3.827, -0.038, w + 0.051, 7.975, 0.179, ashlar)
    k.box(0, 9.254, -1.394, w, 2.993, 2.816, 'stone:#f4e7ce')
    k.box(0, 6.408, 0.056, w, 0.098, 0.298, cill)
    k.box(0, 10.419, 0.054, w, 0.197, 0.393, ketton)
    battlement(k, w, 10.532, 1, 'stone:#f4e7ce')
  })
  stairs(k, p, 19)
  stairs(k, p, 13)
}

// The stepped stone and brick face towards the garden, 8 June 2000.
// https://www.cambridge2000.com/cambridge2000/html/0006/P6081180.html
function hostel(k: Kit, w: number) {
  const wood = '#51382b'
  slope(k, w, 7.824, 3.877, 4.164, 'slate:#adaeaa')
  panel(k, 0, 5.723, 0.012, w, 4.032, 'stock:#d9ba9f')
  // Repairs around the blocked lancets leave an uneven line in the rubble.
  for (const [x, width, top] of [
    [-12.47, 2.508, 6.773],
    [-8.851, 0.459, 7.31],
    [-6.923, 0.416, 5.855],
    [-4.342, 2.303, 4.419],
    [-1.146, 1.076, 5.874],
    [2.513, 0.775, 7.163],
    [4.815, 2.325, 6.062],
    [8.26, 0.925, 4.403],
  ]) {
    panel(k, x, (top + 3.517) / 2, 0.027, width, top - 3.517, chalk)
  }
  k.box(0, 7.703, 0.081, w, 0.195, 0.431, lead)
  for (const [a, b] of [
    [-w / 2, -11.338],
    [-9.453, 5.324],
    [8.829, w / 2],
  ])
    k.box((a + b) / 2, 0.267, 0.008, b - a, 0.793, 0.228, cill)
  for (const [x, n] of [
    [-7.671, 2],
    [-3.016, 3],
    [0.287, 3],
  ]) {
    lights(k, x, 1.184, n * 0.49, 1.717, n)
  }
  for (const [x, n] of [
    [-10.365, 2],
    [-7.96, 2],
    [-2.947, 2],
    [0.302, 2],
    [5.183, 3],
    [9.124, 2],
  ]) {
    lights(k, x, 4.396, n * 0.601, 2.814, n, wood, true)
  }
  for (const x of [-12.491, -5.35, 2.931]) {
    panel(k, x, 5.285, 0.036, 0.68, 1.846, cill)
    k.tri([x - 0.34, 6.208, 0.036], [x + 0.34, 6.208, 0.036], [x, 6.567, 0.035], cill)
    if (x === 2.931) panel(k, x, 5.276, 0.061, 0.468, 1.632, wood)
  }
  oakArch(k, -10.398, 0.794, 1.885, 0.421)
  oakArch(k, 7.075, 1.56, 2.115, 1.251, cill)
  for (const x of [-9.181, 3.799, 10.422]) k.cyl(x, 3.84, 0.162, 0.065, 0.065, 7.69, lead, 7)
  for (const x of [-10.327, -6.665, -2.379, 1.204, 4.904, 8.939]) dormer(k, x, 9.177, -0.644, 1.48, 1.476, wood)
  for (const [x, count, z, rise] of [
    [-11.969, 3, -3.64, 3.767],
    [-4.92, 2, -2.862, 4.014],
    [2.858, 1, -1.573, 4.538],
  ]) {
    const brick = 'stock:#bb9479'
    k.box(x, 10.867, z, 0.835 * count, 2.714, 0.841, brick)
    for (let i = 0; i < count; i++) {
      const u = x + (i + 0.5 - count / 2) * 0.837
      k.box(u, 9.872 + rise / 2, z, 0.644, rise, 0.681, brick)
      k.box(u, 9.833 + rise, z, 0.779, 0.211, 0.782, 'stock:#9c7b60')
    }
  }
}

export default {
  id: 'w166155948',
  name: 'Trinity College · King Edward’s Tower',
  view: [-49, -355, -46.405, -379.195, 8.6],
  wall: chalk,
  roof: 'slate:#adaeaa',
  facade: () => true,
  extra(k, { points: p }) {
    tower(k, p)
    face(k, p[2], p[1], (w) => hostel(k, w))
    // The north return is shared with the St John's kitchens as far as
    // point 5. Only the exposed lane and its end take service windows.
    face(k, p[6], p[5], (w) => {
      k.box(0, 7.728, 0.021, w, 0.169, 0.297, lead)
      k.box(0, 0.192, 0.043, w, 0.741, 0.196, cill)
      for (const x of [-8.889, -4.597, -1.302, 2.931, 7.835]) {
        lights(k, x, 4.565, 1.278, 1.819, 2, ashlar)
        if (x !== -1.302) lights(k, x, 1.395, 1.01, 1.276, 2, ashlar)
      }
    })
    face(k, p[7], p[6], () => lights(k, 0.225, 4.514, 1.219, 1.855, 2))
  },
} satisfies BuildingDetail
