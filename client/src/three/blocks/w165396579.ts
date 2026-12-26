import type { BuildingDetail } from './types'
import { gilbertWalls } from './gilbertJoinery'
import { along, between, lean, ridgeRoof, stack } from './gilbertRoofs'

// The metre surface shows a long front-to-back crest around 7 m and a
// low roof at the garden end. Keep the original step beside the front bay.
const fabric = { wall: 'brick:#af6c56', upper: 'plaster:#eee7d9', roof: 'slate:#8a6553', eaves: 5.59 }
const rise = 1.66
export default {
  id: 'w165396579',
  name: 'Gilbert Road gable west of Stretten Avenue',
  view: [3.7, -1909.76, 2.6, -1898.7, 3.5],
  ...fabric,
  roofRise: rise,
  mass(k, { points: [a, b, c, d, e, f] }) {
    const gardenLeft = between(a, b, 0.242)
    const gardenRight = between(e, f, 0.72)
    const end = between(gardenRight, gardenLeft, 0.312)
    const wall = gilbertWalls(k, fabric)
    wall(b, c, [[0, 2.84, 'bay']], [[0, 2.84, 'bay']], fabric.eaves, -2.11)
    wall(c, d)
    wall(d, e, [[0, 1.47, 'porch', 0.082, '#314943']], [[0, 1.07]], 5.19, 0.92)
    wall(e, gardenRight, [[1.82, 0.93]], [[-0.85, 0.89]], 5.19)
    wall(gardenRight, end, [], [[0, 1.02]], 5.19)
    wall(end, gardenLeft, [], [[0, 2.12]], fabric.eaves, 2.07)
    wall(
      gardenLeft,
      b,
      [[-2.14, 1.36]],
      [
        [-0.86, 1.08],
        [2.21, 0.83],
      ]
    )
    ridgeRoof(k, [c, end, gardenLeft, b], fabric.eaves, rise, fabric.roof, fabric.upper, 0.5, 0, 0)
    lean(k, [e, gardenRight, end, d], 5.19, 0.399, fabric.upper, fabric.roof)
    stack(k, b, c, 1.67, 7.29, 7.66, fabric.wall)

    // Timber uprights and the small vertical drops beside the gable as
    // on the houses nearer Stretten Avenue in Geograph 7000157 (2021).
    along(k, b, c, (w) => {
      const dark = '#453a36'
      k.box(0, fabric.eaves + 0.026, 0.051, w, 0.129, 0.121, dark)
      for (let i = -2; i <= 2; i++) {
        const h = rise * (1 - Math.abs(i) * 0.296)
        k.box(i * w * 0.148, fabric.eaves + h / 2, 0.031, 0.115, h, 0.106, dark)
      }
      for (const s of [-1, 1]) k.box(s * 1.856, 5.189, 0.038, 0.097, 0.76, 0.126, dark)
    })

    wall(gardenRight, f, [[0.12, 1.16]], [], 2.67)
    wall(
      f,
      a,
      [
        [-1.88, 1.74],
        [1.34, 3.21, 'glazed', 0.061],
      ],
      [],
      2.67,
      3.18
    )
    wall(a, gardenLeft, [[0.12, 1.74]], [], 2.67)
    lean(k, [f, a, gardenLeft, gardenRight], 2.67, 0.62, fabric.wall, 'slate:#857467')
    return true
  },
} satisfies BuildingDetail
