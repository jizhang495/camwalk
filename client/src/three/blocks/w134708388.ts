import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import { smallSash, stack } from '../regional/tenisonMasonry'
import { divide, yardRange } from './tenisonYards'

// Right edge of the views of 3 June 2008 and 16 February 2015. The
// projecting boarded bay has four lights per storey, with two more above.
// https://commons.wikimedia.org/wiki/File:Bolton%27s_Warehouse,_Tenison_Road_-_geograph.org.uk_-_829631.jpg
// https://commons.wikimedia.org/wiki/File:Warehouse_on_Tenison_Rd_-_geograph.org.uk_-_4370255.jpg
const front = {
  wall: 'stock:#fff8db',
  roof: 'slate:#8c8885',
  eaves: 6.3,
  ridge: 8.8,
  frame: '#e2dece',
  door: 'enamel:#40585d',
}
const back = { ...front, wall: 'stock:#e2d4ba', eaves: 5.39, ridge: 7.23 }
const lead = 'metal:#7c8792'

function bay(k: Kit, w: number, base: number) {
  // The board joints stop at the sill. Keep the deep capping above head height.
  for (const [low, high, n, width] of [
    [base, 0.65, 4, 3.92],
    [2.63, 3.85, 4, 3.92],
    [5.7, 6.55, 2, 1.82],
  ]) {
    const loft = n === 2
    const head = loft ? 7.68 : high < 1 ? 2.63 : 5.7
    const z = loft ? 0.06 : 0.113
    const d = loft ? 0.145 : 0.25
    k.box(0, (high + low) / 2, z, width, high - low, d, front.frame)
    const count = Math.round(width / 0.133)
    for (let i = 1; i < count; i++)
      k.box(width * (i / count - 0.5), (high + low) / 2, z + d / 2, 0.012, high - low, 0.013, '#bdbbab')
    k.box(0, (head + high) / 2, z / 2 - 0.015, width, head - high, z - 0.01, '#b6b6ab')
    const step = (width - 0.14) / n
    for (let i = 0; i < n; i++) {
      const x = step * (i - (n - 1) / 2)
      smallSash(k, { x, w: step - 0.024, sill: high, head }, z + 0.013, 1, 1, front.frame)
    }
    k.box(0, high - 0.041, z + 0.005, width + 0.07, 0.081, d + 0.01, '#d1cdbd')
    for (const s of [-1, 1])
      k.box(s * (width / 2 - 0.038), (head + high) / 2, z, 0.078, head - high, d, front.frame)
  }
  for (const [y, width] of [
    [2.63, 4.04],
    [5.7, 4.22],
    [7.68, 1.86],
  ]) {
    k.box(0, y + 0.047, 0.135, width, 0.094, 0.275, '#cfccbf')
    k.box(0, y + 0.114, 0.15, width + 0.075, 0.048, 0.34, lead)
  }
  for (const s of [-1, 1]) {
    // Cream rafter ends and dark bargeboard above the brickwork.
    for (const x of [1.44, 2.49]) {
      const y = front.ridge - ((front.ridge - front.eaves) * 2 * x) / w - 0.16
      k.box(s * x, y, 0.086, 0.104, 0.18, 0.27, front.frame)
    }
    k.box(s * 2.33, 3.67, 0.018, 0.72, 0.078, 0.078, 'stone:#d8cfbb')
  }
}

export default {
  id: 'w134708388',
  name: 'Tenison Road gables beside the warehouse',
  view: [1292.4, 505.25, 1303.7, 503.17, 3.98],
  wall: front.wall,
  roof: front.roof,
  eaves: front.eaves,
  roofRise: front.ridge - front.eaves,
  mass(k, site) {
    const [a, b, c, d] = site.points
    // The roof steps down about ten metres back from the street.
    const north = divide(c, b, 0.57),
      south = divide(d, a, 0.57)
    yardRange(k, site, [south, north, c, d], front, [
      {}, // Exposed rear gable above the lower roof.
      {
        holes: [
          ['sash', -2.82, 0.88, 3.98, 5.42],
          ['sash', 1.45, 0.86, 3.98, 5.42],
        ],
        pipe: 4.76,
      },
      { extra: bay },
      {
        holes: [
          ['sash', -3.2, 1.06, 0.8, 2.63],
          ['door', -0.42, 1.17, 0, 2.46],
          ['sash', 2.89, 1.06, 0.8, 2.63],
          ['sash', -3.2, 1.05, 3.97, 5.63],
          ['sash', -0.42, 0.79, 4.1, 5.63],
          ['sash', 2.89, 1.06, 3.97, 5.63],
        ],
        pipe: 4.74,
        extra(k) {
          k.box(-0.42, 2.53, 0.04, 1.5, 0.15, 0.24, front.frame)
          k.box(-0.42, 2.63, 0.11, 1.69, 0.05, 0.4, lead)
          stack(k, 1.43, -2.69, 7.79, 9.26, 0.95, 0.55, back.wall, 3, '#a95f46')
        },
      },
    ])
    yardRange(k, site, [a, b, north, south], back, [
      {
        holes: [
          ['sash', -1.15, 1.07, 0.85, 2.3],
          ['door', 1.1, 1.06, 0, 2.19],
          ['sash', -0.95, 0.97, 3.55, 4.88],
          ['sash', 1.12, 0.97, 3.55, 4.88],
        ],
      },
      {
        holes: [
          ['pair', -1.36, 1.19, 1.4, 2.39],
          ['pair', 1.54, 1.21, 3.68, 4.85],
        ],
        pipe: -3.47,
      },
      { omit: true },
      {
        holes: [
          ['sash', -1.97, 0.94, 1.06, 2.37],
          ['pair', 1.45, 1.57, 1.06, 2.37],
          ['sash', -1.97, 0.94, 3.52, 4.88],
          ['sash', 1.45, 0.94, 3.52, 4.88],
        ],
        pipe: 3.45,
      },
    ])
    return true
  },
} satisfies BuildingDetail
