import type { BuildingDetail } from './types'
import { yardRange } from './tenisonYards'

// The block across the far end of the shop yard. The return on the
// February 1995 Carter Jonas plan is wider than the long store beside it.
// https://capturingcambridge.org/wp-content/uploads/2016/02/George-Boltons-Warehouse.-Carriers-Warehousemen-Brickmakers.pdf
const depot = {
  wall: 'stock:#e2d5b7',
  roof: 'metal:#999b9c',
  eaves: 4.8,
  ridge: 6.2,
  frame: '#d5d1c4',
  door: 'enamel:#43535b',
}

export default {
  id: 'w134708380',
  name: 'Tenison Road depot cross range',
  partOf: 'w134708381',
  view: [1330.866, 487.419, 1342.206, 491.972, 2.58],
  wall: depot.wall,
  roof: depot.roof,
  eaves: depot.eaves,
  roofRise: depot.ridge - depot.eaves,
  mass(k, site) {
    const [a, b, c, d] = site.points
    // Eaves sit on the long edges. Leave the last 5.16 m of the yard
    // elevation and the first 7 m of the south gable blind at the joins.
    yardRange(k, site, [b, c, d, a], depot, [
      {
        holes: [
          ['grid', -2.58, 2.07, 1.47, 3.22],
          ['grid', 0, 2.07, 1.47, 3.22],
          ['grid', 2.58, 2.07, 1.47, 3.22],
          ['vent', 0, 1.25, 4.58, 5.25],
        ],
        extra(k, w) {
          k.box(0, 3.36, 0.012, w - 0.86, 0.19, 0.084, 'stone:#bbb4a7')
        },
      },
      {
        holes: [
          ['door', -5.54, 1.12, 0, 2.35],
          ['loading', -2.77, 3.18, 0, 3.21],
          ['grid', 0.28, 1.85, 1.18, 2.73],
          ['grid', 0.28, 1.85, 3.14, 4.06],
        ],
        pipe: -6.54,
        extra(k, _w, base) {
          // Wall piers stop at the re-entrant angle.
          for (const x of [-4.62, -0.91, 1.42])
            k.box(x, (4.51 + base) / 2, 0.052, 0.26, 4.51 - base, 0.126, 'stock:#cdc0a8')
          k.box(-5.54, 2.48, 0.061, 1.45, 0.105, 0.29, 'metal:#a2a19c')
        },
      },
      { holes: [['vent', 3.5, 1.31, 3.09, 3.71]] },
      {
        holes: [
          ['grid', -4.72, 2.25, 2.49, 3.87],
          ['grid', -1.59, 2.25, 2.49, 3.87],
          ['grid', 1.54, 2.25, 2.49, 3.87],
          ['double', 4.77, 1.84, 0, 2.44],
          ['grid', 4.77, 1.84, 2.83, 3.87],
        ],
        pipe: 6.5,
        extra(k, _w, base) {
          for (const x of [-3.16, 0, 3.15])
            k.box(x, (4.5 + base) / 2, 0.044, 0.32, 4.5 - base, 0.106, 'stock:#d2c4a8')
        },
      },
    ])
    return true
  },
} satisfies BuildingDetail
