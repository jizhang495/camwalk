import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { both, brass, gauged, iron, lights, plant, sill, stack, step } from './peasHillFronts'
import { taproom } from './pintShop'
import { plainSash } from './sashWindow'
import type { BuildingDetail, Elevation } from './types'

// Three bays across the former house. The shop arrival stays on n1643402550.
// https://pintshop.co.uk/locations/cambridge/
// https://historicengland.org.uk/listing/missing-pieces/historic-pub-walks/cambridge
const id = 'w151527568'
const stone = 'portland:#e0c8a2'
const pale = 'portland:#e7d3af'
const chalk = 'portland:#eee4cb'
const green = '#174132'
const black = '#19241f'
const bays = [
  { x: -2.893, width: 1.521 },
  { x: -0.108, width: 2.205 },
  { x: 2.637, width: 1.616 },
]
const head = 3.16

function innerDoor(k: Kit, face: Elevation) {
  // The main entrance point lies within the left leaf of the double door.
  const { x } = bays[2]
  const floor = step(k, id, face, x, 1.625)
  const height = 3.147 - floor
  k.box(x, floor - 0.093, -0.114, 1.62, 0.186, 0.22, 'stone:#a99e8a')
  k.box(x, 3.136, -0.01, 1.622, 0.124, 0.272, black)
  k.box(x, floor + height / 2, 0.089, 0.035, height, 0.072, black)
  for (const s of both) {
    const u = x + s * 0.366
    k.box(x + s * 0.766, floor + height / 2, -0.009, 0.101, height, 0.272, black)
    k.box(u, floor + height / 2, 0.102, 0.711, height, 0.101, green)
    for (const [f, h] of [
      [0.249, 0.31],
      [0.671, 0.271],
      [0.898, 0.103],
    ]) {
      k.box(u, floor + height * f, 0.047, 0.486, height * h, 0.039, '#215440')
      k.box(u, floor + height * f, 0.158, 0.509, height * h, 0.043, '#0e291f')
      k.box(u, floor + height * f, 0.176, 0.427, height * h - 0.081, 0.04, '#215440')
    }
    k.box(u, floor + height * 0.483, 0.164, 0.579, 0.089, 0.047, '#2c5446')
  }
  k.box(x - 0.09, floor + 1.136, 0.015, 0.046, 0.304, 0.058, brass)
  k.box(x - 0.091, floor + 1.136, 0.176, 0.073, 0.338, 0.031, black)
  k.box(x - 0.091, floor + 1.136, 0.206, 0.037, 0.287, 0.039, brass)
  return floor
}

function pubWindow(k: Kit, x: number, w: number, wide: boolean) {
  const y = 2.175
  panel(k, x, y, 0.076, w, 1.943, 'plateGlass:#aac2b6')
  for (const v of [1.203, 2.51, 3.14]) k.box(x, v, 0.047, w, 0.077, 0.184, black)
  const bars = wide ? [-0.49, -0.242, 0.24, 0.49] : [-0.488, -0.22, 0.212, 0.488]
  for (const [i, f] of bars.entries()) {
    const edge = i === 0 || i === 3
    k.box(x + w * f, y, 0.042, edge ? 0.076 : 0.054, 1.954, edge ? 0.219 : 0.155, black)
    // The upper lights have curved shoulders at the head.
    for (const side of both) {
      if ((i === 0 && side < 0) || (i === 3 && side > 0)) continue
      const u = x + w * f
      k.rod(u, 2.984, 0.091, u + side * 0.053, 3.076, 0.091, 0.018, black, 6)
      k.rod(u + side * 0.053, 3.076, 0.091, u + side * 0.15, 3.115, 0.091, 0.018, black, 6)
    }
  }
  k.box(x, 1.096, -0.049, w + 0.174, 0.17, 0.559, pale)
  k.at(0, 0, -0.305, 0, () => {
    for (const f of wide ? [-0.391, 0.001, 0.39] : [0]) {
      plant(k, x + w * f, 1.186, wide ? 1.06 + f * 0.379 : 1.253, '#583b2e')
    }
  })
  if (wide) {
    k.box(x, 2.834, -0.08, 0.953, 0.324, 0.029, '#eeeae1')
    k.sign(x, 2.834, -0.061, 0.946, 0.315, 'PINT SHOP', '#eeeae1', '#101c19', 0, {
      font: 'Georgia',
      tracking: 0.059,
    })
    for (const u of [-0.439, 0.439]) k.box(x + u, 3.054, -0.08, 0.014, 0.175, 0.019, iron)
  }
}

function pubFront(k: Kit, face: Elevation) {
  const w = face.w
  // Carry the rustication into the reveals and stop at the timber frames.
  const pier = (l: number, r: number, bottom: number, head: number) => {
    const x = (l + r) / 2
    k.box(x, (bottom + head) / 2, -0.093, r - l, head - bottom, 0.232, '#887459')
    for (let i = 0; i < 14; i++) {
      const y = 0.079 + i * 0.286
      const low = Math.max(y - 0.1335, bottom)
      const high = Math.min(y + 0.1335, head)
      if (high > low)
        k.box(x, (high + low) / 2, 0.035, r - l, high - low, 0.068, i % 3 ? stone : 'portland:#ddc199')
    }
  }
  let left = -w / 2
  for (const [i, { x, width }] of bays.entries()) {
    const jamb = x - width / 2
    pier(left, jamb, -0.4, head)
    left = x + width / 2
    if (i < 2) {
      pier(jamb, left, -0.4, 1.17)
      pubWindow(k, x, width, i === 1)
    }
  }
  pier(left, w / 2, -0.4, head)
  pier(-w / 2, w / 2, head, 3.81)
  for (let i = 0; i < 14; i++) {
    for (const x of [-1.828, 1.523])
      k.box(x, 0.079 + i * 0.286, 0.068, 0.362, 0.266, 0.044, i % 3 ? stone : 'portland:#ddc199')
  }
  for (const { x, width } of bays) {
    k.box(x, 3.447, 0.073, width + 0.553, 0.563, 0.047, stone)
    for (let i = -3; i <= 3; i++) {
      const u = x + ((width + 0.279) * i) / 6
      k.box(u, 3.447, 0.102, 0.015, 0.561, 0.019, '#75614c', 0, 0, -i * 0.115)
    }
    k.box(x, 3.46, 0.11, 0.265, 0.623, 0.078, pale)
  }
  const floor = innerDoor(k, face)
  taproom(k, floor)
  // Brass plaque and glazed menu between the door and central light.
  k.box(1.419, 1.943, 0.119, 0.458, 0.687, 0.093, black)
  k.box(1.419, 1.943, 0.164, 0.402, 0.621, 0.022, brass)
  panel(k, 1.419, 1.943, 0.182, 0.332, 0.542, '#a85034')
  panel(k, 1.419, 1.943, 0.19, 0.22, 0.409, '#e8d8b9')
  for (let j = -3; j < 4; j++) panel(k, 1.419, 1.94 + j * 0.041, 0.197, j % 2 ? 0.131 : 0.17, 0.009, '#745e43')
  k.box(1.419, 2.456, 0.129, 0.258, 0.14, 0.053, brass)
  k.sign(1.419, 2.456, 0.16, 0.163, 0.118, '10', 'transparent', '#151615', 0, { border: false })
  for (const [y, h, d] of [
    [3.813, 0.079, 0.179],
    [3.942, 0.191, 0.263],
    [4.075, 0.115, 0.351],
  ])
    k.box(0, y, d / 2 - 0.014, w, h, d, y < 4 ? stone : chalk)
}

function frieze(k: Kit, w: number) {
  const axes = [-w / 2 + 0.281, -1.484, 1.484, w / 2 - 0.281]
  for (const x of axes) {
    // The shallow flutes die into the capitals at both ends.
    k.box(x, 6.612, 0.069, 0.478, 5.036, 0.186, stone)
    for (let i = -2; i <= 2; i++) {
      panel(k, x + i * 0.081, 6.605, 0.172, 0.037, 4.81, '#a98f6d')
      panel(k, x + i * 0.081 + 0.016, 6.605, 0.175, 0.012, 4.81, '#dfcba2')
    }
    for (const [y, h, d] of [
      [9.113, 0.091, 0.231],
      [9.198, 0.081, 0.323],
      [9.271, 0.067, 0.432],
    ])
      k.box(x, y, 0.111, d + 0.365, h, d, pale)
  }
  k.box(0, 9.752, 0.072, w, 0.953, 0.214, stone)
  k.box(0, 9.575, 0.111, w, 0.067, 0.258, pale)
  // The middle bay carries five triglyphs, the outer bays four each.
  for (let n = 0; n <= 10; n++) {
    const bay = n < 3 ? 0 : n < 7 ? 1 : 2
    const f = bay === 0 ? n / 3 : bay === 1 ? (n - 3) / 4 : (n - 7) / 3
    const u = axes[bay] * (1 - f) + axes[bay + 1] * f
    k.box(u, 9.821, 0.198, 0.356, 0.462, 0.143, pale)
    for (let j = -1; j <= 1; j++) {
      panel(k, u + j * 0.093, 9.832, 0.277, 0.035, 0.396, '#8c7456')
      k.box(u + j * 0.106, 9.524, 0.233, 0.054, 0.067, 0.087, pale)
    }
  }
  for (const [y, h, d] of [
    [10.061, 0.1, 0.334],
    [10.19, 0.161, 0.401],
    [10.342, 0.151, 0.541],
  ])
    k.box(0, y, d / 2 - 0.064, w + 0.086, h, d, pale)
}

export default {
  id,
  name: 'Peas Hill pilastered frontage',
  // The mapped entrance splits the last door leaf from the window wall.
  shopOpenings: [
    { from: [111.85, -28.4], to: [106.19, -25.45], head },
    { from: [106.19, -25.45], to: [104.02, -24.32], head },
  ],
  // Keep the mapped address as an alias of the existing shop approach.
  tenantUnverified: true,
  view: [102.621, -36.559, 107.963, -26.307, 4.785],
  wall: 'stock:#f2e2bc',
  roof: 'slate:#939391',
  facade(k, face) {
    const { z, h, w } = face
    if (z > -12) {
      for (const u of [-2.894, 0, 2.894])
        for (const y of [1.834, 5.305, 8.258]) {
          if (u === 0 && y < 2) shopDelivery(k, face)
          else {
            plainSash(k, u, y, 0.011, 1.129, 1.413)
            sill(k, u, y - 0.706, 1.129, pale)
          }
        }
      k.cyl(3.814, h / 2, 0.091, 0.066, 0.066, h, iron, 8)
      k.box(0, h - 0.105, 0.058, w, 0.198, 0.244, stone)
      return true
    }
    if (z > -25) return true
    pubFront(k, face)
    for (const u of [-2.828, 0, 2.828]) {
      for (const [base, height, rows] of [
        [4.231, 1.967, 4],
        [7.588, 1.214, 3],
      ]) {
        lights(k, u, base + height / 2, 1.031, height, 3, rows)
        gauged(k, u, base + height, 1.031, '#cbb284', '#a18a68')
        sill(k, u, base, 1.031, chalk)
      }
    }
    frieze(k, w)
    stack(k, 3.697, -3.481, h, 12.463, 'stock:#c2b79e')
    // Round projecting pub sign. Both directions of travel see the lettering.
    const x = 3.82
    k.box(x, 4.874, 0.412, 0.057, 0.059, 0.771, iron)
    k.cyl(x, 4.866, 0.848, 0.356, 0.356, 0.164, iron, 24, 0, 0, Math.PI / 2)
    for (const s of both)
      k.at(x + s * 0.082, 4.866, 0.848, (s * Math.PI) / 2, () => {
        k.cyl(0, 0, 0.012, 0.309, 0.309, 0.029, '#f3f0e6', 24, Math.PI / 2)
        k.sign(0, 0, 0.034, 0.564, 0.162, 'PINT SHOP', 'transparent', '#141c19', 0, {
          border: false,
          tracking: 0.061,
        })
        for (const d of both) panel(k, 0, d * 0.106, 0.035, 0.534, 0.017, '#141c19')
      })
    return true
  },
} satisfies BuildingDetail

function shopDelivery(k: Kit, face: Elevation) {
  const floor = step(k, id, face, 0, 1.516)
  k.box(0, 1.167 + floor, 0.06, 1.479, 2.342, 0.146, green)
  for (let i = -4; i <= 4; i++) panel(k, i * 0.153, 1.167 + floor, 0.14, 0.012, 2.276, black)
  k.box(0.552, 1.073 + floor, 0.148, 0.126, 0.036, 0.085, brass)
  k.box(0, 2.426 + floor, 0.067, 1.726, 0.171, 0.191, pale)
}
