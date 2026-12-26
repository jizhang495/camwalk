import type { Vec2 } from '../../geo'
import { length, yawOf } from '../streetPlan'
import { terrain } from '../kit'
import { sheet } from '../regional/magdaleneCourt'
import {
  bars,
  casement,
  covering,
  flank,
  frontOf,
  groundAt,
  holeOf,
  manorBrick,
  manorSlate,
  type Light,
  type Section,
} from '../regional/manorPlaceStreet'
import { manorGate, manorWall, wallHigh } from '../regional/manorPlan'
import type { BuildingDetail } from './types'

// 89 King Street, the single-storey brick lodge between Manor Place and
// Cromwell Court. The view of 19 February 2014 shows a flat roof with a dark
// edge, a recessed entrance with a red door, lamps on the brick and the garden
// wall with its gate. Windows on the other sides are an estimate. The map
// names a tenant whom no photograph shows.
// https://www.geograph.org.uk/photo/3957391
const low: Section = [
    [0, 2.95],
    [40, 2.95],
  ],
  high: Section = [
    [0, 4.4],
    [40, 4.4],
  ]
const pale = '#d9d5c8'
export default {
  id: 'w855161119',
  name: '89 King Street',
  tenantUnverified: true,
  view: [512.5, -369.5, 511, -378.7, 2.1],
  wall: manorBrick,
  roof: manorSlate,
  mass(k, site) {
    const p = site.points as Vec2[],
      f = frontOf(site, p[8], p[0])
    covering(k, f, [p[0], p[1], p[5], p[6], p[7], p[8]], low)
    covering(k, f, [p[1], p[2], p[3], p[4], p[5]], high)
    const step = groundAt(k, f, f.world(2.6, -0.5))
    // Dark roof edge above a pale line, as on the photograph.
    const trim = (top: number) => (w: number) => {
      k.box(w / 2, top - 0.1, 0.04, w + 0.1, 0.26, 0.12, '#3a3835')
      k.box(w / 2, top - 0.29, 0.03, w, 0.07, 0.07, pale)
    }
    const front: Light[] = [
      { x: 1.05, y: step, w: 0.95, h: 2.1, back: 0.3 },
      { x: 2.95, y: step, w: 1.9, h: 2.1, lights: 3, back: 0.3 },
    ]
    flank(k, f, low, p[8], p[0], front.map(holeOf), (w) => {
      front.forEach((o) => casement(k, o))
      k.box(1.05, step + 1.03, -0.25, 0.83, 1.98, 0.05, 'enamel:#7a2620')
      k.box(1.36, step + 1.02, -0.2, 0.05, 0.16, 0.06, pale)
      k.box(2.2, step + 2.2, 0.01, 3.7, 0.18, 0.06, 'portland:#c4bcab')
      for (const x of [0.32, 4.3]) k.box(x, 2.3, 0.07, 0.16, 0.26, 0.12, '#dfe0d8')
      trim(2.95)(w)
    })
    const side: Light[] = [3.2, 6.4, 9.6].map((x) => ({ x, y: 1.35, w: 1.2, h: 0.95, lights: 2 }))
    flank(k, f, low, p[0], p[1], side.map(holeOf), (w, base) => {
      side.forEach((o) => casement(k, o))
      k.cyl(1.4, (base + 2.7) / 2, 0.08, 0.045, 0.045, 2.7 - base, '#3a3835', 8)
      trim(2.95)(w)
    })
    const west: Light[] = [
      { x: 2, y: 1.2, w: 1.2, h: 1.1, lights: 2 },
      { x: 5.4, y: 1.2, w: 1.2, h: 1.1, lights: 2, veil: true },
    ]
    for (const i of [5, 6, 7]) {
      const lights = i === 7 ? west : []
      flank(k, f, low, p[i], p[i + 1], lights.map(holeOf), (w) => {
        lights.forEach((o) => casement(k, o))
        trim(2.95)(w)
      })
    }
    // Taller store at the north end.
    for (const i of [1, 2, 3, 4]) {
      const lights: Light[] = i === 2 ? [2.4, 6.8].map((x) => ({ x, y: 2.7, w: 1.4, h: 0.8, lights: 2 })) : []
      flank(k, f, high, p[i], p[i + 1], lights.map(holeOf), (w) => {
        lights.forEach((o) => casement(k, o))
        if (i !== 4) trim(4.4)(w)
      })
    }
    k.at(p[5][0], f.lift, p[5][1], yawOf(p[5], p[1]), () => {
      const w = length(p[5], p[1])
      sheet(k, [0, 2.8, 0], [w, 2.8, 0], [w, 4.4, 0], [0, 4.4, 0], manorBrick)
      trim(4.4)(w)
    })
    if (k.scope === 'district') terrain(k, () => garden(k))
    return true
  },
} satisfies BuildingDetail

function garden(k: Parameters<BuildingDetail['mass'] & object>[0]) {
  const [a, b] = manorWall,
    w = length(a, b),
    [c, d] = manorGate
  const n = 3
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n,
      x = a[0] + (b[0] - a[0]) * t,
      z = a[1] + (b[1] - a[1]) * t
    k.at(x, 0, z, yawOf(a, b), () => {
      k.box(0, wallHigh / 2 - 0.1, 0, w / n + 0.005, wallHigh - 0.02, 0.23, manorBrick)
      k.box(0, wallHigh - 0.04, 0, w / n + 0.01, 0.11, 0.25, 'stock:#c9b393')
    })
  }
  k.at((c[0] + d[0]) / 2, 0, (c[1] + d[1]) / 2, yawOf(c, d), () => bars(k, length(c, d) - 0.04, wallHigh))
}
