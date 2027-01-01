import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { pitched } from '../regional/placeParts'
import { run } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// The open gates beside the white garage doors lead off Broadway to
// Nos. 17 and 19. The return is buff brick with a dark, boarded gable.
// https://www.geograph.org.uk/photo/6413637
const wall = 'gault:#bc9f6e'
const roof = 'metal:#a79986'
const lead = '#302d29'
const pale = '#dfd9bc'
const eaves = 2.419
const ridge = 3.468
const depth = 4.27

function doors(k: Kit, x: number) {
  k.box(x, 1.06, 0.016, 2.642, 2.421, 0.076, lead)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.661, 1.054, 0.064, 1.259, 2.309, 0.048, pale)
    for (const j of [-2, -1, 0, 1, 2])
      k.box(x + s * 0.661 + j * 0.205, 1.048, 0.094, 0.012, 2.303, 0.017, '#c8bfa5')
    for (const y of [0.268, 1.112, 2.032]) k.box(x + s * 0.856, y, 0.103, 0.902, 0.042, 0.031, lead)
  }
  k.box(x, 1.031, 0.115, 0.037, 0.382, 0.059, lead)
}

export default {
  id: 'w179316425',
  name: 'Merton House garages',
  view: [-1623.314, 2432.512, -1638.99, 2430.584, 1.711],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1639.19, 2430.57) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[1], p[2], (w) => {
        k.box(w / 2, (eaves - 0.563) / 2, -depth / 2, w, eaves + 0.563, depth, wall)
        k.at(w / 2, 0, -depth / 2, 0, () =>
          pitched(k, {
            w: w / 2,
            d: depth / 2,
            eaves,
            ridge,
            over: 0.138,
            verge: 0.115,
            trim: lead,
            wall: '#534437',
            finish: roof,
          })
        )
        // Rolled sheets have patches of exposed oxide near the gate.
        const a = Math.atan2(ridge - eaves, depth / 2)
        for (let i = 0; i < 44; i++) {
          const x = ((i + 0.5) * w) / 44
          k.box(x, (eaves + ridge) / 2 + 0.023, -depth / 4, 0.031, 0.037, 2.419, 'metal:#aea597', a)
          if (i % 7 === 0 || i % 5 === 1 || i === 2)
            k.box(
              x + 0.102,
              (eaves + ridge) / 2 + 0.041,
              -depth / 4,
              0.087,
              0.023,
              1.624 + 0.49 * Math.sin(i),
              'metal:#985134',
              a
            )
        }
        for (const x of [1.923, 5.047, 8.207]) doors(k, x)
        for (const [label, y] of [
          ['17', 1.648],
          ['19', 1.396],
        ] as const)
          k.sign(0.311, y, 0.066, 0.287, 0.207, label, '#3f3b35', '#e9e0ba')
        k.at(0, 0, -depth, -Math.PI / 2, () => {
          for (let i = 0; i < 6; i++)
            k.box(
              depth / 2,
              eaves + 0.068 + i * 0.165,
              0.033,
              depth * (1 - (i + 0.5) / 6),
              0.17,
              0.067,
              '#463933'
            )
        })
      })
    )
    return true
  },
} satisfies BuildingDetail
