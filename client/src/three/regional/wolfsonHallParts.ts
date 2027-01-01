import type { Kit } from '../kit'
import { chair, table } from './girtonReading'
import { panel } from './hughesHall'
import { frame } from './wolfsonParts'
import { annexe, landing, recess, soffit } from './wolfsonHallPlan'
import { glass, hole } from './wychfieldParts'

// Below Wolfson's Dining Hall. The student building remains closed.
// The college gives the width of each entrance leaf and the step heights.
// The position of the walls inside and the number of fittings are estimates.
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-main-buildings
const height = soffit - landing,
  alloy = 'metal:#866a42',
  oak = 'wood:#995f38',
  bronze = 'matte:#46352a',
  granite = 'aggregate:#b9aea4'
function facing(k: Kit, a: number, b: number) {
  const n = Math.max(1, Math.round((b - a) / 0.82))
  k.box((a + b) / 2, height / 2, -0.087, b - a, height, 0.148, granite)
  for (let i = 1; i < n; i++) k.box(a + ((b - a) * i) / n, 1.316, -0.008, 0.014, 2.28, 0.012, '#766e63')
}

function glazing(k: Kit, a: number, b: number, lights: number, door = false) {
  const m = (a + b) / 2
  glass(k, hole(m, b - a, 0.008, 2.54), -0.064, {
    tint: 'plateGlass:#879390',
    frame: bronze,
    lights,
    bar: 0.061,
    bars: door ? [0.453, 0.847] : [0.848],
  })
  k.box(m, 0.085, 0, b - a, 0.167, 0.039, bronze)
  if (door) for (const s of [-1, 1]) k.box(m + s * 0.11, 1.11, 0.028, 0.028, 0.465, 0.088, alloy)
}

function wall(k: Kit, a: number, b: number) {
  k.box((a + b) / 2, 2.702, -0.054, b - a, height - 2.534, 0.16, bronze)
  k.box((a + b) / 2, 0.025, -0.016, b - a, 0.05, 0.123, '#746653')
}

// Foyer side-lights, pale outward leaf and glazed panels. The narrow
// bronze lines return over the exposed aggregate on both court sides.
function foyerFront(k: Kit, r: number) {
  wall(k, -r, r)
  const half = 1.11 / 2 + 0.052
  for (const s of [-1, 1]) {
    const a = s * (r - 2.64)
    facing(k, Math.min(s * r, a), Math.max(s * r, a))
    glazing(k, Math.min(s * 1.27, a), Math.max(s * 1.27, a), 3)
    glazing(k, Math.min(s * half, s * 1.27), Math.max(s * half, s * 1.27), 1)
  }
  glazing(k, -half, half, 1)
  k.box(0, 1.083, -0.015, 1.114, 2.109, 0.075, 'wood:#c88337')
  k.box(0.426, 1.158, 0.084, 0.038, 0.877, 0.084, alloy)
  k.box(0, 2.246, 0, 1.465, 0.115, 0.134, '#514a3b')
}
function courtWall(k: Kit, side: number) {
  const bay = (a: number, b: number, lights = 0, door = false) => {
    const [l, r] = side > 0 ? [a, b] : [-b, -a]
    if (lights) glazing(k, l, r, lights, door)
    else facing(k, l, r)
  }
  wall(k, side > 0 ? recess : annexe, side > 0 ? -annexe : -recess)
  bay(recess, 3.878, 2)
  bay(3.878, 6.54)
  bay(6.54, 7.53, 1)
  bay(7.53, 9.15)
  bay(9.15, 15.26, 5)
  bay(15.26, 17, 2, true)
  bay(17, 23.11, 5)
  bay(23.11, 24.03)
  bay(24.03, 25.2, 1)
  k.box(side * 25.009, 1.1, 0.024, 0.032, 0.563, 0.079, alloy)
  bay(25.2, -annexe)
}

// In 2020 the pigeonholes moved across the foyer from the Lodge.
// The low end of the counter is 73cm above the foyer floor.
// https://www.wolfson.cam.ac.uk/news/head-porter-mike-wignall-new-porters-lodge
function reception(k: Kit) {
  k.box(-3.56, 1.38, -5.569, 0.193, 2.761, 5.927, oak)
  k.box(-3.401, 1.061, -5.71, 0.219, 1.548, 3.58, '#372921')
  for (let i = 0; i <= 11; i++) k.box(-3.272, 1.061, -7.5 + i * 0.325, 0.052, 1.542, 0.026, oak)
  for (let i = 0; i <= 8; i++) k.box(-3.264, 0.29 + i * 0.192, -5.71, 0.046, 0.026, 3.614, oak)
  for (const d of [3.27, 7.97]) {
    k.box(-3.374, 1.545, -d, 0.112, 1.097, 0.654, frame)
    k.box(-3.307, 1.545, -d, 0.028, 1.005, 0.584, '#426778')
    for (let i = 0; i < 3; i++) k.box(-3.287, 1.795 - i * 0.181, -d, 0.015, 0.055, 0.419, '#c6beaa')
  }
  k.box(3.452, 0.516, -4.19, 3.517, 1.032, 0.693, oak)
  k.box(3.452, 1.055, -4.19, 3.667, 0.055, 0.811, '#cebda9')
  k.box(1.143, 0.702, -4.19, 1.079, 0.056, 0.753, '#cebda9')
  k.box(0.653, 0.344, -4.19, 0.098, 0.693, 0.672, oak)
  k.box(2.772, 1.211, -4.221, 0.081, 0.297, 0.064, frame)
  k.box(2.772, 1.42, -4.221, 0.602, 0.345, 0.071, '#272928')
  k.box(4.338, 0.698, -7.763, 3.45, 1.397, 0.558, oak)
  for (const x of [-1.41, 1.41]) k.cyl(x, 2.734, -5.41, 0.19, 0.19, 0.242, '#f0d7aa', 12)
}

// The Den's fluted red counter, suspended shelf and dark worktop.
// https://www.wolfson.cam.ac.uk/college-life/food
function den(k: Kit) {
  const red = 'matte:#8c2f28'
  k.box(0, 1.317, -1.291, 5.63, 2.635, 0.218, red)
  k.box(0, 0.514, 0, 4.08, 1.028, 0.769, red)
  for (let i = 0; i < 34; i++) panel(k, -2.003 + i * 0.12, -1.957 + i * 0.12, 0.048, 1.023, 0.398, '#b4493c')
  k.box(0, 1.058, 0, 4.159, 0.065, 0.826, frame)
  k.box(-2.459, 0.415, 0, 0.837, 0.834, 0.763, red)
  k.box(-2.459, 0.851, 0, 0.883, 0.038, 0.821, frame)
  for (const y of [1.229, 1.733]) k.box(0, y, -1.052, 4.775, 0.047, 0.254, frame)
  k.box(0, 2.164, 0, 4.1, 0.061, 0.363, alloy)
  for (const x of [-2, 0, 2]) k.box(x, 2.517, 0, 0.029, 0.719, 0.307, alloy)
  for (let i = -6; i <= 6; i++) {
    const x = 0.271 * i
    k.cyl(x, 1.887, -1.003, 0.026, 0.061, 0.267, i % 3 ? '#3a5145' : '#845733', 6)
    k.cyl(x, 2.027, 0, 0.023, 0.071, 0.201, 'metal:#b5ab97', 6)
  }
  for (const x of [-1.462, 0.618, 1.54]) {
    k.cyl(x, 2.276, 0, 0.113, 0.083, 0.161, frame, 7)
    k.ball(x, 2.392, 0.063, 0.273, 0.147, 0.157, '#617142')
  }
}

// The wall nearest the Lodge has brass strips and a trophy case.
// Two sets of windows look across the red pool table to the courts.
// https://www.wolfson.cam.ac.uk/news/students-lead-reburbishment-club-room
function club(k: Kit) {
  for (const d of [-5, -3, -1, 1, 3, 5]) {
    k.box(d, 1.439, 6.875, 0.024, 2.817, 0.029, alloy)
  }
  k.box(-3.579, 1.455, 6.717, 2.412, 1.234, 0.299, '#60432c')
  for (const x of [-4.315, -3.567, -2.811]) {
    k.cyl(x, 0.967, 6.514, 0.105, 0.147, 0.147, frame, 6)
    k.cyl(x, 1.188, 6.514, 0.036, 0.067, 0.301, alloy, 6)
    k.cyl(x, 1.479, 6.514, 0.174, 0.052, 0.318, 'metal:#b19c6a', 8)
  }
  k.box(0, 1.142, 6.842, 1.702, 2.276, 0.104, bronze)
  for (const x of [-0.41, 0.41]) k.box(x, 1.173, 6.768, 0.759, 2.016, 0.062, oak)
  for (const s of [-1, 1]) {
    for (const z of [-5.25, -1.75, 1.75, 5.25]) {
      k.box(s * 4.463, 1.432, z, 0.271, 2.864, 0.284, oak)
      k.box(s * 6.575, 1.712, z, 0.135, 0.411, 0.147, '#f2d8a1')
    }
    k.at(s * 4.463, 0, -3.31, 0, () => {
      table(k, 1.992, 0.89, oak, frame, 0.758)
      for (const x of [-0.54, 0.54])
        for (const j of [-1, 1]) k.at(x, 0, 0.654 * j, j === 1 ? Math.PI : 0, () => chair(k, '#ae7c4a', oak))
    })
    k.at(s * 4.58, 0, 3.021, Math.PI / 2, () => {
      k.cyl(0, 0.485, 0, 0.368, 0.361, 0.065, oak, 10)
      k.cyl(0, 0.223, 0, 0.039, 0.098, 0.468, frame, 7)
      for (const j of [-1, 1]) {
        const cloth = j < 0 ? '#a75f30' : '#864222'
        k.box(j * 0.91, 0.432, 0, 0.694, 0.182, 0.817, cloth)
        k.box(j * 1.202, 0.571, 0, 0.143, 0.923, 0.786, cloth)
        for (const z of [-0.344, 0.344]) k.box(j * 0.9, 0.364, z, 0.72, 0.624, 0.131, cloth)
      }
    })
  }
  k.box(0, 0.62, 0, 2.486, 0.343, 1.409, '#43241c')
  k.box(0, 0.797, 0, 2.346, 0.027, 1.267, '#8a1922')
  for (const s of [-1, 1]) {
    k.box(s * 1.213, 0.798, 0, 0.108, 0.104, 1.484, frame)
    k.box(0, 0.798, s * 0.68, 2.33, 0.104, 0.087, frame)
    for (const j of [-1, 1]) k.box(s * 0.873, 0.266, j * 0.485, 0.199, 0.565, 0.201, oak, 0, 0, s * 0.134)
  }
  k.rod(-0.959, 0.832, -0.434, 0.317, 0.832, -0.398, 0.017, '#ceb785', 5)
  k.at(0, 0, -5.45, 0, () => den(k))
}

export function hallRooms(k: Kit, width: number) {
  const r = width / 2 - recess
  k.at(width / 2, landing, 0, 0, () => {
    k.at(0, 0, -recess, 0, () => foyerFront(k, r))
    for (const side of [-1, 1]) k.at(side * r, 0, 0, (side * Math.PI) / 2, () => courtWall(k, side))
    k.box(0, -0.018, -5.712, 2 * r, 0.052, 6.853, '#a8a094')
    k.box(0, -0.018, -16.13, 2 * r, 0.051, 13.963, 'wood:#a67347')
    for (const z of [-9.15, -23.11]) k.box(0, 1.414, z, 2 * r, 2.884, 0.148, oak)
    k.box(0, 2.806, -15.76, 2 * r, 0.124, 27.238, '#c9bca5')
    reception(k)
    k.at(0, 0, -16.13, 0, () => club(k))
  })
}
