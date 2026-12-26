import { onWall } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'
import { yardRange } from './tenisonYards'

// The two low brick ranges on the old depository site are consistent with
// the converted stables described in paragraphs 1.2 and 8.11, February 2017.
// https://democracy.cambridge.gov.uk/documents/s37617/161617FUL%20-%20Report.pdf
const north = {
  wall: 'stock:#dcccae',
  roof: 'slate:#898a8d',
  eaves: 5.3,
  ridge: 6.3,
  frame: '#f0ecdc',
  door: 'enamel:#405450',
}

export default {
  id: 'w134708387',
  name: 'Tenison Road north stable range',
  partOf: 'w134708388',
  view: [1350.875, 505.71, 1345.044, 503.378, 3.01],
  wall: north.wall,
  roof: north.roof,
  eaves: north.eaves,
  roofRise: north.ridge - north.eaves,
  mass(k, site) {
    yardRange(k, site, site.points, north, [
      {
        holes: [
          ['sash', -1.17, 0.95, 0.95, 2.31],
          ['door', 1.07, 1.09, 0, 2.28],
          ['pair', 0, 1.36, 3.39, 4.94],
          ['vent', 0, 0.57, 5.42, 5.76],
        ],
        extra(k) {
          k.box(1.07, 2.39, 0.041, 1.42, 0.175, 0.168, 'stone:#cec3b1')
        },
      },
      // Shared with both service buildings. Flashing sits over the narrow
      // seam where the two surveyed outlines diverge by a few centimetres.
      { party: true },
      { holes: [['vent', 0, 0.84, 4.24, 4.76]] },
      {
        holes: [
          ['pair', -7.31, 1.39, 0.97, 2.22],
          ['pair', -4.38, 1.35, 0.97, 2.22],
          ['double', -1.17, 1.85, 0, 2.31],
          ['pair', 2.02, 1.35, 0.97, 2.22],
          ['pair', 5.03, 1.39, 0.97, 2.22],
          ['door', 7.68, 1.05, 0, 2.23],
          ['sash', -7.31, 0.94, 3.41, 4.76],
          ['sash', -4.38, 0.94, 3.41, 4.76],
          ['pair', -1.17, 1.45, 3.28, 4.79],
          ['sash', 2.02, 0.94, 3.41, 4.76],
          ['sash', 5.03, 0.94, 3.41, 4.76],
          ['sash', 7.68, 0.84, 3.41, 4.76],
        ],
        pipe: -8.87,
        extra(k, w, base) {
          k.box(-1.17, 2.43, 0.039, 2.26, 0.213, 0.164, 'stone:#b6a995')
          k.box(7.68, 2.32, 0.026, 1.31, 0.162, 0.119, 'stock:#c3ac8d')
          for (const x of [-2.41, 0.07])
            k.box(x, (base + 2.52) / 2, 0.046, 0.32, 2.52 - base, 0.116, 'stock:#d2b99a')
          k.box(0, 2.91, 0.005, w, 0.083, 0.048, 'stock:#c3b399')
        },
      },
    ])
    onWall(k, site, 1, (w) => k.box(0, north.eaves + 0.007, 0.031, w, 0.064, 0.245, 'metal:#7f8181'))
    return true
  },
} satisfies BuildingDetail
