import type { Kit } from '../kit'
import { deck, downpipe, face, fronted, wall } from '../regional/trumpingtonRowParts'
import { opening, panel } from './botolphMasonry'
import { band, hostelBrick as brick, hostelStone as stone } from './cosinGables'
import type { BuildingDetail } from './types'

// Private doorway between the Master's Lodge and the lower north wing of
// the Hostel. The 1927 entrance plate shows this low parapet almost level
// with the Hostel's first string. The survey samples the tall adjoining roofs.
const base = -0.37,
  coping = 3.92
const returnStone = 'stone:#d2c9b4'

function entrance(k: Kit, w: number, x: number, foot: number) {
  const o = opening(x, 1.54, foot, 2.66, 0.205)
  // The lining behind the projecting stone case is painted like the frame.
  wall(k, [0, w], [base, coping - 0.16], brick, [o], '#d2c9b4')
  for (const [a, b] of [
    [0, x - 0.75],
    [x + 0.75, w],
  ])
    band(k, [a, b], [base, 0.244], 0.04, stone)
  // The deep rectangular stone case has a finer projecting inner moulding.
  for (const side of [-1, 1]) {
    const u = x + side * 0.861
    band(k, [u - 0.096, u + 0.096], [foot - 0.09, 2.86], 0.086, stone, 0.067)
    band(k, [u - 0.113, u + 0.113], [foot - 0.12, 0.31], 0.114, returnStone)
    k.box(x + side * 0.775, (2.68 + foot) / 2, 0.098, 0.057, 2.68 - foot, 0.064, returnStone)
    k.box(x + side * 0.732, (2.66 + foot) / 2, -0.124, 0.08, 2.66 - foot, 0.17, '#eeede3')
  }
  band(k, [x - 0.965, x + 0.965], [2.655, 2.865], 0.104, stone, 0.09)
  band(k, [x - 0.99, x + 0.99], [2.859, 2.926], 0.147, stone)
  band(k, [x - 0.8, x + 0.8], [2.626, 2.697], 0.136, returnStone, 0.136)
  band(k, [x - 0.84, x + 0.84], [foot - 0.161, foot + 0.017], 0.21, 'stone:#c7bda9', 0.236)
  const h = 2.65 - foot
  panel(k, x, foot + h / 2, -0.202, 1.53, h, '#55524a')
  for (let i = 0; i < 10; i++) {
    const u = x + (i - 4.5) * 0.137
    k.box(u, foot + h / 2, -0.166, 0.129, h - 0.039, 0.062, i % 3 ? '#dfdfd5' : '#d6d6ca')
  }
  k.box(x, foot + h / 2, -0.112, 0.055, h - 0.017, 0.065, '#ece9dc')
  k.box(x + 0.112, foot + 1.05, -0.115, 0.087, 0.216, 0.06, 'metal:#403936')
  k.cyl(x + 0.112, foot + 1.091, -0.068, 0.032, 0.032, 0.062, 'metal:#a58b5c', 8, Math.PI / 2)
}

export default {
  id: 'w151554008',
  name: 'Peterhouse Lodge link doorway',
  view: [117.619, 325.884, 124.606, 321.478, 2.08],
  eaves: coping,
  roofRise: 0,
  mass(k, site) {
    fronted(k, site, 3, ([a, b, c, d, e], grade) => {
      const x = Math.hypot(...e)
      const foot = grade(...e) + 0.064
      face(k, d, a, (w) => entrance(k, w, x, foot))
      face(k, b, c, (w) => {
        wall(k, [0, w], [base, coping - 0.16], brick)
        band(k, [0, w], [base, 0.26], 0.041, stone)
        downpipe(k, w - 0.33, [base, coping - 0.2])
      })
      for (const [p, q] of [
        [d, a],
        [b, c],
      ])
        face(k, p, q, (w) => {
          band(k, [0, w], [coping - 0.24, coping - 0.158], 0.068, returnStone, 0.22)
          band(k, [-0.023, w + 0.023], [coping - 0.166, coping], 0.12, stone, 0.27)
        })
      // Close the narrow ends just inside the two existing party walls.
      for (const [p, q] of [
        [a, b],
        [c, d],
      ])
        face(k, p, q, (w) => k.at(0, 0, -0.068, 0, () => wall(k, [0, w], [base, coping - 0.2], brick)))
      deck(k, [a, b, c, d], coping - 0.2, 'metal:#817e77')
    })
    return true
  },
} satisfies BuildingDetail
