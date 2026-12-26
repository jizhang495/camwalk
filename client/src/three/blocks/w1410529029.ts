import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { plainSash } from './sashWindow'
import { both, display, iron, ivory, lights, shopDoor, sill, stack, step, tiledRoof } from './peasHillFronts'
import type { BuildingDetail, Elevation } from './types'

// Timber-framed house between the theatre and the stock-brick range.
// https://historicengland.org.uk/listing/the-list/list-entry/1126130
// https://www.brewboard.co.uk/app/uploads/2025/01/Peas-Hill-1200.jpg
// https://ratings.food.gov.uk/business/1854057
const id = 'w1410529029'
const render = 'plaster:#fffcf4'
const tile = 'slate:#c6a08b'
const green = '#8b8b72'
const edge = '#525345'

function taproom(k: Kit, face: Elevation) {
  k.box(0, 1.379, 0.006, face.w, 3.487, 0.08, green)
  for (const s of both) {
    const door = s * 3.603
    shopDoor(k, door, 1.068, step(k, id, face, door, 1.08), 2.293, green, -s)
    panel(k, door, 2.465, 0.096, 0.911, 0.262, 'glass:#363a3a')
    // Pair of shallow canted bays. Keep the lower edge inside the pavement margin.
    const middle = s * 1.363
    display(k, middle, 0.516, 2.462, 1.883, edge, 1)
    k.box(middle, 0.264, 0.111, 2.458, 0.523, 0.199, green)
    k.box(middle, 2.615, 0.105, 2.458, 0.343, 0.196, green)
    k.at(s * 2.818, 0, 0.124, s * 0.284, () => {
      k.box(0, 1.393, 0, 0.451, 2.873, 0.048, green)
      panel(k, 0, 1.457, 0.039, 0.449, 1.856, 'glass:#384041')
      for (const y of [0.51, 2.406]) k.box(0, y, 0.042, 0.442, 0.075, 0.068, edge)
    })
    // Stacked dark gift cartons with orange roundels behind the glazing.
    for (let row = 0; row < 3; row++) {
      const y = 0.659 + row * 0.181
      k.box(middle, y, 0.108, 2.361, 0.172, 0.079, row === 1 ? '#3e342e' : '#211d1b')
      for (let j = -3; j <= 3; j++) {
        const x = middle + j * 0.341
        k.cyl(x, y, 0.153, 0.072, 0.072, 0.011, (j + row) % 3 ? '#bc6125' : '#854320', 8, Math.PI / 2)
        panel(k, x + 0.102, y, 0.151, 0.048, 0.112, '#6a5139')
      }
    }
    k.box(middle, 1.138, 0.114, 2.394, 0.048, 0.11, '#c59154')
    // Bottles on the shelf above the cartons in the two display lights.
    for (const j of [-1, 0, 1]) {
      const x = middle + s * 0.467 + j * 0.142
      k.cyl(x, 1.283, 0.116, 0.054, 0.055, 0.243, '#633f2a', 7)
      k.cyl(x, 1.451, 0.116, 0.021, 0.028, 0.103, '#68442d', 7)
      panel(k, x, 1.264, 0.173, 0.074, 0.096, j ? '#d4b468' : '#9cab85')
    }
    for (const t of both) {
      k.box(middle + t * 0.616, 2.19, 0.116, 0.012, 0.368, 0.012, iron)
      k.cyl(middle + t * 0.616, 1.948, 0.117, 0.053, 0.094, 0.098, '#a77443', 7)
      k.box(middle + t * 0.616, 1.889, 0.117, 0.083, 0.037, 0.067, '!#ffdfad')
    }
  }
  k.box(0, 1.329, 0.105, 0.286, 2.93, 0.228, green)
  k.box(0, 3.071, 0.265, face.w, 0.563, 0.602, green)
  for (const y of [2.782, 3.372]) k.box(0, y, 0.257, face.w, 0.048, 0.667, edge)
  k.sign(0, 3.066, 0.579, 2.202, 0.346, 'BREWBOARD', 'transparent', '#fff5dc', 0, {
    font: 'Arial',
    weight: 500,
    height: 0.816,
    border: false,
    raised: true,
  })
}

function dormer(k: Kit, x: number) {
  const y = 7.994
  k.box(x, y, -1.242, 1.542, 1.532, 1.768, render)
  for (const s of both) k.at(x + s * 0.334, y, -0.359, 0, () => lights(k, 0, 0.032, 0.587, 1.042, 2, 3))
  k.box(x, 7.409, -0.329, 1.619, 0.088, 0.29, ivory)
  // A short ridge and three hips, each tiled plane measured along the slope.
  const tip: [number, number, number] = [x, 9.419, -1.202]
  const a: [number, number, number] = [x - 0.881, 8.734, -0.189],
    b: [number, number, number] = [x + 0.881, 8.734, -0.189]
  k.tri(a, b, tip, tile, [
    [-0.881, 0],
    [0.881, 0],
    [0, 1.224],
  ])
  for (const s of both) {
    const end: [number, number, number] = [x + s * 0.881, 8.734, -2.924]
    const crown: [number, number, number] = [x, 9.419, -2.924]
    const outer = s > 0 ? b : a
    k.tri(
      outer,
      s > 0 ? end : tip,
      s > 0 ? tip : end,
      tile,
      s > 0
        ? [
            [0, 0],
            [2.735, 0],
            [1.013, 1.116],
          ]
        : [
            [0, 0],
            [1.013, 1.116],
            [2.735, 0],
          ]
    )
    k.tri(
      end,
      s > 0 ? crown : tip,
      s > 0 ? tip : crown,
      tile,
      s > 0
        ? [
            [2.735, 0],
            [2.735, 1.116],
            [1.013, 1.116],
          ]
        : [
            [2.735, 0],
            [1.013, 1.116],
            [2.735, 1.116],
          ]
    )
    k.rod(...outer, ...tip, 0.035, '#8d6b58', 6)
  }
  k.box(x, 8.71, -0.263, 1.77, 0.082, 0.187, '#684e43')
}

function oriel(k: Kit) {
  k.box(-1.947, 4.941, 0.213, 2.504, 3.071, 0.467, render)
  k.at(-1.947, 0, 0.444, 0, () => {
    lights(k, 0, 4.995, 1.067, 1.979, 3, 6)
    for (const s of both) {
      lights(k, s * 0.934, 4.995, 0.332, 1.979, 1, 6)
      k.at(s * 1.253, 4.99, -0.232, (s * Math.PI) / 2, () => lights(k, 0, 0, 0.316, 1.971, 1, 6))
    }
    k.box(0, 3.938, -0.139, 2.708, 0.095, 0.622, ivory)
    for (const [y, d] of [
      [6.194, 0.586],
      [6.294, 0.734],
      [6.417, 0.842],
    ])
      k.box(0, y, d / 2 - 0.505, 2.672, 0.14, d, ivory)
  })
}

export default {
  id,
  name: 'Peas Hill oriel and taproom',
  // The existing taproom pin is on the wall directly below the oriel.
  view: [99.083, -46.434, 84.38, -42.13, 6.084],
  wall: render,
  eaves: 6.471,
  roofRise: 0,
  roof: tile,
  facade(k, face) {
    const { x, h, w } = face
    if (x > 90) {
      taproom(k, face)
      for (const [y, d] of [
        [6.194, 0.131],
        [6.294, 0.204],
        [6.417, 0.286],
      ])
        k.box(0, y, d / 2 - 0.022, w, 0.14, d, ivory)
      oriel(k)
      lights(k, 2.188, 5.035, 1.036, 1.864, 3, 4)
      sill(k, 2.188, 4.103, 1.036, ivory)
      k.cyl(4.012, 4.889, 0.111, 0.044, 0.044, 3.068, 'enamel:#958e81', 8)
      k.box(0, h, 0.084, w, 0.095, 0.265, iron)
      // The principal ridge runs along the street. A lower lean-to fills the rear.
      tiledRoof(
        k,
        [
          [
            [-w / 2, h, 0],
            [w / 2, h, 0],
          ],
          [
            [-3.907, 10.484, -3.74],
            [4.521, 10.484, -3.74],
          ],
          [
            [-3.601, h, -7.473],
            [4.801, h, -7.473],
          ],
        ],
        tile,
        render
      )
      tiledRoof(
        k,
        [
          [
            [-3.596, h, -7.488],
            [4.796, h, -7.488],
          ],
          [
            [-3.347, 8.687, -10.43],
            [5.058, 8.687, -10.43],
          ],
          [
            [-3.056, h, -13.942],
            [5.336, h, -13.392],
          ],
        ],
        tile,
        render
      )
      k.box(0.304, 10.472, -3.741, w, 0.132, 0.162, '#87624f')
      dormer(k, -1.9)
      dormer(k, 2.115)
      stack(k, -2.491, -3.627, h, 11.184, 'stock:#c9b7a2')
    } else if (face.z < -46) {
      // Only the last few metres face the enclosed void beyond the party wall.
      for (const y of [1.875, 4.786]) {
        plainSash(k, 5.084, y, 0.024, 0.938, 1.384)
        sill(k, 5.084, y - 0.692, 0.938, ivory)
      }
    }
    return true
  },
} satisfies BuildingDetail
