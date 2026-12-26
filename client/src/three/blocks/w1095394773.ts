import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { plainSash } from './sashWindow'
import {
  both,
  brass,
  iron,
  ivory,
  lights,
  pho,
  roundHead,
  shopDoor,
  sill,
  smoke,
  stack,
  step,
  tiledRoof,
} from './peasHillFronts'
import type { BuildingDetail, Elevation } from './types'

// The separate 11 Peas Hill by the Pint Shop. The visitor centre is across
// the street at the Guildhall. Pho's shared address is 1 Wheeler Street.
// https://www.phocafe.co.uk/locations/cambridge/
const id = 'w1095394773'
const render = 'plaster:#fffcf2'
const tile = 'slate:#968d89'

function gate(k: Kit, face: Elevation) {
  const green = '#205039',
    deep = '#143528'
  const x = 2.902
  const base = step(k, id, face, x, 1.428)
  k.box(x, 1.453, 0.014, 1.617, 3.361, 0.066, deep)
  k.box(x, (base + 2.011) / 2, 0.068, 1.233, 2.011 - base, 0.065, green)
  roundHead(k, x, 2.011, 0.615, 0.549, 0.112, green, '#0d251d')
  for (const s of both) {
    k.box(x + s * 0.701, 1.297, 0.096, 0.129, 2.79, 0.164, green)
    for (const [h, y] of [
      [0.774, 0.494],
      [0.733, 1.424],
    ]) {
      panel(k, x + s * 0.275, base + y, 0.113, 0.462, h, deep)
      panel(k, x + s * 0.275, base + y, 0.122, 0.415, h - 0.047, '#285640')
    }
  }
  k.box(x + 0.537, base + 1.039, 0.157, 0.035, 0.177, 0.071, brass)
  k.box(x, 1.642, 0.133, 0.143, 0.142, 0.029, '#3c5970')
  k.box(x, 2.838, 0.145, 1.64, 0.363, 0.34, '#363033')
  k.box(x, 3.144, 0.139, 1.656, 0.127, 0.372, iron)
}

function sideDoor(k: Kit, face: Elevation) {
  const x = -2.884
  k.box(-2.936, 1.493, 0.022, 1.541, 3.456, 0.068, smoke)
  shopDoor(k, x, 1.169, step(k, id, face, x, 1.207), 2.429, smoke)
  panel(k, x, 2.618, 0.091, 1.017, 0.278, 'glass:#323335')
  k.box(x, 1.678, 0.164, 0.724, 0.993, 0.034, '#a24e34')
  panel(k, x, 1.929, 0.193, 0.596, 0.273, ivory)
  k.cyl(x, 1.502, 0.199, 0.219, 0.219, 0.021, '#d4ae6b', 13, Math.PI / 2)
  for (let i = -1; i <= 1; i++) panel(k, x, 1.939 + i * 0.053, 0.2, i ? 0.33 : 0.464, 0.025, '#422e39')
  k.box(-2.938, 3.162, 0.121, 1.525, 0.099, 0.332, iron)
}

function jetty(k: Kit, w: number) {
  // The 6.2 m survey level belongs to the lower rear wing. The stepped
  // roof grid peaks 3–4 m behind the street and falls back to it by 7 m.
  tiledRoof(
    k,
    [
      [
        [-w / 2, 6.201, 0],
        [w / 2, 6.201, 0],
      ],
      [
        [-w / 2, 9.469, -0.433],
        [w / 2, 9.469, -0.433],
      ],
      [
        [-3.683, 11.193, -3.479],
        [3.832, 11.193, -3.479],
      ],
      [
        [-3.703, 6.201, -6.919],
        [3.992, 6.201, -6.919],
      ],
    ],
    tile,
    render
  )
  k.box(0, 7.899, -0.095, w, 3.556, 0.726, render)
  k.box(0, 9.703, 0.041, w + 0.08, 0.137, 0.706, 'stone:#dfd5bd')
  for (const x of [-3.486, -2.07, -0.736, 0.738, 2.066, 3.469]) {
    k.box(x, 5.887, 0.082, 0.135, 0.48, 0.184, iron)
    k.box(x, 5.934, 0.158, 0.117, 0.354, 0.164, iron, 0.426)
    k.box(x, 6.061, 0.127, 0.206, 0.097, 0.271, iron)
  }
  k.box(0, 9.962, -1.416, 1.52, 1.097, 1.486, render)
  k.box(0, 10.153, -0.611, 1.192, 0.453, 0.157, 'glass:#455165')
  k.box(0, 10.567, -1.514, 1.713, 0.134, 1.935, tile)
  stack(k, 2.956, -3.734, 6.208, 11.183, 'stock:#b7a585')
}

function yard(k: Kit, face: Elevation) {
  const { z, w, h } = face
  const long = z > -11 && w > 9
  const axes = long ? [-3.708, -1.494, 1.086, 3.683] : w > 8 ? [-2.889, -0.411, 2.289] : [-2.344]
  k.box(0, h - 0.173, 0.071, w, 0.201, 0.197, '#595551')
  for (const u of axes)
    for (const y of [1.561, 4.533]) {
      if (long && u === 1.086 && y < 2) shopDoor(k, u, 1.316, step(k, id, face, u, 1.358), 2.383, '#45524f')
      else {
        plainSash(k, u, y, 0.024, 1.104, 1.325)
        sill(k, u, y - 0.663, 1.104, 'stone:#c5b9ab')
      }
    }
  k.cyl(-w / 2 + 0.238, 3.028, 0.089, 0.043, 0.043, 6.071, iron, 8)
}

export default {
  id,
  name: 'Peas Hill jettied house',
  view: [111.181, -37.38, 115.144, -30.132, 4.143],
  wall: render,
  roof: 'slate:#8f8b8b',
  roofRise: 0,
  facade(k, face) {
    const { z, x, w } = face
    if (z < -29.8) {
      pho(k, id, face, -2.159, 2.105)
      sideDoor(k, face)
      gate(k, face)
      jetty(k, w)
      for (const s of both) {
        const u = s * 1.389
        lights(k, u, 4.419, 1.102, 1.687, 1, 2)
        sill(k, u, 3.575, 1.102, iron)
        k.at(0, 0, 0.27, 0, () => {
          lights(k, u, 7.703, 1.084, 1.673, 2, 4)
          sill(k, u, 6.867, 1.084, iron)
        })
      }
      for (const [v, d] of [
        [5.479, 0],
        [8.674, 0.268],
      ]) {
        k.box(-2.897, v, d + 0.029, 0.629, 0.433, 0.099, '#d6ccba')
        k.box(-2.897, v, d + 0.084, 0.537, 0.336, 0.031, ivory)
        k.box(-2.897, v - 0.242, d + 0.101, 0.727, 0.061, 0.185, '#afa38f')
      }
      // Low iron guard to the lower left sash only.
      for (const y of [3.51, 3.689, 4.082]) k.box(-1.389, y, 0.309, 1.297, 0.031, 0.033, iron)
      for (let i = -6; i <= 6; i++) k.box(-1.389 + 0.097 * i, 3.834, 0.303, 0.016, 0.639, 0.019, iron)
      for (const s of both) k.box(-1.389 + s * 0.611, 4.082, 0.181, 0.043, 0.039, 0.264, iron)
    } else if (z > -13 || (x > 129 && z > -17)) yard(k, face)
    return true
  },
} satisfies BuildingDetail
