import type { Kit } from '../kit'
import { ceiling } from './sciencePark300Parts'

const wall = 'render:#edece7'
const tile = ['matte:#93918f', 'matte:#878584', 'matte:#999797', 'matte:#8e8b89']

// The letting view shows an empty column grid, replacement carpet
// tiles and a suspended ceiling. Keep the fitted floor free of desks.
export function suite(k: Kit) {
  const w = 25.46,
    d = 20.846
  for (let i = 0; i < 19; i++)
    for (let j = 0; j < 15; j++) {
      const x = 8.489 + (w * i) / 19,
        z = (d * j) / 15
      k.box(x + w / 38, -0.049, z + d / 30, w / 19, 0.098, d / 15, tile[(i * 13 + j * 7 + i * j) % 4])
      if ((i * 11 + j * 19) % 27 === 2) k.box(x + 0.451, 0.003, z + 0.568, 0.363, 0.009, 0.287, 'metal:#7e7d7d')
    }
  k.at(8.489, 0, d, 0, () => ceiling(k, w, d, 9, 6))
  k.box(8.608, 1.364, 10.347, 0.179, 2.742, 20.808, wall)
  k.box(21.228, 1.364, 20.607, 25.381, 2.742, 0.166, wall)
  k.box(34.989, 0.441, 10.466, 2.394, 0.882, 7.856, wall)
  k.box(34.989, 2.766, 10.466, 2.394, 0.202, 7.856, wall)
  for (const z of [6.863, 14.041]) k.box(34.963, 1.368, z, 2.337, 2.762, 0.129, wall)
  for (const [x, z] of [
    [24.19, 12.215],
    [23.84, 8.264],
    [23.49, 4.313],
    [26.55, 3.41],
    [30.43, 2.066],
    [32.866, 1.366],
    [18.825, 4.115],
    [18.825, 8.315],
    [13.757, 4.114],
  ]) {
    k.box(x, 1.382, z, 0.428, 2.764, 0.427, wall)
    k.box(x, 0.044, z, 0.458, 0.088, 0.467, 'matte:#dbd9d2')
    k.box(x, 0.339, z + 0.216, 0.121, 0.054, 0.011, 'metal:#aca7a0')
  }
  k.box(32.951, 2.722, 10.375, 0.126, 0.053, 20.241, 'ribbedMetal:#726c68')
}
