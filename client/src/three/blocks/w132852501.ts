import type { Vec2 } from '../../geo'
import { downpipe, ground, side, type Item } from '../regional/catharineParts'
import { door, lights, onFront, sill } from '../regional/gwydirParts'
import { corrugated } from '../regional/gwydirYard'
import { coat, dim, shaded } from '../regional/homeFinish'
import { vergeLine } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Long workshop in the yard at 245 Mill Road. No photograph was found. The survey of
// December 2019 gives one low roof from north to south, 3.3 m at the eaves and 6.1 m at
// the ridge. Painted brick, sheeted roof, shutter and windows are estimates.
const wallPaint = coat('painted:#d8d3c4'),
  plinth = coat('painted:#8b8a84'),
  gable = shaded(wallPaint, 0.98)
const eaves = 3.3,
  ridge = 6.1,
  high = 0.55
const bands: [number, typeof wallPaint][] = [
  [high, plinth],
  [99, wallPaint],
]

const strip = (mid: number, w: number, low = 1.5, top = 2.6): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low,
  top,
  deep: 0.1,
  paint: (k, o) => {
    lights(k, o, { frame: '#e5e6e1', parts: Math.round(w / 0.75), bars: 2, glass: 'glass:#4f5b5f' })
    sill(k, o, '#9d998e', 0.05, 0.08, 0.05)
  },
})
/** Roller shutter with its box over the opening. */
const shutter = (mid: number, w: number, top: number): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  top,
  deep: 0.16,
  paint: (k, o) => {
    const h = o.top - o.low,
      n = Math.round(h / 0.1),
      steel = '#8e979c'
    for (let i = 0; i < n; i++)
      k.box(
        o.x,
        o.low + ((i + 0.5) * h) / n,
        -o.deep + 0.03,
        o.w,
        h / n - 0.018,
        0.05,
        i % 9 === 4 ? dim(steel, 0.93) : steel
      )
    k.box(o.x, o.low + h / 2, -o.deep, o.w, h, 0.02, dim(steel, 0.55))
    for (const t of [-1, 1]) k.box(o.x + t * (o.w / 2 - 0.05), o.low + h / 2, -0.05, 0.1, h, 0.12, '#6e767b')
    k.box(o.x, o.top + 0.16, 0.13, o.w + 0.2, 0.34, 0.26, '#7c858a')
  },
})

export default {
  id: 'w132852501',
  name: 'Workshop at 245 Mill Road',
  tenantUnverified: true,
  view: [2148.6, 745.8, 2155.5, 734.1, 2.4],
  mass: (k, b) => {
    onFront(k, b, 3, (s) => {
      const [se, ne, nw, sw] = s.ring,
        wide = Math.hypot(se[0] - sw[0], se[1] - sw[1]),
        rear = Math.hypot(ne[0] - nw[0], ne[1] - nw[1])
      const gableLine = (w: number): Vec2[] => [
        [0, eaves],
        [w / 2, ridge],
        [w, eaves],
      ]
      const tops: [number, typeof wallPaint][] = [
        [high, plinth],
        [eaves, wallPaint],
        [99, gable],
      ]
      side(
        k,
        s,
        sw,
        se,
        {
          tops: gableLine(wide),
          bands: tops,
          items: [
            shutter(3.4, 3.2, 2.95),
            {
              from: 5.75,
              to: 6.7,
              top: 2.2,
              deep: 0.12,
              paint: (k, o) => {
                door(k, o, { paint: '#57656b', frame: '#dfe0db', kind: 'plain', step: false })
                k.box(o.x, o.low - 0.065, 0.02 - o.deep / 2, o.w + 0.12, 0.16, o.deep + 0.22, '#a9a397')
              },
            },
            strip(8.8, 2.2, 1.2, 2.4),
            strip(wide / 2, 1.5, 3.9, 4.8),
          ],
        },
        (w) => {
          vergeLine(k, gableLine(w), '#77756d')
          k.box(4.55 + 0.45, 2.6, 0.06, 0.16, 0.2, 0.12, '#33373a')
        }
      )
      side(k, s, se, ne, { tops: eaves, bands, items: [3, 7.6, 12.2, 16.8, 20.6].map((x) => strip(x, 2.1)) })
      side(k, s, ne, nw, { tops: gableLine(rear), bands: tops, items: [strip(3, 2), strip(8, 2)] }, (w) =>
        vergeLine(k, gableLine(w), '#77756d')
      )
      side(k, s, nw, sw, { tops: eaves, bands, items: [2.6, 14, 18.4].map((x) => strip(x, 2.1)) })
      const shape = { eaves, rise: ridge - eaves, tint: '#908d84', ends: [0.12, 0.12] as Vec2 }
      corrugated(k, nw, sw, { ...shape, run: (wide + rear) / 4 })
      corrugated(k, se, ne, { ...shape, run: (wide + rear) / 4 })
      const [front, back]: [Vec2, Vec2] = [
        [(sw[0] + se[0]) / 2, 0.12],
        [(nw[0] + ne[0]) / 2, (nw[1] + ne[1]) / 2 - 0.12],
      ]
      k.rod(front[0], ridge + 0.02, front[1], back[0], ridge + 0.02, back[1], 0.13, '#7d7b72', 6)
      downpipe(k, 0.12, s.grade(0.12, 0.1), eaves - 0.15, 0.08, '#c9ccca')
      ground(k, 0.016, 'asphalt:#8f8b86', [0, 0], [6.6, 0], [6.2, 2], [0, 4.6])
    })
    return true
  },
} satisfies BuildingDetail
