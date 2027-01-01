import { cycleRow } from '../regional/stEdmundsCycles'
import { length, yawOf } from '../streetPlan'
import type { BuildingDetail } from './types'

// Bene’t House staff cycle parking. The 2019 court view catches the
// flat eaves and lamp behind the open iron gate. Use the dark timber
// and thin capping of the larger entrance shelter further north.
const top = 2.354
const timber = 'matte:#4a2f29'
const fascia = 'matte:#613c33'
const felt = 'matte:#56585a'

export default {
  id: 'w147318790',
  name: 'St Edmund’s College staff cycle shelter',
  partOf: 'w60375445',
  view: [-552.95, -936.92, -548.79, -941.73, 1.44],
  wall: timber,
  roof: felt,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    const [a, b, , d] = site.points
    const w = length(a, b),
      l = length(d, a)
    k.at(d[0], 0, d[1], yawOf(d, a) + Math.PI / 2, () => {
      k.box(w / 2, top - 0.09, l / 2, w, 0.14, l, timber)
      k.box(w / 2, top, l / 2, w + 0.09, 0.051, l + 0.09, felt)
      for (const x of [0, w]) k.box(x, top - 0.164, l / 2, 0.076, 0.274, l, fascia)
      for (const z of [0, l]) k.box(w / 2, top - 0.164, z, w, 0.274, 0.076, fascia)
      for (let i = 0; i <= 3; i++) {
        const z = 0.174 + (i * (l - 0.348)) / 3
        for (const x of [0.14, w - 0.14]) k.box(x, 0.904, z, 0.122, 2.587, 0.122, timber)
        k.box(w / 2, top - 0.235, z, w - 0.14, 0.15, 0.095, timber)
      }
      k.cyl(0.43, 2.008, l - 0.23, 0.025, 0.046, 0.218, '#363430', 7)
      k.ball(0.43, 1.861, l - 0.23, 0.094, 0.094, 0.094, 'light:#ffedc6')
      cycleRow(k, w / 2, 0.805, l - 0.805, 1.075, (i) => [1, 0, 1, 0, 0, 2, 0][i])
    })
    return true
  },
} satisfies BuildingDetail
