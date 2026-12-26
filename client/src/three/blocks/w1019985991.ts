import { foundationLevel } from '../foundations'
import { plate, type Point } from '../regional/magdaleneRiver'
import { rect } from '../regional/mitreParts'
import { axes } from '../regional/quaysidePlan'
import { along } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// Lock-ups on the south side of Blackmoor Head Yard: tarred doors between
// piers of buff brick under a lean-to roof of corrugated sheets.
// https://www.geograph.org.uk/photo/8005709 (28 March 2025)
// https://www.geograph.org.uk/photo/7661764 (30 November 2023)
// The roof follows the 2022 lidar surface, from 2.4 m at the yard to 3.7 m at
// the rear. The photographs show the first two bays. The others are estimates.
const buff = 'stock:#d6cdb4',
  tar = 'matte:#2b2826',
  low = 2.4,
  high = 3.7

const model: BuildingDetail = {
  id: 'w1019985991',
  name: 'Blackmoor Head Yard Lock-ups',
  view: [66.8, -558.4, 68, -553.4, 1.9],
  wall: buff,
  roof: 'metal:#7c8488',
  eaves: low,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.5 : -0.12,
      level = foundationLevel(site),
      F = axes(p[2], p[3])
    along(k, p[2], p[3], (w) => {
      const bays = 4,
        pier = 0.36,
        each = (w - pier) / bays
      for (let i = 0; i <= bays; i++)
        k.box(pier / 2 + i * each, (base + low) / 2, -0.16, pier, low - base, 0.36, buff)
      for (let i = 0; i < bays; i++) {
        const [l, r] = [pier + i * each, (i + 1) * each],
          g = inStreet ? walkHeight(...F.map([(l + r) / 2, -0.4])) - level : 0
        // The bay beside the white range stands open to the dark.
        const z = i ? -0.14 : -0.5
        k.box((l + r) / 2, (g + low) / 2 - 0.1, z, r - l, low - g + 0.2, 0.05, i ? tar : '#161514')
        if (!i) continue
        const n = Math.round((r - l) / 0.2)
        for (let j = 1; j < n; j++)
          k.box(l + ((r - l) * j) / n, g + 1.05, z + 0.03, j * 2 === n ? 0.03 : 0.014, 2.1, 0.012, '#151413')
        k.box((l + r) / 2 + 0.2, g + 1.05, z + 0.045, 0.16, 0.05, 0.04, 'metal:#7d7f7e')
      }
      k.box(w / 2, low - 0.12, -0.05, w, 0.2, 0.12, tar)
    })
    along(k, p[3], p[0], (v) =>
      plate(
        k,
        [
          [0, base],
          [v, base],
          [v, high],
          [0, low],
        ],
        [],
        buff
      )
    )
    along(k, p[1], p[2], (v) =>
      plate(
        k,
        [
          [0, base],
          [v, base],
          [v, low],
          [0, high],
        ],
        [],
        buff
      )
    )
    along(k, p[0], p[1], (v) => plate(k, rect(0, base, v, high), [], buff))
    // Corrugated sheets, whose ends stand over the doors.
    const w = F.w,
      n = Math.round(w / 0.3)
    const pt = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    const [front, rear] = [-0.28, 6.1]
    for (let i = 0; i < n; i++) {
      const [a, b] = [(w * i) / n, (w * (i + 1)) / n],
        c = (a + b) / 2
      for (const [s, t, up, on] of [
        [a, c, 0, 0.07],
        [c, b, 0.07, 0],
      ]) {
        const q = [
          pt(s, low + up, front),
          pt(t, low + on, front),
          pt(t, high + on, rear),
          pt(s, high + up, rear),
        ]
        k.tri(q[0], q[1], q[2], 'metal:#7c8488')
        k.tri(q[0], q[2], q[3], 'metal:#7c8488')
      }
    }
    return true
  },
}
export default model
