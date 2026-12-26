import type { Vec2 } from '../../geo'
import { downpipe, ground, plane, side, soldiers, type Item } from '../regional/catharineParts'
import { door, eavesBoard, lights, onFront, sill } from '../regional/gwydirParts'
import { coat, shaded, sheet } from '../regional/homeFinish'
import { vergeLine } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Workshop in the yard behind 235 to 243 Mill Road, seen only through the gateway. No
// photograph was found. Length, eaves and ridge are from the survey of December 2019,
// which shows a gable at the west end and a hip at the east. Brick, slate, doors and
// windows are estimates after the older yards of Romsey.
const brick = coat('gault:#a08f6d'),
  slate = coat('slate:#62666b')
const eaves = 3.15,
  ridge = 5.2
const bands: [number, typeof brick][] = [[99, brick]]

const steel = (mid: number, w: number, parts: number): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low: 1.05,
  top: 2.45,
  deep: 0.11,
  paint: (k, o) => {
    lights(k, o, { frame: '#d9dad3', parts, bars: 3, glass: 'glass:#4b565a' })
    sill(k, o, '#8d8674', 0.05, 0.08, 0.06)
    soldiers(k, mid - w / 2 - 0.08, mid + w / 2 + 0.08, o.top, shaded(brick, 0.92))
  },
})
/** Pair of boarded doors on strap hinges. */
const boarded = (mid: number, w: number): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  top: 2.65,
  deep: 0.14,
  paint: (k, o) => {
    const z = -o.deep + 0.02,
      tint = '#4c5f63'
    k.box(o.x, (o.low + o.top) / 2, z, o.w, o.top - o.low, 0.05, tint)
    const n = Math.round(o.w / 0.15)
    for (let i = 1; i < n; i++) {
      const x = o.x - o.w / 2 + (i * o.w) / n,
        half = i === Math.round(n / 2) ? 0.012 : 0.005
      sheet(k, x - half, x + half, o.low, o.top, z + 0.028, '#2f3c3f')
    }
    for (const t of [-1, 1])
      for (const y of [o.low + 0.4, o.top - 0.4])
        k.box(o.x + t * (o.w / 2 - 0.42), y, z + 0.035, 0.8, 0.06, 0.02, '#24292b')
    k.box(o.x, o.top + 0.1, 0.004, o.w + 0.3, 0.2, 0.02, '#8b8576')
  },
})

export default {
  id: 'w132855153',
  name: 'Workshop behind 243 Mill Road',
  tenantUnverified: true,
  view: [2149.2, 742.4, 2147.5, 727.2, 2.2],
  mass: (k, b) => {
    onFront(k, b, 3, (s) => {
      const [se, ne, nw, sw] = s.ring,
        mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2],
        west = mid(sw, nw),
        far = mid(se, ne),
        hip: Vec2 = [far[0] - 2.4, far[1] - (2.4 * (far[1] - west[1])) / far[0]]
      side(k, s, sw, se, {
        tops: eaves,
        bands,
        items: [
          steel(2.3, 1.7, 3),
          boarded(5.6, 2.5),
          steel(9.1, 1.7, 3),
          {
            from: 11,
            to: 11.95,
            top: 2.25,
            deep: 0.12,
            paint: (k, o) => {
              door(k, o, { paint: '#4c5f63', kind: 'boards', step: false })
              k.box(o.x, o.low - 0.065, 0.02 - o.deep / 2, o.w + 0.12, 0.16, o.deep + 0.22, '#a9a397')
            },
          },
          steel(13.6, 1.4, 2),
        ],
      })
      side(k, s, se, ne, { tops: eaves, bands })
      side(k, s, ne, nw, { tops: eaves, bands })
      const span = Math.hypot(nw[0] - sw[0], nw[1] - sw[1])
      const line: Vec2[] = [
        [0, eaves],
        [span / 2, ridge],
        [span, eaves],
      ]
      side(k, s, nw, sw, { tops: line, bands, items: [steel(span / 2, 1.3, 2)] }, () => vergeLine(k, line))
      const top = (p: Vec2, y: number): [number, number, number] => [p[0], y, p[1]],
        out = 0.2
      const [w, h] = [top(west, ridge), top(hip, ridge)]
      const drop = ((ridge - eaves) * out) / (span / 2),
        low = eaves - drop
      const at = (p: Vec2, x: number, z: number): [number, number, number] => [p[0] + x, low, p[1] + z]
      plane(k, s, slate, eaves, at(sw, 0, out), at(se, out, out), h, w)
      plane(k, s, slate, eaves, at(ne, out, -out), at(nw, 0, -out), w, h)
      plane(k, s, slate, eaves, at(se, out, out), at(ne, out, -out), h)
      k.rod(w[0], ridge + 0.02, w[2], h[0], ridge + 0.02, h[2], 0.08, '#4f5256', 6)
      for (const p of [at(se, out, out), at(ne, out, -out)])
        k.rod(p[0], p[1] + 0.02, p[2], h[0], ridge + 0.02, h[2], 0.06, '#4f5256', 6)
      const trim = { trim: '#2b2d2f', out, drop }
      eavesBoard(k, sw, se, eaves, trim)
      eavesBoard(k, se, ne, eaves, trim)
      eavesBoard(k, ne, nw, eaves, trim)
      downpipe(k, 0.25, s.grade(0.25, 0.1), eaves - 0.2, 0.08)
      ground(k, 0.016, 'asphalt:#8f8b86', [0, 0], [se[0], 0], [se[0], 6], [0, 6])
    })
    return true
  },
} satisfies BuildingDetail
