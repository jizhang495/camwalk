import type { Kit } from '../kit'
import { bistro, cup } from './shopProps'

// The striped booth turns the corner below the hanging spheres. The rear
// partition and the change of floor level towards the river are estimates.
// https://www.prezzo.co.uk/restaurants/cambridge/
const blue = '#264a83',
  wine = '#873440',
  wood = '#5d3825',
  cream = '#f4e7d7',
  metal = 'metal:#372c29'

function seat(k: Kit, length: number) {
  const n = Math.round(length / 0.124)
  k.box(0, 0.213, 0, length, 0.434, 0.505, '#b68860')
  k.box(0, 0.466, 0, length, 0.147, 0.569, wine)
  k.box(0, 0.846, 0.207, length, 0.672, 0.151, cream, -0.114)
  k.at(0, 0.846, 0.207, 0, () => {
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) * length) / n - length / 2, -0.009, -0.076, 0.061, 0.673, 0.013, blue, -0.114)
  })
}

function dinner(k: Kit) {
  k.cyl(0, 0.045, 0, 0.224, 0.252, 0.044, metal, 9)
  k.cyl(0, 0.38, 0, 0.043, 0.043, 0.702, metal, 7)
  k.box(0, 0.744, 0, 0.762, 0.045, 0.612, '#eee4d2')
  for (const [i, colour] of ['#dd7754', '#5ba097'].entries()) {
    cup(k, 0.18 + i * 0.068, 0.835, 0.09, 0.027, 0.037, 0.132, colour, 6)
    cup(k, 0.18 + i * 0.068, 0.907, 0.09, 0.014, 0.018, 0.052, colour, 6)
  }
  // Bentwood chair with three narrow slats and a red cushion.
  for (const s of [-1, 1]) {
    k.box(s * 0.17, 0.226, -0.379, 0.051, 0.455, 0.039, wood)
    k.box(s * 0.177, 0.434, -0.746, 0.037, 0.854, 0.042, wood, 0.071)
  }
  k.box(0, 0.448, -0.559, 0.429, 0.082, 0.412, wine)
  k.box(0, 0.863, -0.776, 0.443, 0.078, 0.042, wood)
  for (const x of [-0.098, 0, 0.098]) k.box(x, 0.683, -0.762, 0.033, 0.366, 0.038, wood, 0.071)
  k.cyl(0, 2.692, 0, 0.009, 0.009, 1.042, metal, 6)
  k.cyl(0, 2.211, 0, 0.033, 0.033, 0.101, metal, 6)
  k.ball(0, 2.058, 0, 0.148, 0.148, 0.148, 'light:#ffe5ac')
}

function booth(k: Kit, count: number) {
  seat(k, count * 1.131)
  for (let i = 0; i < count; i++) k.at((i - (count - 1) / 2) * 1.131, 0, -0.661, 0, () => dinner(k))
}

export function prezzoRoom(k: Kit) {
  const plaster = 'matte:#ead9c6',
    floor = 'stone:#cabba4'
  k.box(5.71, 0.019, -3.106, 11.382, 0.056, 6.147, floor)
  k.box(2.86, -0.239, -10.272, 5.856, 0.05, 7.877, floor)
  for (const z of [-6.203, -6.313]) k.box(2.861, -0.132, z, 5.854, z > -6.28 ? 0.326 : 0.132, 0.111, wood)
  k.box(5.716, 3.303, -7.123, 11.496, 0.113, 14.225, plaster)
  k.box(11.334, 1.597, -3.084, 0.109, 3.283, 6.119, plaster)
  k.box(8.572, 1.614, -6.129, 5.615, 3.286, 0.137, plaster)
  k.box(5.797, 1.51, -10.123, 0.111, 3.553, 8.111, plaster)
  k.box(2.84, 1.51, -14.214, 5.974, 3.555, 0.14, plaster)
  k.at(2.379, 0.052, -0.441, 0, () => booth(k, 3))
  k.at(0.438, 0.052, -2.361, -Math.PI / 2, () => booth(k, 2))
  k.at(9.496, 0.052, -0.443, 0, () => booth(k, 2))
  // Blue capping on the low red tiled partitions.
  for (const [x, z] of [
    [3.826, -4.235],
    [9.116, -4.391],
  ]) {
    k.box(x, 0.67, z, 2.516, 1.244, 0.143, '#832f37')
    k.box(x, 1.291, z, 2.601, 0.092, 0.207, blue)
    for (let j = 0; j < 6; j++) k.box(x, 0.232 + j * 0.178, z, 2.469, 0.015, 0.153, '#d3b8a3')
    k.at(x, 0.052, z + 0.427, Math.PI, () => booth(k, 2))
  }
  for (const z of [-5.183, -7.531, -9.743, -11.935]) {
    const y = z < -6 ? -0.211 : 0.048
    k.at(1.572, y, z, Math.PI / 2, () => bistro(k, wood, wine))
    if (z < -6) k.at(4.284, y, z, Math.PI / 2, () => bistro(k, wood, wine))
  }
  k.at(4.391, -0.211, -13.662, Math.PI, () => booth(k, 2))
  for (const x of [7.134, 9.397]) {
    k.box(x, 1.992, -6.01, 1.302, 0.955, 0.104, wood)
    k.box(x, 1.992, -5.95, 1.227, 0.879, 0.022, cream)
    for (let i = 0; i < 6; i++)
      k.box(x, 2.214 - i * 0.093, -5.925, i % 2 ? 0.736 : 0.957, 0.042, 0.013, x > 8 ? '#b44029' : '#494541')
  }
  for (const x of [2.234, 5.636, 9.252]) {
    k.box(x, 3.195, -3.327, 0.047, 0.071, 4.131, metal)
    for (const z of [-1.986, -3.245, -4.762]) k.cyl(x, 3.095, z, 0.048, 0.056, 0.146, metal, 7)
  }
}
