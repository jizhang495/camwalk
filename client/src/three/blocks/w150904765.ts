import type { Kit } from '../kit'
import { glazed, sheet, stack, type P3 } from '../regional/placeParts'
import { bakeOrigin, bakeYaw } from '../regional/places/plans/bakeHouse'
import { panel } from '../wallPanel'
import type { BuildingDetail } from './types'

// The Bakehouse at 1a Grantchester Road. Parish profile, Dec 2025 p.14,
// and REACH Ely, 2019 pp.3 and 16. Work from the corner by the drive.
const brick = 'stock:#ffe1b8:#bea989:0.68'
const dress = 'brick:#805c49:#a08c7e:0.6'
const tiles = 'agedClay:#604d44'
const oak = 'weatheredOak:#b39a87'
const dark = 'weatheredOak:#664532'
const lead = 'metal:#88878b'
const iron = 'metal:#353537'
const eaves = 2.939
const ridge = 5.16

// The leg towards the former vicarage is narrower and skewed. The valley
// runs back to the break in the front ridge, leaving no second gutter there.
function roof(k: Kit) {
  const a: P3 = [-12.766, 2.818, 0.176],
    b: P3 = [0.159, 2.818, 0.176],
    c: P3 = [2.316, 2.818, -11.65],
    d: P3 = [-2.359, 2.818, -11.65],
    e: P3 = [-3.912, 2.818, -6.214],
    f: P3 = [-12.766, 2.818, -6.214],
    left: P3 = [-9.907, 4.982, -2.957],
    right: P3 = [-2.054, ridge, -3.164],
    tail: P3 = [-0.163, 4.896, -9.57]
  for (const face of [
    [a, b, right, left],
    [b, c, tail, right],
    [c, d, tail],
    [d, e, right, tail],
    [e, f, left, right],
    [f, a, left],
  ])
    sheet(k, face, tiles)
  for (const [p, q] of [
    [a, left],
    [b, right],
    [left, right],
    [right, tail],
    [tail, c],
    [tail, d],
    [left, f],
  ])
    k.rod(...p, ...q, 0.087, 'plainClay:#79624e', 7)
  for (const [p, q] of [
    [a, b],
    [b, c],
    [c, d],
    [d, e],
    [e, f],
    [f, a],
  ])
    k.rod(...p, ...q, 0.069, iron, 8)

  stack(k, -9.51, -3.15, 4.422, 6.324, dress, 1)
  // The dark square above the office door is a louvred roof vent.
  const x = -3.931
  k.box(x, 5.013, -2.423, 1.075, 1.484, 0.913, iron)
  k.box(x, 5.761, -2.423, 1.171, 0.092, 1.033, lead)
  for (const side of [-1, 1]) {
    k.box(x + side * 0.522, 5.214, -1.932, 0.074, 1.057, 0.099, lead)
    for (let i = 0; i < 10; i++) {
      const y = 4.745 + i * 0.096
      k.box(x, y, -2.423 + side * 0.479, 1.013, 0.031, 0.093, 'metal:#938a82', side * 0.36)
      k.box(x + side * 0.548, y, -2.423, 0.1, 0.031, 0.917, 'metal:#938a82', 0, 0, -side * 0.36)
    }
  }
}

// The parish photographs show light plaster, dark ties and movable chairs.
// Only the portion visible from the street is drawn. Both doors stay shut.
function rooms(k: Kit) {
  const plaster = 'render:#a29883',
    chair = '#4d4a43'
  k.box(-4.469, 0.063, -2.263, 8.76, 0.146, 4.526, 'matte:#a69887')
  k.box(-4.469, 2.681, -2.266, 8.76, 0.118, 4.532, plaster)
  k.box(-4.469, 1.397, -4.435, 8.76, 2.575, 0.122, plaster)
  for (const x of [-7.851, -4.989, -3.529, -0.288]) k.box(x, 1.397, -2.322, 0.114, 2.575, 4.36, plaster)
  panel(k, -4.284, 1.202, -4.361, 1.107, 2.131, dark)
  panel(k, -4.284, 1.568, -4.354, 0.792, 1.034, 'glass:#405049')
  for (const z of [-1.428, -3.43]) k.box(-6.391, 2.54, z, 2.818, 0.188, 0.143, dark)
  for (const side of [-1, 1])
    for (const z of [-1.193, -2.347, -3.501]) {
      const x = -6.386 + side * 0.647
      k.box(x, 0.566, z, 0.492, 0.071, 0.475, chair)
      k.box(x + side * 0.216, 0.842, z, 0.066, 0.522, 0.428, chair, 0, 0, -side * 0.145)
      for (const s of [-1, 1]) {
        k.rod(x - 0.202, 0.149, z + s * 0.174, x + 0.135, 0.548, z + s * 0.174, 0.017, iron, 5)
        k.rod(x + 0.202, 0.149, z + s * 0.174, x - 0.135, 0.548, z + s * 0.174, 0.017, iron, 5)
      }
    }
  k.box(-1.885, 0.858, -1.14, 2.243, 0.066, 0.773, oak)
  k.box(-1.339, 0.953, -0.213, 1.818, 0.067, 0.33, dark)
  for (const x of [-2.847, -0.923]) k.box(x, 0.484, -1.147, 0.072, 0.72, 0.627, oak)
  k.box(-1.556, 1.064, -1.962, 0.479, 0.596, 0.123, 'matte:#34444b')
  k.box(-1.867, 1.716, -4.346, 1.326, 0.87, 0.113, 'weatheredOak:#94806b')
  for (let i = 0; i < 4; i++)
    panel(k, -2.334 + i * 0.289, 1.734 + 0.059 * (i % 2), -4.277, 0.235, 0.307, 'matte:#e0d8c1')
}

function display(k: Kit) {
  // The left light has a boarded shutter. Under each of the three lights
  // the brick nogging is set diagonally between the oak stiles.
  for (let i = 0; i <= 3; i++) k.box(-3.066 + 0.903 * i, 1.209, 0.048, 0.092, 2.176, 0.174, oak)
  for (const y of [0.182, 0.662, 0.914, 2.216]) k.box(-1.712, y, 0.041, 2.739, 0.081, 0.168, oak)
  for (const x of [-2.615, -1.712, -0.809]) {
    panel(k, x, 0.418, 0.062, 0.85, 0.403, 'matte:#d6c8af')
    for (let column = 0; column < 4; column++) {
      const left = x - 0.397 + column * 0.2
      for (let i = -2; i < 5; i++) {
        const start = 0.226 + i * 0.086
        const y = (u: number) => start + (column % 2 ? 0.19 - u : u)
        const clip = (v: number) => Math.min(0.62, Math.max(0.22, v))
        const point = (u: number, v: number): P3 => [left + u, clip(y(u) + v), 0.069]
        sheet(
          k,
          [point(0, 0), point(0.187, 0), point(0.187, 0.069), point(0, 0.069)],
          ['#ac6e56', '#894637', '#945e4b'][(column + i + 2) % 3]
        )
      }
    }
    panel(k, x, 1.393, -0.006, 0.844, 1.567, 'plateGlass:#a6b7bb')
  }
  k.box(-1.712, 0.433, 0.084, 0.183, 0.183, 0.028, 'honedStone:#dba874', 0, 0, Math.PI / 4)
  k.box(-2.615, 1.552, 0.014, 0.834, 1.215, 0.091, 'weatheredOak:#897565')
  for (const y of [0.997, 2.129]) k.box(-2.615, y, 0.082, 0.821, 0.069, 0.066, oak)
  // Small notices behind the remaining glass. Dates and text change.
  for (const [x, y, w, h, paper] of [
    [-0.965, 1.884, 0.355, 0.458, '#dfd6ae'],
    [-0.588, 1.898, 0.289, 0.466, '#eee4cc'],
    [-0.746, 1.434, 0.457, 0.38, '#dab474'],
    [-1.113, 1.282, 0.162, 0.37, '#619581'],
    [-1.987, 1.369, 0.253, 0.263, '#e2decc'],
    [-1.886, 1.709, 0.335, 0.326, '#a7c2c1'],
    [-1.902, 2.014, 0.361, 0.19, '#ebe2bd'],
    [-1.516, 1.918, 0.357, 0.429, '#e0cf9b'],
    [-1.525, 1.493, 0.339, 0.335, '#e7dcb7'],
    [-1.926, 1.111, 0.334, 0.171, '#689da3'],
    [-0.597, 1.101, 0.33, 0.221, '#e1d990'],
  ] as const)
    panel(k, x, y, -0.033, w, h, paper)
  for (const x of [-1.52, -0.97, -0.58])
    for (const y of [1.992, 1.946, 1.9, 1.854]) panel(k, x, y, -0.028, 0.211, 0.014, 'matte:#978971')
}

// The double light over a brick apron and the office display share a
// lead-covered beam. The darker recessed front door is between them.
function frontage(k: Kit) {
  k.box(-6.305, 2.589, -0.118, 12.61, 0.7, 0.236, brick)
  for (const [a, b, h] of [
    [-12.61, -7.09, 2.239],
    [-7.09, -5.637, 0.568],
    [-5.637, -4.78, 2.239],
    [-4.78, -3.868, 0.12],
    [-3.868, -3.12, 2.239],
    [-3.12, -0.303, 0.146],
    [-0.303, 0, 2.239],
  ])
    k.box((a + b) / 2, (h - 0.398) / 2, -0.118, b - a, h + 0.398, 0.236, brick)
  k.box(-3.918, 2.399, 0.16, 7.84, 0.287, 0.326, 'weatheredOak:#aea49a')
  k.box(-3.918, 2.56, 0.157, 7.92, 0.048, 0.368, lead)
  for (const x of [-7.09, -6.362, -5.64]) k.box(x, 1.412, 0.039, 0.082, 1.714, 0.153, oak)
  for (const y of [0.621, 0.908]) k.box(-6.363, y, 0.054, 1.581, 0.076, 0.158, oak)
  panel(k, -6.363, 1.419, -0.041, 1.477, 1.702, 'plateGlass:#a5b6bc')
  for (const x of [-4.724, -3.924]) k.box(x, 1.194, -0.075, 0.116, 2.14, 0.138, dark)
  for (const y of [0.193, 0.871, 2.186]) k.box(-4.324, y, -0.075, 0.861, 0.107, 0.134, dark)
  k.box(-4.324, 0.546, -0.103, 0.742, 0.645, 0.067, dark)
  panel(k, -4.324, 1.531, -0.102, 0.736, 1.23, 'plateGlass:#879587')
  panel(k, -4.165, 1.077, -0.114, 0.211, 0.18, 'matte:#eee8d1')
  k.box(-4.739, 1.057, 0.023, 0.028, 0.167, 0.09, 'metal:#b5ada1')
  k.box(-4.318, -0.078, 0.066, 1.085, 0.354, 0.467, 'stone:#958e84')
  display(k)
  for (const x of [-3.192, -0.226]) k.box(x, 1.126, 0.041, 0.149, 2.26, 0.118, 'brick:#55484a:#8b7d70:0.7')
  for (const x of [-9.228, -0.205]) {
    k.cyl(x, 1.286, 0.141, 0.057, 0.057, 3.036, iron, 8)
    for (const y of [0.64, 1.903]) k.box(x, y, 0.098, 0.149, 0.042, 0.217, iron)
  }
}

function shell(k: Kit) {
  k.box(-10.338, 1.268, -3.134, 4.544, 3.342, 5.794, brick)
  k.box(-4.035, 1.268, -5.232, 8.07, 3.342, 1.6, brick)
  k.at(0, 0, 0, Math.atan2(11.46, 2.118), () => {
    k.box(5.827, 1.268, -0.102, 11.654, 3.342, 0.204, brick)
    for (const x of [1.631, 4.519, 8.327])
      glazed(k, x, 1.627, 0.747, 0.931, { frame: oak, transom: 0.473, sill: 'stone:#bfa981' })
    k.box(3.048, 0.401, 0.024, 5.841, 0.059, 0.087, dress)
  })
  k.box(-0.044, 1.268, -11.31, 4.324, 3.342, 0.3, brick)
  k.at(-2.206, 0, -11.46, Math.atan2(-5.428, -1.575), () =>
    k.box(2.826, 1.268, -0.101, 5.652, 3.342, 0.202, brick)
  )
  // Shallow covered entry at the far end of the yard, left of the main door.
  k.box(-10.96, 2.431, 1.111, 3.311, 0.132, 2.574, lead, -0.076)
  k.box(-9.494, 1.048, 2.238, 0.118, 2.666, 0.118, oak)
  k.box(-12.463, 1.049, 1.134, 0.283, 2.842, 2.402, brick)
  k.box(-10.502, 1.082, 0.023, 0.917, 2.199, 0.073, dark)
  panel(k, -10.502, 1.525, 0.074, 0.726, 0.954, 'glass:#6b685f')
  for (let i = 0; i < 9; i++)
    k.box(-12.156 + i * 0.125, 1.086, 0.055, 0.098, 2.294, 0.123, 'weatheredOak:#595148')
}

export default {
  id: 'w150904765',
  name: 'The Bakehouse',
  aliases: ['The Bake House', 'Trumpington Church Office'],
  view: [-574.843, 3331.763, -571.28, 3339.82, 1.93],
  wall: brick,
  roof: tiles,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    if (b.points.length !== 6) return false
    k.at(bakeOrigin[0], 0, bakeOrigin[1], bakeYaw, () => {
      shell(k)
      rooms(k)
      frontage(k)
      roof(k)
    })
    return true
  },
} satisfies BuildingDetail
