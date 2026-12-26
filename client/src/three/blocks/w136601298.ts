import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { hip, panel } from './pembrokeCourts'
import { cap, casement, metal, parryStone, reveal, sand, stair } from './pembrokeParry'

// Eric Parry Architects' garden and service elevations, Dirk Lindner
// photographs 014 and 001. Keep the tall stair glazing at the east joint.
// https://ericparryarchitects.co.uk/projects/pembroke-college-cambridge/
function garden(k: Kit, h: number) {
  stair(k, -7.599, 3.413, h)
  // The door is just to the right of the centreline of the stair glazing.
  k.box(-6.538, 1.363, 0.131, 1.227, 2.721, 0.047, metal)
  panel(k, -6.538, 1.42, 0.164, 1.106, 2.437, 'glass:#364140')
  k.box(-6.116, 1.141, 0.194, 0.042, 0.502, 0.064, 'metal:#b7b6a5')
  for (const x of [-3.899, 0.363, 2.807, 5.244, 7.706]) casement(k, x, 8.525, 1.066, 1.548)
  casement(k, -3.898, 5.173, 1.042, 2.462)
  for (const x of [-0.311, 2.5, 5.318, 8.126]) casement(k, x, 1.789, 1.804, 2.864, true)
  // Continuous garden-room glass under a projecting metal canopy.
  k.box(3.621, 5.312, 0.036, 11.147, 3.168, 0.095, reveal)
  for (let i = 0; i < 6; i++) {
    const a = -0.943 + 1.829 * i
    panel(k, a, 5.326, 0.094, 1.733, 2.963, i % 2 ? 'glass:#667a77' : 'glass:#506361')
    k.box(a, 5.331, 0.147, 0.074, 2.993, 0.112, metal)
    panel(k, a, 6.569, 0.162, 1.811, 0.075, metal)
  }
  k.box(3.633, 3.711, 0.469, 11.647, 0.158, 1.047, cap)
  k.box(3.633, 7.003, 0.681, 11.857, 0.212, 1.472, cap)
  k.box(3.633, 7.134, 0.715, 11.961, 0.061, 1.549, metal)
  for (let i = 0; i <= 6; i++) k.box(-1.821 + 1.814 * i, 5.321, 0.843, 0.077, 3.087, 0.081, 'metal:#b9b9ab')
  k.box(3.621, 4.237, 0.882, 11.229, 1.001, 0.036, 'plateGlass:#a7b2ad')
  k.box(3.621, 4.739, 0.887, 11.259, 0.052, 0.064, metal)
}

function service(k: Kit, h: number) {
  stair(k, 8.103, 2.449, h)
  for (const x of [-8.119, -5.701, -2.849, -0.103, 2.136, 4.697])
    casement(k, x, 8.431, x === 2.136 ? 0.659 : 1.063, 1.59)
  for (const x of [-8.119, -5.701, 4.697]) casement(k, x, 5.316, 1.09, 1.641)
  casement(k, 4.697, 1.891, 1.101, 1.585)
  for (const [i, x] of [-1.281, 0.52, 2.323].entries()) {
    casement(k, x, 4.921, 1.177, 2.597, true)
    k.box(x, 1.329, 0.038, 1.284, 2.739, 0.083, metal)
    panel(k, x, 1.241, 0.089, 1.087, 2.469, i === 2 ? '#9b9b94' : 'glass:#3d4445')
    panel(k, x, 0.315, 0.098, 1.083, 0.459, '#a5a39b')
    k.box(x - 0.393, 1.156, 0.112, 0.037, 0.212, 0.082, cap)
  }
  k.box(0.52, 3.767, 0.182, 5.241, 0.09, 0.249, sand)
  k.box(0.52, 4.236, 0.205, 5.129, 0.887, 0.028, 'plateGlass:#b0bfc4')
  k.box(0.52, 4.718, 0.222, 5.236, 0.042, 0.063, cap)
}

export default {
  id: 'w136601298',
  name: 'Master’s Lodge garden front, Pembroke College',
  view: [195.095, 261.956, 201.842, 278.816, 4.761],
  wall: parryStone,
  roof: cap,
  roofRise: 0,
  facade(k, { x, w, h, z }) {
    if (x > 211) return true
    k.box(0, h - 0.029, 0.042, w + 0.054, 0.101, 0.184, cap)
    k.box(0, 0.103, 0.03, w, 0.215, 0.116, sand)
    if (w < 13) {
      for (const a of [-3.924, -0.777, 2.923]) casement(k, a, 8.428, 1.06, 1.584)
      casement(k, -3.924, 5.193, 1.094, 2.413)
      casement(k, -0.769, 5.193, 1.058, 2.413)
      casement(k, 2.94, 1.826, 1.866, 2.803, true)
    } else if (z < 285) garden(k, h)
    else service(k, h)
    return true
  },
  extra(k, _, h) {
    k.at(204.035, 0, 284.27, Math.atan2(-0.372, -0.928), () => {
      hip(k, 18.826, 11.937, h, 1.039, cap, 3.754)
      k.box(2.835, 10.791, -0.179, 0.859, 2.229, 1.846, parryStone)
      k.box(2.835, 11.927, -0.179, 0.938, 0.109, 1.903, cap)
    })
  },
} satisfies BuildingDetail
