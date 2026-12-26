import type { BuildingDetail } from './types'
import { along } from '../regional/wallFrame'
import { light, oval, white, dormer } from '../regional/newnhamGate'

// South front of St Chad's. The survey steps in between the projecting
// bays for a pair of six-over-six sashes flanked by round inglenook lights.
// The main roof, bays and north entrance are in w157592042.
export default {
  id: 'w157592041',
  name: 'St Chad’s, 48 Grange Road',
  view: [-788.1, 102.8, -786.4, 87.5, 5.1],
  extra(k, { points: p }) {
    along(k, p[4], p[5], (w) => {
      for (const y of [0.86, 4.71])
        for (const s of [-1, 1]) {
          const x = w / 2 + s * 1.03
          light(k, x, y, { w: 1.32, h: 2.12, cols: 3, rows: 4, meet: true })
          k.box(x, y - 0.27, 0.04, 1.43, 0.32, 0.085, 'brick:#d29270')
          const u = w / 2 + s * 2.78,
            v = y + 1.06
          oval(k, u, v, 0.475, 0.475, 0.025, white)
          oval(k, u, v, 0.375, 0.375, 0.034, 'glass:#46515b')
          for (const j of [-1, 1]) k.box(u, v + j * 0.457, 0.048, 0.19, 0.21, 0.135, 'stone:#e9d6b9')
          for (const h of [0, Math.PI / 2]) k.box(u, v, 0.047, 0.79, 0.04, 0.05, white, 0, 0, h)
        }
      k.at(w / 2, 0, 0.12, 0, () =>
        dormer(k, 0, 8.04, 4.31, { w: 2.39, h: 1.3, cols: 4, rows: 2, pair: true, rise: 0.45 })
      )
    })
    for (const i of [2, 6])
      along(k, p[i], p[i + 1], (w) => {
        k.box(w / 2, 7.77, 0.065, w, 0.19, 0.2, white)
        for (let j = -4; j <= 4; j++) {
          const width = (1 - (j + 4) * 0.094) * w * 0.84
          k.box(w / 2, 9.06 + j * 0.25, 0.091, width, 0.245, 0.1, '#e6e0d3')
        }
        k.at(w / 2, 0, 0.165, 0, () => light(k, 0, 8.31, { w: 1.57, h: 1.34, pair: true, cols: 4, rows: 3 }))
      })
  },
} satisfies BuildingDetail
