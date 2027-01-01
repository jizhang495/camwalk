import type { Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { beam } from '../regional/conduitShell'
import { carPark } from '../regional/places/plans/scienceParkEastYard'
import { charcoal, silver } from './scienceParkOfficeParts'
import { guard } from './trinityCentreParts'
import type { BuildingDetail } from './types'

// Beside the turn to 163. The TL4560 returns describe one open deck
// and a central incline from west to east, parallel to w125505907.
const concrete = 'castConcrete:#a39f97',
  asphalt = 'asphalt:#948f8a'
const paint = 'marking:#efece4',
  warning = 'marking:#e0ba65',
  h = 2.744,
  width = 48.2,
  depth = 40.12
function ramp(k: Kit) {
  const start = 16.86,
    end = 37.049,
    front = -14.558,
    back = -22.738
  const slab = (l: number, r: number, a: number, b: number) => {
    k.box((l + r) / 2, h - 0.142, (a + b) / 2, r - l, 0.27, b - a, concrete)
    k.box((l + r) / 2, h - 0.021, (a + b) / 2, r - l, 0.042, b - a, asphalt)
  }
  slab(0, width, -depth, back)
  slab(0, width, front, 0)
  slab(0, start, back, front)
  slab(end, width, back, front)
  const middle = (back + front) / 2
  beam(k, [start, 0.114, middle], [end, h - 0.086, middle], 0.176, front - back, asphalt)
  beam(k, [start, 0.213, middle], [end, h + 0.016, middle], 0.011, 0.087, paint)
  for (const z of [front - 0.101, back + 0.101])
    beam(k, [start, 0.254, z], [end, h + 0.057, z], 0.167, 0.211, concrete)
  guard(
    k,
    [
      [end, back],
      [start, back],
      [start, front],
      [end, front],
    ],
    h
  )
}

function bays(k: Kit, x: number, z: number, yaw: number, count: number) {
  k.at(x, 0, z, yaw, () => {
    for (let i = 0; i <= count; i++) k.box(i * 2.465, 0.011, 2.35, 0.081, 0.013, 4.747, paint)
    k.box(count * 1.2325, 0.01, 0, count * 2.465, 0.012, 0.073, paint)
  })
}

function lines(k: Kit) {
  bays(k, 42.551, -35.132, Math.PI, 15)
  bays(k, 4.985, -34.793, -Math.PI / 2, 12)
  bays(k, 43.088, -5.249, Math.PI / 2, 12)
  bays(k, 12.149, -5.001, 0, 12)
  for (const [x, z, yaw] of [
    [8.814, -29.127, 0],
    [17.121, -31.578, -Math.PI / 2],
    [39.419, -10.494, Math.PI],
  ]) {
    k.at(x, 0.016, z, yaw, () => {
      k.box(0, 0, 0, 0.156, 0.01, 2.294, paint)
      k.tri([-0.408, 0, -0.456], [0.408, 0, -0.456], [0, 0, -1.458], paint)
    })
  }
}

function stair(k: Kit) {
  k.box(2.81, 2.437, -2.163, 5.176, 5.526, 4.07, 'ribbedMetal:#757a78')
  k.box(2.814, 5.279, -2.155, 5.524, 0.233, 4.329, concrete)
  k.box(2.806, 2.417, -0.115, 4.273, 4.847, 0.122, 'glass:#414e52')
  for (let i = 0; i <= 4; i++) k.box(0.696 + 1.05 * i, 2.416, -0.054, 0.079, 4.843, 0.076, silver)
  for (const y of [0.148, 2.24, 2.761, 4.817]) k.box(2.806, y, -0.065, 4.257, 0.085, 0.099, silver)
  k.box(4.189, 1.147, 0.015, 0.976, 2.302, 0.092, charcoal)
  k.box(4.193, 1.548, 0.066, 0.688, 1.128, 0.044, 'glass:#536068')
  k.box(3.85, 1.074, 0.116, 0.042, 0.338, 0.055, silver)
  // Elevated dark panels are visible above the corner room on page 12.
  for (const x of [1.202, 4.423]) {
    k.box(x, 5.638, -0.748, 0.085, 0.567, 0.082, charcoal)
    k.box(x, 6.047, -3.462, 0.084, 1.403, 0.092, charcoal)
  }
  k.at(2.792, 6.299, -2.116, -0.013, () => {
    for (let i = 0; i < 3; i++)
      for (let j = -1; j <= 1; j++) {
        const z = (i - 1) * 1.073
        k.box(j * 1.307, -z * 0.309, z, 1.28, 0.061, 1.089, 'glass:#334361', 0.3)
      }
  })
}

function edge(k: Kit, w: number, entrance = false) {
  const left = entrance ? 11.167 : 0.179
  k.box((left + w) / 2, 0.077, 0.01, w - left, 0.577, 0.191, concrete)
  for (const y of [0.563, 0.947]) k.box((left + w) / 2, y, 0, w - left, 0.097, 0.134, silver)
  k.box(w / 2, 2.538, 0, w, 0.333, 0.242, silver)
  for (let i = 0; i <= Math.round((w - left) / 5.42); i++) {
    const x = left + ((w - left - 0.271) * i) / Math.round((w - left) / 5.42)
    k.box(x, 1.28, 0, 0.231, 2.618, 0.286, concrete)
    k.box(x, 2.244, 0, 0.419, 0.324, 0.372, concrete)
  }
}

function structure(k: Kit) {
  k.box(width / 2, -0.163, -depth / 2, width, 0.591, depth, asphalt)
  ramp(k)
  for (const x of [5.764, 13.94, 22.146, 30.352, 38.558, 43.314]) {
    for (const z of [-5.072, -14.021, -23.351, -34.967]) {
      k.box(x, 1.297, z, 0.296, 2.429, 0.295, concrete)
      k.box(x, 0.621, z, 0.32, 0.642, 0.323, 'enamel:#c19542')
    }
  }
  for (const z of [-5.049, -14.029, -23.373, -34.963]) {
    k.box(width / 2, 2.361, z, width, 0.297, 0.303, concrete)
    for (let i = 0; i < 5; i++) k.box(9.27 + i * 7.826, 2.193, z, 1.332, 0.051, 0.118, 'light:#eee8d9')
  }
  k.at(0, 0, -0.126, 0, () => edge(k, width, true))
  k.at(width, 0, -depth + 0.126, Math.PI, () => edge(k, width))
  k.at(0.167, 0, -depth, -Math.PI / 2, () => edge(k, depth))
  k.at(width - 0.167, 0, 0, Math.PI / 2, () => edge(k, depth))
  // A lowered arm stays on the inside of the existing solid footprint.
  k.box(5.756, 0.719, -0.339, 0.297, 1.176, 0.392, 'enamel:#e6bb69')
  k.box(8.391, 0.997, -0.328, 5.33, 0.114, 0.089, 'enamel:#eceae2')
  for (let i = 0; i < 12; i++) k.box(5.947 + 0.438 * i, 0.997, -0.277, 0.196, 0.118, 0.018, 'enamel:#a04335')
  guard(
    k,
    [
      [0.156, -4.267],
      [0.156, -39.974],
      [48.044, -39.974],
      [48.044, -0.172],
      [5.418, -0.172],
    ],
    h
  )
  k.at(0, 0.136, 0, 0, () => lines(k))
  k.at(0, h, 0, 0, () => lines(k))
  k.box(3.176, h + 0.098, -36.975, 2.921, 0.211, 2.648, concrete)
  k.box(3.176, h + 0.207, -36.975, 2.742, 0.034, 2.467, 'aggregate:#584c3e')
  leafyShrub(k, [3.188, h + 0.219, -36.957], 2.034, 1.093, foliage('#5c743e'), { seed: 1.89, cards: 32 })
  for (const x of [1.234, 4.976]) k.box(x, h + 0.015, -37.195, 0.104, 0.011, 4.305, warning)
  stair(k)
}

export default {
  id: 'w60776755',
  name: 'Parking deck by 163 Cambridge Science Park',
  view: [2193.03, -3222.92, 2195.35, -3234.48, 2.041],
  eaves: h,
  roofRise: 0,
  wall: concrete,
  roof: asphalt,
  mass(k) {
    k.at(...carPark, () => structure(k))
    return true
  },
} satisfies BuildingDetail
