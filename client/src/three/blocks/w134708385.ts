import type { Kit } from '../kit'
import { counter, lining, shelves } from './displayJoinery'
import type { BuildingDetail } from './types'
import { yardRange } from './tenisonYards'

// The old depot plan and the adjacent shop in May 2020 give the junction.
// The EA cross-section rises towards the shared southern boundary.
// https://capturingcambridge.org/petersfield/tenison-road/tenison-road-salvation-army-hall-site/
// https://capturingcambridge.org/wp-content/uploads/2016/02/George-Boltons-Warehouse.-Carriers-Warehousemen-Brickmakers.pdf
const wing = {
  wall: 'paintedStock:#e3e0d4',
  roof: 'metal:#b4b5b4',
  eaves: 4.6,
  ridge: 6.14,
  mono: true,
  frame: '#e6e5dc',
  door: 'enamel:#3f4e61',
}

// Furniture and music occupy opposite ends of the store. The use
// and the positions of the fittings are inferred from the shop account:
// https://www.varsity.co.uk/fashion/25260
const oak = '#915d39',
  walnut = '#553b32'

function dresser(k: Kit, width: number) {
  k.box(0, 0.47, 0, width, 0.94, 0.54, walnut)
  k.box(0, 0.967, 0, width + 0.1, 0.054, 0.64, oak)
  for (let i = 0; i < 3; i++) {
    const y = 0.23 + i * 0.28
    k.box(0, y, 0.28, width - 0.08, 0.245, 0.048, oak)
    for (const s of [-1, 1])
      k.cyl(s * width * 0.28, y, 0.328, 0.036, 0.033, 0.048, 'metal:#b69c53', 6, Math.PI / 2)
  }
  for (const s of [-1, 1]) k.box(s * width * 0.41, 1.53, -0.22, 0.048, 1.12, 0.044, walnut)
  k.box(0, 1.63, -0.21, width * 0.82, 1.04, 0.07, walnut)
  k.box(0, 1.63, -0.16, width * 0.75, 0.94, 0.04, '#acbec0')
  k.cyl(0.28, 1.19, 0.08, 0.055, 0.115, 0.39, '#9f673b', 7)
  k.cyl(0.28, 1.49, 0.08, 0.116, 0.214, 0.234, '#deb765', 9)
}

function barn(k: Kit) {
  lining(k, 17.52, 3.69, 4.75, '#b5a48b', '#8b8274')
  k.at(-0.26, 0, -4.45, 0, () =>
    shelves(k, 3.45, oak, ['#8a4548', '#5c774e', '#3f444f', '#c69746', '#587592'], 5)
  )
  k.at(2.12, 0, -2.55, 0, () => counter(k, 1.58, '#566984', '#cfac83'))
  // LP sleeves in a high wall rack and a pair of browsing bins.
  const sleeves = ['#bd9a4c', '#a3c4b9', '#b66455', '#ded7bf']
  function records(columns: number) {
    const span = columns * 0.395 + 0.18
    k.box(0, 1.356, 0, span, 2.712, 0.14, walnut)
    for (let i = 0; i < 3; i++) {
      const y = 1.353 + i * 0.47
      k.box(0, y, 0.21, span, 0.046, 0.34, oak)
      for (let j = 0; j < columns; j++) {
        const x = (j + 0.5 - columns / 2) * 0.395
        k.box(x, y + 0.184, 0.25, 0.319, 0.324, 0.045, sleeves[(i + j) % 4])
        k.cyl(x, y + 0.18, 0.288, 0.123, 0.123, 0.021, '#29272c', 10, Math.PI / 2)
        k.cyl(x, y + 0.18, 0.307, 0.042, 0.042, 0.021, '#dba857', 7, Math.PI / 2)
      }
    }
  }
  // The high sill conceals the bins from the yard. Turn the sleeves
  // round the end wall so they show from the shop and church side.
  k.at(-6.64, 0, -4.59, 0, () => records(8))
  k.at(-8.64, 0, -1.86, Math.PI / 2, () => records(6))
  for (const x of [-7.34, -5.67]) {
    k.box(x, 0.44, -2.1, 1.33, 0.88, 0.84, oak)
    for (let j = 0; j < 3; j++) {
      k.box(x + (j - 1) * 0.407, 1.006, -2.1, 0.35, 0.31, 0.65, ['#4e3c3b', '#89786a', '#9a7748'][j], -0.08)
    }
    k.box(x, 0.952, -1.71, 1.33, 0.18, 0.065, walnut)
  }
  // Acoustic guitars hanging under the high grid windows.
  k.box(-3.37, 2.73, -4.53, 2.46, 0.108, 0.31, walnut)
  for (const [i, tint] of ['#db9b51', '#965433', '#d7b884', '#b86d38'].entries()) {
    const x = -4.33 + 0.64 * i
    k.box(x, 2.28, -4.31, 0.083, 0.86, 0.083, walnut)
    k.box(x, 2.69, -4.33, 0.13, 0.173, 0.144, oak)
    k.cyl(x, 2.12, -4.29, 0.168, 0.168, 0.147, tint, 12, Math.PI / 2)
    k.cyl(x, 1.855, -4.289, 0.22, 0.22, 0.155, tint, 12, Math.PI / 2)
    k.cyl(x, 2.04, -4.2, 0.083, 0.083, 0.026, '#332523', 9, Math.PI / 2)
    k.box(x, 1.815, -4.2, 0.166, 0.05, 0.021, walnut)
  }
  k.at(4.09, 0, -3.98, 0, () => dresser(k, 1.6))
  // A restored writing cabinet beyond the sofa, with an arched
  // mantel clock between the coloured spines on its top shelf.
  k.at(6.88, 0, -1.49, -0.237, () => {
    k.box(0, 0.568, 0, 1.49, 1.136, 0.691, walnut)
    for (const s of [-1, 1]) {
      k.box(s * 0.36, 0.557, 0.35, 0.626, 0.951, 0.044, oak)
      k.box(s * 0.116, 0.706, 0.388, 0.053, 0.06, 0.038, 'metal:#b69c53')
    }
    k.box(0, 1.154, 0, 1.64, 0.066, 0.814, oak)
    k.box(0, 1.625, -0.295, 1.48, 0.884, 0.104, walnut)
    k.box(0, 2.096, -0.117, 1.56, 0.074, 0.479, oak)
    for (const s of [-1, 1]) {
      k.box(s * 0.714, 1.627, -0.116, 0.068, 0.883, 0.442, oak)
      for (let j = 0; j < 3; j++) {
        const h = 0.32 + 0.055 * j
        k.box(s * (0.41 + j * 0.09), 1.186 + h / 2, 0, 0.085, h, 0.227, sleeves[j + (s > 0 ? 1 : 0)])
      }
    }
    k.box(0, 1.36, 0.112, 0.49, 0.35, 0.256, oak)
    k.cyl(0, 1.525, 0.112, 0.245, 0.245, 0.256, oak, 14, Math.PI / 2)
    k.cyl(0, 1.525, 0.25, 0.198, 0.198, 0.024, '#ead7b1', 14, Math.PI / 2)
    k.box(0.043, 1.577, 0.268, 0.018, 0.157, 0.011, walnut, 0, 0, -0.691)
    k.box(-0.049, 1.525, 0.268, 0.116, 0.018, 0.011, walnut)
  })
  // A second-hand sofa below the first low casement.
  k.at(4.22, 0, -1.56, 0.17, () => {
    k.box(0, 0.3, 0, 2.23, 0.47, 0.85, '#485c54')
    for (const s of [-1, 1]) {
      k.box(s * 1.06, 0.54, 0, 0.19, 0.43, 0.9, '#4c675c')
      k.box(s * 0.48, 0.765, -0.3, 0.946, 0.62, 0.27, '#6d8a74', -0.15)
      k.box(s * 0.48, 0.528, 0.09, 0.946, 0.22, 0.68, '#73947b')
      k.box(s * 0.74, 0.84, -0.028, 0.379, 0.388, 0.17, '#bd784a', -0.32, 0, s * 0.22)
    }
  })
}

export default {
  id: 'w134708385',
  name: 'Tenison Road shop yard and long store',
  partOf: 'w134708381',
  view: [1338.84, 476.251, 1332.976, 489.905, 2.41],
  wall: wing.wall,
  roof: wing.roof,
  eaves: wing.eaves,
  roofRise: wing.ridge - wing.eaves,
  mass(k, site) {
    yardRange(k, site, site.points, wing, [
      { party: true },
      {
        clear: true,
        holes: [
          ['grid', -6.85, 2.19, 1.58, 3.04],
          ['grid', -3.46, 2.19, 1.58, 3.04],
          ['double', -0.17, 2.06, 0, 2.58],
          ['grid', -0.17, 2.06, 2.64, 3.19],
          ['pair', 3.42, 1.82, 1.16, 2.52],
          ['pair', 6.73, 1.82, 1.16, 2.52],
        ],
        pipe: 8.87,
        extra(k, w, base) {
          k.at(0, 0.085, -0.05, 0, () => barn(k))
          for (const x of [-8.92, -5.17, -1.79, 1.48, 5.06])
            k.box(x, (4.42 + base) / 2, 0.061, 0.28, 4.42 - base, 0.134, 'paintedStock:#d7d5c9')
          k.box(-0.17, 3.33, 0.09, 2.68, 0.095, 0.35, 'metal:#999e9f')
          k.box(0, 3.99, 0.018, w, 0.104, 0.062, 'paintedStock:#c7c4b8')
        },
      },
      { party: true },
      {
        party: true,
        holes: [
          ['door', -7.55, 1.1, 0, 2.21],
          ['grid', -4.85, 1.94, 2.77, 3.95],
        ],
        extra(k, w) {
          k.box(0, 6.1, 0.04, w, 0.145, 0.18, 'metal:#777d7e')
        },
      },
    ])
    return true
  },
} satisfies BuildingDetail
