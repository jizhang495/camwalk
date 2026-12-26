import type { BuildingDetail } from './types'
import { along } from '../regional/wallFrame'
import { bellGable, lead, light, oval, quoins, rubbed, white } from '../regional/newnhamGate'

// Use the same moulded pediments and brick dressings as Newnham's
// earlier ranges. Main wall and individual wings in the Grange Road
// study. The gable positions follow the cross ranges on the plan.
export default {
  id: 'w160958903',
  name: 'Peile Hall, Newnham College',
  partOf: 'w628604790',
  view: [-839.7, 467.9, -826.65, 467.1, 6.7],
  extra(k, { points: p }) {
    for (const i of [19, 39, 40])
      along(k, p[i], p[(i + 1) % p.length], (w) => {
        for (const x of [0.24, w - 0.24]) quoins(k, x, 0.5, 9.86, 0.44)
        k.at(w / 2, 0, 0.28, 0, () => {
          bellGable(k, Math.min(4.5, w * 0.42), 10.18, 10.85, 1.82, 14.42, 0.65)
          oval(k, 0, 11.72, 0.74, 0.82, 0.022, white)
          oval(k, 0, 11.72, 0.59, 0.67, 0.03, 'glass:#475662')
          k.box(0, 11.72, 0.044, 1.18, 0.055, 0.046, white)
          k.box(0, 11.72, 0.044, 0.052, 1.34, 0.046, white)
        })
      })
    // Historic England 1186762. Flat heads over the casements of the
    // mansard break for the pediment above the paired central windows.
    for (const i of [4, 12, 29])
      along(k, p[i], p[i + 1], (w) => {
        const n = i === 29 ? 7 : 3
        for (let b = 0; b < n; b++) {
          const x = ((b + 0.5) * w) / n
          if (i === 29 && b === 3) {
            k.at(x, 0, 0.23, 0, () => bellGable(k, 2.58, 10.14, 10.68, 1.03, 13.39, 0.5))
            continue
          }
          k.at(x, 0, 0.13, 0, () => {
            k.box(0, 11.43, -1.04, 1.69, 1.72, 2.08, lead)
            k.box(0, 12.31, -0.94, 1.92, 0.12, 2.39, white)
            light(k, 0, 10.78, { w: 1.42, h: 1.29, pair: true, cols: 4, rows: 3 })
          })
        }
        k.box(w / 2, 10.23, 0.04, w, 0.17, 0.19, rubbed)
      })
  },
} satisfies BuildingDetail
