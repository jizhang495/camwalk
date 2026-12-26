import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { chalk, glass, iron, light, pairedDoor, panel } from './physiologyLabs'

// D036 sits under the taller stair at the back of Psychology. The
// broad windows face the yard and the blank wall faces the narrow lane.
const wall = 'stock:#b9977e'
const coping = 'metal:#455556'
const sill = 'stone:#c6c5b9'

function yardWindow(k: Kit, x: number, i: number) {
  light(k, x, 1.346, 2.238, 1.433, 2, 2, { sill })
  panel(k, x, 2.067, 0.11, 2.247, 0.091, chalk)
  panel(k, x + 0.484, 2.406, 0.101, 0.984, 0.53, i === 1 ? 'glass:#7d8585' : glass)
  panel(k, x - 0.173, 1.686, 0.106, 0.051, 0.626, chalk)
  if (i === 0) panel(k, x - 0.63, 2.402, 0.103, 0.737, 0.473, '#8b938f')
}

function west(k: Kit) {
  light(k, -2.221, 1.321, 1.277, 1.487, 1, 2, { pane: 'glass:#809198', sill })
  k.box(0.016, 1.356, 0.023, 1.608, 2.751, 0.08, '#47392e')
  k.box(0.016, 1.197, 0.079, 1.264, 2.347, 0.065, '#384344')
  panel(k, 0.021, 1.65, 0.123, 0.811, 1.073, 'glass:#495961')
  k.box(0.521, 1.071, 0.146, 0.039, 0.271, 0.068, 'metal:#bbbbad')
  k.box(0.016, 2.774, 0.047, 1.752, 0.138, 0.171, sill)
  k.box(0.016, 0.057, 0.104, 1.489, 0.108, 0.222, sill)
  k.cyl(1.147, 2.339, 0.088, 0.113, 0.113, 0.17, iron, 10, Math.PI / 2)
  k.cyl(1.147, 2.339, 0.171, 0.081, 0.081, 0.026, '#e9e1c5', 10, Math.PI / 2)
  panel(k, 2.759, 2.39, 0.026, 0.332, 0.35, chalk)
  panel(k, 2.759, 2.39, 0.041, 0.251, 0.272, '#434a4b')
  for (let i = 0; i < 5; i++) panel(k, 2.759, 2.29 + i * 0.049, 0.052, 0.242, 0.012, '#8e938e')
  k.box(2.126, 1.712, 0.081, 0.089, 3.543, 0.105, iron)
}

const model: BuildingDetail = {
  id: 'w134566783',
  name: 'Psychology workshop yard',
  view: [364.491, 188.749, 369.799, 201.205, 1.974],
  wall,
  eaves: 3.362,
  roofRise: 0,
  roof: 'slate:#7a7c72',
  facade(k, { x, z, w, h }) {
    if (x > 375) return true // party wall
    if (z < 204) {
      for (let i = 0; i < 3; i++) yardWindow(k, -4.726 + i * 2.924, i)
    } else if (w < 9) west(k)
    else {
      pairedDoor(k, -4.39, 0, 1.694, 2.216, '#45484a', 0.593)
      for (const u of [0.69, 4.989]) {
        k.box(u, 2.681, 0.055, 0.247, 0.287, 0.134, '#71675c')
        k.box(u, 2.678, 0.141, 0.176, 0.17, 0.094, '#e5e2d8')
      }
    }
    k.box(0, h - 0.016, 0.017, w + 0.119, 0.114, 0.184, coping)
    k.box(0, h - 0.102, 0.03, w + 0.059, 0.067, 0.109, '#33373a')
    return true
  },
}
export default model
