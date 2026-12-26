import type { Kit } from '../kit'
import type { BuildingDetail } from './types'
import { drain, iron, joinery, lights, stack, weathered } from './corpusCourts'

// The low limestone arm facing Kwee Court is just the eastern leg of
// Wright & Wright's L. The tall etched window faces south on w148880401.
const stone = 'portland:#e9dbbd'
const reveal = 'portland:#c3ad8b'
const cap = 'portland:#f6e9cf'
const bronze = 'metal:#61564b'
const brick = 'stock:#bdb19e'
const tiles = 'slate:#a59080'

function libraryEntrance(k: Kit, w: number) {
  k.box(0, 6.642, 0.017, w, 0.144, 0.284, cap)
  k.box(0, 0.117, 0.024, w, 0.302, 0.104, reveal)
  // Continuous bronze-framed ribbon with the short return on the end.
  k.box(-0.259, 4.378, 0.046, 8.337, 1.269, 0.136, bronze)
  for (const [i, x] of [-3.88, -2.84, -1.803, -0.763, 0.277, 1.318, 2.354, 3.397].entries()) {
    const pane = i === 4 || i === 6 ? 'glass:#6e756f' : 'glass:#545954'
    k.box(x, 4.378, 0.117, 0.98, 1.137, 0.045, pane)
  }
  k.box(-0.268, 3.683, 0.082, 8.462, 0.119, 0.284, reveal)
  k.box(-0.254, 5.016, 0.089, 8.433, 0.097, 0.253, bronze)

  const x = -0.481
  k.box(x, 1.377, 0.057, 4.326, 2.829, 0.079, '#453d33')
  for (const side of [-1, 1]) {
    k.box(x + side * 1.965, 1.381, 0.105, 0.427, 2.816, 0.106, reveal)
    k.box(x + side * 1.726, 1.386, 0.127, 0.063, 2.811, 0.205, cap)
  }
  k.box(x, 2.83, 0.091, 4.458, 0.124, 0.199, stone)
  k.cyl(x - 1.19, 1.363, 0.032, 0.196, 0.196, 2.81, stone, 12)
  k.box(x + 0.342, 1.287, 0.093, 2.298, 2.562, 0.066, bronze)
  for (const side of [-1, 1]) {
    k.box(x + 0.342 + side * 0.56, 1.32, 0.134, 1.052, 2.251, 0.045, 'glass:#525046')
    k.box(x + 0.342 + side * 0.075, 1.168, 0.178, 0.039, 0.54, 0.05, bronze)
  }
  k.box(x, 0.069, 0.097, 4.231, 0.129, 0.231, cap)
  k.box(2.078, 1.596, 0.074, 0.224, 0.41, 0.084, bronze)
  // The square ventilating tower rises behind the end of the glazing.
  k.box(3.246, 8.611, -1.527, 2.417, 4.026, 2.703, stone)
  k.box(3.246, 10.666, -1.527, 2.572, 0.142, 2.862, reveal)
  k.box(3.657, 8.888, -0.163, 1.186, 2.648, 0.068, '#373536')
  for (let i = 0; i < 11; i++) k.box(3.657, 7.735 + i * 0.231, -0.108, 1.203, 0.093, 0.106, iron, -0.263)
}

function churchyard(k: Kit, w: number) {
  // The older eastern range steps well above the court addition. Its
  // roof and the edge of the almost hidden gable can be seen across
  // St Bene't's churchyard. Retain the eaves and ridge on this side.
  k.box(0, 5.35, -2.192, w - 0.044, 10.89, 4.476, brick)
  for (const y of [3.484, 6.982]) k.box(0, y, 0.067, w, 0.116, 0.181, weathered)
  k.box(0, 10.703, 0.092, w, 0.159, 0.226, iron)
  for (const x of [-5.556, -1.865, 1.803, 5.49]) {
    const paired = x > 0
    const u = paired ? 1.338 : 1.586
    const n = paired ? 2 : 3
    for (const sill of [1.06, 4.427, 7.767]) {
      lights(k, x, sill, u, 1.829, n, weathered, 'glass:#4d5155', sill + 1.093)
      k.box(x, sill + 1.955, 0.076, u + 0.279, 0.153, 0.181, 'stone:#d6c6ab')
    }
  }
  for (const x of [-3.724, 3.67]) drain(k, x, 10.713)
  // Overhanging tile roof with a gabled end at each junction.
  for (const s of [-1, 1]) {
    k.box(0, 11.922, -2.103 + s * 1.185, w + 0.041, 0.119, 3.354, tiles, s * 0.783)
    k.at(s * (w / 2 - 0.024), 0, -2.103, (s * Math.PI) / 2, () => {
      k.tri([-2.351, 10.748, 0], [2.351, 10.748, 0], [0, 13.097, 0], brick)
    })
  }
  k.box(0, 13.094, -2.103, w, 0.123, 0.142, tiles)
  stack(k, -3.744, -2.273, 11.779, 13.94, 1.121, brick)
  // White lights over the court roof between the louvre and the library.
  k.at(0, 0, -4.43, Math.PI, () => {
    for (const x of [-4.652, -1.541, 1.699])
      lights(k, x, 8.039, 1.206, 1.704, 2, joinery, 'glass:#58575a', 8.919)
  })
}

export default {
  id: 'w148880397',
  name: 'Limestone wing of Kwee Court at Corpus Christi',
  view: [20.986, 56.038, 27.329, 46.637, 5.427],
  wall: stone,
  eaves: 6.665,
  roof: 'slate:#95918a',
  roofRise: 0,
  facade(k, { x, z, w }) {
    if (x > 34) churchyard(k, w)
    else if (x < 28 && w > 8) libraryEntrance(k, w)
    else if (x < 30 && z > 50) {
      k.box(0, 6.642, 0.013, w, 0.151, 0.259, cap)
      k.box(-0.574, 4.377, 0.033, 0.998, 1.261, 0.142, bronze)
      k.box(-0.574, 4.377, 0.117, 0.908, 1.131, 0.046, 'glass:#5c625e')
    }
    return true
  },
} satisfies BuildingDetail
