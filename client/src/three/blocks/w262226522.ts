import type { Feature } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { glazed, sheet } from '../regional/placeParts'
import { buildingYaw, pavilion } from '../regional/places/plans/orchardParkSports'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// Orchard Park Sports Centre, Ring Fort Road. The hall and the wing
// w262264245 share one standing-seam roof. EA TL4060 last returns fall
// about 0.135 m per metre from the high car park side to the pitches.
const skin = 'render:#efeee4',
  metal = 'ribbedMetal:#a6bece',
  edge = 'metal:#919fa4',
  white = '#e7e6df',
  slate = '#36444e'
const height = (z: number) => 5.105 - 0.135 * z
const end = 14.67,
  deep = 10.04

export function inPavilion(k: Kit, site: Feature, paint: () => void) {
  const [x, z] = pavilion(0, 0)
  const level = k.scope === 'building' ? 0 : k.ground(x, z) - foundationLevel(site)
  k.at(x, level, z, buildingYaw, paint)
  return true
}

export function covering(k: Kit, l: number, r: number, depth: number, exposed: number) {
  const n = -0.46,
    j = depth - n
  sheet(
    k,
    [
      [l, height(n), n],
      [r, height(n), n],
      [r, height(depth), depth],
      [l, height(depth), depth],
    ],
    metal
  )
  for (const z of [n, depth]) k.box((l + r) / 2, height(z) - 0.08, z, r - l, 0.204, 0.116, edge)
  // Keep one seam pitch over both halves, including the short return.
  for (let i = Math.ceil(l / 0.55); i * 0.55 < r; i++)
    k.box(i * 0.55, height((n + depth) / 2) + 0.018, (n + depth) / 2, 0.026, 0.044, 1.009 * j, edge, 0.1342)
  if (exposed)
    k.box(
      exposed < 0 ? l : r,
      height((n + depth) / 2) - 0.081,
      (n + depth) / 2,
      0.088,
      0.228,
      1.009 * j,
      edge,
      0.1342
    )
}

// A pale render coat and a low grey plinth below the folded roof.
export function face(k: Kit, a: number, b: number, deep: number) {
  k.box((a + b) / 2, (height(deep) - 0.324) / 2, deep, b - a, height(deep) + 0.338, 0.154, skin)
  k.box((a + b) / 2, -0.037, deep, b - a, 0.433, 0.186, 'castConcrete:#8f9090')
}

export function endWall(k: Kit, a: number, b: number) {
  sheet(
    k,
    [
      [a, -0.32, 0],
      [b, -0.32, 0],
      [b, height(b), 0],
      [a, height(a), 0],
    ],
    skin
  )
  k.box((a + b) / 2, 0.006, 0.019, b - a, 0.268, 0.049, 'castConcrete:#909698')
  for (const x of [a + 0.109, b - 0.11]) k.box(x, height(x) / 2, 0.051, 0.109, height(x), 0.109, edge)
}

function entrance(k: Kit, x: number) {
  k.box(x, 1.159, 0.13, 1.978, 2.371, 0.132, slate)
  for (const s of [-1, 1]) {
    const u = x + s * 0.454
    k.box(u, 1.146, 0.212, 0.879, 2.209, 0.036, '#d4d9d8')
    panel(k, u, 1.462, 0.234, 0.656, 1.383, 'glass:#485457')
    k.box(x + s * 0.126, 1.095, 0.282, 0.041, 0.469, 0.069, 'metal:#bfc1bb')
    panel(k, u, 0.194, 0.234, 0.792, 0.206, edge)
  }
  k.box(x, 2.501, 0.488, 2.634, 0.12, 1.165, edge)
  for (const s of [-1, 1]) k.rod(x + s * 1.04, 2.864, 0.079, x + s * 1.04, 2.569, 0.869, 0.018, slate, 6)
}

// Alternating opaque, blue and reeded blocks in the October 2025 view.
function blockLights(k: Kit, x: number, head: number, rows: number) {
  const tints = ['glass:#a1bcb5', 'glass:#afc1cc', 'glass:#4362b1']
  k.box(x, head - 0.102 * rows, 0.107, 1.917, 0.204 * rows + 0.068, 0.085, white)
  for (let i = 0; i < 9; i++)
    for (let j = 0; j < rows; j++)
      panel(k, x + 0.204 * (i - 4), head - 0.204 * (j + 0.5), 0.153, 0.187, 0.187, tints[(i + j) % 3])
  k.box(x, head - 0.204 * rows - 0.036, 0.123, 1.943, 0.059, 0.217, edge)
}

// The 2025 room photograph looks out on the car park through a pair
// of glazed doors. The older photograph records the opposite wall.
function hireRoom(k: Kit) {
  const w = 7.12,
    d = 7.4
  const paint = 'render:#a4dfaf'
  k.box(0, 1.324, -d, w, 2.944, 0.094, paint)
  const oak = ['#9e703d', '#9c723e', '#ad854c', '#916739', '#95703d']
  for (let i = 0; i < 42; i++) {
    const x = ((i - 20.5) * w) / 42
    for (let j = 0; j < 4; j++) {
      const start = j === 0 ? 0 : 1.85 * j - 0.29 * (i % 3)
      const end = j === 3 ? d : 1.85 * (j + 1) - 0.29 * (i % 3)
      sheet(
        k,
        [
          [x - w / 84, 0, -start],
          [x + w / 84, 0, -start],
          [x + w / 84, 0, -end],
          [x - w / 84, 0, -end],
        ],
        oak[(i * 7 + j * 3 + i * j) % oak.length]
      )
    }
  }
  k.box(0, 0.011, -0.67, 1.8, 0.012, 0.987, '#363d4b')
  for (const s of [-1, 1]) {
    k.box((s * w) / 2, 1.311, -d / 2, 0.124, 2.978, d, paint)
    k.box(s * (w / 2 - 0.075), 0.074, -d / 2, 0.041, 0.158, d, white)
    k.box(s * (w / 2 - 0.092), 0.355, 1.064 - d, 0.069, 0.453, 1.349, '#dad8cd')
    for (let i = 0; i < 3; i++)
      k.box(s * (w / 2 - 0.134), 0.537 - i * 0.026, 1.065 - d, 0.012, 0.015, 1.24, '#686966')
  }
  k.box(3.472, 1.312, -2.914, 0.092, 1.124, 2.519, '#777e80')
  k.box(3.412, 1.312, -2.914, 0.041, 1.041, 2.433, '#e2eae6')
  k.box(3.381, 1.376, -0.918, 0.18, 0.529, 0.846, '#23282c', 0, 0.249)
  for (const z of [-2.17, -3.66]) {
    k.box(3.454, 2.161, z, 0.12, 0.389, 0.618, white)
    for (let j = 0; j < 8; j++) k.box(3.394, 2.163, z + 0.068 * (j - 3.5), 0.032, 0.304, 0.023, '#777a75')
  }
  k.box(0, 2.715, -d / 2, w, 0.099, d, '#dcd8cc')
  for (let i = 0; i < 12; i++) {
    const u = (i - 5.5) * 0.602
    k.box(u, 2.66, -d / 2, 0.019, 0.017, d, '#a99e8f')
    k.box(0, 2.66, u - d / 2, w, 0.017, 0.019, '#aaa193')
  }
  for (const z of [-1.29, -4.302, -6.111])
    for (const x of [-1.806, 0, 1.806]) k.box(x, 2.646, z, 0.564, 0.023, 0.564, 'light:#faf8df')
  for (const x of [-2.735, -0.427, 0.427, 1.677]) {
    k.box(x, 1.029, -d + 0.058, 0.923, 2.088, 0.093, '#c3bdae')
    k.box(x, 1.012, -d + 0.12, 0.826, 2.024, 0.049, white)
    panel(k, x, 0.079, -d + 0.146, 0.815, 0.158, 'metal:#b2afb0')
    k.box(x + (x < 0 ? 0.29 : -0.29), 1.038, -d + 0.167, 0.156, 0.031, 0.048, slate)
  }
  for (const y of [0.613, 1.539]) panel(k, -2.557, y, -d + 0.149, 0.131, 0.719, 'glass:#aabebb')
  panel(k, -1.934, 1.522, -d + 0.141, 0.825, 1.034, 'glass:#adc2cb')
  panel(k, -0.427, 0.571, -d + 0.156, 0.284, 0.325, slate)
  panel(k, 1.677, 2.303, -d + 0.081, 0.797, 0.37, '#272c2c')
  for (let i = 0; i < 5; i++)
    k.box(3.486, 0.352 + i * 0.422, -6.907, 0.041, 0.411, 0.452, i % 2 ? '#bedaeb' : '#aacdda')
  // Closed access, with glass down to the low door rails.
  k.box(0, -0.126, 0, w, 0.248, 0.182, 'castConcrete:#909698')
  k.box(0, 3.739, 0, w, 2.69, 0.187, skin)
  for (const s of [-1, 1]) {
    k.box(s * 2.243, 1.204, 0, 2.636, 2.427, 0.154, skin)
    k.box(s * 2.243, 0.074, 0, 2.636, 0.158, 0.187, 'castConcrete:#8f9090')
    blockLights(k, 2.251 * s, 2.387, 3)
    k.box(s * 0.915, 1.084, 0.056, 0.081, 2.195, 0.121, white)
    k.box(s * 0.039, 1.082, 0.067, 0.071, 2.143, 0.113, 'metal:#b7c2bf')
    k.box(s * 0.159, 1.046, 0.181, 0.026, 0.28, 0.032, edge)
    for (const y of [0.906, 1.186]) k.box(s * 0.112, y, 0.142, 0.121, 0.026, 0.119, edge)
    k.box(s * 0.116, 1.406, 0.117, 0.135, 0.156, 0.014, '#24458d')
    panel(k, s * 0.116, 1.403, 0.125, 0.016, 0.084, white)
  }
  for (const y of [0.061, 2.111]) k.box(0, y, 0.056, 1.849, 0.106, 0.138, 'metal:#aeb9b8')
  blockLights(k, 0, 2.387, 1)
  panel(k, 0, 1.079, 0.039, 1.812, 2.067, 'plateGlass:#a9c2c2')
}

function hall(k: Kit) {
  covering(k, 0, end + 0.322, 10.441, 1)
  // Roof penetrations and flashings visible in the council drone view.
  for (const z of [3.041, 5.236]) {
    k.cyl(8.924, height(z) + 0.132, z, 0.082, 0.082, 0.342, edge, 8)
    k.cyl(8.924, height(z) + 0.286, z, 0.133, 0.118, 0.056, white, 8)
  }
  face(k, 0, end, deep)
  face(k, 0, 6.942, 0)
  face(k, 14.058, end, 0)
  k.at(10.5, 0.027, 0, Math.PI, () => hireRoom(k))
  k.at(0, 0, 0, Math.PI, () => {
    entrance(k, -2.571)
    k.box(-2.571, 3.19, 0.093, 3.376, 0.496, 0.109, '#324d60')
    k.sign(-2.571, 3.195, 0.152, 3.172, 0.388, 'Sports Pavilion', '#324d60', white, 0, {
      font: 'Arial,sans-serif',
    })
    k.at(0, 0, 0.095, 0, () => glazed(k, -5.221, 1.544, 1.236, 0.688, { frame: white, sill: '' }))
  })
  k.at(end, 0, 0, Math.PI / 2, () => {
    // With +Z out east, local x runs northward along this wall.
    k.at(0, 0, 0, Math.PI, () => endWall(k, 0, deep))
    k.box(-8.183, 1.031, 0.055, 1.071, 2.078, 0.141, slate)
    k.box(-8.183, 1.018, 0.132, 0.946, 1.993, 0.069, '#bdc6c6')
    k.box(-8.183, 1.027, 0.182, 0.751, 0.043, 0.052, slate)
    k.at(0, 0, 0.046, 0, () => glazed(k, -3.495, 1.734, 1.936, 0.767, { frame: white, lights: 3, sill: '' }))
  })
  k.at(0, 0, deep + 0.08, 0, () => {
    glazed(k, 7.288, 1.474, 1.92, 1.098, { frame: white, lights: 3, sill: '' })
    k.box(13.278, 0.67, 0.204, 1.133, 1.414, 0.424, 'metal:#cbd4d6')
    for (let i = 0; i < 9; i++) panel(k, 13.279, 0.686 + i * 0.062, 0.418, 0.91, 0.026, '#88939a')
    for (const x of [0.19, 6.079, 14.371]) k.cyl(x, 1.766, 0.071, 0.056, 0.056, 3.93, 'enamel:#536876', 8)
  })
}

export default {
  id: 'w262226522',
  name: 'Orchard Park Sports Centre',
  aliases: ['Orchard Park Sports Pavilion', 'Orchard Park Sports Ground'],
  view: [-143.4, -3406.8, -151.39, -3398.29, 2.203],
  wall: skin,
  roof: metal,
  eaves: 3.69,
  roofRise: 1.42,
  mass: (k, site) => inPavilion(k, site, () => hall(k)),
} satisfies BuildingDetail
