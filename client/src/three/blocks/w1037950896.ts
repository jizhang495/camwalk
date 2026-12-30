import type { Vec2 } from '../../geo'
import { backFront, plot, side } from '../regional/fitzroyParts'
import { light, wall, type Hole } from '../regional/fitzroySouthParts'
import { brown, cream, fronts, hanging, iron, letters, opening, orange, pane, range } from '../regional/burleighParts'
import { coral, converters } from './burleighDisplays'
import type { BuildingDetail } from './types'

// 13–14 and 15 Burleigh Street: two shops of about 1960 with flat roofs. The left
// one has brown brick and a long window in a cream frame with a grey panel in it.
// The right one has orange brick and one large dark window.
// Grafton Daylight and Sunlight Report, July 2023, photograph of 13–14:
// https://greatercambridgeplanning.org/media/al1b4arq/cd1019a-grafton-centre-redevelopment-daylight-sunlight-report-part-1.pdf
// https://www.geograph.org.uk/photo/919198 (12 August 2008, both)
// https://www.geograph.org.uk/photo/7928875 (21 August 2024, from the south)
// Heights follow the 2019 survey. The rear is an estimate.
const blue = 'enamel:#1d3f9b',
  putty = 'matte:#ddd3bd',
  split = 7.5,
  head = 3.05

const model: BuildingDetail = {
  id: 'w1037950896',
  name: '13–15 Burleigh Street',
  view: [1027.4, -235.4, 1032.8, -242, 4.4],
  wall: brown,
  eaves: 7.5,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 6) return false
    plot(k, site, 5, (p) => {
      const { w, ring: r, base } = p
      const step: Vec2 = [7.35, 15.2],
        inner: Vec2 = [-0.49, 15.2],
        end: Vec2 = [7.3, 26.15],
        mid: Vec2 = [split, 0]
      const rear = light({ cols: 2, paint: 'enamel:#d9d5ca', jamb: brown, glass: pane })
      range(k, { ring: [r[0], mid, step, inner, r[5]], low: (i) => (i === 1 ? 7.25 : i === 2 ? 2.9 : base), top: 7.5, tint: brown, skip: [0], holes: { 2: [1.8, 4.6].map((x) => opening(x, 1.5, 4.4, 5.6, rear)) } })
      range(k, { ring: [mid, r[1], r[2], r[3], end, step], low: base, top: 7.25, tint: orange, skip: [0, 5], holes: { 3: [1.8, 4.7].map((x) => opening(x, 1.4, 4.2, 5.4, rear)), 4: [2.5, 6.5].map((x) => opening(x, 1.4, 4.2, 5.4, rear)) } })
      range(k, { ring: [inner, step, end, r[4]], low: base, top: 3, tint: brown, skip: [0, 1] })
      side(k, r[3], end, (long) => backFront(k, long, base, 3.4, { every: 3.2 }))
      side(k, end, r[4], (long) => backFront(k, long, base, 3, { every: 3.4 }))

      // One frame around a single light, a grey panel and three lights.
      const ribbon = (q: Parameters<NonNullable<Hole['paint']>>[0], h: Hole) => {
        const [y, high, z] = [(h.b + h.t) / 2, h.t - h.b, -0.07]
        q.box((h.l + h.r) / 2, y, z - 0.03, h.r - h.l, high, 0.03, pane)
        q.box(h.l + 1.95, y, z + 0.01, 1.42, high, 0.06, 'matte:#a5a8ac')
        const x = [h.l + 0.05, h.l + 1.2, h.l + 2.68, h.l + 3.82, h.l + 4.94, h.r - 0.05]
        for (const u of x) q.box(u, y, z + 0.05, 0.1, high, 0.13, cream)
        for (const [i, v] of [h.b + 0.05, h.t - 0.05].entries()) q.box((h.l + h.r) / 2, v, z + (i ? 0.05 : 0.09), h.r - h.l + 0.06, 0.1, i ? 0.13 : 0.24, cream)
        for (const [u, v] of [[0, 1], [2, 3], [3, 4], [4, 5]]) q.box((x[u] + x[v]) / 2, h.b + 0.42, z + 0.03, x[v] - x[u] - 0.1, 0.05, 0.06, cream)
      }
      wall(k, r[0], mid, head, 7.5, brown, [{ l: 0.8, r: 6.85, b: 4.75, t: 6.2, paint: ribbon }], iron)
      wall(k, mid, r[1], head, 7.25, orange, [{ l: 0.6, r: 6.2, b: 4, t: 6.15, paint: light({ cols: 5, rows: 2, paint: 'enamel:#2b2b2c', jamb: orange, glass: pane, stile: 0.08, bar: 0.07 }) }], iron)
      k.box(split + 0.02, 5.3, 0.01, 0.05, 4, 0.03, 'matte:#54483f')
      fronts(
        k,
        p,
        [
          { l: 0.75, r: 5.95, goods: 'clear', clearDoor: true, trim: blue, door: [1.35, 1.05], board: { low: 2.6, high: 3.6, tint: blue, text: 'CORAL', ink: '#f5f6f8', at: [3.5, 3.12, 2.9, 0.66] }, over: [0.45, 7.25] },
          { l: 5.95, r: 7.05, goods: 'prints', trim: blue, door: [6.5, 1], board: { low: 2.62, high: 3.58, tint: blue }, over: [5.95, 7.04] },
        ],
        head,
        putty,
        0,
        split
      )
      const colours = ['enamel:#e2b63c', 'enamel:#3c9b52', 'enamel:#c8332d']
      for (const [i, tint] of colours.entries()) k.box(5.45, 3.27 - i * 0.15, 0.128, 0.72 - i * 0.12, 0.13, 0.012, tint, 0, 0, 0.12)
      // The smaller sign faces both approaches along Burleigh Street.
      hanging(k, 0.3, 2.96, 0.66, 0.78, blue)
      for (const s of [-1, 1]) {
        k.at(0.3 + s * 0.04, 0, 0.49, (s * Math.PI) / 2, () => {
          letters(k, 0, 2.73, 0, 0.59, 0.17, 'CORAL', '#f5f6f8')
          for (const [i, tint] of colours.entries()) k.box(0.05 - i * 0.05, 3.17 - i * 0.11, 0, 0.33 - i * 0.035, 0.1, 0.012, tint, 0, 0, 0.24)
        })
      }
      fronts(
        k,
        p,
        [
          { l: 8, r: 12.2, goods: 'clear', clearDoor: true, trim: 'enamel:#3a3a3c', door: [11.5, 1.1], board: { low: 2.7, high: 3.65, tint: '#e6e2da' }, over: [7.8, 14.2] },
          { l: 12.2, r: 14, goods: 'clear', trim: 'enamel:#3a3a3c', board: { low: 2.72, high: 3.63, tint: '#e6e2da' } },
        ],
        head,
        orange,
        split,
        w
      )
      coral(k, p)
      converters(k, p)
    })
    return true
  },
}
export default model
