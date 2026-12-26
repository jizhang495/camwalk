import type { BuildingDetail } from './types'
import { divide, yardRange } from './tenisonYards'

// Two roof levels stand out on this long narrow outline in the EA 1 m
// surface. The 2017 report records windows looking out towards the vicarage.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
// https://democracy.cambridge.gov.uk/documents/s37617/161617FUL%20-%20Report.pdf
const east = {
  wall: 'stock:#eee2c6',
  roof: 'slate:#949598',
  eaves: 5.32,
  ridge: 6.69,
  frame: '#ebe8df',
  door: 'enamel:#4a5f69',
}
const west = { ...east, wall: 'stock:#dacaad', eaves: 5.06, ridge: 6.31, roof: 'slate:#89898a' }

export default {
  id: 'w134708382',
  name: 'Tenison Road stepped south range',
  partOf: 'w134708388',
  view: [1325.446, 528.693, 1332.222, 511.844, 2.79],
  wall: east.wall,
  roof: east.roof,
  eaves: east.eaves,
  roofRise: east.ridge - east.eaves,
  mass(k, site) {
    const [a, b, c, d] = site.points
    const north = divide(c, b, 0.48),
      south = divide(d, a, 0.48)
    yardRange(k, site, [a, b, north, south], east, [
      {
        holes: [
          ['pair', -1.11, 1.43, 1.01, 2.43],
          ['pair', 1.11, 1.43, 1.01, 2.43],
          ['sash', 0, 1.14, 3.49, 5.09],
        ],
      },
      {
        holes: [
          ['sash', -3.5, 1.03, 0.87, 2.32],
          ['door', -0.73, 1.11, 0, 2.32],
          ['pair', 2.47, 1.49, 0.87, 2.32],
          ['sash', -3.5, 0.96, 3.45, 4.85],
          ['sash', -0.73, 0.89, 3.45, 4.85],
          ['pair', 2.47, 1.42, 3.45, 4.85],
        ],
        pipe: -4.78,
        extra(k) {
          k.box(-0.73, 2.51, 0.078, 1.58, 0.14, 0.31, 'metal:#737879')
        },
      },
      {}, // Exposed gable at the step between the two roofs.
      {
        holes: [
          ['pair', -3.23, 1.38, 1.02, 2.43],
          ['sash', 0.18, 1.04, 1.02, 2.43],
          ['pair', 3.29, 1.38, 1.02, 2.43],
          ['sash', -3.23, 1.02, 3.45, 4.85],
          ['sash', 0.18, 1.04, 3.45, 4.85],
          ['sash', 3.29, 1.02, 3.45, 4.85],
        ],
        pipe: 4.78,
      },
    ])
    yardRange(k, site, [south, north, c, d], west, [
      { omit: true },
      {
        holes: [
          ['pair', -2.76, 1.42, 0.89, 2.26],
          ['double', 0.53, 1.71, 0, 2.35],
          ['sash', 3.44, 0.94, 0.89, 2.26],
          ['sash', -2.76, 0.94, 3.35, 4.58],
          ['pair', 0.53, 1.36, 3.35, 4.58],
          ['sash', 3.44, 0.94, 3.35, 4.58],
        ],
        pipe: 4.44,
        extra(k) {
          k.box(0.53, 2.47, 0.032, 2.04, 0.21, 0.145, 'stone:#c0b39c')
        },
      },
      { holes: [['vent', 0, 0.71, 4.34, 4.92]] },
      {
        holes: [
          ['pair', -2.74, 1.32, 1.24, 2.34],
          ['pair', 2.7, 1.32, 1.24, 2.34],
          ['sash', -2.74, 0.94, 3.35, 4.58],
          ['sash', 0.04, 0.94, 3.35, 4.58],
          ['sash', 2.7, 0.94, 3.35, 4.58],
        ],
        pipe: -4.38,
      },
    ])
    return true
  },
} satisfies BuildingDetail
