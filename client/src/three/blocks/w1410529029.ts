import { masonry, opening } from './botolphMasonry'
import { taperedRoom } from './benetCounters'
import { bistro, counter } from './displayJoinery'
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
  const portals = both.map((s) => {
    const x = s * 3.603
    return opening(x, 1.068, step(k, id, face, x, 1.08), 2.293, 0.071)
  })
  k.at(0, 0, 0.046, 0, () =>
    masonry(
      k,
      face.w,
      -0.68,
      3.12,
      green,
      [
        ...portals,
        ...portals.map(({ x }) => opening(x, 0.911, 2.334, 2.596, 0.071)),
        ...both.map((s) => opening(s * 1.579, 2.894, 0.516, 2.399, 0.071)),
      ],
      edge
    )
  )
  const floor = (portals[0].sill + portals[1].sill) / 2
  k.at(0, floor, 0, 0, () => bar(k, 2.82 - floor))
  for (const s of both) {
    const door = s * 3.603
    shopDoor(k, door, 1.068, portals[s < 0 ? 0 : 1].sill, 2.293, green, -s, true)
    panel(k, door, 2.465, 0.096, 0.911, 0.262, 'plateGlass:#829094')
    // Pair of shallow canted bays. Keep the lower edge inside the pavement margin.
    const middle = s * 1.363
    display(k, middle, 0.516, 2.462, 1.883, edge, 1, true)
    k.box(middle, 0.264, 0.111, 2.458, 0.523, 0.199, green)
    k.box(middle, 2.615, 0.105, 2.458, 0.343, 0.196, green)
    k.at(s * 2.818, 0, 0.124, s * 0.284, () => {
      k.box(0, 0.229, 0, 0.451, 0.585, 0.048, green)
      k.box(0, 2.601, 0, 0.451, 0.432, 0.048, green)
      for (const t of both) k.box(t * 0.218, 1.457, 0.024, 0.041, 1.891, 0.058, edge)
      panel(k, 0, 1.457, 0.039, 0.449, 1.856, 'plateGlass:#9fb0b8')
      for (const y of [0.51, 2.406]) k.box(0, y, 0.042, 0.442, 0.075, 0.068, edge)
    })
    // Stacked dark gift cartons with orange roundels behind the glazing.
    for (let row = 0; row < 2; row++) {
      const y = 0.659 + row * 0.181
      k.box(middle, y, 0.108, 2.361, 0.172, 0.079, row === 1 ? '#3e342e' : '#211d1b')
      for (let j = -3; j <= 3; j++) {
        const x = middle + j * 0.341
        k.cyl(x, y, 0.153, 0.072, 0.072, 0.011, (j + row) % 3 ? '#bc6125' : '#854320', 8, Math.PI / 2)
        panel(k, x + 0.102, y, 0.151, 0.048, 0.112, '#6a5139')
      }
    }
    k.box(middle, 0.957, 0.114, 2.394, 0.048, 0.11, '#c59154')
    // Bottles on the shelf above the cartons in the two display lights.
    for (const j of [-1, 0, 1]) {
      const x = middle + s * 0.467 + j * 0.142
      k.cyl(x, 1.102, 0.116, 0.054, 0.055, 0.243, '#633f2a', 7)
      k.cyl(x, 1.27, 0.116, 0.021, 0.028, 0.103, '#68442d', 7)
      panel(k, x, 1.083, 0.173, 0.074, 0.096, j ? '#d4b468' : '#9cab85')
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

// The display cartons remain against the canted bay fronts. Continue the
// taproom back to the first bar only, short of the skew wall to the south.
function bar(k: Kit, height: number) {
  const oak = 'weatheredOak:#b17b4c'
  const copper = 'metal:#cb854e'
  taperedRoom(k, [-4.155, 4.155, 0], [-3.62, 4.155, -5.11], 0, height, '#665341', 'weatheredOak:#795c43')
  k.at(0, 0, -3.49, 0, () => counter(k, 5.53, '#374b43', oak))
  k.box(0, 1.68, -5.015, 4.99, 1.147, 0.1, '#242627')
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.645
    const tint = ['#ac6355', '#d68742', '#81a4a1', '#dcba7f'][(i + 3) % 4]
    k.cyl(x, 1.959, -4.95, 0.154, 0.154, 0.035, tint, 10, Math.PI / 2)
    for (let j = 0; j < 3; j++) panel(k, x, 1.643 - j * 0.108, -4.947, j === 1 ? 0.32 : 0.48, 0.035, ivory)
  }
  for (const s of both) {
    // Return the timber lining inside the party walls at both door reveals.
    k.at(s < 0 ? -3.743 : 3.997, 0, -2.508, s < 0 ? -0.103 : 0, () => {
      k.box(0, height / 2, 0, 0.108, height, 4.937, '#4e3d32')
      k.box(-s * 0.054, 0.563, 0, 0.075, 1.128, 4.937, '#344939')
      k.box(-s * 0.071, 1.139, 0, 0.091, 0.068, 4.937, oak)
      for (let i = 0; i < 3; i++) {
        const z = 1.94 - i * 0.857
        k.box(-s * 0.073, 1.763, z, 0.072, 0.814, 0.653, '#2b2827')
        k.box(-s * 0.114, 1.763, z, 0.014, 0.738, 0.578, i === 0 ? '#af6534' : i === 1 ? '#708583' : '#ac9b66')
        k.cyl(-s * 0.128, 1.84, z, 0.159, 0.159, 0.022, ivory, 10, 0, 0, Math.PI / 2)
        k.box(-s * 0.128, 1.563, z, 0.027, 0.046, 0.376, ivory)
      }
    })
    const x = s * 1.513
    k.cyl(x, 1.141, -3.27, 0.059, 0.069, 0.404, copper, 8)
    k.cyl(x, 1.337, -3.27, 0.058, 0.058, 1.31, copper, 8, 0, 0, Math.PI / 2)
    for (let i = -2; i <= 2; i++) {
      const u = x + i * 0.255
      k.box(u, 1.321, -3.174, 0.045, 0.164, 0.14, iron)
      k.cyl(u, 1.39, -3.083, 0.075, 0.075, 0.031, i % 2 ? '#dc8c4b' : '#b4bca8', 8, Math.PI / 2)
    }
    k.at(2.79 * s, 0, -1.389, s * 0.38, () => bistro(k, oak, '#84452b'))
    for (const u of [0.57, 1.447]) {
      k.cyl(s * u, 0.347, -2.663, 0.059, 0.091, 0.694, iron, 8)
      k.cyl(s * u, 0.709, -2.663, 0.197, 0.197, 0.051, oak, 10)
    }
    k.cyl(x, height - 0.337, -2.936, 0.011, 0.011, 0.675, iron, 6)
    k.cyl(x, height - 0.754, -2.936, 0.077, 0.241, 0.167, copper, 10)
    k.cyl(x, height - 0.847, -2.936, 0.21, 0.21, 0.024, '!#ffdfa2', 10)
  }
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
  shopOpenings: [{ from: [91.77, -39.88], to: [89.39, -48.01], span: [0.014, 0.986], head: 2.609 }],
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
