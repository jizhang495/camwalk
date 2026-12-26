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
