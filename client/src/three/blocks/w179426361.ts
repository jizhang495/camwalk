import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { glazed, pitched, stack } from '../regional/placeParts'
import { entrance, run } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// From Mill Way the original hall rises behind the little south gable,
// a brick addition with three flues and a run of lower service roofs.
// https://www.geograph.org.uk/photo/5234302
// https://historicengland.org.uk/listing/the-list/list-entry/1309385
const lime = 'render:#e0d4b5'
const white = 'paintedStock:#e3d6ba'
const tile = 'agedClay:#75503a'
const brick = 'stock:#a16848'
const dark = 'brick:#854d32'
const wood = '#dedacc'
const eaves = 5.364
const ridge = 8.579

function casement(k: Kit, x: number, y: number, w: number, h: number, n = 3) {
  glazed(k, x, y, w, h, { lights: n, transom: 0.655, frame: wood, glass: 'glass:#443c37' })
  for (const f of [0.304, 0.834]) k.box(x, y + h * f, 0.045, w, 0.019, 0.031, wood)
  for (let i = 0; i < n; i++) k.box(x + w * ((i + 0.5) / n - 0.5), y + h / 2, 0.056, 0.022, h, 0.023, wood)
}

// Raised hood moulding with short stops on the brick wings.
function hood(k: Kit, x: number, y: number, w: number) {
  k.box(x, y, 0.074, w, 0.103, 0.158, dark)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.051), y - 0.118, 0.081, 0.099, 0.274, 0.161, dark)
}

function hall(k: Kit) {
  const span = 14.267,
    depth = 6.127,
    mid = 9.199
  k.box(mid, (eaves - 0.626) / 2, -5.488, span, eaves + 0.626, depth, lime)
  k.at(mid, 0, -5.488, 0, () =>
    pitched(k, {
      w: span / 2,
      d: depth / 2,
      eaves,
      ridge,
      wall: lime,
      finish: tile,
      over: 0.163,
      verge: 0.184,
      trim: wood,
    })
  )
  k.at(mid, 0, -8.552, Math.PI, () => {
    for (const x of [-4.89, -0.828, 4.559]) casement(k, x, 3.118, 1.356, 1.452)
    for (const x of [-3.932, 4.553]) casement(k, x, 0.796, 1.511, 1.532)
    glazed(k, 0.786, 0.139, 1.529, 2.105, { lights: 4, frame: wood, transom: 0.759 })
    k.box(0.786, 1.171, 0.08, 0.068, 2.171, 0.086, wood)
  })
  stack(k, 11.266, -4.285, 6.786, 8.314, dark, 2)
}

function crossWing(k: Kit) {
  const w = 4.919,
    d = 3.751
  k.box(w / 2, 2.277, -d / 2, w, 5.979, d, lime)
  k.at(w / 2, 0, -d / 2, Math.PI / 2, () =>
    pitched(k, {
      w: d / 2,
      d: w / 2,
      eaves: 5.266,
      ridge: 7.455,
      over: 0.127,
      verge: 0.161,
      wall: lime,
      finish: tile,
      trim: wood,
    })
  )
  k.box(w / 2, 2.868, 0.024, w + 0.067, 0.159, 0.13, '#bcb092')
  casement(k, 2.477, 3.392, 1.407, 1.393)
  casement(k, 2.477, 0.872, 1.674, 1.576, 4)
  k.at(0, 0, -d / 2, -Math.PI / 2, () => {
    for (const y of [0.863, 3.513]) casement(k, 0.746, y, 0.904, 1.261, 2)
  })
  stack(k, 0.315, -2.812, 4.577, 7.154, dark, 1)
}

function tripleStack(k: Kit) {
  // Three square shafts stand corner-on above a broad stepped breast.
  const face = 'stock:#ac7855'
  k.box(0, 2.361, 0, 2.647, 5.941, 0.784, face)
  for (let i = 0; i < 4; i++) k.box(0, 5.387 + i * 0.151, 0, 2.632 - i * 0.163, 0.163, 0.746, face)
  k.box(0, 6.61, 0, 2.114, 1.521, 0.715, face)
  k.box(0, 7.32, 0, 2.259, 0.178, 0.828, dark)
  k.box(0, 7.486, 0, 2.341, 0.127, 0.893, 'stock:#9d6942')
  for (const x of [-0.676, 0, 0.676])
    k.at(x, 0, 0, Math.PI / 4, () => {
      k.box(0, 8.303, 0, 0.411, 1.551, 0.411, dark)
      for (const y of [8.859, 8.992]) k.box(0, y, 0, 0.484, 0.098, 0.484, 'stock:#8b4e34')
      k.box(0, 9.091, 0, 0.322, 0.036, 0.322, '#41312a')
    })
}

function eastFront(k: Kit) {
  k.box(7.336, 2.437, -2.401, 4.844, 5.786, 0.072, brick)
  k.at(6.223, 0, -2.054, 0, () => tripleStack(k))
  k.at(0, 0, -2.358, 0, () => {
    entrance(k, 8.317, 0.092, '#3f4731')
    hood(k, 8.315, 2.337, 1.247)
    casement(k, 8.437, 3.177, 1.173, 1.335)
    hood(k, 8.441, 4.663, 1.417)
  })
  // The small white gable between the two stacks interrupts the long slope.
  k.box(8.982, 6.267, -2.883, 1.631, 1.433, 1.348, white)
  k.at(8.982, 0, -3.125, Math.PI / 2, () =>
    pitched(k, {
      w: 0.913,
      d: 0.824,
      eaves: 6.979,
      ridge: 7.869,
      over: 0.07,
      verge: 0.088,
      wall: white,
      finish: tile,
      trim: wood,
    })
  )
  k.at(8.982, 0, -2.193, 0, () => casement(k, 0, 5.811, 0.909, 1.03, 2))
}

function service(k: Kit) {
  // The returns step forward twice, following the mapped end of the house.
  k.box(10.693, 2.189, -1.759, 1.952, 5.725, 1.631, brick)
  k.box(10.693, 5.493, -1.944, 2.175, 0.158, 2.419, tile, 0.526)
  k.at(10.693, 0, -0.941, 0, () => {
    casement(k, 0, 0.941, 1.13, 1.312)
    casement(k, 0, 3.195, 1.137, 1.278)
    hood(k, 0, 4.562, 1.391)
  })
  k.box(12.692, 2.156, 0.623, 2.291, 5.724, 6.465, brick)
  k.at(12.692, 0, 0.623, Math.PI / 2, () =>
    pitched(k, {
      w: 3.242,
      d: 1.146,
      eaves: 5.018,
      ridge: 6.813,
      wall: brick,
      finish: tile,
      trim: '#a9896b',
      over: 0.141,
      verge: 0.087,
    })
  )
  k.at(12.692, 0, 3.873, 0, () => {
    casement(k, 0, 0.993, 1.249, 1.237)
    casement(k, 0, 3.178, 1.148, 1.282)
    hood(k, 0, 4.556, 1.442)
  })
  k.box(15.974, 1.945, -0.152, 4.346, 5.295, 3.358, white)
  k.box(15.049, 2.071, -2.123, 2.701, 5.251, 0.744, white)
  k.at(15.974, 0, -0.152, Math.PI / 2, () =>
    pitched(k, {
      w: 1.679,
      d: 2.173,
      eaves: 4.591,
      ridge: 6.864,
      wall: white,
      finish: tile,
      trim: wood,
      over: 0.104,
      verge: 0.099,
    })
  )
  k.at(15.974, 0, 1.542, 0, () => {
    for (const y of [0.876, 2.986]) casement(k, 0, y, 1.557, 1.273)
  })
  k.at(18.151, 0, -0.152, Math.PI / 2, () => {
    for (const y of [0.81, 2.981]) casement(k, 0.19, y, 1.243, 1.259)
  })
}

export default {
  id: 'w179426361',
  name: 'Manor Farmhouse, Grantchester',
  view: [-1566.6, 2856.3, -1577.234, 2850.479, 4.091],
  wall: lime,
  roof: tile,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1576.347, 2851.749) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[2], p[3], () => {
        hall(k)
        crossWing(k)
        eastFront(k)
        service(k)
      })
    )
    return true
  },
} satisfies BuildingDetail
