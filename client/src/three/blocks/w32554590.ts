import type { Kit } from '../kit'
import { sheet } from '../regional/placeParts'
import { entry315 } from '../regional/places/plans/sciencePark315'
import { panel } from '../wallPanel'
import { doors } from './scienceParkNorthParts'
import { charcoal, clear, ribbon, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'
import type { BuildingDetail } from './types'

const brick = 'stock:#b9916e',
  slate = 'slate:#77746f',
  white = 'metal:#e3e2db',
  grey = 'metal:#898888'
const eave = 8.083,
  top = 10.658
// Both wings have two long pitched roofs with a narrow flat strip
// for the services. The brick parapets follow the two roof slopes.
function pitched(k: Kit, l: number, r: number) {
  for (const side of [1, -1]) {
    const z = side > 0 ? 0.297 : -15.371,
      ridge = z - 4.154 * side
    const a = side > 0 ? l : r,
      b = side > 0 ? r : l
    sheet(
      k,
      [
        [a, eave, z],
        [b, eave, z],
        [b, top, ridge],
        [a, top, ridge],
      ],
      slate
    )
    k.box((l + r) / 2, eave - 0.055, z, r - l + 0.218, 0.194, 0.165, charcoal)
    k.box((l + r) / 2, top - 0.064, ridge, r - l + 0.056, 0.161, 0.133, grey)
    k.box((l + r) / 2, (top + eave) / 2, ridge, r - l, top - eave, 0.115, grey)
    for (const x of [l, r]) {
      if ((x === l) === side > 0) k.tri([x, eave, ridge], [x, eave, z], [x, top, ridge], brick)
      else k.tri([x, eave, z], [x, eave, ridge], [x, top, ridge], brick)
      k.rod(x, eave, z, x, top, ridge, 0.072, white, 5)
    }
  }
  k.box((l + r) / 2, eave - 0.045, -7.528, r - l, 0.16, 7.591, 'metal:#9d9992')
  const n = Math.round((r - l) / 8.6)
  for (let j = 0; j < n; j++) {
    const x = l + ((j + 0.5) * (r - l)) / n
    k.box(x, eave + 0.528, -7.742, 3.288, 1.162, 1.623, 'ribbedMetal:#b8bab9')
    k.box(x, eave + 1.122, -7.742, 3.371, 0.12, 1.701, white)
  }
}

function bays(k: Kit, w: number, n: number) {
  k.box(w / 2, 3.927, -0.166, w, 8.497, 0.294, brick)
  for (let j = 0; j < n; j++) {
    const x = ((j + 0.5) * w) / n,
      b = w / n - 0.995
    for (const y of [0.192, 4.61]) ribbon(k, x - b / 2, x + b / 2, y, y + 2.523, 4, charcoal)
    for (const y of [1.233, 5.807]) k.box(x, y, 0.034, b, 0.079, 0.1, charcoal)
  }
  for (const x of [0.231, w - 0.231]) k.cyl(x, 3.951, 0.088, 0.054, 0.071, 8.268, charcoal, 6)
}

function portal(k: Kit) {
  // The newer photographs show pale posts and charcoal frames in
  // place of the early red entrance. All glazing remains closed.
  const l = 20.404,
    r = 29.31,
    m = (l + r) / 2
  along(k, [20.28, -0.107], [l, 5.797], (w) => glazing(k, w, 8.162, 4, clear, charcoal))
  along(k, [r, 5.695], [29.247, 0.101], (w) => glazing(k, w, 8.162, 4, clear, charcoal))
  along(k, [l, 5.797], [r, 5.695], (w) => {
    glazing(k, w, 8.109, 5, 'plateGlass:#947552', charcoal)
    k.box(3.332, 0.26, -0.094, 6.611, 0.726, 0.292, white)
    k.box(3.298, 7.857, -0.071, 6.662, 0.637, 0.198, white)
    for (const y of [2.848, 5.381]) k.box(3.326, y, 0.017, 6.586, 0.084, 0.088, charcoal)
    k.at(7.674, 0.072, 0.116, 0, () => doors(k, 0, charcoal))
    for (const x of [0.089, 6.523, w - 0.088]) k.box(x, 3.958, 0.049, 0.203, 8.19, 0.213, white)
    k.box(7.726, 3.157, 0.681, 2.668, 0.223, 1.447, white)
  })
  k.box(m, 8.211, 0.887, 9.696, 0.251, 11.347, white)
  k.box(m, 8.888, -6.854, 9.084, 3.521, 6.213, 'ribbedMetal:#d0d0cc')
  k.box(m, 10.57, -6.829, 9.288, 0.143, 6.269, grey)
  // Only the daylit entrance and the first landing are visible.
  k.box(m, -0.053, 1.225, 8.761, 0.216, 8.828, 'flags:#aaa69a')
  k.box(m, 3.89, -3.023, 8.899, 8.126, 0.124, 'render:#e0dfd7')
  k.box(m, 4.103, -1.36, 8.797, 0.279, 3.428, white)
  k.box(27.679, 1.179, -2.903, 1.661, 2.412, 0.141, charcoal)
  for (const y of [3.858, 7.91]) k.box(m, y, -1.41, 5.627, 0.047, 0.146, 'light:#fff8e9')
}

export default {
  id: 'w32554590',
  name: '315 Cambridge Science Park',
  view: [1453.601, -3289.3, 1433.142, -3334.432, 4.12],
  wall: brick,
  roof: '#83807d',
  eaves: eave,
  roofRise: 3.148,
  mass(k) {
    k.at(...entry315, () => {
      pitched(k, 4.752, 20.348)
      pitched(k, 29.219, 51.089)
      for (const x of [35.264, 42.76, 44.347]) k.cyl(x, 9.671, -8.821, 0.156, 0.178, 3.084, silver, 8)
      along(k, [4.789, -0.021], [20.28, -0.107], (w) => bays(k, w, 2))
      along(k, [29.247, 0.101], [51.14, 0], (w) => bays(k, w, 3))
      along(k, [51.14, 0], [51.037, -14.996], (w) => bays(k, w, 3))
      along(k, [51.037, -14.996], [29.727, -14.881], (w) => bays(k, w, 3))
      along(k, [20.177, -15.104], [5.317, -14.963], (w) => bays(k, w, 2))
      k.box(24.974, 3.938, -13.862, 9.572, 8.534, 7.739, brick)
      k.box(24.827, 3.582, -6.574, 9.335, 7.571, 7.041, brick)
      k.box(24.974, 8.189, -13.903, 9.728, 0.181, 7.936, grey)
      k.box(2.327, 3.846, -9.132, 4.853, 8.394, 18.269, brick)
      k.box(2.346, 8.065, -9.11, 4.963, 0.184, 18.512, grey)
      panel(k, 4.019, 3.904, 0.036, 1.114, 7.449, 'glass:#444950')
      k.box(2.373, 3.321, 0.59, 4.945, 0.172, 1.453, white)
      portal(k)
    })
    return true
  },
} satisfies BuildingDetail
