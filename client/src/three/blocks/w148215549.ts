import { ShapeUtils, Vector2 } from 'three'
import { foundationLevel, wallFooting } from '../foundations'
import type { Kit } from '../kit'
import { arch, elevation, panel } from './queensEast'
import type { BuildingDetail, Elevation } from './types'

// Basil Spence, 1959–60. The garden photograph after the 2024–25
// refurbishment shows the new shutters and lift, and an open stair bay.
// https://history.queens.cam.ac.uk/college/buildings/erasmus-building-history
const brick = 'brick:#bb9f8a',
  pier = 'brick:#936b60'
const stone = 'stone:#ddb785',
  buff = 'portland:#cbaa7d',
  concrete = 'stone:#d5cfc1'
const steel = 'metal:#474647',
  glass = 'glass:#394449',
  copper = 'metal:#59a5a8'
const soffit = 3.282,
  sill = 3.888,
  parapet = 12.261,
  height = 13.425
const floors = [4.012, 6.854, 9.696]
const shutters = ['#924341', '#7b9f8b', '#d2a951']
const garden = [
  [0, 1, 1, 2, 2, 0],
  [1, 0, 2, 0, 2, 1],
  [0, 2, 0, 1, 2, 0],
]
const darkBrick = 'brick:#633e37'

function light(k: Kit, x: number, y: number, w: number, h: number, n: number) {
  k.box(x, y, 0.026, w + 0.111, h + 0.119, 0.087, steel)
  panel(k, x, y, 0.078, w, h, glass)
  for (let i = 1; i < n; i++) panel(k, x + w * (i / n - 0.5), y, 0.09, 0.047, h, 'metal:#88827b')
  k.box(x, y - h / 2 - 0.039, 0.055, w + 0.151, 0.052, 0.125, 'metal:#837d71')
}

function sash(k: Kit, x: number, y: number, w: number, side: number, index: number, colour: string) {
  light(k, x, y, w, 1.092, 2)
  const width = w * [0.273, 0.492, 0.367, 0.641][index % 4]
  const at = x + (side * (w - width)) / 2
  k.box(at, y, 0.104, width, 1.059, 0.047, colour)
  // Louver blades use strips of surface, sharing the same frame.
  for (let i = -3; i <= 3; i++) panel(k, at, y + i * 0.124, 0.138, width - 0.076, 0.026, '#75634c')
  k.box(at - (side * (width - 0.04)) / 2, y, 0.146, 0.046, 1.062, 0.042, steel)
}

function bedrooms(k: Kit, start: number, pitch: number, count: number) {
  for (let j = 0; j < 3; j++) {
    const y = floors[j]
    for (let i = 0; i <= count; i++) {
      const x = start + i * pitch
      for (const s of [-1, 1]) {
        const u = x + s * 0.242
        k.box(u, y + 0.949, 0.021, 0.245, 1.935, 0.082, steel)
        panel(k, u, y + 0.953, 0.074, 0.163, 1.804, i % 2 ? 'glass:#485459' : 'glass:#293337')
      }
      if (i === count) continue
      const side = (i + j) % 2 ? -1 : 1
      const w = pitch * 0.558
      const centre = x + pitch / 2 - side * (pitch / 2 - w / 2 - 0.342)
      const colour = shutters[count === 6 ? garden[j][i] : (i + j) % 3]
      sash(k, centre, y + 1.333, w, -side, i + 3 * j, colour)
    }
  }
}

function stoneEnd(k: Kit, w: number) {
  k.box(0, (sill + height) / 2, 0.009, w, height - sill, 0.112, stone)
  k.at(0, 0, 0.071, 0, () => {
    const stair = -1.324
    k.box(stair, 8.602, 0.034, 1.266, 9.497, 0.089, steel)
    for (let j = 0; j < 9; j++) panel(k, stair, 4.443 + j * 1.041, 0.089, 0.932, 0.952, 'glass:#58646a')
    for (const s of [-1, 1]) k.box(stair + s * 0.638, 8.611, 0.05, 0.084, 9.527, 0.151, 'metal:#79614c')
    light(k, 1.268, 5.503, 1.888, 1.089, 2)
    light(k, 2.801, 7.128, 0.986, 0.503, 1)
    light(k, 2.801, 8.476, 0.986, 1.768, 1)
    light(k, 0.833, 9.233, 0.939, 0.584, 1)
    light(k, 0.833, 11.319, 0.939, 1.719, 1)
    light(k, 2.782, 11.724, 1.039, 0.368, 1)
  })
}

function roofGarden(k: Kit) {
  const z = -3.688
  // The open concrete pergola follows the bedroom divisions below it.
  for (const d of [-1.32, -5.384]) k.box(13.758, 14.602, d, 24.546, 0.532, 0.212, concrete)
  for (let j = 0; j <= 5; j++) {
    const x = 3.834 + j * 4.505
    for (const d of [-1.32, -5.384]) k.box(x, 13.702, d, 0.207, 2.006, 0.232, concrete)
    k.box(x, 14.454, -3.364, 0.158, 0.229, 4.165, concrete)
  }
  // Copper roof housing of staircase K, set behind the parapet.
  k.box(29.051, 14.192, z - 1.044, 5.232, 2.712, 5.014, brick)
  k.box(29.051, 15.829, z - 1.044, 5.484, 0.713, 5.276, copper)
  k.box(29.051, 16.195, z - 1.044, 5.596, 0.098, 5.384, 'metal:#468689')
  k.box(30.011, 14.41, z + 1.49, 2.945, 1.96, 0.121, 'glass:#647479')
  for (const d of [-2.493, -0.474, 2.472]) k.box(29.051 + d, 14.207, z + 1.523, 0.168, 2.59, 0.236, concrete)
  for (let i = -3; i <= 3; i++)
    k.box(29.051 + i * 0.682, 15.832, z + 1.634, 0.032, 0.719, 0.059, 'metal:#4a888e')
}

function lobby(k: Kit, x: number, z: number, w: number) {
  k.box(x, 1.821, z, w, 3.045, 0.167, 'glass:#39474c')
  for (let i = -2; i <= 2; i++) k.box(x + (i * w) / 4, 1.788, z, 0.083, 3.065, 0.256, steel)
  k.box(x, 2.58, z, w, 0.076, 0.242, steel)
  k.box(x, 0.581, z, w, 0.498, 0.262, buff)
  for (const s of [-1, 1]) k.box(x + s * 0.127, 1.41, z + 0.145, 0.043, 0.389, 0.07, concrete)
}

// Local X starts at the north end and advances south along the garden.
// The irregular L has a deep overhang, brick blades and a recessed lobby.
function undercroft(k: Kit) {
  const tall = soffit - 0.125
  for (let i = 0; i < 7; i++) {
    const depth = i === 6 ? 4.425 : 5.421
    k.box(3.834 + i * 4.505, 0.164 + tall / 2, -depth / 2 - 0.306, 0.788, tall, depth, pier)
  }
  k.box(6.047, 1.74, -4.828, 4.274, tall, 0.563, buff)
  k.box(14.201, 0.732, -5.108, 12.641, 1.099, 0.237, buff)
  lobby(k, 10.51, -5.27, 3.806)
  // 2025 lift and the two enclosures on the Friars’ Court side.
  k.box(24.47, 1.739, -4.354, 3.237, tall, 5.474, pier)
  k.box(3.294, 1.739, -7.629, 5.376, tall, 3.072, pier)
  k.box(18.032, 1.739, -5.417, 8.522, tall, 1.372, buff)
  for (const x of [26.78, 31.229, 35.694]) k.box(x, 1.738, -8.526, 0.798, tall, 3.985, pier)
  k.at(30.974, 0, -10.643, Math.PI, () => lobby(k, 0, 0, 5.253))
  lobby(k, 28.515, -4.293, 3.675)
  for (const z of [2.476, 7.919]) k.box(35.824, 1.739, z, 6.435, tall, 0.847, pier)
  k.box(35.824, 1.739, 5.211, 0.493, tall, 5.685, pier)
  // A small arch faces the lawn between the two end piers.
  k.at(32.593, 0, 2.906, 0, () => {
    panel(k, 2.413, 1.145, 0.013, 1.114, 1.862, '#392a25')
    arch(k, 2.413, 2.076, 0.557, 0.533, 0.013, 0.124, darkBrick, '#392a25', 0.041)
  })
}

function upper(k: Kit, f: Elevation, index: number, base: number) {
  const w = f.w
  // The collision map closes the pilotis. A low capped edge preserves
  // views through the bay without presenting an open walking route.
  const seat = index >= 13 ? 0.298 : 0.536
  k.box(0, (base + seat) / 2, -0.186, w + 0.021, seat - base, 0.395, pier)
  k.box(0, seat + 0.025, -0.182, w + 0.04, 0.092, 0.453, '#926748')
  // The facing drops below the underside of the slab as a drip edge.
  const drip = soffit - 0.043
  k.box(0, (drip + sill) / 2, -0.098, w + 0.032, sill - drip, 0.222, buff)
  k.box(0, sill, -0.079, w + 0.034, 0.074, 0.239, concrete)
  k.box(0, (sill + parapet) / 2, -0.108, w + 0.026, parapet - sill, 0.216, brick)
  k.box(0, (parapet + height) / 2, -0.097, w + 0.028, height - parapet, 0.21, 'stone:#b99a73')
  k.box(0, height - 0.011, -0.093, w + 0.041, 0.062, 0.259, 'stone:#a08565')
  switch (index) {
    case 15:
      bedrooms(k, 3.834 - w / 2, 4.505, 6)
      k.at(-w / 2, 0, 0, 0, () => {
        undercroft(k)
        roofGarden(k)
      })
      break
    case 14:
      for (const y of floors) light(k, -1.473, y + 1.313, 5.721, 0.568, 5)
      break
    case 13:
      stoneEnd(k, w)
      break
    case 12:
      bedrooms(k, 4.546 - w / 2, 4.221, 4)
      break
    case 9:
      bedrooms(k, 4.752 - w / 2, 3.917, 3)
      break
    case 7:
      for (const y of floors) light(k, -0.522, y + 1.276, 0.218, 1.41, 1)
      break
    case 6:
      for (const y of floors) light(k, 0.441, y + 1.309, 6.424, 0.535, 6)
      break
    case 1:
      // The other stair sits just beyond the gable of Friars’.
      k.box(0.371, 8.124, 0.033, 2.684, 8.321, 0.119, steel)
      for (const y of floors) panel(k, 0.371, y + 1.271, 0.104, 2.533, 2.417, 'glass:#52646a')
      k.box(0.371, 8.124, 0.108, 0.108, 8.338, 0.083, steel)
      break
    case 0:
      for (const y of floors) light(k, -2.608, y + 1.39, 2.431, 0.603, 3)
  }
}

export default {
  id: 'w148215549',
  name: 'Erasmus garden front at Queens’ College',
  view: [-186.534, 110.069, -157.82, 108.04, 6.63],
  wall: brick,
  roof: 'metal:#737673',
  eaves: height,
  roofRise: 0,
  mass(k, b) {
    // Combine near-collinear pieces of the south and court walls.
    const corners = [15, 14, 13, 12, 9, 7, 6, 4, 3, 2, 1, 0]
    const points = corners.map((i) => b.points[i])
    const level = foundationLevel(b)
    for (let i = 0; i < points.length; i++) {
      const a = points[i],
        end = points[(i + 1) % points.length]
      const base = k.scope === 'building' ? 0 : wallFooting(a, end, level, 0)
      elevation(k, a, end, height, (f) => upper(k, f, corners[i], base))
    }
    const point = (i: number, h: number): [number, number, number] => [points[i][0], h, points[i][1]]
    for (const [a, c, d] of ShapeUtils.triangulateShape(
      points.map((p) => new Vector2(...p)),
      []
    )) {
      k.tri(point(a, 0.198), point(d, 0.198), point(c, 0.198), 'flags:#b1a18e')
      k.tri(point(a, soffit), point(c, soffit), point(d, soffit), 'stone:#b6ae96')
      k.tri(point(a, height - 0.158), point(d, height - 0.158), point(c, height - 0.158), 'metal:#737673')
    }
    return true
  },
} satisfies BuildingDetail
